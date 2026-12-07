---
id: TASK-523
title: >-
  Walk fixes, web and phone: search works on the phone, every MaxBLD page
  matches its approved Small Pages mock, tracked lots loads
status: LATER
assignee: []
created_date: '2026-12-07T20:35:00Z'
updated_date: '2026-12-07T23:43:00Z'
labels:
  - LANE-PHONE
  - McFrontend
milestone: m-3
dependencies: []
references:
  - >-
    decision:RR-0889 RR-0890 RR-0891
    ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md
priority: high
type: fix
ordinal: 1013
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
type: fix

Opened on the operator's ask of 2026-12-07 after his web and phone walk on tip 5784c2010. His words, in ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:
- RR-0889 (web findings) and RR-0890 (phone findings).
- RR-0891: "organize a task to correct all the problems with the web and the phone".
- RR-0914 adds the Account page matching its mock.
- RR-0917 takes the Tracked Lots portion out of this card: "proceed without the tracked lot portion".
- RR-0918 sets the scope: "proceed - Still in the plan: search on the phone, splash and Connecting, the look-up page, the Account page rebuilt to its mock on phone and web, the web title, the terms tick box and the list bullets".

The design is Small Pages Version 7 as he accepted it (RR-0896, RR-0901, RR-0907):
- ~/Buildo-scratch/mcfrontend/small-pages-v8-additions/opening.html and search.html;
- the published Version 7 pages account.html, login.html, help.html, terms-privacy.html and create-account.html, byte-identical to ~/Buildo-scratch/mcfrontend/small-pages-v8/.
Daylight only. One larger card (RR-0544).

What a person sees, in the operator's order:
1. Search works on the phone. Typing an address no longer shows "Couldn't find a LinkingContext context"; the drop-down opens and a tap opens the lot.
2. The basics and styling match Version 7.
   - Splash and Connecting (phone):
     - MaxBLD and Lot Intelligence sit 2 pt apart, and Lot Intelligence is 12 pt.
     - The downloading screen and the Connecting screen draw the same lockup in the same place.
     - Connecting is 13/20.
   - Lookup (phone and web):
     - MaxBLD and Lot Intelligence sit 2 px apart.
     - "6 of 10 reports left until 9 Dec 2026" is a small pill just above "This is an estimate…", also while the drop-down is open.
     - The box has the mock's light shadow when closed and the card shadow when open.
   - Web:
     - MaxBLD pages without their own title read "MaxBLD Lot Intelligence" in the tab.
     - Create account's terms box is ink with a white tick.
     - Terms and Privacy lists show their bullets.
3. Account matches its mock.
   - Phone:
     - "Account" sits in the top bar.
     - Profile shows the Email row.
     - Plan shows the rows "Reports used | 4 of 10", "Current period ends | 9 Dec 2026" and "Tracked Lots | 3", then "Your plan is managed on the web."
     - A payment that failed shows "Payment failed. Update your card on the web. You keep access while we retry."
     - "Help & legal" shows three link rows with a chevron.
     - Log out is a text button; Delete account is red text, last.
   - Web:
     - Reports used and Current period ends are rows, not sentences.
     - A Tracked Lots row is added.
     - Manage plan, Payment methods and Invoices are rows with an arrow.

Scope: the three groups above, the goldens and generated outputs they move, and red evidence.

Not in scope:
- The Tracked Lots page, both working and matching a design (RR-0917; owed on a later card).
- The landing's sample report and animation (task-345, task-518, task-522).
- The report page; the loading animation (task-510).
- Walk set-up: the address the phone opens for Help, Terms and Privacy.

Files: backlog/tasks/task-523 - Walk-fixes-web-and-phone-search-works-on-the-phone-every-MaxBLD-page-matches-its-approved-Small-Pages-mock-tracked-lots-loads.md, mobile/src/constants/parcelSearch.ts, mobile/src/components/surfaces/SearchBinding.tsx, src/components/surfaces/web/SearchBinding.tsx, mobile/__tests__/parcelScreens.golden.test.ts, src/tests/surfaces/search-reports-left.logic.test.ts, src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_search/empty.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_search/error.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_search/loading.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_search/miss.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_search/redirect.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_search/static.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_search/suggest.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.web.json, src/tests/fixtures/surfaces/mobile_parcel_search/empty.web.json, src/tests/fixtures/surfaces/mobile_parcel_search/error.web.json, src/tests/fixtures/surfaces/mobile_parcel_search/loading.web.json, src/tests/fixtures/surfaces/mobile_parcel_search/miss.web.json, src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.web.json, src/tests/fixtures/surfaces/mobile_parcel_search/redirect.web.json, src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.web.json, src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.web.json, src/tests/fixtures/surfaces/mobile_parcel_search/static.web.json, src/tests/fixtures/surfaces/mobile_parcel_search/suggest.web.json, src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.web.json, mobile/__tests__/fixtures/surfaces/mobile_parcel_search.goldens.json, scripts/surfaces/brand-images.ts, mobile/assets/splash-lockup.png, src/tests/surfaces/brand-images.logic.test.ts, mobile/src/constants/authPage.ts, mobile/src/components/surfaces/OpeningBinding.tsx, mobile/src/components/surfaces/PageTableBinding.tsx, mobile/__tests__/openingScreens.golden.test.ts, src/tests/fixtures/surfaces/mobile_parcel_opening/loading.mobile.json, mobile/__tests__/fixtures/surfaces/mobile_parcel_opening.goldens.json, scripts/surfaces/_schema/static-page.schema.json, scripts/surfaces/_schema/static-page.json, scripts/surfaces/parcel_product/F01/surfaces/mobile_parcel_account.content.json, scripts/surfaces/parcel_product/F01/surfaces/mobile_parcel_account.descriptor.json, scripts/surfaces/parcel_product/F17/contracts/contract_parcels_tracked.descriptor.json, mobile/src/components/surfaces/AccountBinding.tsx, mobile/src/constants/lotMap.ts, mobile/app/(app)/parcel-tool/account.tsx, mobile/src/generated/surfaces/mobile_parcel_account.json, mobile/__tests__/fixtures/account.situations.json, src/tests/fixtures/surfaces/mobile_parcel_account/degraded.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_account/empty.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_account/error.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_account/hit.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_account/loading.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_account/plan_only.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_account/static.mobile.json, mobile/__tests__/fixtures/surfaces/mobile_parcel_account.goldens.json, mobile/__tests__/accountScreens.golden.test.ts, mobile/__tests__/accountPage.behaviour.test.tsx, mobile/__tests__/pageTable.logic.test.ts, src/lib/surfaces/maxbld-account.ts, src/lib/parcels/tracked.ts, scripts/surfaces/parcel_product/F06/surfaces/web_account.content.json, scripts/surfaces/parcel_product/F06/surfaces/web_account.descriptor.json, src/tests/fixtures/surfaces/web_account/degraded.web.json, src/tests/fixtures/surfaces/web_account/empty.web.json, src/tests/fixtures/surfaces/web_account/error.web.json, src/tests/fixtures/surfaces/web_account/hit.web.json, src/tests/fixtures/surfaces/web_account/miss.web.json, src/tests/fixtures/surfaces/web_account/partial.web.json, src/tests/fixtures/surfaces/web_account/unauthorized.web.json, src/tests/surfaces/web-account.logic.test.ts, src/app/(maxbld)/parcel-tool/layout.tsx, src/components/auth/LoginForm.tsx, src/tests/maxbld-auth.logic.test.ts, src/components/surfaces/web/StaticBinding.tsx, src/tests/fixtures/surfaces/web_terms/static.web.json, src/tests/fixtures/surfaces/web_privacy/static.web.json, src/tests/surfaces/static-page.logic.test.ts, docs/specs/00-architecture/117_maxbld_brand.md, docs/reports/red-evidence/MF-128/search-red.txt, docs/reports/red-evidence/MF-128/opening-red.txt, docs/reports/red-evidence/MF-128/account-red.txt, docs/reports/red-evidence/MF-128/web-account-red.txt, docs/reports/red-evidence/MF-128/web-red.txt
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 In every committed search situation, the phone search box carries exactly one shadow class: shadow-report-small when closed, shadow-report-card when open (parcelScreens.golden.test.ts); on a dev build, typing "41 der" opens the drop-down with no render error, and the bundler log has no "CssInterop upgrade warning".
- [ ] #2 On phone and web, the reports-left pill comes after every result block, directly before the estimate line (phone) or the footer (web); it is drawn whenever the entitlement read answered with all three fields, including while the drop-down is open; the copy stays "{left} of {allowance} reports left until {reset}".
- [ ] #3 The search lockup gap is 2 px on phone and web, at rest and while the drop-down is open.
- [ ] #4 splash-lockup.png is regenerated by brand-images.ts --write: wordmark 132 px; tagline 36 px at tracking 5.76; gap 6 px; BLD at 900; the lockup centred on 300; every line inside the 192 dp circle.
- [ ] #5 The Opening loading state: wordmark 44/50; tagline 12/16 at 1.92 px tracking, 2 below; Connecting 13/20, 16 below; the lockup centre is the window centre, with no top safe-area inset and no bottom padding; on the 375 simulator, the wordmark baseline in the native splash and in the Connecting frame is within 1 pt.
- [ ] #6 Phone Account plan state, in the order of account.html:262-282: "Account" in the 56 top bar; PROFILE, then Email | <session email>; PLAN, then Reports used | {used} of {limit}, Current period ends | {date}, Tracked Lots | {count}, then "Your plan is managed on the web."; HELP & LEGAL, then three link rows with a chevron; Log out as a text button; Delete account in red text, last.
- [ ] #7 Phone Account other cases: with entitlement status past_due, the payment-failed notice opens the page; a tracked read that is loading or failed leaves out the Tracked Lots row and the rest of the page draws; a session with no email leaves out the Email row; no_plan keeps its sentence plus the Tracked Lots row; loading and failed are unchanged.
- [ ] #8 Web Account hit and error: Plan | {plan name}, Reports used | {used} of {limit}, Current period ends | {date} and Tracked Lots | {count} are dl rows; a tracked count read that throws leaves its row out, is logged, and the page still answers; Manage plan, Payment methods and Invoices are full-width rows with a right chevron that keep their four form actions (RR-0547); partial and miss drop the rows they have no value for.
- [ ] #9 Every MaxBLD web page that sets no title of its own reads "MaxBLD Lot Intelligence"; the Buildo root title is unchanged.
- [ ] #10 The Create account terms box is 22 px, radius 2, with a report-field edge on white; when ticked it is report-ink with a white tick (StaticIcon "tick"); it does not use the native accent colour.
- [ ] #11 In web_terms and web_privacy, list items show a disc marker in report-soft with a 24 px indent.
- [ ] #12 Every golden and generated file on the Files line equals its writer's output.
- [ ] #13 Each commit carries its red evidence and goes through the real hooks; the full suite and the phone tests pass at the tip.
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

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
Known traps: Spec 137 §7.6 sha256:dd765dcdab10
1: not applicable, no commit adds or removes a golden file or a counted state (past_due is tested in memory, not as a golden), so accountScreens.golden.test.ts:72 and search-reports-left.logic.test.ts:99 hold.
2: applies, every generated output is on the Files line with its writer: search-golden-capture.ts, opening-golden-capture.ts, account-golden-capture.ts, emit-mobile-surfaces.mjs, the surface-goldens.ts one-line caller, brand-images.ts --write (C1-C5).
3: applies, every commit message names its rows in words, has no M-n, LC-n, R-XX, INV-n, BOOT-1 or FE id, and ends "Task: task-523".
4: applies, cites were read at f5bc0c0c8, and `git diff --stat f5bc0c0c8 afbeaeba2` over every file on the Files line and every file cited as a base is empty, so every cite holds at afbeaeba2 (after the task-518 fold at 0362782ac). None is in a file the running lane mcrecords502 changes. task-518 is folded, so its read-stored.ts is no longer a running lane's file; it stays uncited.
5: applies, C3 and C4 change page-table rows (static-page.json screens.mobile_parcel_account and pages.web_account); their slice and their 7+7 goldens are regenerated, and no response fixture or landing sample reads them.
6: not applicable, no non-test file is added under a client component glob: every change edits an existing file, and the only new files are red-evidence text.
7: applies, the "Tests turned red and pins" section lists every pin found by grep; each is re-pinned in its commit.
8: applies, every displayed value has a named source that holds once its read answers: the pill and the Account plan rows read GET /api/parcels/entitlement (useParcelLookup.ts:354); the phone Email is the auth store user (authStore.ts:285, set at sign-in, not persisted at :192); the phone Tracked Lots row reads the count served by GET /api/parcels/tracked (tracked/types.ts:46) through the existing useTrackedLots; the web tracked_count is read on the server at render; safeTop and bottomPadding 0 are static constants.
9: applies, the mobile golden copies are written only by emit-mobile-surfaces.mjs, the web goldens only by surface-goldens.ts, and the splash PNG only by brand-images.ts.
10: applies, the Files list is written once, in the Description.
11: applies, each red-evidence file is written once, by its commit; review round records are written by the review tool once, last.
12: applies, see "Layout at 375 px and tablet".
13: applies, copy sources: the pill copy is unchanged (ruled MORNING-DECISIONS.md:1218); the new Account labels are the mock's words (account.html:263-282); the payment-failed line is the mock's state 4 text; no_plan keeps "This account has no active plan yet.".
14: not applicable, task-523 has had no earlier fold, so no F-numbered item was carried to it.

Head the cites hold at: afbeaeba26a32ff450752efccca87b22c34d6523 (wf2/board). They were read at f5bc0c0c8, and none of the files changed between the two heads.

### Findings the commits rest on

Search crash:
- The open box gains shadow-report-card only when the drop-down opens (SearchBinding.tsx:83; parcelSearch.ts:269, :271).
- NativeWind's shadow utility sets the CSS variable --tw-shadow-color (mobile/node_modules/nativewind/src/tailwind/shadows.ts:66-67).
- A variable first set after the first render takes the "variables" upgrade. In development, printUpgradeWarning (render-component.js:78-81, :120-135) then walks the props into the LinkingContext default getter, which throws (expo-router/build/react-navigation/native/LinkingContext.js:60-63).
- This matches the walk's bundler log: phone-metro.log:246-358, render-component.js:81 under SurfaceRenderer.tsx:241.
- The fix gives the closed box the mock's closed shadow sh-1 (search.html:41; tailwind report-small, mobile/tailwind.config.js:67), so the variable is set on the first render.

Reports-left line and lockup:
- The line is drawn only when showCount (SearchBinding.tsx:118, :274; web :232, :364), under the box (:259; web :349), with classes at parcelSearch.ts:294 and web :117.
- The mock draws a pill above the estimate line in both screens (search.html:48-49, :149, :175).
- The lockup gap is built at 6 px (parcelSearch.ts:260-261; web :86-87); the mock draws 2 px (search.html:38; opening.html:87).

Opening:
- OPENING_LOCKUP is at authPage.ts:150-156; the mock is opening.html:87-89, :267, :276.
- The loading column is centred with LOT_MAP bottom padding and a top safe-area edge (PageTableBinding.tsx:164, :169).
- The splash image geometry is brand-images.ts:36-40. The image draws BLD at 800 (:52-53); the app draws it at 900 (authPage.ts:156).

Web title:
- The root title is src/app/layout.tsx:6. The MaxBLD layout sets only the icon (src/app/(maxbld)/parcel-tool/layout.tsx:22).
- landingMetadata().title is "MaxBLD Lot Intelligence" (src/lib/surfaces/maxbld-landing.ts:220-224).

Terms box:
- LoginForm.tsx:363 draws a native box with accent-report-ink, pinned at maxbld-auth.logic.test.ts:375.
- The phone draws its own box (authPage.ts:103-105). StaticIcon "tick" is at staticIcons.tsx:20.

Lists: L.list is at StaticBinding.tsx:151-152 and is used at :521. Only web_terms and web_privacy carry list items.

Account, phone (built):
- account.tsx:24-31 reads only the entitlement read; the state is picked at AccountBinding.tsx:49-54.
- It draws the rows of screens.mobile_parcel_account (static-page.json:4378):
  - a text heading "Account";
  - a plan notice holding "{used} of {limit} reports used", "Your count resets on {date}." and "Your plan is managed on the web.";
  - five outline buttons.
- The mobile page table has no row kind (PageTableBinding.tsx:25-31, :99-160). Its bar title is derived only (:102-107).

Account, web (built). pages.web_account in its hit state draws:
- Email (fact) and Plan (fact);
- two sentences, count_line and reset_line;
- three act buttons;
- Log out, as a quiet action (StaticBinding.tsx:539);
- Delete account, as a red link to /account/delete (DANGER_HREFS :385, dangerLink :370; host-policy.ts:65).
Its reads are maxbld-account.ts:47 and :169-170 (fillPhone :76). Facts draw as dl rows (StaticBinding.tsx:362-364). Section labels come from LABEL_SECTIONS (:383).

Data for the Account mock rows:
- Tracked count: served by GET /api/parcels/tracked (tracked/types.ts:46).
- Email: the session, on the phone (authStore.ts:285) and on the web (maxbld-account.ts:93-100).
- Plan name: served on the web only (maxbld-account.ts:185).
- Full name: stored in user_profiles.full_name (migrations/114_user_profiles_mobile_columns.sql:9) and written only by the lead route (src/app/api/user-profile/route.ts:307). MaxBLD sign-up writes the name to auth metadata under two keys: display_name on the web (src/lib/supabase/maxbld-actions.ts:74) and full_name on the phone (mobile/app/(auth)/sign-up.tsx:182). No MaxBLD route reads or writes it.
- Monthly extra-report limit: entitlements.overage_cap (migration 322). No route serves it.

### Account, element by element (account.html; verdict: matches / different, fixed here / not built, with source)

Phone (states 1-5):
1. Top bar "Account", 56 high, 22/28 (:262). Different: built as a column heading (lotMap.ts:50). C3 makes it the bar title.
2. "PROFILE" heading (:263). Not built; fixed in C3.
3. Full name, editable, with Save and "Name saved" (states 2-3). Not built in this card. The operator has not ruled it out (RR-0638 "All these stay"; timing not set; not named in RR-0918). The grounder recommends a later Account card, because it is a new personal-data read and write with a new text-box part. See the optional block.
4. Email, read-only (:265). Not built; fixed in C3 from the session, as a declared derived value.
5. "PLAN" heading (:266). Not built; fixed in C3.
6. Plan | Basic (:268). Ruled out on the phone by RR-0523 Q5 A ("plan name on Account: A no").
7. Current period ends (:269). Different: built as a sentence; C3 makes it a row.
8. Reports used (:270). Different: built as the notice title; C3 makes it a row.
9. Monthly extra-report limit (:271). Not built: off per RR-0586 ("Let's remove teh extra report cost - because we can't charge for that now") and RR-0589. Card note: row left off per RR-0586 and RR-0589; RR-0639 (b) closed by this card; the row returns with a charging card.
10. Tracked Lots | 3 (:272). Not built; fixed in C3 as a read-only count. The mock draws it on Account and the count is already served. It is not a link, and the Tracked Lots page itself is not touched (RR-0917).
11. "Your plan is managed on the web." (:274). The words match; C3 draws it as small text under the rows.
12. Settings > Notifications (:275). Not built: ruled later by RR-0498 item 3 ("notifications and plan change later"; MF-59, task-270).
13. "HELP & LEGAL" with three chevron link rows (:276-280). Different: built as outline buttons. C3 makes them link rows; ChevronRight is already in ICONS.
14. Log out as a tertiary text button (:281; .btn.g :129). Different: built as an outline button; fixed in C3.
15. Delete account as danger text, last (:282; .btn.d :130). Different: built as an outline button; fixed in C3.
16. State 4, payment failed (past_due). Not built, though the status is served. It was left out only by PLAN-271-v1 section 9; Small Pages DECISIONS B6 draws it on app and web. Fixed in C3.
17. State 5, no plan:
    - The Plan row stays as the built sentence, because a plan row is the plan-name row that RR-0523 Q5 A rules out.
    - The Tracked Lots row is added in C3.
18. Tab bar. Matches. Its Tracked Lots tab opens the existing Tracked Lots page, unchanged here (RR-0917).

Web (states 6-7):
1. Top bar Lookup · Tracked Lots · Account.
   - Account matches.
   - Lookup and Tracked Lots are not built. The web lookup is off (MAXBLD_WEB_LIVE false, src/lib/surfaces/maxbld-web.ts:22); sign-in lands on Account while it is off (RR-0544 card 8 1A); there is no web Tracked Lots page; RR-0917 takes Tracked Lots out.
   - Reading RR-0587 as covering these header links is the orchestrator's reading, flagged thin by the grounder.
2. Full name. Not built in this card; see the optional block.
3. Email row. Matches.
4. Plan | Basic. Matches (RR-0544 card 8 2a).
5. Current period ends and Reports used. Different: built as sentences; C4 makes them rows.
6. Monthly extra-report limit. Not built: RR-0586, RR-0589.
7. Tracked Lots row. Not built; fixed in C4 as a server count.
8. Manage plan, Payment methods and Invoices as rows with arrows. Different: built as act buttons. C4 makes them chevron rows that keep the four approved actions (RR-0547). RR-0638's list names these rows among the parts that stay.
9. Settings > Notifications. Not built: ruled later by RR-0498 item 3.
10. Log out and Delete account. Match: Log out is a quiet action (StaticBinding.tsx:539); Delete account is a red link to /account/delete (:370, :385).
11. State 7, payment failed. Matches (the partial state, same words).
12. Footer. Matches.

### Walk findings, where each is handled

RR-0889 (web):
- Landing (1) and (2): not in this card (task-345, task-518, task-522).
- Sign in (1) tab header: C5.
- Sign in (2) not multi-coloured: no change. The wordmark is already two-tone, as in the mock (LoginForm.tsx:386).
- Sign in (3) font: no change. It is already Inter 600 12/16 .14em (LoginForm.tsx:387).
- Sign in (4) positioning: no change. The page sits on the left axis, as in the mock (login.html:172).
- Sign in (5) "or": no change. It is centred between rules, as in the mock (LoginForm.tsx:378; login.html:170-171).
- Sign in (6) space before Create account: no change. It is 8 px, as in the mock (LoginForm.tsx:384; login.html:167).
- Sign in (7) footer: no change. Version 7 puts it on the left axis (login.html:172), and RR-0907 accepted Version 7.
- "The right page": yes, this is the MaxBLD page (host-policy.ts:43).
- Create account (1): as sign in.
- Create account (2) confirm password: ruled by RR-0913 (one box); not built.
- Create account (3) blue check mark: C5.
- Privacy, contact and terms formatting: C5 adds the list markers. Help matches help.html state 4 in the walk picture help-built-1440.png.

RR-0890 (phone):
- (1) Icon: no change.
- (2) Downloading screen: C2.
- (3) Connecting screen: C2.
- (3) Search spacing: C1.
- (3)(b) LinkingContext error: C1.
- (3)(c) Search bar: C1.
- (4) "9 of 10 reports": C1.
- Account support pages go to sign in: walk set-up. The phone opens the production https://maxbld.ca addresses (maxbldHelp.ts:12-16), which are public rows (host-policy.ts:51-53).
- Account reports used, and "does this match the mock": C3.
- Tracked Lots error: not in this card (RR-0917); owed on a later card.

### Commits in order (each a test-and-code commit; the red run is saved before the code change)

Step 0 (no commit, before C1): build the screen-by-screen list in ~/Buildo-scratch/lanes-20261207/mcphone523/screen-list/.
- Every changed page, on the phone at 375 (simulator) and on the web at 375 and 1440, each beside its frame.
- The native splash beside the Connecting frame.
- The entitlement read served for mctest-paid.
- Any difference not covered below goes to the orchestrator before C1.

C1, search (phone and web).
- Red:
  - parcelScreens.golden.test.ts:224: gap-[2px].
  - :225: shadow-report-small when closed and shadow-report-card when open, plus a new case: every situation's box carries exactly one shadow-* token.
  - :233: the pill tokens.
  - :240: legal pt-0 after the pill.
  - search-reports-left.logic.test.ts:84-91: on mobile the pill sits after the scroll and directly before parcel-search-legal; on web it is the last child of the column.
  - A new in-memory case (reports_left with showCount false) draws one pill.
  - Saved to search-red.txt.
- Green:
  - parcelSearch.ts: the box gets shadow-report-small; header and headerOpen get gap-[2px]; the pill gets 'self-center rounded-full border-report-button-border bg-report-card px-[14px] py-[6px] text-[12px] leading-[16px] font-semibold text-report-muted'; legal after the pill gets pt-0.
  - Mobile SearchBinding.tsx: drop showCount (:118, :274); move the pill between the ScrollView and legal (:259, :263).
  - Web SearchBinding.tsx: gap-0.5; the pill; the box gets shadow-report-small closed and shadow-report-card open; the pill is last in the column; drop showCount (:232, :364).
  - Regenerate: search-golden-capture.ts --write, emit-mobile-surfaces.mjs --write, and the web goldens via surface-goldens.ts.

C2, splash and Connecting (phone).
- Red:
  - brand-images.logic.test.ts:33-38, :55-62: tagline 36 at 5.76, gap 6, splash BLD 900.
  - openingScreens.golden.test.ts:230-231: taglineBig 'w-full text-center mt-[2px] text-[12px] leading-[16px] font-semibold tracking-[1.92px] uppercase text-report-muted'; status 'mt-[16px] text-[13px] leading-[20px] font-normal text-report-muted'; wordmarkBig gains mt-[36px].
  - pageTable.logic.test.ts: safeTop false gives no edges prop.
  - Saved to opening-red.txt.
- Green:
  - brand-images.ts GEOMETRY.splash: gapPt 2, taglinePt 12, taglineLinePt 16, bldWeight 900. twoTone takes an optional BLD weight, and svgProblems accepts it.
  - Run brand-images.ts --preview, then --write.
  - authPage.ts: OPENING_LOCKUP as pinned.
  - PageTableBinding.tsx: optional safeTop.
  - OpeningBinding.tsx:63: LOADING gets bottomPadding 0 and safeTop false.
  - Regenerate: opening-golden-capture.ts --write, emit-mobile-surfaces.mjs --write.
  - A native rebuild is needed for the PNG to show.

C3, phone Account.
- Red:
  - accountScreens.golden.test.ts, hit tree in order:
    - a bar titled account.title;
    - PROFILE, then Email | {derived email};
    - PLAN, then Reports used, Current period ends, Tracked Lots | {contract_parcels_tracked.count}, then the managed line as small text;
    - HELP & LEGAL, then three open_page link rows with ChevronRight;
    - sign_out as a text button;
    - delete as a danger text button.
  - In-memory cases: past_due puts the notice first; no tracked data leaves out the Tracked Lots row; no email leaves out the Email row; no_plan shows its sentence plus the Tracked Lots row.
  - pageTable.logic.test.ts: kind rows (View and Text; label left, value right; hairlines); link rows with chevron and action; a throw without styles.rows; a bar title from content.
  - accountPage.behaviour.test.tsx: the session email and the tracked read are passed.
  - Saved to account-red.txt.
- Green:
  - static-page.schema.json: screen_rows in the screens oneOf (beside :802-805).
  - static-page.json screens.mobile_parcel_account: the sections above.
  - Content: Profile, Email, Plan, Reports used, "{used} of {limit}", Current period ends, "{date}", Tracked Lots, Help & legal, and the payment-failed line (account.html state 4). account.plan.resets goes.
  - mobile_parcel_account.descriptor.json: contract_ref gains '/api/parcels/tracked'; declare the derived email deviation.
  - contract_parcels_tracked.descriptor.json: sharing.surfaces and consumers gain mobile_parcel_account.
  - PageTableBinding.tsx: case 'rows'; a bar title from content; button variants text and danger.
  - AccountBinding.tsx: flags past_due and tracked; ACCOUNT_VALUE_NAMES gains email.
  - lotMap.ts: row and button classes from mock .rows, .sec-h, .btn.g and .btn.d (account.html:82, :129-130).
  - account.tsx: reads the existing useTrackedLots and the session email.
  - account.situations.json: hit gains email and the tracked count.
  - Regenerate: account-golden-capture.ts --write, emit-mobile-surfaces.mjs --write.
  - If surface-validate.mjs or census/contracts.json must name the new kind or consumer, add them through the backlog CLI with a dated note quoting the hook.
  - Named reason for the new rows kind: no mobile kind draws a label-and-value row (PageTableBinding.tsx:25-31), and the mock draws every Account value as one.

C4, web Account.
- Red:
  - web-account.logic.test.ts: hit and error carry the fact rows Plan, Reports used ("4 of 10" from the shared template), Current period ends and Tracked Lots.
  - The billing actions are chevron rows that keep their acts.
  - miss shows no count rows.
  - A tracked count read that throws leaves its row out and is logged.
  - Saved to web-account-red.txt.
- Green:
  - maxbld-account.ts: ACCOUNT_READS (:47) replaces count_line and reset_line (:169-170) with reports_used, period_end and tracked_count, using fillPhone (:76) with the new phone keys.
  - src/lib/parcels/tracked.ts: countTrackedLots(db, uid), a COUNT over user_tracked_lots. Nothing on the Tracked Lots page changes.
  - static-page.json pages.web_account, web_account.content.json and its descriptor.
  - StaticBinding.tsx: an action-row look for the plan section (LABEL_SECTIONS :383).
  - Regenerate the 7 web_account goldens via surface-goldens.ts.

C5, web pages and close-out.
- Red:
  - maxbld-auth.logic.test.ts: the layout title is landingMetadata().title and equals "MaxBLD Lot Intelligence"; :375 is re-pinned to the drawn box.
  - static-page.logic.test.ts: the terms and privacy lists carry list-disc ps-6 marker:text-report-soft.
  - Saved to web-red.txt.
- Green:
  - layout.tsx:22: the title from landingMetadata().title, keeping the icon.
  - LoginForm.tsx:362-364: the drawn box with the StaticIcon tick.
  - StaticBinding.tsx:151: L.list.
  - Regenerate the web_terms and web_privacy goldens.
  - Spec 117 dated note (RR-0896, RR-0901).
  - Card notes for RR-0913, RR-0914, RR-0917, RR-0918 and the extra-report row line, with the status line in the same commit.

### Tests turned red and pins found by grep (each re-pinned in its commit)
- mobile/__tests__/parcelScreens.golden.test.ts:224, :225, :233, :240.
- src/tests/surfaces/search-reports-left.logic.test.ts:84-91.
- mobile/__tests__/openingScreens.golden.test.ts:230-231.
- src/tests/surfaces/brand-images.logic.test.ts:33-38, :55-62.
- src/tests/maxbld-auth.logic.test.ts:375.
- mobile/__tests__/accountScreens.golden.test.ts and accountPage.behaviour.test.tsx (the Account tree).
- src/tests/surfaces/web-account.logic.test.ts (the count_line and reset_line reads).
- Every golden test over the regenerated goldens.
Before each commit the builder re-greps the old strings in src/tests and mobile/__tests__: 'account.plan.resets', 'count_line', 'reset_line', 'text-base leading-6 text-report-muted'. The last also appears on other nodes in web-subscribe.ui.test.tsx:174, :208, :220, :273, :314; those are expected to be unaffected.

### Layout at 375 px and tablet
- Phone Lookup: at 375, a px-20 column, with the pill centred above the estimate line and both pinned above the tab bar. On tablet, the column is capped at SEARCH_MAX_WIDTH and the pill and the estimate line stay centred.
- Web Lookup: a max-w-md px-5 column at every width, with the pill last.
- Phone Opening: the lockup at the window centre, at 375 and on tablet.
- Phone Account: at 375, a 56 top bar and a px-16 column; sections 24 apart; rows 52 high, label left and value right; link rows with the chevron right; text buttons on the left axis. On tablet, the same column capped at SEARCH_MAX_WIDTH.
- Web Account: at 375, the column falls to the 16 gutter, with dl rows and billing rows full width. On tablet and desktop, the 608 column on the wordmark's left edge.
- Web Create account: the 430 column at every width.
- Web Terms and Privacy: a 24 list indent at 375; the 720 reading column on tablet and desktop.

### What is NOT built here
- The Tracked Lots page, working and matching a design. It is owed on a later card per RR-0917 ("proceed without the tracked lot portion"), and that card settles which design. The walk database's missing migration 335 belongs to that card's walk set-up.
- A second confirm-password box (ruled RR-0913: one Password box with Show, create-account.html:268).
- Full name on Account (edit, Save, "Name saved"), on phone and web. It is owed on a later Account card, which the orchestrator opens (none exists yet), unless the operator rules it in; see the optional block. RR-0918 did not name it.
- The Monthly extra-report limit row (RR-0586, RR-0589).
- The phone plan-name row (RR-0523 Q5 A).
- The Notifications row on phone and web (RR-0498 item 3; MF-59).
- The web Lookup and Tracked Lots header links. The web lookup is off (maxbld-web.ts:22); see RR-0544 card 8 1A and RR-0917.
- A 2-second wait before Connecting (RR-0503 3 A).
- A centred sign-in footer (Version 7 left axis, accepted RR-0907).
- The terms-step box colour (TermsAcceptClient.tsx:43; not named by the operator).
- The phone Help, Terms and Privacy URLs: they stay the production addresses (walk set-up).

### Optional block (applies only if the operator rules Full name into task-523; NOT part of this card as planned)
- What it adds:
  - A MaxBLD read and write of the name. One home for the field: user_profiles.full_name or auth metadata, to be chosen. Today the two sign-ups write different keys (maxbld-actions.ts:74, sign-up.tsx:182).
  - The editable field, with Save and "Name saved" with Dismiss (account.html states 2-3), on phone and web.
- New parts:
  - A text-box part in the page binding. This needs the operator's approving sentence (Spec 136 fe.31, as in RR-0525 and RR-0541).
  - A route.
- Files (to be fixed by its plan review):
  - a new route under src/app/api/parcels/ with its types and an infra test;
  - a security test;
  - the account content, descriptor and goldens again;
  - a contract descriptor for the new read;
  - PageTableBinding.tsx, StaticBinding.tsx and maxbld-account.ts;
  - mobile/app/(auth)/sign-up.tsx and src/lib/supabase/maxbld-actions.ts, if the key is unified.
- Seats: a security seat (a personal-data read and write) and the Regression Guardian.
- Hours: about 12 (UNVERIFIED).

Acceptance:
- In every committed search situation, the phone search box carries exactly one shadow class: shadow-report-small when closed, shadow-report-card when open (parcelScreens.golden.test.ts); on a dev build, typing "41 der" opens the drop-down with no render error, and the bundler log has no "CssInterop upgrade warning".
- On phone and web, the reports-left pill comes after every result block, directly before the estimate line (phone) or the footer (web); it is drawn whenever the entitlement read answered with all three fields, including while the drop-down is open; the copy stays "{left} of {allowance} reports left until {reset}".
- The search lockup gap is 2 px on phone and web, at rest and while the drop-down is open.
- splash-lockup.png is regenerated by brand-images.ts --write: wordmark 132 px; tagline 36 px at tracking 5.76; gap 6 px; BLD at 900; the lockup centred on 300; every line inside the 192 dp circle.
- The Opening loading state: wordmark 44/50; tagline 12/16 at 1.92 px tracking, 2 below; Connecting 13/20, 16 below; the lockup centre is the window centre, with no top safe-area inset and no bottom padding; on the 375 simulator, the wordmark baseline in the native splash and in the Connecting frame is within 1 pt.
- Phone Account plan state, in the order of account.html:262-282: "Account" in the 56 top bar; PROFILE, then Email | <session email>; PLAN, then Reports used | {used} of {limit}, Current period ends | {date}, Tracked Lots | {count}, then "Your plan is managed on the web."; HELP & LEGAL, then three link rows with a chevron; Log out as a text button; Delete account in red text, last.
- Phone Account other cases: with entitlement status past_due, the payment-failed notice opens the page; a tracked read that is loading or failed leaves out the Tracked Lots row and the rest of the page draws; a session with no email leaves out the Email row; no_plan keeps its sentence plus the Tracked Lots row; loading and failed are unchanged.
- Web Account hit and error: Plan | {plan name}, Reports used | {used} of {limit}, Current period ends | {date} and Tracked Lots | {count} are dl rows; a tracked count read that throws leaves its row out, is logged, and the page still answers; Manage plan, Payment methods and Invoices are full-width rows with a right chevron that keep their four form actions (RR-0547); partial and miss drop the rows they have no value for.
- Every MaxBLD web page that sets no title of its own reads "MaxBLD Lot Intelligence"; the Buildo root title is unchanged.
- The Create account terms box is 22 px, radius 2, with a report-field edge on white; when ticked it is report-ink with a white tick (StaticIcon "tick"); it does not use the native accent colour.
- In web_terms and web_privacy, list items show a disc marker in report-soft with a 24 px indent.
- Every golden and generated file on the Files line equals its writer's output.
- Each commit carries its red evidence and goes through the real hooks; the full suite and the phone tests pass at the tip.
Questions: Please confirm the reading of RR-0918: Full name on Account stays out of task-523 and is owed on a later Account card (the optional block is kept, so you can switch it on).
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
2026-12-07 evening: the operator's mock review is done and the hold of RR-0893 is lifted (RR-0907, his words: 'This should close the loop on the items you need my help on the walk-thru fix'). The plan takes in, from ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md: RR-0896 (splash: less space between MaxBLD and Lot Intelligence and Lot Intelligence slightly smaller; splash frame 2 exactly matches frame 1; the word Connecting at the mock's size, not the larger size seen on the phone; the search page did not look like the mock; the reports count, e.g. 9 of 10 reports, moves to the bottom of the search page above the This is an estimate line, in a pill, more visible than that line but not prominent) and RR-0901 (Connecting smaller on frame 2). The mocks as he accepted them are Small Pages Version 7 (https://claude.ai/artifact/8KLUsAtd4JN6r2j8CxZSU7; sources ~/Buildo-scratch/mcfrontend/small-pages-v8-additions/opening.html and search.html). Create account: no second confirm-password box is planned; the mock draws one Password box with Show (create-account.html) and the operator has not ruled otherwise (orchestrator's recommendation, put to him at RR-0907).

DATED NOTE 2026-12-07 night (board record by the orchestrator): PLAN-523-v4 posted as the planner handed it back (v3 re-formed for the posting tool with no change of substance; cites hold at board head afbeaeba2). Operator rulings carried: RR-0913 (one Password box), RR-0914 part a (Account matches its mock), RR-0917, verbatim "proceed without the tracked lot portion" (the Tracked Lots page is out and owed on a later card), RR-0918, verbatim "proceed - Still in the plan: search on the phone, splash and Connecting, the look-up page, the Account page rebuilt to its mock on phone and web, the web title, the terms tick box and the list bullets". Reading (the orchestrator's, recorded with RR-0918): the editable Full name box is left out and owed on a later Account card; the plan's optional block applies only if the operator rules it in. The Monthly extra-report limit row stays off per RR-0586 and RR-0589. No plan review has run on this text yet: the plan-prep review, the seats and a separate grounder come next (RR-0359). Queue row MF-128 is written at the lane launch.
<!-- SECTION:NOTES:END -->
