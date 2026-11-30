---
id: TASK-479
title: >-
  McWeb and McApp card 10: the landing's three owed details, the red Delete
  account link, and the remaining phone pages in Daylight
status: RUNNING
assignee:
  - '@lane-BL-MCAPP479'
created_date: '2026-11-29T16:50:00Z'
updated_date: '2026-11-30T17:33:00Z'
labels:
  - McWeb
  - McApp
milestone: m-2
dependencies:
  - TASK-474
references:
  - docs/reports/reviews/task-479/GROUNDER-PLAN.md
  - docs/reports/reviews/task-479/TRIAGE-PLAN.md
  - docs/reports/reviews/task-479/seat-integration-1.md
  - docs/reports/reviews/task-479/seat-reality-check-1.md
  - docs/reports/reviews/task-479/seat-regression-1.md
  - compliance:eng-all docs/specs/00_engineering_standards.md
  - compliance:mobile-90 docs/specs/03-mobile/90_mobile_engineering_protocol.md
  - compliance:mobile-98 docs/specs/03-mobile/98_mobile_testing_protocol.md
  - compliance:mobile-99 docs/specs/03-mobile/99_mobile_state_architecture.md
  - compliance:surface-136 docs/specs/02-web-admin/136_mcfrontend_handbook.md
  - compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
  - >-
    compliance:inc-1-2 backlog/docs/increments/doc-3 -
    Increment-1-2-requirements.md
  - >-
    compliance:ms-1-2 backlog/milestones/m-2 -
    increment-1·c-launch-shared-parts-[1-2].md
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

Plan: PLAN-479-phone-now (2026-11-30): the part of this card that starts today (phone Log in, Create account, Confirm, shared auth parts, shelf, theme, native colours); the Opening page, icon and splash image are the later half under the same queue row. Plan review owed before any lane.

Files: scripts/analysis/bylaw-validation/coa-expected/prereg-MF-103-1.json, docs/reports/panels/MF-103.json, .cursor/MCFRONTEND-QUEUE.md, backlog/tasks/task-479 - McWeb-and-McApp-card-10-the-landings-three-owed-details-the-red-Delete-account-link-and-the-remaining-phone-pages-in-Daylight.md, docs/specs/00-architecture/117_maxbld_brand.md, docs/specs/03-mobile/93_mobile_auth.md, scripts/surfaces/_schema/mobile-theme.json, src/tests/surfaces/surface-conformance.logic.test.ts, mobile/global.css, mobile/theme.rnr.generated.js, mobile/app.json, mobile/app/_layout.tsx, mobile/app/(auth)/sign-in.tsx, mobile/app/(auth)/sign-up.tsx, mobile/app/(auth)/confirm.tsx, mobile/src/components/auth/GoogleSignInButton.tsx, mobile/src/components/auth/AccountLinkingSheet.tsx, mobile/src/components/auth/PhoneInputField.tsx, mobile/src/components/auth/OtpInputField.tsx, mobile/src/components/ErrorBoundary.tsx, mobile/src/components/parcel/ParcelShelf.tsx, mobile/src/constants/authPage.ts, mobile/src/lib/supabaseErrors.ts, mobile/src/lib/maxbldHelp.ts, mobile/__tests__/daylightApp.test.ts, mobile/__tests__/signIn.behaviour.test.tsx, mobile/__tests__/signUp.behaviour.test.tsx, mobile/__tests__/parcelShelf.behaviour.test.tsx, mobile/__tests__/appIcon.test.ts, mobile/__tests__/useAuth.test.ts, mobile/__tests__/maxbldHelp.test.ts, mobile/maestro/auth.yaml, mobile/maestro/sign-up.yaml, mobile/src/constants/shelf.ts, mobile/app/(app)/parcel-tool/_layout.tsx, mobile/src/hooks/useProviderSignIn.ts, mobile/__tests__/spec99.mandates.lint.test.ts, mobile/__tests__/errorBoundary.behaviour.test.tsx, docs/specs/03-mobile/90_mobile_engineering_protocol.md, docs/reports/generated/rule-lists-by-kind.md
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
PLAN-479-phone-now, task-479 (the part of card 10 that can start today). Read-only; nothing written. Commands run: greps, git log/diff reads, the rule-list resolver, and two node one-liners calling the theme emitter's own toHsl and contrastRatio (no file written).

## 1. Tip and what the lane does
Tip read: efcb90a45 on wf2/board (SDK 58 folded: mobile/package.json:31). Card 9 read at wf2/mcweb474 7d0b0555a. Task-480 read from its task file and ~/Buildo-scratch/lanes-20261130/mcapp-480/ (PLAN-v2, FILES-LINE.txt).

One lane: the phone Log in, Create account and Confirm pages and the four shared auth parts drawn to Small Pages v8 login.html and create-account.html; the bottom shelf, default library theme, status bar, ErrorBoundary, native splash colour and `userInterfaceStyle` in Daylight. Not here: the Opening page, the icon artwork, the splash image (the later plan under the same queue row, prereg MF-103-2), all web parts, update-app and reset-password pages. Parts 1 and 2 of the card (the landing's three details, the red Delete account link) went back to card 9 (task-474) by RR-0581 item 3, so this plan builds Part 3's phone half only. Rulings applied: RR-0582 (pages exactly as Small Pages v8: what the mock draws is built, and the only differences allowed are the rows of section 9B), RR-0583 (the wordmark and tagline sit in the same place on all three pages, drawn from one set of classes), RR-0586 item 3 (no Apple is the web only; the phone keeps Apple).

**Rule lists.** `node scripts/analysis/rule-lists.mjs resolve --type build --letter 1-2 --files "<the line in section 6>"`, executed: eng-all, mobile-90, mobile-98, mobile-99, surface-136, plan-protocol, inc-1-2, ms-1-2. Exempt: none. Unmatched: none.

## 2. Premises (file:line)
SP = ~/Buildo-scratch/mcfrontend/small-pages-v8. M = mobile.

The measured count the card asks for first is commit 0's deliverable: one row per phone screen file and shared part (page, dark tokens found by the lock's own scan, owner), kept on the picture index; a page with no owner is listed there as a gap for the operator and is not asked as a question. Spec 126 section 11b.3 row A1 (126:1057) calls the sign-in pages shared with Buildo and 126:930 keeps the (auth) screens unconverted, so this redraw follows Spec 117's look rule only and changes no declaration or binding; no new component is made, every part is drawn inline from Text, View, Pressable and TextInput as today, with classes from authPage.ts.

Dark today:
- M/app/(auth)/sign-in.tsx:466 `bg-zinc-950`; :474 one-tone "MaxBLD"; :475 "Leads for the trades."; :483-506 unlabelled grey boxes; :512 and :520 "Sign in"; :527 error `text-red-400 text-xs` centred; :533-535 "or"; :540 "Sign in with Google"; :542-547 Apple `SIGN_IN`, `WHITE`, radius 16, 52 high, already behind `Platform.OS === 'ios'` (:541); :579 "Don't have an account? Sign up".
- M/app/(auth)/sign-up.tsx:227, :231, :284-314 (Email, Password, Confirm password; no Full name, no Show, no hint, no terms box, no Google or Apple), :372-373 sheet hexes; confirm.tsx:53, :66, :71-86.
- GoogleSignInButton.tsx:40, :49; AccountLinkingSheet.tsx:49-81; PhoneInputField.tsx:46-55; OtpInputField.tsx:41-54; ErrorBoundary.tsx:51, :52, :62.
- Shelf: M/src/constants/parcelSearch.ts:217-226; ParcelShelf.tsx:44 and :58 also read `PARCEL_SEARCH_HEX.primary`; :30 Compass icon, filled when active; :59 label 11 px.
- Theme: scripts/surfaces/_schema/mobile-theme.json:4-21, M/global.css:8-25. M/app.json:9 `automatic`, :10-13 splash `#09090b`. No StatusBar code anywhere under M/app or M/src; expo-status-bar is already a dependency (M/package.json:43).

The mock (login.html unless said): tokens :47-48; screen padding 24/16/32, 48 on top, 24 gap (:62-63); lockup left, 4 gap (:84), "Max" ink + "BLD" 800 24/28 at -0.03em (:85), tagline 600 12/16, 0.14em, capitals, `#4d4841` (:86); h1 700 22/28 (:72); label 600 14/20 `#4d4841` (:107); box 48 high, radius 12, 1 px `#8a8172`, white, 12/16 padding, 16/24 (:108); placeholder `#655f55` (:109), texts "you@example.com", "Password" (:266-267); bad box border `#b3261e` (:110); error 14/20 `#b3261e`, left (:81); Show 600 14/20 in a 44 slot (:134); links ink 600, underline offset 3, underline `#8a8172` (:141); main button amber, ink text, 700 16/24, 48 high, radius 12 (:126-127); busy 0.85 opacity and "Logging in…" (:132, :287); "or" 13/18 `#655f55` between 1 px `#e9e3d8` lines, 12 gap (:170-171); second buttons white, 1 px `#d9d0c1`, 12 gap (:128, :138); "New to MaxBLD?" 14/20 with "Create account" link, 44 (:167-168); footer 13/18, Terms of Service, Privacy Policy, Help & Support, 16 gap, 44 high, "© MaxBLD" (:172-174, :273). Create account: create-account.html:264-274 (title, lead, Full name "Your name or team", hint "At least 6 characters." :79, terms box :269, "Already have an account? Log in"); state 2 :286 "Use at least 6 characters."; state 3 :297-299; state 5 :318-319. Shelf: opening.html:100-103, icons search.html:270 (search glass, bookmark, person, outline, 1.75 stroke).

Rulings. RR-0575 (b): sign-in in Daylight: this lane. RR-0575 (a) splash page and (c) icon: held (sections 8, 9). RR-0586 item 3: no Apple on the web. Confirmed from the mock: "Continue with Apple on iPhone only" (login.html:329), so the phone keeps Apple, iOS only, as sign-in.tsx:541 already does. Apple's own button stays (Spec 93 :238): type `CONTINUE`, style `WHITE_OUTLINE`, radius 12, height 48; Spec 93 :243-250 chose `WHITE` for dark. RR-0594: see question 3. The brief's premise does not hold for MaxBLD: the phone's terms step is M/app/(onboarding)/terms.tsx:80-83, reached only through the lead-app path (M/src/lib/onboarding/getResumePath.ts:81), which this build never reaches (PLAN-v1 section 0). The mock draws the box on the app's Create account (create-account.html:269, note :323).

Three checks the brief asked for:
1. **Who reads the two tables.** `PARCEL_SHELF_HEX`: only ParcelShelf.tsx:26, :44, :84, :86 and M/app/(app)/parcel-tool/_layout.tsx:37, :54. `PARCEL_SEARCH_TOKENS`: only mobile-theme.json:4, :20, :21. No test imports either (daylightSearchPages.golden.test.ts:8 is a comment). Task-480's plans, seats and FILES-LINE.txt name neither table, nor PARCEL_SEARCH_HEX, mobile-theme.json, global.css or the generated theme (grep count 0 in all eight files). Not safe as a file: parcelSearch.ts is on task-480's Files line, so this card does not edit it and it leaves this Files line. The shelf values move to a new import-free constants file M/src/constants/shelf.ts (SHELF_HEX: screen, shelf, border, inactive, active, marker); its named reason is that the only file that held them belongs to another card. ParcelShelf.tsx imports it (the height and the bottom pad are still read from parcelSearch.ts, read only), and M/app/(app)/parcel-tool/_layout.tsx:37 and :54 repoint to it (one import and one value; the cast at :48 is untouched, and 480's Files line does not name the file). PARCEL_SHELF_HEX, PARCEL_SEARCH_TOKENS and PARCEL_SEARCH_HEX stay in parcelSearch.ts with no reader until the later half. Checked in memory: with every role pointed at a tailwind.config.js key the emitter builds 18 roles and 8 pairs with no problem, and it only evaluates parcelSearch.ts, which must stay import-free.
2. **Restamping.** scripts/surfaces/emit-mobile-surfaces.mjs:110-111 stamps each slice with the hash of that surface's own config, content and page rows. Another slice is not restamped. This lane changes none of those inputs and does not run that emitter.
3. **Census cites.** No test compares a cited line number to the code (read: src/tests/surface-registry.infra.test.ts, surface-conformance.logic.test.ts, surface-validate.mjs). But surface-registry.infra.test.ts:277 holds each descriptor file equal to its census row, and :113 holds docs/reports/generated/127-surface-registry.md byte-equal to the census (17 sign-in.tsx cites there). So fixing one cite means editing the descriptor, census/mobile-product.json (shared with 474 and 480) and the generated registry (474's). The lane leaves all three alone; cites go stale by line number only (question 4).

Found beyond PLAN-v1:
- The theme emitter reads any quoted six-digit key of M/tailwind.config.js (emit-mobile-theme.mjs:100), so roles can point at existing `report-*` keys. Config untouched, pin of 35 untouched. All proposed hexes round-trip (computed).
- `--ring` on paper fails too (amber 1.91 against 3), not only the text pair. Proposed map, 18 roles kept (conformance :727-732 pins 18): background report-page; the five foregrounds report-ink; card, popover report-card; primary report-amber; primary-foreground report-count-ink (8.00); ring report-field (3.41); secondary, muted, accent report-tile; muted-foreground report-soft (5.61, 6.32 on card); destructive report-no (5.80); border report-line; input report-field. The pair "primary on background as text" is removed with a dated note.
- src/tests/surfaces/surface-conformance.logic.test.ts:751 plants on `'red-alert'` and :756-757 pins `3.08`; both go stale (text-muted on report-tile is 4.56, no longer a failure). Retarget to `report-no` and to report-field on secondary (3.62). On the Files line. Card 9's hunks in that file are at :252-572: disjoint.
- That file and mobile-theme.json sit under the frontend globs (mcbylaws/protected-paths.json `frontend`), so the lane needs an MF id.

## 3. Commits in order (tests red first, real hooks)
0. Queue row MF-103, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-103-1.json, docs/reports/panels/MF-103.json, dated note on the task file quoting RR-0575, RR-0581 item 3, RR-0582, RR-0583, RR-0586 item 3, RR-0594 and the cut, the count table and the Spec 126 row A1 reading; the edit to queue line 5 is the id bump only (the highest id wins), and every Spec 117 note is a dated block at the end of section 7. Before commit 4 the lane reads Spec 126 sections 11b.3 and 11b.7 and quotes any ruling that constrains the redraw.
1. Shelf and the lock. Red: new M/__tests__/daylightApp.test.ts, written in steps so every commit is green when it lands: commit 1 holds the shelf cases only (no zinc, red-NNN, amber-NNN, bg-feed class or dark hex in ParcelShelf.tsx and shelf.ts, which may import neither PARCEL_SHELF_HEX nor PARCEL_SEARCH_HEX; planted cases), and each later commit adds its own file's case (the theme in 2, app.json and ErrorBoundary in 3, the auth pages and parts in 4 and 5); named exemptions PARCEL_SEARCH_TOKENS and the tables left in parcelSearch.ts (not scanned, not edited), NotificationToast.tsx (a named gap, owner task-270) and the lead-app files (not MaxBLD pages, RR-0499); new M/__tests__/parcelShelf.behaviour.test.tsx (white 94 percent, top line `#e9e3d8`, inactive `#655f55`, active ink, 2 px amber marker, 12/16 600, outline icons, height still 82, labels and test ids unchanged). A case pins the total shelf (82 plus max(24, inset), so SEARCH_BOTTOM_PADDING and LOT_MAP_BOTTOM_PADDING do not move). Then shelf.ts and ParcelShelf.tsx (lucide Search for Compass, no fill, strokeWidth 1.75; tab labels 12/16 600 in the soft grey; side padding 8; gap 2; the 2 px marker sits at top 0 from 30 percent to 30 percent of the tab with radius 0 0 2 2; the mock's 56 px row is departure D7).
2. Theme. Red: conformance :751, :756; lock's theme case. Then mobile-theme.json, `emit-mobile-theme.mjs --write` (global.css, theme.rnr.generated.js), Spec 117 section 7 note, which says the link variant of button.tsx:73 (text-primary) must always carry its own text class, because the pair of primary on background is removed (amber on paper is 1.91 and a primary-on-card pair would be 2.14 against 3, so no pair replaces it). A dated note on Spec 90 at its Theme Constraint (line 19) quotes RR-0546 (the phone is Daylight only, userInterfaceStyle light, the dark: twins stay inert as in lotMap.ts); Spec 90 joins the Files line. Reason for a scripts/ file on a frontend card: scripts/surfaces/** is a frontend glob (mcbylaws/protected-paths.json), the theme source, not pipeline data (engineering standards 10.2).
3. Native. Red: M/__tests__/appIcon.test.ts:48-52 (splash colour `#f4f1eb`, still no image); lock's app.json case. Then app.json (`light`, splash colour), one `<StatusBar style="dark" />` in M/app/_layout.tsx with its style read from the product (dark for parcel_tool, light for lead_gen, from the APP_PRODUCT import already at _layout.tsx:31), ErrorBoundary classes with a new case file M/__tests__/errorBoundary.behaviour.test.tsx (a child throws, Something went wrong shows, Try again resets). The Spec 117 note says it supersedes section 5 (:197, a placeholder splash colour) and the task-313 M7 reason (no light flash while sign-in was dark), and that the bare paper colour is interim until RR-0575 (a). Gate before this commit: the builder reads the SDK 58 docs for userInterfaceStyle, the splash colour and the Android status bar, and if expo-system-ui or the splash plugin is needed it stops and asks the operator (a new package is his).
4. Log in page. Red: M/__tests__/signIn.behaviour.test.tsx (two-tone lockup (Max in ink, BLD in text-report-wordmark, the same on all three pages and in the same place, RR-0583), tagline Lot Intelligence in capitals (the test fails on Leads for the trades), title, labels, placeholders, Show, the link line New to MaxBLD? with a Create account link (the label pins at signIn.behaviour.test.tsx:146 and :157 change to Create account and Log in; the 44 px class pins at :147 and :159 stay, so those two Pressables keep the literal class inline and do not take it from authPage.ts), Forgot password? opening the reset page, a second press while busy does not call signInWithPassword again, "Log in", "Logging in…", bad border and left error, "Continue with Google", Apple type and style on iOS and absent on Android, footer links call openMaxbldPage, "© MaxBLD"; :147 and :159 class pins kept; its Apple mock at :27 gains the two names), M/__tests__/useAuth.test.ts (error wording), M/__tests__/maxbldHelp.test.ts (Forgot password, RR-0582: a new MAXBLD_RESET_URL equals the /reset-password row of src/lib/auth/host-policy.ts:45 and openResetPassword opens it with expo-web-browser, the call openMaxbldPage makes: a system browser sheet at a fixed address, not a WebView, so it shares no app session; MaxbldPage and its closed schema list are not touched). Then new M/src/constants/authPage.ts (one class table for the family, full literals, each with its `dark:` twin, as lotMap.ts does; named reason for a new file: reportPage.ts holds the report-* strings but is pinned by the report, wall and opening goldens and touched by cards 9 and 480, so the few strings needed are copied here, not imported), sign-in.tsx, GoogleSignInButton.tsx, supabaseErrors.ts:15 (the mock's Wrong email or password. Try again or reset your password.; its pins at useAuth.test.ts:472 and signIn.behaviour.test.tsx:66 move with it) and :21 (the mock's Use at least 6 characters., so the client check and the server error read alike; no test pins the old sentence), maxbldHelp.ts, Spec 93 sections 4 and 5, maestro/auth.yaml.
5. Create account, Confirm, sheet parts. Red: new M/__tests__/signUp.behaviour.test.tsx; the lock. Condition (regression#1): Confirm password is removed only in the same commit set that adds Forgot password opening the web reset page; if commit 4 has not landed, commit 5 keeps Confirm password; Spec 93 section 5 (:471) gets a dated note with the reason. A second press while busy does not call signUp twice (a red case). The link back to Log in keeps the literal 44 px class inline. The sheet and the confirm copy are reworded to Log in together (AccountLinkingSheet.tsx:61, Spec 93 :337, confirm.tsx:77); Sign up with your phone (sign-up.tsx:388, the gated phone path) is left as it is. The Check your email state takes the mock's Resend link, Back to log in and the 13/18 Not there? line with Use a different email; Link expired keeps its Back to log in button. Then sign-up.tsx, confirm.tsx, AccountLinkingSheet, PhoneInputField, OtpInputField, maestro/sign-up.yaml.
6. Google and Apple on Create account (RR-0582: built, not optional). Red first: provider-error and second-tap cases on both pages, a case that a Google tap with an existing email opens the linking sheet on Create account too, and the two source locks repointed. Then one new hook M/src/hooks/useProviderSignIn.ts (named reason: two pages cannot share the handlers any other way; the smallest form that keeps Spec 93 section 3.2) that owns linkingNewMethod, pendingIdentity, linkingExpectedEmail, the sheet ref, linkPendingIdentity, the linking branch of handleAuthError and the in-flight mutex (the Apple and Google flags plus the page's own busy flag, passed in); sign-in.tsx and sign-up.tsx both mount AccountLinkingSheet from it. useAuth.test.ts:623-631 (Apple with a nonce, Google without, a source lock) and spec99.mandates.lint.test.ts:448-474 (the apple and google track cases) are repointed to the hook file with their regexes verbatim; the email and phone cases keep reading sign-in.tsx. The hook and spec99.mandates.lint.test.ts join the Files line.
Handlers, test ids and call order do not change in 4 and 5. BLD uses text-report-wordmark (#b45309, tailwind.config.js:60, already on the board: the mock's --amber-wm), so the BLD colour is not a departure; the focus ring and the caret use report-amber-ink (#9a4a07, the mock's --amber-t). Layout, from the mock: top-aligned on the left axis (the present centring at sign-in.tsx:468 goes), 16 side padding, 24 gap, 48 at the top below the safe-area inset (added to the inset; stated on the index), scrolling when the keyboard is open. Values the first draft left out: primary button shadow 0 1px 2px at .12 and 0 6px 16px amber at .2 (login.html:127), second buttons 0 1px 2px at .06 (:128), disabled button on report-stage with a report-line border and soft text (:135), the Forgot password row pulled up 8 px with a 44 px link (:169), 8 above the footer (:172), the title at -.01em (:72), the busy button at 0.85 opacity. Departures from these are only the rows of section 9B.

## 4. Proof by pictures (before the operator looks)
- Mock side: SP/shots/login.png, login-states.png, create-account.png, create-account-states.png exist at 390 px (made by SP/render.mjs).
- Built side: nothing in the repo captures a phone screen. The Mac has iOS simulators (`xcrun simctl list`: iPhone 17e, 17, Air, 18 Pro; all shut down) and M/package.json:8 `expo run:ios`. The lane builds from its worktree and captures with `xcrun simctl io booted screenshot`, a system tool; nothing is added to the repo (RR-0581 precedent). The lane uses the iPhone 17e and reads the width from the first shot (1170 px at 3x is 390 pt, the mock's width); if it differs it picks another device or writes the width on the index. Recipe: a fresh worktree, npx expo prebuild --platform ios --clean as Spec 98 :128 says, the two EXPO_PUBLIC addresses on the command line for the test stack (http://Bretts-Mac-Mini.local:55321 and :3101; no env file is opened), a simulator build (no signing); the Link expired frame needs no backend; a build is called built with no local patch only with the sha256 list before and after that Spec 98 :128 asks for. No web render exists: react-native-web is not a dependency.
- Pairs, each built screen beside its frame, saved under ~/Buildo-scratch/lanes-20261130/mcweb-479/pictures/ with one index page: Log in; Log in with a wrong password; Create account; password too short; Check your email; Link expired (`xcrun simctl openurl booted "maxbld://confirm?code=bad"`); the shelf on Lookup beside search.html; the launch colour (first frame of `simctl io booted recordVideo`); the status bar, the keyboard, the Log in page and the shelf with the simulator set to dark appearance (the keyboard and the native Apple button must stay light). Every typed address on a shot is test@example.invalid, and the behaviour tests render the three pages inside a 375 px wide View.
- Not capturable by hand: the busy button and ErrorBoundary. Proven by the behaviour test and the lock, and said so on the index.
- Pass rule (RR-0581): every pair is compared value by value to the mock (size, colour, position, text, weight, spacing) and the index lists each value with its result; a difference that is not a row of section 9B marked yes by the operator fails the lane, and the lane does not call the card ready until the orchestrator has seen the index of pairs. The busy, focus and disabled looks are asserted value by value in the behaviour tests and said so on the index. Before declaring green the lane writes the 5 to 10 item PASS or FAIL self-check of the engineering standards (section 11), with its sibling set: sign-up, confirm, GoogleSignInButton and AccountLinkingSheet share the dark-token root cause.

## 5. Readers and pins of what moves (RR-0570)
ON: surface-conformance.logic.test.ts :751, :756; appIcon.test.ts :48-52; signIn.behaviour.test.tsx; useAuth.test.ts (pins "Incorrect email or password."); maxbldHelp.test.ts :38-42; M/app/_layout.tsx; the two Maestro flows (auth.yaml:18 and :36 Sign in with Google become Continue with Google; auth.yaml:19 Continue with Email is a dead step today (the text is gone, sign-in.tsx:4), so :19-27 are repointed to the page's own ids email-input, password-input and email-submit; sign-up.yaml:47-49 taps signup-confirm-input at :48 (the file has 56 lines, so the cite :84 was wrong) and goes with Confirm password, keeping sign-up-link, signup-header and signup-submit; the wait for MaxBLD at auth.yaml:15 must still find the lockup, so the lockup is one Text with nested spans); parcel-tool/_layout.tsx (the import and the .screen read, repointed to shelf.ts); mobile/__tests__/spec99.mandates.lint.test.ts (commit 6); Spec 93 :204-293; Spec 117 :222, :260, :282; the queue file.
OFF, run and must stay green unedited: phoneGate.coverage.test.ts:23-24, confirmEmail.test.ts:180, spec99.mandates.lint.test.ts:448-474 (its email and phone cases stay on sign-in.tsx; the apple and google cases move with commit 6, ON then); schemas, authGate, routerTelemetry, routerHygiene.lint, accountDeletion.coverage, offline, notificationHandler.behaviour (scan the root layout); nativeProjectConfig.test.ts:20-24; maxbldAppGate.behaviour.test.tsx:54; daylightSearchPages.golden.test.ts (:8 comment left, since two of its four named tables stay); mcfront-proof.infra.test.ts:55-56; surface-validate.logic.test.ts:147-149 and .infra:26 (stubs); surface-registry.infra.test.ts; static-page.logic.test.ts T8 :287-291 (reads only MAXBLD_HELP_URL); emit-mobile-theme.mjs (run); surface-conformance.logic.test.ts C-11m (its --check run is the drift guard: it compares the committed global.css and theme.rnr.generated.js with a fresh build); nav-tab-switch.logic.test.ts (reads the router.push line of parcel-tool/_layout.tsx, which does not move).
OFF by the overlap rules: M/tailwind.config.js, reportScreens.golden (pin), PageTableBinding.tsx, static-page.json and its schema, lotMap.ts, static-page.logic.test.ts, the F10 descriptors, census/mobile-product.json, 127-surface-registry.md, every generated slice.
Shared by ordering only, never reworded, append at the end: .cursor/MCFRONTEND-QUEUE.md (its line 5 "Next free id" is one line all three cards change; the later fold keeps the highest), Spec 117 dated notes. src/tests/surfaces/surface-conformance.logic.test.ts is also under task-474's directory entry src/tests/surfaces/; its hunks at :252-572 are disjoint from :727-757 here, so the fold order does not matter.

## 6. Files line
Files: scripts/analysis/bylaw-validation/coa-expected/prereg-MF-103-1.json, docs/reports/panels/MF-103.json, .cursor/MCFRONTEND-QUEUE.md, backlog/tasks/task-479 - McWeb-and-McApp-card-10-the-landings-three-owed-details-the-red-Delete-account-link-and-the-remaining-phone-pages-in-Daylight.md, docs/specs/00-architecture/117_maxbld_brand.md, docs/specs/03-mobile/93_mobile_auth.md, scripts/surfaces/_schema/mobile-theme.json, src/tests/surfaces/surface-conformance.logic.test.ts, mobile/global.css, mobile/theme.rnr.generated.js, mobile/app.json, mobile/app/_layout.tsx, mobile/app/(auth)/sign-in.tsx, mobile/app/(auth)/sign-up.tsx, mobile/app/(auth)/confirm.tsx, mobile/src/components/auth/GoogleSignInButton.tsx, mobile/src/components/auth/AccountLinkingSheet.tsx, mobile/src/components/auth/PhoneInputField.tsx, mobile/src/components/auth/OtpInputField.tsx, mobile/src/components/ErrorBoundary.tsx, mobile/src/components/parcel/ParcelShelf.tsx, mobile/src/constants/authPage.ts, mobile/src/lib/supabaseErrors.ts, mobile/src/lib/maxbldHelp.ts, mobile/__tests__/daylightApp.test.ts, mobile/__tests__/signIn.behaviour.test.tsx, mobile/__tests__/signUp.behaviour.test.tsx, mobile/__tests__/parcelShelf.behaviour.test.tsx, mobile/__tests__/appIcon.test.ts, mobile/__tests__/useAuth.test.ts, mobile/__tests__/maxbldHelp.test.ts, mobile/maestro/auth.yaml, mobile/maestro/sign-up.yaml, mobile/src/constants/shelf.ts, mobile/app/(app)/parcel-tool/_layout.tsx, mobile/src/hooks/useProviderSignIn.ts, mobile/__tests__/spec99.mandates.lint.test.ts, mobile/__tests__/errorBoundary.behaviour.test.tsx, docs/specs/03-mobile/90_mobile_engineering_protocol.md, docs/reports/generated/rule-lists-by-kind.md

## 7. Queue row and MF id
Needed: two paths are under the frontend globs. The board's next free id reads MF-102 (.cursor/MCFRONTEND-QUEUE.md:5), claimed by task-480 (~/Buildo-scratch/ids/MF-102 exists), so this lane claims MF-103 today in ~/Buildo-scratch/ids. Commit 0 carries the row, prereg-MF-103-1 and the panel record. The held half (Opening, splash image, icon) later runs under the same row with prereg-MF-103-2, the pattern card 9 uses (MF-100-1, -2).

## 8. The icon still (planned, not built here)
One scratch page, ~/Buildo-scratch/mcfrontend/app-icon-v1/icon-still.html, rendered to icon-still.png by the method SP/render.mjs uses. Nothing in the repo. Sources: the house from landing-v11/src.html:417 (viewBox 28, path `M7 20V12l7-5 7 5v8`, stroke `#b45309`, width 2, round joins; the `rect` in the same svg is the border he does not want, shown once as variant B for his eye); the wordmark from src.html:90-91 with `--wm:#b45309` (:67), Inter 800, -0.03em, ink `#1d1b18`; ground `#f4f1eb`. Shown at 1024, then at 60, 40 and 29 pt under the iOS mask and the Android circle. After his yes, the later half replaces mobile/assets/icon.png, adaptive-icon.png, favicon.png and adds the splash image.

## 9. Open questions for the operator
Round 1: the answers below are applied and replace the recommendations where they differ. Record search (MORNING-DECISIONS.md read from RR-0575 to RR-0595): Q1 and Q2 are ruled by RR-0582, the box of Q3 by RR-0586 item 5 and RR-0594 ("sounds good!": the box is on create account and one server check runs wherever a signed-in person enters MaxBLD), RR-0588 put the box on the sign-in page, Q6 is task-476's card text; no ruling was found for the font, the wording of the unticked line or the rows of section 9B, so those three stay with the operator, each with the built default stated.
1. "Forgot password?" is on the mock; the phone has no reset flow. RULED (RR-0582), built: draw it and open maxbld.ca/reset-password (a public web route, src/lib/auth/host-policy.ts:45) in the existing in-app browser sheet. Cost: one key in maxbldHelp.ts, one test case. B is ruled out (the page is then not whole), and Confirm password goes only with this row (step 5).
2. Create account as drawn differs in behaviour from what is built: Full name added, Confirm password removed (Show replaces it), Google and Apple below the form. RULED (RR-0582), built as step 6: build all. Google and Apple need the two handlers moved from sign-in.tsx to one shared hook; that edits source locks useAuth.test.ts:623-631 and spec99.mandates.lint.test.ts:448-474 (both join the Files line). About one more day, as commit 6. B is ruled out by RR-0582.
3. Terms box (RR-0594). The MaxBLD phone has no terms step today. A (recommended): draw the box as the mock does; Create account refuses when the box is unticked with the line Tick the box to continue. (the web's own words, scripts/surfaces/platform_shared/F16/surfaces/web_login.content.json:55; the mock draws no such line, so the wording is carried to the operator with this default), 14/20 in report-no under the box. Nothing is written by the phone: confirmations are ON, so signUp returns no session (sign-up.tsx:114-118), and the one call that exists, PATCH /api/user-profile with tos_accepted_at (terms.tsx:80-83), needs a session. The recording is owed by name to card 9's server check (task-474, RR-0594), so a person who ticks on the phone may be shown the lone box once on first entry, and the box's words claim no record. Half a day, no server file. B: also send the tick with sign-up so card 9's server check can record it. Needs card 9's server to read it: not in this lane.
4. Census line cites into the auth pages go stale. RULED by the no shared file rule: A, refresh them in the later half, after 474 and 480 fold; the later half also fixes the dark_mode hardcoded fields and button texts there (39 rows in census/mobile-product.json), not only the cites. B: now, which puts census/mobile-product.json, four descriptors and the generated registry on the line and ends "no shared files".
5. Fonts. The mock is Inter; the phone loads no font. Built now, carried to the operator: the system face, departure D1 of section 9B. B: embed Inter 600, 700, 800 through expo-font (already in app.json:43): three font files, about half a day, and it changes every MaxBLD screen.
6. Email states. This lane restyles the states that exist (Check your email, Link expired) and takes the mock's words for them. "Confirm your email first", "Email confirmed" and "Send a new link" stay with task-476, named as departures D8 and D9 of section 9B (RR-0582 allows a departure only when a card owns the exact element, and task-476's card text names Confirm your email first and the Resend rules for the phone).
7. Pages with no owner: update-app.html (no minimum-version code under mobile/); the phone ask-for-a-link and set-password pages. These are gaps, not questions (nothing is dark: the frames are not built on the phone): no minimum-version code exists and the phone has no ask-for-a-link or set-password page; each needs server or deep-link work, has no owner, and is listed on the index for the operator. This lane builds none.
8. Not a question (RR-0546: Daylight is no choice). The lead-app screens are not MaxBLD pages (appShell.ts:33-37, RR-0499: they stay in the code, unreachable; APP_PRODUCT is parcel_tool). That includes the root layout reactivation modal and profile retry screen (_layout.tsx:282-337), which read a profile that only the lead app loads (_layout.tsx:99-102). NotificationToast.tsx:123 shows only on a push and MaxBLD sends none before task-270, so it is a named gap owned by task-270. The status bar style follows the product (step 3) so the dark lead screens keep a readable bar.

## 9B. Named departures (RR-0582, RR-0581): one yes or no per row
The mock is built whole. The only differences allowed are these rows, each with the operator's yes or no; any other difference on a picture pair fails the lane. Not a departure: the BLD colour (text-report-wordmark is #b45309). Carried questions: (a) the wording of the unticked terms line (built: Tick the box to continue., the web's string); (b) the font (D1).
D1 Font: the mock is Inter 600, 700, 800; built is the system face, and 800 shows as bold where the face has no 800 (no font file or load gate; Inter is three files and a splash hold and changes every MaxBLD screen).
D2 Shadows: the mock stacks two layers on the primary button and one on the second buttons; built on iOS is one shadow per button at the larger layer's values (or the boxShadow style with the whole list if SDK 58 React Native takes it, checked first), and on Android elevation only, with no coloured glow.
D3 Apple button: the mock draws a white 1 px bordered button; built is Apple's own button (type CONTINUE, style WHITE_OUTLINE, radius 12, height 48, Spec 93 :238), whose mark, font and border are Apple's.
D4 Underline offset: the mock underlines 3 px below (4 on text buttons) in #8a8172; built uses the system offset, with the underline colour only on iOS.
D5 Letter spacing: the mock uses em values; built uses them as points (-0.72 on the 24 px wordmark, 1.68 on the 12 px tagline, -0.22 on the 22 px title), which Android may round.
D6 Focus ring: the mock draws a 2 px outline offset 2; built draws a 2 px border in #9a4a07 on the focused box itself (no outline offset in React Native).
D7 Shelf row: the mock row is 56 px with 24 below; built keeps 82 plus max(24, inset), the shared height of the search and map pages, so the shelf is 26 px taller.
D8 Confirm your email first banner (Log in state 4, login.html:318): not built here; owner task-476, whose card names it and the Resend rules for the phone.
D9 Link expired and Email confirmed: the mock's Send a new link button and the Email confirmed page are not built here; owner task-476. Link expired keeps its Back to log in button.

## 10. Size
Six commits after commit 0 (commit 6 is built, RR-0582). The counts of files are the Files line of section 6 after this fold. Three to four lane days (GUESS, no measured source), including commit 6. No migration, no API route.

## 11. UNVERIFIED
- That a lane worktree can build for the simulator (M/ios is untracked and local; pods and keys were not checked), and that iPhone 17e is 390 pt wide.
- Whether SDK 58 still reads the root `splash.backgroundColor` or wants the splash plugin; the builder reads the SDK 58 docs first. A plugin would be a new item to name.
- Whether `userInterfaceStyle: light` alone darkens the Android status bar icons; the StatusBar line is there for that.
- NativeWind's handling of underline offset and uppercase letter spacing on device; the pictures settle it.
- The terms box rules were read (login.html:114-121: 44 px row, 14/20 in the second grey, 22 px box with ink accent, 12 gap, left aligned, the two links link-styled) but not compared with a built result.
- Whether a dead-export check objects to PARCEL_SEARCH_TOKENS left unread.
- Card 9's rework under RR-0581 to RR-0594 is not on its branch; it may add phone files. MF-103 free at cut time.
- Whether the SDK 58 React Native takes a boxShadow list (D2), and whether Maestro finds a lockup of nested spans as MaxBLD (auth.yaml:15): both are settled on the device.
- No test was run.

### Critical Files for Implementation
- /Users/brettpreston_macmini/Buildo-wt-board/mobile/app/(auth)/sign-in.tsx
- /Users/brettpreston_macmini/Buildo-wt-board/mobile/app/(auth)/sign-up.tsx
- /Users/brettpreston_macmini/Buildo-wt-board/scripts/surfaces/_schema/mobile-theme.json
- /Users/brettpreston_macmini/Buildo-wt-board/mobile/src/constants/shelf.ts (new; parcelSearch.ts is task-480's file)
- /Users/brettpreston_macmini/Buildo-wt-board/src/tests/surfaces/surface-conformance.logic.test.ts

Plan review round 1: 56 folded, 0 task, 0 ruling, 0 wontfix, 2 pile; grounder docs/reports/reviews/task-479/GROUNDER-PLAN.md; triage docs/reports/reviews/task-479/TRIAGE-PLAN.md
plan-compliance-inc-1-2#3 MED folded changes no declarati
plan-compliance-inc-1-2#6 MED folded so the BLD colour is
plan-compliance-mobile-90#1 MED folded the link variant of
plan-compliance-mobile-90#4 MED folded tagline Lot Intellig
plan-compliance-mobile-90#5 MED folded Built now, carried t
plan-compliance-mobile-98#3 MED folded The lane uses the iP
plan-compliance-mobile-98#5 MED folded These are gaps, not
plan-compliance-mobile-99-p2#1 MED folded which read a profile
plan-compliance-ms-1-2#5 MED folded the smallest form th
plan-compliance-plan-protocol#1 MED folded went back to card 9
plan-compliance-plan-protocol#3 MED folded Q1 and Q2 are ruled
plan-compliance-plan-protocol#4 MED folded Three to four lane d
plan-compliance-plan-protocol#5 MED folded written in steps so
plan-compliance-surface-136#3 MED folded changes no declarati
plan-compliance-surface-136#7 MED folded named reason for a n
plan-engineering-eng-all#2 MED folded the behaviour tests
plan-engineering-eng-all#3 MED folded a difference that is
plan-engineering-eng-all#4 MED folded the link variant of
plan-engineering-eng-all#6 MED folded written in steps so
plan-error-paths#1 MED folded tagline Lot Intellig
plan-error-paths#3 MED folded the builder reads th
plan-error-paths#4 MED folded the smallest form th
plan-ux#3 MED folded tagline Lot Intellig
plan-ux#5 MED folded Nothing is written b
integration#1 HIGH folded parcelSearch.ts is o
integration#2 MED folded its hunks at :252-57
integration#3 MED folded the edit to queue li
integration#4 MED folded auth.yaml:19 Continu
integration#5 MED folded tagline Lot Intellig
integration#6 MED folded named reason for a n
regression#1 HIGH folded Confirm password is
regression#2 HIGH folded the smallest form th
regression#3 MED folded the builder reads th
regression#4 MED folded the builder reads th
regression#5 MED folded the builder reads th
regression#6 MED folded Confirm password is
regression#7 MED folded so the client check
reality-check#1 HIGH folded so the BLD colour is
reality-check#2 HIGH folded a difference that is
reality-check#3 HIGH folded The lane uses the iP
reality-check#4 HIGH folded named as departures
reality-check#5 HIGH folded Nothing is written b
reality-check#6 MED folded so the BLD colour is
reality-check#7 MED folded so the BLD colour is
reality-check#8 MED folded Confirm password is
reality-check#9 MED folded A case pins the tota
reality-check#10 MED folded The only differences
reality-check#11 MED folded RULED (RR-0582), bui
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
2026-11-29, operator's phone walk of the SDK 58 build (task-467 device walk; his words: "The SignIn screen isn tusing the MaxBLD - ie. the BLD isnt colours. The tagline Lot Intelligence is replace dby Leas for the trades and it's using a dark background."): part 3 (phone pages in Daylight) names the phone sign-in page with three specifics: the two-tone MaxBLD wordmark (BLD coloured), the tagline Lot Intelligence in place of Leads for the trades, and the light background. Not caused by the Expo upgrade (its diff touches no sign-in file). Open, not yet ruled: the app icon (mobile/assets/icon.png from task-313 draws its own rounded frame, so iOS shows a bubble within a bubble; his words: "There should be no border"): asked whether it joins this card or its own; no answer yet.

2026-11-30, RR-0575 (operator, verbatim): "I want to add the (1) APP SLpash page in Daylight on MaxBLD Small Pages with one addition make the MaxBLD bigger and tighten the spacing with LOT Intelligence (b) UPdate the Sign-In Page to Dalylight mode - App- LOG IN (c) For the app logo for the app screen - I want to use a new icon - the one located beside Lot Intelligence on MaxBLD Lot Inteeligence artifact and landing page with the "MaxBLD" logo beneath the 2 dimensional house - we needed a simplier icon here. Alternatively, we could had these tasks to the DAYLIGHT CONVERSION". Placed on this card, part 3 (orchestrator's placement from his alternative): (a) the app splash page from Small Pages v8 (opening.html) in Daylight, with MaxBLD bigger and tighter to Lot Intelligence; (b) the app sign-in page in Daylight (Small Pages v8 login.html), which also covers the 2026-11-29 note above; (c) a new, simpler app icon: the two-dimensional house that sits beside Lot Intelligence on the artifact and the landing, with the MaxBLD wordmark beneath it, no border. This settles the open icon question in the note above: the icon is on this card.

2026-11-30 (orchestrator, told to the operator the same turn; not a ruling): the plan's first deliverable is one table of every Small Pages v8 frame, web and phone, marked built in Daylight, built but dark, or not built, with the card that owns it; a frame with no owner is brought to the operator as a gap.

2026-11-30 taken on the board at lane launch (lane BL-MCAPP479, worktree /Users/brettpreston_macmini/Buildo-wt-mcapp479, branch wf2/mcapp479), RR-0240

2026-11-30, commit 0 (lane BL-MCAPP479): MF-103 queue row, prereg-MF-103-1 (round 218) and docs/reports/panels/MF-103.json. Rulings the build rests on, verbatim (MD = ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md): RR-0575 (MD:2971) "(b) UPdate the Sign-In Page to Dalylight mode - App- LOG IN"; RR-0581 (MD:3002) "1-3 approved." (item 3: the landing details and the red Delete account link return to task-474; this lane builds the phone half only); RR-0582 (MD:3006) "They should follow or be exactly the same are the MAxBLD Small Pages"; RR-0583 (MD:3010) "MAX BLD logo and tagline line need to be in the same place - modularize the build"; RR-0586 item 3 (MD:3025) "3. Leave it off" (the web only; the phone keeps Apple, login.html:329); RR-0594 (MD:3064) "sounds good!" (the box on create account; recording is the task-474 server check). Cut: Opening page, icon and splash image are the later half (prereg MF-103-2). Spec 126 row A1 reading (orchestrator plan, not a ruling): 126:1057 calls the sign-in pages shared, 126:930 keeps the (auth) screens unconverted, so the redraw changes no declaration or binding.

Measured count (first step of Part 3), dark tokens found by `grep -Eo "zinc-[0-9]+|neutral-[89]00|#0[0-9a-f]{5}|#1[0-9a-f]{5}|bg-black|slate-9[0-9]{2}"` at 7058e77cb, per phone file, with owner:
| file | dark tokens | owner |
| app/(auth)/sign-in.tsx | 24 | task-479 (this lane) |
| app/(auth)/sign-up.tsx | 32 | task-479 |
| app/(auth)/confirm.tsx | 6 | task-479 |
| src/components/auth/AccountLinkingSheet.tsx | 5 | task-479 |
| src/components/auth/PhoneInputField.tsx | 5 | task-479 |
| src/components/auth/GoogleSignInButton.tsx | 3 | task-479 |
| src/components/auth/OtpInputField.tsx | 0 by this scan (grey classes; restyled with the family) | task-479 |
| src/components/ErrorBoundary.tsx | 2 | task-479 |
| src/components/parcel/ParcelShelf.tsx | 0 in file; reads PARCEL_SHELF_HEX (#0e0e10, #27272a) | task-479 (moves to src/constants/shelf.ts) |
| app/_layout.tsx | 10 (reactivation modal, profile retry: lead-app only) | not MaxBLD (RR-0499) |
| app/(app)/parcel-tool/* (8 screens) | 0 | done (task-322 and later) |
| app/(app)/[lead], [flight-job], flight-board, index, map, settings, _layout | 59, 25, 11, 9, 4, 49, 1 | lead app, not MaxBLD (RR-0499) |
| app/(onboarding)/* (7 screens) | 8 to 19 each | lead-app path (getResumePath.ts:81), not MaxBLD |
| src/components/shared/NotificationToast.tsx | 0 by this scan | named gap, owner task-270 |
| scripts/surfaces/_schema/mobile-theme.json, mobile/global.css, app.json splash #09090b | theme roles dark | task-479 |
Not built on the phone, no owner (gaps for the operator, not questions): update-app.html, the ask-for-a-link and set-password pages.

2026-11-30, commit 1 (shelf and the lock): red then green with `npm run test:ci -- --coverage=false <files>` in mobile (the pre-commit related run covers src/ and scripts/ only, .husky/pre-commit:69-72, so it never runs a phone test; the task-467 lane precedent). Red: proof/red-1.out (5 lock cases fail, the behaviour suite cannot load shelf.ts); green: proof/green-1.out (3 suites, 26 tests, with the unedited daylightSearchPages golden). The lane links mobile/node_modules to the SDK 58 install of ~/Buildo-wt-fresh467 (same package-lock as HEAD); the shared ~/Buildo/mobile/node_modules is still SDK 54 and fails typecheck on expo-router/js-tabs.

2026-11-30, commit 2 red attempt: conformance C-11m plants retargeted (report-no source hex; report-field on --secondary 3.62) and the lock theme case added, staged alone with the task file; the pre-commit related run is the red proof (proof/red-2.out).

2026-11-30, commit 2 (theme): red proof/red-2.out (the pre-commit related run: C-11m RED case fails at surface-conformance.logic.test.ts:751, 1 failed | 64 passed); green: mobile-theme.json roles to report-* keys, emit-mobile-theme.mjs --write (18 roles, 8 pairs) and --check ok, the lock 12 passed (proof/green-2-mobile.out); Spec 117 section 7 and Spec 90 Theme Constraint dated notes.

2026-11-30, commit 2 deviation: the Spec 90 Theme Constraint dated note (plan commit 2) is NOT landed. Editing Spec 90 makes docs/reports/generated/rule-lists-by-kind.md stale (rule-lists page check in pre-commit) and regenerating it is refused by check-task-files: "docs/reports/generated/rule-lists-by-kind.md is outside the Files: line of task-479 ... Declare it on the task or move it to its own task." The note text is kept at ~/Buildo-scratch/lanes-20261130/BL-MCAPP479/spec90-with-note.md for the orchestrator (a Files line change on the card).

2026-11-30, commit 3 (native): red proof/red-3.out (5 failed: appIcon splash, ErrorBoundary look, the lock app.json, ErrorBoundary and StatusBar cases); green proof/green-3.out (6 suites, 101 tests, with nativeProjectConfig, notificationHandler.behaviour, routerHygiene.lint unedited); typecheck 0. SDK 58 gate (plan commit 3): read on the lane prebuild, not docs online: iOS SplashScreen.storyboard paints systemBackgroundColor with no colour set, so splash.backgroundColor is inert without the expo-splash-screen plugin; Android userInterfaceStyle needs expo-system-ui (prebuild warning text "Install expo-system-ui in your project to enable this feature."). Both are new packages: OPERATOR question carried, nothing added; app.json values set anyway (iOS UIUserInterfaceStyle Light takes effect; the launch screen becomes the system white).

2026-11-30, commit 4 (Log in page): Spec 126 sections 11b.3 and 11b.7 read first: row A1 (126:1057 area, 11b.7 phone table) calls sign in, sign up and reset shared with Buildo; 11b.7 Ownership says Spec 117 owns the look; no ruling there constrains the redraw (no declaration or binding changes). Red proof/red-4.out (27 failed: the page, the error words, MAXBLD_RESET_URL, the lock); green proof/green-4.out (9 suites, 226 tests, with confirmEmail, spec99.mandates.lint, phoneGate.coverage, maxbldAppGate.behaviour, routerHygiene.lint unedited); the whole phone suite 78 suites, 1183 tests; typecheck 0 (web and phone). Built from Small Pages v8 login.html measured at 390 px (lane tool pictures/mock-login-rects.txt). Choices: (1) the plan's text-report-wordmark key is on wf2/mcweb474 (8be0a902a), not on this base, and mobile/tailwind.config.js is not on the Files line, so BLD takes AUTH_HEX.wordmark #b45309 as a style colour (its twin; swap to the class when 474 folds); (2) React Native 0.88 takes the boxShadow list, so the two shadow layers of the primary button and the --sh-1 list of the second buttons are built whole: departure D2 is not used; (3) the mock draws Continue with Google as words only, so the G logo leaves GoogleSignInButton (Google branding guideline carried to the operator); (4) the password clears after a failed log in and the email stays (mock note A23); the old pin that kept the password is changed with that reason; (5) the error line moves under the password box (login.html:302), so the order pin reads email, password, error, Log in, Google; (6) no dark: twins in authPage.ts: the parts are plain React Native views, no vendored variant class.

2026-11-30, commit 5 (Create account, Confirm, sheet parts): red proof/red-5.out (20 failed: the page, Check your email, Confirm, the lock for five files, the Log in link label); green proof/green-5.out (7 suites, 143 tests, with confirmEmail, phoneGate.coverage, useAuth, spec99.mandates.lint unedited); the whole phone suite 79 suites, 1202 tests; typecheck 0. Confirm password removed in the same commit set as Forgot password (commit 4 landed first, regression#1), Spec 93 dated note before Testing Gates gives the reason. Choices: the full name is sent as signUp options.data.full_name (auth metadata; no reader yet; the user_profiles.full_name write stays the mock's open item); Creating account… while busy (the family rule of Log in's Logging in…, the mock draws no busy Create account); the mock's dashed field underline on the typed address is reviewer notation (FE-05) and is not drawn; Link expired takes the mock's words Ask for a new link. with Back to log in as the mock's text button (Send a new link is D9, task-476); the sign-up phone sheet's error lines now show only in phone mode (they rendered a second copy of every form error inside the hidden sheet). Google and Apple on Create account are commit 6.

2026-11-30, commit 5b (picture pair fix): the Create account pair showed the terms box at 2 px #8a8172 radius 4 where the mock's 390 shot draws the native checkbox at 1 px #767676 radius 2 (measured on create-account.png). Fixed to the mock; red proof/red-5b.out, green proof/green-5b.out.

2026-11-30 (orchestrator answer to session 1, relayed in the session 2 brief): docs/reports/generated/rule-lists-by-kind.md joins both Files lines. Editing Spec 90 (its Theme Constraint dated note, plan commit 2) makes that generated page stale, and the pre-commit rule-lists page check needs it regenerated by its own generator in the same commit (session 1 refusal: check-task-files "docs/reports/generated/rule-lists-by-kind.md is outside the Files: line of task-479"). No product code.

2026-11-30, the Spec 90 Theme Constraint dated note (plan commit 2, deferred by the session 1 refusal) lands now with docs/reports/generated/rule-lists-by-kind.md regenerated by scripts/analysis/rule-lists.mjs page --write.
<!-- SECTION:NOTES:END -->
