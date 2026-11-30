---
id: TASK-479
title: >-
  McWeb and McApp card 10: the landing's three owed details, the red Delete
  account link, and the remaining phone pages in Daylight
status: LATER
assignee: []
created_date: '2026-11-29T16:50:00Z'
updated_date: '2026-11-30T16:16:00Z'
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

Plan: PLAN-479-phone-now (2026-11-30): the part of this card that starts today (phone Log in, Create account, Confirm, shared auth parts, shelf, theme, native colours); the Opening page, icon and splash image are the later half under the same queue row. Plan review owed before any lane.

Files: scripts/analysis/bylaw-validation/coa-expected/prereg-MF-103-1.json, docs/reports/panels/MF-103.json, .cursor/MCFRONTEND-QUEUE.md, backlog/tasks/task-479 - McWeb-and-McApp-card-10-the-landings-three-owed-details-the-red-Delete-account-link-and-the-remaining-phone-pages-in-Daylight.md, docs/specs/00-architecture/117_maxbld_brand.md, docs/specs/03-mobile/93_mobile_auth.md, scripts/surfaces/_schema/mobile-theme.json, src/tests/surfaces/surface-conformance.logic.test.ts, mobile/global.css, mobile/theme.rnr.generated.js, mobile/app.json, mobile/app/_layout.tsx, mobile/app/(auth)/sign-in.tsx, mobile/app/(auth)/sign-up.tsx, mobile/app/(auth)/confirm.tsx, mobile/src/components/auth/GoogleSignInButton.tsx, mobile/src/components/auth/AccountLinkingSheet.tsx, mobile/src/components/auth/PhoneInputField.tsx, mobile/src/components/auth/OtpInputField.tsx, mobile/src/components/ErrorBoundary.tsx, mobile/src/components/parcel/ParcelShelf.tsx, mobile/src/constants/parcelSearch.ts, mobile/src/constants/authPage.ts, mobile/src/lib/supabaseErrors.ts, mobile/src/lib/maxbldHelp.ts, mobile/__tests__/daylightApp.test.ts, mobile/__tests__/signIn.behaviour.test.tsx, mobile/__tests__/signUp.behaviour.test.tsx, mobile/__tests__/parcelShelf.behaviour.test.tsx, mobile/__tests__/appIcon.test.ts, mobile/__tests__/useAuth.test.ts, mobile/__tests__/maxbldHelp.test.ts, mobile/maestro/auth.yaml, mobile/maestro/sign-up.yaml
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

One lane: the phone Log in, Create account and Confirm pages and the four shared auth parts drawn to Small Pages v8 login.html and create-account.html; the bottom shelf, default library theme, status bar, ErrorBoundary, native splash colour and `userInterfaceStyle` in Daylight. Not here: the Opening page, the icon artwork, the splash image, all web parts, update-app and reset-password pages.

**Rule lists.** `node scripts/analysis/rule-lists.mjs resolve --type build --letter 1-2 --files "<the line in section 6>"`, executed: eng-all, mobile-90, mobile-98, mobile-99, surface-136, plan-protocol, inc-1-2, ms-1-2. Exempt: none. Unmatched: none.

## 2. Premises (file:line)
SP = ~/Buildo-scratch/mcfrontend/small-pages-v8. M = mobile.

Dark today:
- M/app/(auth)/sign-in.tsx:466 `bg-zinc-950`; :474 one-tone "MaxBLD"; :475 "Leads for the trades."; :483-506 unlabelled grey boxes; :512 and :520 "Sign in"; :527 error `text-red-400 text-xs` centred; :533-535 "or"; :540 "Sign in with Google"; :542-547 Apple `SIGN_IN`, `WHITE`, radius 16, 52 high, already behind `Platform.OS === 'ios'` (:541); :579 "Don't have an account? Sign up".
- M/app/(auth)/sign-up.tsx:227, :231, :284-314 (Email, Password, Confirm password; no Full name, no Show, no hint, no terms box, no Google or Apple), :372-373 sheet hexes; confirm.tsx:53, :66, :71-86.
- GoogleSignInButton.tsx:40, :49; AccountLinkingSheet.tsx:49-81; PhoneInputField.tsx:46-55; OtpInputField.tsx:41-54; ErrorBoundary.tsx:51, :52, :62.
- Shelf: M/src/constants/parcelSearch.ts:217-226; ParcelShelf.tsx:44 and :58 also read `PARCEL_SEARCH_HEX.primary`; :30 Compass icon, filled when active; :59 label 11 px.
- Theme: scripts/surfaces/_schema/mobile-theme.json:4-21, M/global.css:8-25. M/app.json:9 `automatic`, :10-13 splash `#09090b`. No StatusBar code anywhere under M/app or M/src; expo-status-bar is already a dependency (M/package.json:43).

The mock (login.html unless said): tokens :47-48; screen padding 24/16/32, 48 on top, 24 gap (:62-63); lockup left, 4 gap (:84), "Max" ink + "BLD" 800 24/28 at -0.03em (:85), tagline 600 12/16, 0.14em, capitals, `#4d4841` (:86); h1 700 22/28 (:72); label 600 14/20 `#4d4841` (:107); box 48 high, radius 12, 1 px `#8a8172`, white, 12/16 padding, 16/24 (:108); placeholder `#655f55` (:109), texts "you@example.com", "Password" (:266-267); bad box border `#b3261e` (:110); error 14/20 `#b3261e`, left (:81); Show 600 14/20 in a 44 slot (:134); links ink 600, underline offset 3, underline `#8a8172` (:141); main button amber, ink text, 700 16/24, 48 high, radius 12 (:126-127); busy 0.85 opacity and "Logging in…" (:132, :287); "or" 13/18 `#655f55` between 1 px `#e9e3d8` lines, 12 gap (:170-171); second buttons white, 1 px `#d9d0c1`, 12 gap (:128, :138); "New to MaxBLD?" 14/20 with "Create account" link, 44 (:167-168); footer 13/18, Terms of Service, Privacy Policy, Help & Support, 16 gap, 44 high, "© MaxBLD" (:172-174, :273). Create account: create-account.html:264-274 (title, lead, Full name "Your name or team", hint "At least 6 characters." :79, terms box :269, "Already have an account? Log in"); state 2 :286 "Use at least 6 characters."; state 3 :297-299; state 5 :318-319. Shelf: opening.html:100-103, icons search.html:270 (search glass, bookmark, person, outline, 1.75 stroke).

Rulings. RR-0575 (b): sign-in in Daylight: this lane. RR-0575 (a) splash page and (c) icon: held (sections 8, 9). RR-0586 item 3: no Apple on the web. Confirmed from the mock: "Continue with Apple on iPhone only" (login.html:329), so the phone keeps Apple, iOS only, as sign-in.tsx:541 already does. Apple's own button stays (Spec 93 :238): type `CONTINUE`, style `WHITE_OUTLINE`, radius 12, height 48; Spec 93 :243-250 chose `WHITE` for dark. RR-0594: see question 3. The brief's premise does not hold for MaxBLD: the phone's terms step is M/app/(onboarding)/terms.tsx:80-83, reached only through the lead-app path (M/src/lib/onboarding/getResumePath.ts:81), which this build never reaches (PLAN-v1 section 0). The mock draws the box on the app's Create account (create-account.html:269, note :323).

Three checks the brief asked for:
1. **Who reads the two tables.** `PARCEL_SHELF_HEX`: only ParcelShelf.tsx:26, :44, :84, :86 and M/app/(app)/parcel-tool/_layout.tsx:37, :54. `PARCEL_SEARCH_TOKENS`: only mobile-theme.json:4, :20, :21. No test imports either (daylightSearchPages.golden.test.ts:8 is a comment). Task-480's plans, seats and FILES-LINE.txt name neither table, nor PARCEL_SEARCH_HEX, mobile-theme.json, global.css or the generated theme (grep count 0 in all eight files). Safe. Plan: rewrite the shelf table only (keys screen, shelf, border, inactive, plus new active and marker); do NOT delete PARCEL_SEARCH_TOKENS. The theme stops reading it, it is left with no reader, and its deletion goes to the later half after 480 folds.
2. **Restamping.** scripts/surfaces/emit-mobile-surfaces.mjs:110-111 stamps each slice with the hash of that surface's own config, content and page rows. Another slice is not restamped. This lane changes none of those inputs and does not run that emitter.
3. **Census cites.** No test compares a cited line number to the code (read: src/tests/surface-registry.infra.test.ts, surface-conformance.logic.test.ts, surface-validate.mjs). But surface-registry.infra.test.ts:277 holds each descriptor file equal to its census row, and :113 holds docs/reports/generated/127-surface-registry.md byte-equal to the census (17 sign-in.tsx cites there). So fixing one cite means editing the descriptor, census/mobile-product.json (shared with 474 and 480) and the generated registry (474's). The lane leaves all three alone; cites go stale by line number only (question 4).

Found beyond PLAN-v1:
- The theme emitter reads any quoted six-digit key of M/tailwind.config.js (emit-mobile-theme.mjs:100), so roles can point at existing `report-*` keys. Config untouched, pin of 35 untouched. All proposed hexes round-trip (computed).
- `--ring` on paper fails too (amber 1.91 against 3), not only the text pair. Proposed map, 18 roles kept (conformance :727-732 pins 18): background report-page; the five foregrounds report-ink; card, popover report-card; primary report-amber; primary-foreground report-count-ink (8.00); ring report-field (3.41); secondary, muted, accent report-tile; muted-foreground report-soft (5.61, 6.32 on card); destructive report-no (5.80); border report-line; input report-field. The pair "primary on background as text" is removed with a dated note.
- src/tests/surfaces/surface-conformance.logic.test.ts:751 plants on `'red-alert'` and :756-757 pins `3.08`; both go stale (text-muted on report-tile is 4.56, no longer a failure). Retarget to `report-no` and to report-field on secondary (3.62). On the Files line. Card 9's hunks in that file are at :252-572: disjoint.
- That file and mobile-theme.json sit under the frontend globs (mcbylaws/protected-paths.json `frontend`), so the lane needs an MF id.

## 3. Commits in order (tests red first, real hooks)
0. Queue row MF-103, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-103-1.json, docs/reports/panels/MF-103.json, dated note on the task file quoting RR-0575, RR-0586 item 3, RR-0594 and the cut.
1. Shelf and the lock. Red: new M/__tests__/daylightApp.test.ts (no zinc, red-NNN, amber-NNN, bg-feed class or dark hex in the three auth pages, four auth parts, ErrorBoundary, ParcelShelf, the shelf table, app.json, mobile-theme.json; planted cases; named exemptions PARCEL_SEARCH_TOKENS, PARCEL_SEARCH_HEX, NotificationToast, lead-app files); new M/__tests__/parcelShelf.behaviour.test.tsx (white 94 percent, top line `#e9e3d8`, inactive `#655f55`, active ink, 2 px amber marker, 12/16 600, outline icons, height still 82, labels and test ids unchanged). Then the shelf table and ParcelShelf.tsx (lucide Search for Compass, no fill).
2. Theme. Red: conformance :751, :756; lock's theme case. Then mobile-theme.json, `emit-mobile-theme.mjs --write` (global.css, theme.rnr.generated.js), Spec 117 section 7 note.
3. Native. Red: M/__tests__/appIcon.test.ts:48-52 (splash colour `#f4f1eb`, still no image); lock's app.json case. Then app.json (`light`, splash colour), one `<StatusBar style="dark" />` in M/app/_layout.tsx, ErrorBoundary classes.
4. Log in page. Red: M/__tests__/signIn.behaviour.test.tsx (two-tone lockup, tagline, title, labels, placeholders, Show, "Log in", "Logging in…", bad border and left error, "Continue with Google", Apple type and style on iOS and absent on Android, footer links call openMaxbldPage, "© MaxBLD"; :147 and :159 class pins kept; its Apple mock at :27 gains the two names), M/__tests__/useAuth.test.ts (error wording), M/__tests__/maxbldHelp.test.ts (question 1). Then new M/src/constants/authPage.ts (one class table for the family, full literals, each with its `dark:` twin, as lotMap.ts does), sign-in.tsx, GoogleSignInButton.tsx, supabaseErrors.ts:15 and :21, maxbldHelp.ts, Spec 93 sections 4 and 5, maestro/auth.yaml.
5. Create account, Confirm, sheet parts. Red: new M/__tests__/signUp.behaviour.test.tsx; the lock. Then sign-up.tsx, confirm.tsx, AccountLinkingSheet, PhoneInputField, OtpInputField, maestro/sign-up.yaml.
6. Only on question 2 A: Google and Apple on Create account.
Handlers, test ids and call order do not change in 4 and 5. BLD uses `text-report-amber-ink` (tailwind.config.js:53, `#9a4a07`); the mock is `#b45309`. The swap to `report-wordmark` is one line in authPage.ts after card 9 folds, named in the Spec 117 note.

## 4. Proof by pictures (before the operator looks)
- Mock side: SP/shots/login.png, login-states.png, create-account.png, create-account-states.png exist at 390 px (made by SP/render.mjs).
- Built side: nothing in the repo captures a phone screen. The Mac has iOS simulators (`xcrun simctl list`: iPhone 17e, 17, Air, 18 Pro; all shut down) and M/package.json:8 `expo run:ios`. The lane builds from its worktree and captures with `xcrun simctl io booted screenshot`, a system tool; nothing is added to the repo (RR-0581 precedent). No web render exists: react-native-web is not a dependency.
- Pairs, each built screen beside its frame, saved under ~/Buildo-scratch/lanes-20261130/mcweb-479/pictures/ with one index page: Log in; Log in with a wrong password; Create account; password too short; Check your email; Link expired (`xcrun simctl openurl booted "maxbld://confirm?code=bad"`); the shelf on Lookup beside search.html; the launch colour (first frame of `simctl io booted recordVideo`); the status bar with the simulator set to dark appearance.
- Not capturable by hand: the busy button and ErrorBoundary. Proven by the behaviour test and the lock, and said so on the index.
- The lane lists every remaining difference under each pair; none is left unsaid (Inter against the system face is one, question 5).

## 5. Readers and pins of what moves (RR-0570)
ON: surface-conformance.logic.test.ts :751, :756; appIcon.test.ts :48-52; signIn.behaviour.test.tsx; useAuth.test.ts (pins "Incorrect email or password."); maxbldHelp.test.ts :38-42; M/app/_layout.tsx; the two Maestro flows (auth.yaml:18, :36 "Sign in with Google"; sign-up.yaml:84 `signup-confirm-input`); Spec 93 :204-293; Spec 117 :222, :260, :282; the queue file.
OFF, run and must stay green unedited: phoneGate.coverage.test.ts:23-24, confirmEmail.test.ts:180, spec99.mandates.lint.test.ts:448-474 (source scans of the auth pages); schemas, authGate, routerTelemetry, routerHygiene.lint, accountDeletion.coverage, offline, notificationHandler.behaviour (scan the root layout); nativeProjectConfig.test.ts:20-24; maxbldAppGate.behaviour.test.tsx:54; daylightSearchPages.golden.test.ts (:8 comment left, since two of its four named tables stay); mcfront-proof.infra.test.ts:55-56; surface-validate.logic.test.ts:147-149 and .infra:26 (stubs); surface-registry.infra.test.ts; static-page.logic.test.ts T8 :287-291 (reads only MAXBLD_HELP_URL); parcel-tool/_layout.tsx (reads `.screen`; the value changes, the file does not); emit-mobile-theme.mjs (run).
OFF by the overlap rules: M/tailwind.config.js, reportScreens.golden (pin), PageTableBinding.tsx, static-page.json and its schema, lotMap.ts, static-page.logic.test.ts, the F10 descriptors, census/mobile-product.json, 127-surface-registry.md, every generated slice.
Shared by ordering only, never reworded, append at the end: .cursor/MCFRONTEND-QUEUE.md (its line 5 "Next free id" is one line all three cards change; the later fold keeps the highest), Spec 117 dated notes.

## 6. Files line
Files: scripts/analysis/bylaw-validation/coa-expected/prereg-MF-103-1.json, docs/reports/panels/MF-103.json, .cursor/MCFRONTEND-QUEUE.md, backlog/tasks/task-479 - McWeb-and-McApp-card-10-the-landings-three-owed-details-the-red-Delete-account-link-and-the-remaining-phone-pages-in-Daylight.md, docs/specs/00-architecture/117_maxbld_brand.md, docs/specs/03-mobile/93_mobile_auth.md, scripts/surfaces/_schema/mobile-theme.json, src/tests/surfaces/surface-conformance.logic.test.ts, mobile/global.css, mobile/theme.rnr.generated.js, mobile/app.json, mobile/app/_layout.tsx, mobile/app/(auth)/sign-in.tsx, mobile/app/(auth)/sign-up.tsx, mobile/app/(auth)/confirm.tsx, mobile/src/components/auth/GoogleSignInButton.tsx, mobile/src/components/auth/AccountLinkingSheet.tsx, mobile/src/components/auth/PhoneInputField.tsx, mobile/src/components/auth/OtpInputField.tsx, mobile/src/components/ErrorBoundary.tsx, mobile/src/components/parcel/ParcelShelf.tsx, mobile/src/constants/parcelSearch.ts, mobile/src/constants/authPage.ts, mobile/src/lib/supabaseErrors.ts, mobile/src/lib/maxbldHelp.ts, mobile/__tests__/daylightApp.test.ts, mobile/__tests__/signIn.behaviour.test.tsx, mobile/__tests__/signUp.behaviour.test.tsx, mobile/__tests__/parcelShelf.behaviour.test.tsx, mobile/__tests__/appIcon.test.ts, mobile/__tests__/useAuth.test.ts, mobile/__tests__/maxbldHelp.test.ts, mobile/maestro/auth.yaml, mobile/maestro/sign-up.yaml

## 7. Queue row and MF id
Needed: two paths are under the frontend globs. The board's next free id reads MF-102 (.cursor/MCFRONTEND-QUEUE.md:5), claimed by task-480 (~/Buildo-scratch/ids/MF-102 exists), so this lane claims MF-103 today in ~/Buildo-scratch/ids. Commit 0 carries the row, prereg-MF-103-1 and the panel record. The held half (Opening, splash image, icon) later runs under the same row with prereg-MF-103-2, the pattern card 9 uses (MF-100-1, -2).

## 8. The icon still (planned, not built here)
One scratch page, ~/Buildo-scratch/mcfrontend/app-icon-v1/icon-still.html, rendered to icon-still.png by the method SP/render.mjs uses. Nothing in the repo. Sources: the house from landing-v11/src.html:417 (viewBox 28, path `M7 20V12l7-5 7 5v8`, stroke `#b45309`, width 2, round joins; the `rect` in the same svg is the border he does not want, shown once as variant B for his eye); the wordmark from src.html:90-91 with `--wm:#b45309` (:67), Inter 800, -0.03em, ink `#1d1b18`; ground `#f4f1eb`. Shown at 1024, then at 60, 40 and 29 pt under the iOS mask and the Android circle. After his yes, the later half replaces mobile/assets/icon.png, adaptive-icon.png, favicon.png and adds the splash image.

## 9. Open questions for the operator
1. "Forgot password?" is on the mock; the phone has no reset flow. A (recommended): draw it and open maxbld.ca/reset-password (a public web route, src/lib/auth/host-policy.ts:45) in the existing in-app sheet. Cost: one key in maxbldHelp.ts, one test case. B: leave it off until the phone reset pages have an owner; the page is then not whole.
2. Create account as drawn differs in behaviour from what is built: Full name added, Confirm password removed (Show replaces it), Google and Apple below the form. A (recommended, "whole"): build all. Google and Apple need the two handlers moved from sign-in.tsx to one shared hook; that edits source locks useAuth.test.ts:623-631 and spec99.mandates.lint.test.ts:448-474 (both join the Files line). About one more day, as commit 6. B: all but the two provider buttons, recorded as a named departure.
3. Terms box (RR-0594). The MaxBLD phone has no terms step today. A (recommended): draw the box as the mock does; Create account refuses with the mock's error when unticked; nothing is written by the phone, and a phone-made account meets RR-0594's lone box on first web entry. Half a day, no server file. B: also send the tick with sign-up so card 9's server check can record it. Needs card 9's server to read it: not in this lane.
4. Census line cites into the auth pages go stale. A (recommended): refresh them in the later half, after 474 and 480 fold. B: now, which puts census/mobile-product.json, four descriptors and the generated registry on the line and ends "no shared files".
5. Fonts. The mock is Inter; the phone loads no font. A (recommended): system face now, named on the picture index. B: embed Inter 600, 700, 800 through expo-font (already in app.json:43): three font files, about half a day, and it changes every MaxBLD screen.
6. Email states. This lane restyles the states that exist (Check your email, Link expired) and takes the mock's words for them. "Confirm your email first", "Email confirmed" and "Send a new link" stay with task-476. Confirm.
7. Pages with no owner: update-app.html (no minimum-version code under mobile/); the phone ask-for-a-link and set-password pages. Recommend one card for update-app and adding the phone reset pages to task-476. Each needs server or deep-link work.
8. Left dark on purpose: NotificationToast.tsx:123 (MaxBLD sends no push before task-270) and the lead-app files. Confirm.

## 10. Size
Five commits after commit 0 (six with 2 A). 14 code and config files, 2 generated, 7 test files (3 new), 2 specs, 2 Maestro flows. Two to three lane days, plus one for 2 A. No migration, no API route.

## 11. UNVERIFIED
- That a lane worktree can build for the simulator (M/ios is untracked and local; pods and keys were not checked), and that iPhone 17e is 390 pt wide.
- Whether SDK 58 still reads the root `splash.backgroundColor` or wants the splash plugin; the builder reads the SDK 58 docs first. A plugin would be a new item to name.
- Whether `userInterfaceStyle: light` alone darkens the Android status bar icons; the StatusBar line is there for that.
- NativeWind's handling of underline offset and uppercase letter spacing on device; the pictures settle it.
- The `.sw` (terms box) rules in create-account.html were not read line by line.
- Whether a dead-export check objects to PARCEL_SEARCH_TOKENS left unread.
- Card 9's rework under RR-0581 to RR-0594 is not on its branch; it may add phone files. MF-103 free at cut time.
- No test was run.

### Critical Files for Implementation
- /Users/brettpreston_macmini/Buildo-wt-board/mobile/app/(auth)/sign-in.tsx
- /Users/brettpreston_macmini/Buildo-wt-board/mobile/app/(auth)/sign-up.tsx
- /Users/brettpreston_macmini/Buildo-wt-board/scripts/surfaces/_schema/mobile-theme.json
- /Users/brettpreston_macmini/Buildo-wt-board/mobile/src/constants/parcelSearch.ts
- /Users/brettpreston_macmini/Buildo-wt-board/src/tests/surfaces/surface-conformance.logic.test.ts
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
2026-11-29, operator's phone walk of the SDK 58 build (task-467 device walk; his words: "The SignIn screen isn tusing the MaxBLD - ie. the BLD isnt colours. The tagline Lot Intelligence is replace dby Leas for the trades and it's using a dark background."): part 3 (phone pages in Daylight) names the phone sign-in page with three specifics: the two-tone MaxBLD wordmark (BLD coloured), the tagline Lot Intelligence in place of Leads for the trades, and the light background. Not caused by the Expo upgrade (its diff touches no sign-in file). Open, not yet ruled: the app icon (mobile/assets/icon.png from task-313 draws its own rounded frame, so iOS shows a bubble within a bubble; his words: "There should be no border"): asked whether it joins this card or its own; no answer yet.

2026-11-30, RR-0575 (operator, verbatim): "I want to add the (1) APP SLpash page in Daylight on MaxBLD Small Pages with one addition make the MaxBLD bigger and tighten the spacing with LOT Intelligence (b) UPdate the Sign-In Page to Dalylight mode - App- LOG IN (c) For the app logo for the app screen - I want to use a new icon - the one located beside Lot Intelligence on MaxBLD Lot Inteeligence artifact and landing page with the "MaxBLD" logo beneath the 2 dimensional house - we needed a simplier icon here. Alternatively, we could had these tasks to the DAYLIGHT CONVERSION". Placed on this card, part 3 (orchestrator's placement from his alternative): (a) the app splash page from Small Pages v8 (opening.html) in Daylight, with MaxBLD bigger and tighter to Lot Intelligence; (b) the app sign-in page in Daylight (Small Pages v8 login.html), which also covers the 2026-11-29 note above; (c) a new, simpler app icon: the two-dimensional house that sits beside Lot Intelligence on the artifact and the landing, with the MaxBLD wordmark beneath it, no border. This settles the open icon question in the note above: the icon is on this card.

2026-11-30 (orchestrator, told to the operator the same turn; not a ruling): the plan's first deliverable is one table of every Small Pages v8 frame, web and phone, marked built in Daylight, built but dark, or not built, with the card that owns it; a frame with no owner is brought to the operator as a gap.
<!-- SECTION:NOTES:END -->
