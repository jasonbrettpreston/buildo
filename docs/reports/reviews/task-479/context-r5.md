# Review context for task-479 (no plan id) written 2026-11-30 by backlog-brief.mjs (round 5)

## Task
task-479 McWeb and McApp card 10: the landing's three owed details, the red Delete account link, and the remaining phone pages in Daylight
status: RUNNING · milestone: m-2 · assignee: @lane-BL-MCAPP479 · labels: McWeb, McApp

## Description
Follow-up to McWeb card 9 (task-474), by operator ruling RR-0567 (2026-11-29, MORNING-DECISIONS.md), verbatim: "follo-up card approved for card 9, 2. same follow up card - add it 3 3. add this to the follow card as well 4. yes add it - approved". One larger card (RR-0544), three parts, nothing more.

Part 1, the landing matches the approved landing-v11 artifact (~/Buildo-scratch/mcfrontend/landing-v11/src.html) in the three details card 9 recorded as owed (grounder Cairn-Ground-O474 finding g474#1, lane departure D14): (a) the sample frame bar with the house mark and "Sample report" (src.html:138, :429-435); (b) the trial box drawn apart from the other plans: the 2 px amber ring, the deeper shadow and the filled amber "Start free trial" button (src.html:316, :521-523); (c) the landing footer: the full-width band on the band colour, the Max BLD wordmark and the Pricing link beside Terms, Privacy and Help (src.html:331-336, :536-546). Each needs a named part or an exception to the one-footer pin; the plan names each and its reason (build with existing components; a new one needs a named reason and a ruling).

Part 2, the Account page's Delete account link is the red text link the Small Pages v8 mock draws (account.html:130, :282; card 9 departure D22): one danger link class key.

Part 3, the phone: every remaining MaxBLD phone page in Daylight (RR-0545, RR-0546: every MaxBLD web or app page is Daylight; a dark page is a gap). First step: a measured count of which phone pages and tokens are still dark (the search pages were done in task-322). Starting design: Small Pages v8 Daylight.

No plan yet: the planner writes it and it goes through plan review before any lane. Files line: set by the plan.

Plan: PLAN-479-phone-now (2026-11-30): the part of this card that starts today (phone Log in, Create account, Confirm, shared auth parts, shelf, theme, native colours); the Opening page, icon and splash image are the later half under the same queue row. Plan review owed before any lane.

Files: scripts/analysis/bylaw-validation/coa-expected/prereg-MF-103-1.json, docs/reports/panels/MF-103.json, .cursor/MCFRONTEND-QUEUE.md, backlog/tasks/task-479 - McWeb-and-McApp-card-10-the-landings-three-owed-details-the-red-Delete-account-link-and-the-remaining-phone-pages-in-Daylight.md, docs/specs/00-architecture/117_maxbld_brand.md, docs/specs/03-mobile/93_mobile_auth.md, scripts/surfaces/_schema/mobile-theme.json, src/tests/surfaces/surface-conformance.logic.test.ts, mobile/global.css, mobile/theme.rnr.generated.js, mobile/app.json, mobile/app/_layout.tsx, mobile/app/(auth)/sign-in.tsx, mobile/app/(auth)/sign-up.tsx, mobile/app/(auth)/confirm.tsx, mobile/src/components/auth/GoogleSignInButton.tsx, mobile/src/components/auth/AccountLinkingSheet.tsx, mobile/src/components/auth/PhoneInputField.tsx, mobile/src/components/auth/OtpInputField.tsx, mobile/src/components/ErrorBoundary.tsx, mobile/src/components/parcel/ParcelShelf.tsx, mobile/src/constants/authPage.ts, mobile/src/lib/supabaseErrors.ts, mobile/src/lib/maxbldHelp.ts, mobile/__tests__/daylightApp.test.ts, mobile/__tests__/signIn.behaviour.test.tsx, mobile/__tests__/signUp.behaviour.test.tsx, mobile/__tests__/parcelShelf.behaviour.test.tsx, mobile/__tests__/appIcon.test.ts, mobile/__tests__/useAuth.test.ts, mobile/__tests__/maxbldHelp.test.ts, mobile/maestro/auth.yaml, mobile/maestro/sign-up.yaml, mobile/src/constants/shelf.ts, mobile/app/(app)/parcel-tool/_layout.tsx, mobile/src/hooks/useProviderSignIn.ts, mobile/__tests__/spec99.mandates.lint.test.ts, mobile/__tests__/errorBoundary.behaviour.test.tsx, docs/specs/03-mobile/90_mobile_engineering_protocol.md, docs/reports/generated/rule-lists-by-kind.md, mobile/package.json, mobile/package-lock.json, src/tests/surfaces/nav-by-route.logic.test.ts

## Acceptance criteria

## Implementation Plan
PLAN-479-phone-now, task-479 (the part of card 10 that can start today). Read-only; nothing written. Commands run: greps, git log/diff reads, the rule-list resolver, and two node one-liners calling the theme emitter's own toHsl and contrastRatio (no file written).

#### 1. Tip and what the lane does
Tip read: efcb90a45 on wf2/board (SDK 58 folded: mobile/package.json:31). Card 9 read at wf2/mcweb474 7d0b0555a. Task-480 read from its task file and ~/Buildo-scratch/lanes-20261130/mcapp-480/ (PLAN-v2, FILES-LINE.txt).

One lane: the phone Log in, Create account and Confirm pages and the four shared auth parts drawn to Small Pages v8 login.html and create-account.html; the bottom shelf, default library theme, status bar, ErrorBoundary, native splash colour and `userInterfaceStyle` in Daylight. Not here: the Opening page, the icon artwork, the splash image (the later plan under the same queue row, prereg MF-103-2), all web parts, update-app and reset-password pages. Parts 1 and 2 of the card (the landing's three details, the red Delete account link) went back to card 9 (task-474) by RR-0581 item 3, so this plan builds Part 3's phone half only. Rulings applied: RR-0582 (pages exactly as Small Pages v8: what the mock draws is built, and the only differences allowed are the rows of section 9B), RR-0583 (the wordmark and tagline sit in the same place on all three pages, drawn from one set of classes), RR-0586 item 3 (no Apple is the web only; the phone keeps Apple).

**Rule lists.** `node scripts/analysis/rule-lists.mjs resolve --type build --letter 1-2 --files "<the line in section 6>"`, executed: eng-all, mobile-90, mobile-98, mobile-99, surface-136, plan-protocol, inc-1-2, ms-1-2. Exempt: none. Unmatched: none.

#### 2. Premises (file:line)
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

#### 3. Commits in order (tests red first, real hooks)
0. Queue row MF-103, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-103-1.json, docs/reports/panels/MF-103.json, dated note on the task file quoting RR-0575, RR-0581 item 3, RR-0582, RR-0583, RR-0586 item 3, RR-0594 and the cut, the count table and the Spec 126 row A1 reading; the edit to queue line 5 is the id bump only (the highest id wins), and every Spec 117 note is a dated block at the end of section 7. Before commit 4 the lane reads Spec 126 sections 11b.3 and 11b.7 and quotes any ruling that constrains the redraw.
1. Shelf and the lock. Red: new M/__tests__/daylightApp.test.ts, written in steps so every commit is green when it lands: commit 1 holds the shelf cases only (no zinc, red-NNN, amber-NNN, bg-feed class or dark hex in ParcelShelf.tsx and shelf.ts, which may import neither PARCEL_SHELF_HEX nor PARCEL_SEARCH_HEX; planted cases), and each later commit adds its own file's case (the theme in 2, app.json and ErrorBoundary in 3, the auth pages and parts in 4 and 5); named exemptions PARCEL_SEARCH_TOKENS and the tables left in parcelSearch.ts (not scanned, not edited), NotificationToast.tsx (a named gap, owner task-270) and the lead-app files (not MaxBLD pages, RR-0499); new M/__tests__/parcelShelf.behaviour.test.tsx (white 94 percent, top line `#e9e3d8`, inactive `#655f55`, active ink, 2 px amber marker, 12/16 600, outline icons, height still 82, labels and test ids unchanged). A case pins the total shelf (82 plus max(24, inset), so SEARCH_BOTTOM_PADDING and LOT_MAP_BOTTOM_PADDING do not move). Then shelf.ts and ParcelShelf.tsx (lucide Search for Compass, no fill, strokeWidth 1.75; tab labels 12/16 600 in the soft grey; side padding 8; gap 2; the 2 px marker sits at top 0 from 30 percent to 30 percent of the tab with radius 0 0 2 2; the mock's 56 px row is departure D7).
2. Theme. Red: conformance :751, :756; lock's theme case. Then mobile-theme.json, `emit-mobile-theme.mjs --write` (global.css, theme.rnr.generated.js), Spec 117 section 7 note, which says the link variant of button.tsx:73 (text-primary) must always carry its own text class, because the pair of primary on background is removed (amber on paper is 1.91 and a primary-on-card pair would be 2.14 against 3, so no pair replaces it). A dated note on Spec 90 at its Theme Constraint (line 19) quotes RR-0546 (the phone is Daylight only, userInterfaceStyle light, the dark: twins stay inert as in lotMap.ts); Spec 90 joins the Files line. Reason for a scripts/ file on a frontend card: scripts/surfaces/** is a frontend glob (mcbylaws/protected-paths.json), the theme source, not pipeline data (engineering standards 10.2).
3. Native. Red: M/__tests__/appIcon.test.ts:48-52 (splash colour `#f4f1eb`, still no image); lock's app.json case. Then app.json (`light`, splash colour), one `<StatusBar style="dark" />` in M/app/_layout.tsx with its style read from the product (dark for parcel_tool, light for lead_gen, from the APP_PRODUCT import already at _layout.tsx:31), ErrorBoundary classes with a new case file M/__tests__/errorBoundary.behaviour.test.tsx (a child throws, Something went wrong shows, Try again resets). The Spec 117 note says it supersedes section 5 (:197, a placeholder splash colour) and the task-313 M7 reason (no light flash while sign-in was dark), and that the bare paper colour is interim until RR-0575 (a). Gate before this commit: the builder reads the SDK 58 docs for userInterfaceStyle, the splash colour and the Android status bar, and if expo-system-ui or the splash plugin is needed it stops and asks the operator (a new package is his).
   Dated note 2026-11-30 (RR-0605 item 2, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3109, operator, verbatim: "2. Add", to adding expo-splash-screen and expo-system-ui): the SDK 58 gate of this step found both packages missing (iOS paints the launch screen the system colour, Android cannot apply userInterfaceStyle); both are now added at the versions SDK 58 pins (expo/bundledNativeModules.json: expo-splash-screen ~58.0.15, expo-system-ui ~58.0.7). The paper colour moves from the root splash key (read by nothing in SDK 58) to the expo-splash-screen plugin entry with no image; expo-system-ui needs no entry (prebuild applies it once installed). mobile/package.json and mobile/package-lock.json join both Files lines.
4. Log in page. Red: M/__tests__/signIn.behaviour.test.tsx (two-tone lockup (Max in ink, BLD in text-report-wordmark, the same on all three pages and in the same place, RR-0583), tagline Lot Intelligence in capitals (the test fails on Leads for the trades), title, labels, placeholders, Show, the link line New to MaxBLD? with a Create account link (the label pins at signIn.behaviour.test.tsx:146 and :157 change to Create account and Log in; the 44 px class pins at :147 and :159 stay, so those two Pressables keep the literal class inline and do not take it from authPage.ts), Forgot password? opening the reset page, a second press while busy does not call signInWithPassword again, "Log in", "Logging in…", bad border and left error, "Continue with Google", Apple type and style on iOS and absent on Android, footer links call openMaxbldPage, "© MaxBLD"; :147 and :159 class pins kept; its Apple mock at :27 gains the two names), M/__tests__/useAuth.test.ts (error wording), M/__tests__/maxbldHelp.test.ts (Forgot password, RR-0582: a new MAXBLD_RESET_URL equals the /reset-password row of src/lib/auth/host-policy.ts:45 and openResetPassword opens it with expo-web-browser, the call openMaxbldPage makes: a system browser sheet at a fixed address, not a WebView, so it shares no app session; MaxbldPage and its closed schema list are not touched). Then new M/src/constants/authPage.ts (one class table for the family, full literals, each with its `dark:` twin, as lotMap.ts does; named reason for a new file: reportPage.ts holds the report-* strings but is pinned by the report, wall and opening goldens and touched by cards 9 and 480, so the few strings needed are copied here, not imported), sign-in.tsx, GoogleSignInButton.tsx, supabaseErrors.ts:15 (the mock's Wrong email or password. Try again or reset your password.; its pins at useAuth.test.ts:472 and signIn.behaviour.test.tsx:66 move with it) and :21 (the mock's Use at least 6 characters., so the client check and the server error read alike; no test pins the old sentence), maxbldHelp.ts, Spec 93 sections 4 and 5, maestro/auth.yaml.
5. Create account, Confirm, sheet parts. Red: new M/__tests__/signUp.behaviour.test.tsx; the lock. Condition (regression#1): Confirm password is removed only in the same commit set that adds Forgot password opening the web reset page; if commit 4 has not landed, commit 5 keeps Confirm password; Spec 93 section 5 (:471) gets a dated note with the reason. A second press while busy does not call signUp twice (a red case). The link back to Log in keeps the literal 44 px class inline. The sheet and the confirm copy are reworded to Log in together (AccountLinkingSheet.tsx:61, Spec 93 :337, confirm.tsx:77); Sign up with your phone (sign-up.tsx:388, the gated phone path) is left as it is. The Check your email state takes the mock's Resend link, Back to log in and the 13/18 Not there? line with Use a different email; Link expired keeps its Back to log in button. Then sign-up.tsx, confirm.tsx, AccountLinkingSheet, PhoneInputField, OtpInputField, maestro/sign-up.yaml.
6. Google and Apple on Create account (RR-0582: built, not optional). Red first: provider-error and second-tap cases on both pages, a case that a Google tap with an existing email opens the linking sheet on Create account too, and the two source locks repointed. Then one new hook M/src/hooks/useProviderSignIn.ts (named reason: two pages cannot share the handlers any other way; the smallest form that keeps Spec 93 section 3.2) that owns linkingNewMethod, pendingIdentity, linkingExpectedEmail, the sheet ref, linkPendingIdentity, the linking branch of handleAuthError and the in-flight mutex (the Apple and Google flags plus the page's own busy flag, passed in); sign-in.tsx and sign-up.tsx both mount AccountLinkingSheet from it. useAuth.test.ts:623-631 (Apple with a nonce, Google without, a source lock) and spec99.mandates.lint.test.ts:448-474 (the apple and google track cases) are repointed to the hook file with their regexes verbatim; the email and phone cases keep reading sign-in.tsx. The hook and spec99.mandates.lint.test.ts join the Files line.
Handlers, test ids and call order do not change in 4 and 5. BLD uses text-report-wordmark (#b45309, tailwind.config.js:60, already on the board: the mock's --amber-wm), so the BLD colour is not a departure; the focus ring and the caret use report-amber-ink (#9a4a07, the mock's --amber-t). Layout, from the mock: top-aligned on the left axis (the present centring at sign-in.tsx:468 goes), 16 side padding, 24 gap, 48 at the top below the safe-area inset (added to the inset; stated on the index), scrolling when the keyboard is open. Values the first draft left out: primary button shadow 0 1px 2px at .12 and 0 6px 16px amber at .2 (login.html:127), second buttons 0 1px 2px at .06 (:128), disabled button on report-stage with a report-line border and soft text (:135), the Forgot password row pulled up 8 px with a 44 px link (:169), 8 above the footer (:172), the title at -.01em (:72), the busy button at 0.85 opacity. Departures from these are only the rows of section 9B.

#### 4. Proof by pictures (before the operator looks)
- Mock side: SP/shots/login.png, login-states.png, create-account.png, create-account-states.png exist at 390 px (made by SP/render.mjs).
- Built side: nothing in the repo captures a phone screen. The Mac has iOS simulators (`xcrun simctl list`: iPhone 17e, 17, Air, 18 Pro; all shut down) and M/package.json:8 `expo run:ios`. The lane builds from its worktree and captures with `xcrun simctl io booted screenshot`, a system tool; nothing is added to the repo (RR-0581 precedent). The lane uses the iPhone 17e and reads the width from the first shot (1170 px at 3x is 390 pt, the mock's width); if it differs it picks another device or writes the width on the index. Recipe: a fresh worktree, npx expo prebuild --platform ios --clean as Spec 98 :128 says, the two EXPO_PUBLIC addresses on the command line for the test stack (http://Bretts-Mac-Mini.local:55321 and :3101; no env file is opened), a simulator build (no signing); the Link expired frame needs no backend; a build is called built with no local patch only with the sha256 list before and after that Spec 98 :128 asks for. No web render exists: react-native-web is not a dependency.
- Pairs, each built screen beside its frame, saved under ~/Buildo-scratch/lanes-20261130/mcweb-479/pictures/ with one index page: Log in; Log in with a wrong password; Create account; password too short; Check your email; Link expired (`xcrun simctl openurl booted "maxbld://confirm?code=bad"`); the shelf on Lookup beside search.html; the launch colour (first frame of `simctl io booted recordVideo`); the status bar, the keyboard, the Log in page and the shelf with the simulator set to dark appearance (the keyboard and the native Apple button must stay light). Every typed address on a shot is test@example.invalid, and the behaviour tests render the three pages inside a 375 px wide View.
- Not capturable by hand: the busy button and ErrorBoundary. Proven by the behaviour test and the lock, and said so on the index.
- Pass rule (RR-0581): every pair is compared value by value to the mock (size, colour, position, text, weight, spacing) and the index lists each value with its result; a difference that is not a row of section 9B marked yes by the operator fails the lane, and the lane does not call the card ready until the orchestrator has seen the index of pairs. The busy, focus and disabled looks are asserted value by value in the behaviour tests and said so on the index. Before declaring green the lane writes the 5 to 10 item PASS or FAIL self-check of the engineering standards (section 11), with its sibling set: sign-up, confirm, GoogleSignInButton and AccountLinkingSheet share the dark-token root cause.

#### 5. Readers and pins of what moves (RR-0570)
ON: surface-conformance.logic.test.ts :751, :756; appIcon.test.ts :48-52; signIn.behaviour.test.tsx; useAuth.test.ts (pins "Incorrect email or password."); maxbldHelp.test.ts :38-42; M/app/_layout.tsx; the two Maestro flows (auth.yaml:18 and :36 Sign in with Google become Continue with Google; auth.yaml:19 Continue with Email is a dead step today (the text is gone, sign-in.tsx:4), so :19-27 are repointed to the page's own ids email-input, password-input and email-submit; sign-up.yaml:47-49 taps signup-confirm-input at :48 (the file has 56 lines, so the cite :84 was wrong) and goes with Confirm password, keeping sign-up-link, signup-header and signup-submit; the wait for MaxBLD at auth.yaml:15 must still find the lockup, so the lockup is one Text with nested spans); parcel-tool/_layout.tsx (the import and the .screen read, repointed to shelf.ts); mobile/__tests__/spec99.mandates.lint.test.ts (commit 6); Spec 93 :204-293; Spec 117 :222, :260, :282; the queue file.
OFF, run and must stay green unedited: phoneGate.coverage.test.ts:23-24, confirmEmail.test.ts:180, spec99.mandates.lint.test.ts:448-474 (its email and phone cases stay on sign-in.tsx; the apple and google cases move with commit 6, ON then); schemas, authGate, routerTelemetry, routerHygiene.lint, accountDeletion.coverage, offline, notificationHandler.behaviour (scan the root layout); nativeProjectConfig.test.ts:20-24; maxbldAppGate.behaviour.test.tsx:54; daylightSearchPages.golden.test.ts (:8 comment left, since two of its four named tables stay); mcfront-proof.infra.test.ts:55-56; surface-validate.logic.test.ts:147-149 and .infra:26 (stubs); surface-registry.infra.test.ts; static-page.logic.test.ts T8 :287-291 (reads only MAXBLD_HELP_URL); emit-mobile-theme.mjs (run); surface-conformance.logic.test.ts C-11m (its --check run is the drift guard: it compares the committed global.css and theme.rnr.generated.js with a fresh build); nav-tab-switch.logic.test.ts (reads the router.push line of parcel-tool/_layout.tsx, which does not move).
OFF by the overlap rules: M/tailwind.config.js, reportScreens.golden (pin), PageTableBinding.tsx, static-page.json and its schema, lotMap.ts, static-page.logic.test.ts, the F10 descriptors, census/mobile-product.json, 127-surface-registry.md, every generated slice.
Shared by ordering only, never reworded, append at the end: .cursor/MCFRONTEND-QUEUE.md (its line 5 "Next free id" is one line all three cards change; the later fold keeps the highest), Spec 117 dated notes. src/tests/surfaces/surface-conformance.logic.test.ts is also under task-474's directory entry src/tests/surfaces/; its hunks at :252-572 are disjoint from :727-757 here, so the fold order does not matter.

#### 6. Files line
Files: scripts/analysis/bylaw-validation/coa-expected/prereg-MF-103-1.json, docs/reports/panels/MF-103.json, .cursor/MCFRONTEND-QUEUE.md, backlog/tasks/task-479 - McWeb-and-McApp-card-10-the-landings-three-owed-details-the-red-Delete-account-link-and-the-remaining-phone-pages-in-Daylight.md, docs/specs/00-architecture/117_maxbld_brand.md, docs/specs/03-mobile/93_mobile_auth.md, scripts/surfaces/_schema/mobile-theme.json, src/tests/surfaces/surface-conformance.logic.test.ts, mobile/global.css, mobile/theme.rnr.generated.js, mobile/app.json, mobile/app/_layout.tsx, mobile/app/(auth)/sign-in.tsx, mobile/app/(auth)/sign-up.tsx, mobile/app/(auth)/confirm.tsx, mobile/src/components/auth/GoogleSignInButton.tsx, mobile/src/components/auth/AccountLinkingSheet.tsx, mobile/src/components/auth/PhoneInputField.tsx, mobile/src/components/auth/OtpInputField.tsx, mobile/src/components/ErrorBoundary.tsx, mobile/src/components/parcel/ParcelShelf.tsx, mobile/src/constants/authPage.ts, mobile/src/lib/supabaseErrors.ts, mobile/src/lib/maxbldHelp.ts, mobile/__tests__/daylightApp.test.ts, mobile/__tests__/signIn.behaviour.test.tsx, mobile/__tests__/signUp.behaviour.test.tsx, mobile/__tests__/parcelShelf.behaviour.test.tsx, mobile/__tests__/appIcon.test.ts, mobile/__tests__/useAuth.test.ts, mobile/__tests__/maxbldHelp.test.ts, mobile/maestro/auth.yaml, mobile/maestro/sign-up.yaml, mobile/src/constants/shelf.ts, mobile/app/(app)/parcel-tool/_layout.tsx, mobile/src/hooks/useProviderSignIn.ts, mobile/__tests__/spec99.mandates.lint.test.ts, mobile/__tests__/errorBoundary.behaviour.test.tsx, docs/specs/03-mobile/90_mobile_engineering_protocol.md, docs/reports/generated/rule-lists-by-kind.md, mobile/package.json, mobile/package-lock.json, src/tests/surfaces/nav-by-route.logic.test.ts
Dated note 2026-11-30 (session 5, fix after the close; push station run efc75e012-20261130-135912 suite.log:3621-3680, FAILED): src/tests/surfaces/nav-by-route.logic.test.ts joins both Files lines. The NAV lock (Spec 136 fe.36) reads Create account and found what this card added: the two terms links (Text with onPress and no role, NAV-2) and the error-line setter of the submit (NAV-1); the links get the link role in the page and the lock's allow-list and its task-271 case name the error line.

#### 7. Queue row and MF id
Needed: two paths are under the frontend globs. The board's next free id reads MF-102 (.cursor/MCFRONTEND-QUEUE.md:5), claimed by task-480 (~/Buildo-scratch/ids/MF-102 exists), so this lane claims MF-103 today in ~/Buildo-scratch/ids. Commit 0 carries the row, prereg-MF-103-1 and the panel record. The held half (Opening, splash image, icon) later runs under the same row with prereg-MF-103-2, the pattern card 9 uses (MF-100-1, -2).

#### 8. The icon still (planned, not built here)
One scratch page, ~/Buildo-scratch/mcfrontend/app-icon-v1/icon-still.html, rendered to icon-still.png by the method SP/render.mjs uses. Nothing in the repo. Sources: the house from landing-v11/src.html:417 (viewBox 28, path `M7 20V12l7-5 7 5v8`, stroke `#b45309`, width 2, round joins; the `rect` in the same svg is the border he does not want, shown once as variant B for his eye); the wordmark from src.html:90-91 with `--wm:#b45309` (:67), Inter 800, -0.03em, ink `#1d1b18`; ground `#f4f1eb`. Shown at 1024, then at 60, 40 and 29 pt under the iOS mask and the Android circle. After his yes, the later half replaces mobile/assets/icon.png, adaptive-icon.png, favicon.png and adds the splash image.

#### 9. Open questions for the operator
Round 1: the answers below are applied and replace the recommendations where they differ. Record search (MORNING-DECISIONS.md read from RR-0575 to RR-0595): Q1 and Q2 are ruled by RR-0582, the box of Q3 by RR-0586 item 5 and RR-0594 ("sounds good!": the box is on create account and one server check runs wherever a signed-in person enters MaxBLD), RR-0588 put the box on the sign-in page, Q6 is task-476's card text; no ruling was found for the font, the wording of the unticked line or the rows of section 9B, so those three stay with the operator, each with the built default stated.
1. "Forgot password?" is on the mock; the phone has no reset flow. RULED (RR-0582), built: draw it and open maxbld.ca/reset-password (a public web route, src/lib/auth/host-policy.ts:45) in the existing in-app browser sheet. Cost: one key in maxbldHelp.ts, one test case. B is ruled out (the page is then not whole), and Confirm password goes only with this row (step 5).
2. Create account as drawn differs in behaviour from what is built: Full name added, Confirm password removed (Show replaces it), Google and Apple below the form. RULED (RR-0582), built as step 6: build all. Google and Apple need the two handlers moved from sign-in.tsx to one shared hook; that edits source locks useAuth.test.ts:623-631 and spec99.mandates.lint.test.ts:448-474 (both join the Files line). About one more day, as commit 6. B is ruled out by RR-0582.
3. Terms box (RR-0594). The MaxBLD phone has no terms step today. A (recommended): draw the box as the mock does; Create account refuses when the box is unticked with the line Tick the box to continue. (the web's own words, scripts/surfaces/platform_shared/F16/surfaces/web_login.content.json:55; the mock draws no such line, so the wording is carried to the operator with this default), 14/20 in report-no under the box. Nothing is written by the phone: confirmations are ON, so signUp returns no session (sign-up.tsx:114-118), and the one call that exists, PATCH /api/user-profile with tos_accepted_at (terms.tsx:80-83), needs a session. The recording is owed by name to card 9's server check (task-474, RR-0594), so a person who ticks on the phone may be shown the lone box once on first entry, and the box's words claim no record. Half a day, no server file. B: also send the tick with sign-up so card 9's server check can record it. Needs card 9's server to read it: not in this lane.
4. Census line cites into the auth pages go stale. RULED by the no shared file rule: A, refresh them in the later half, after 474 and 480 fold; the later half also fixes the dark_mode hardcoded fields and button texts there (39 rows in census/mobile-product.json), not only the cites. B: now, which puts census/mobile-product.json, four descriptors and the generated registry on the line and ends "no shared files".
5. Fonts. The mock is Inter; the phone loads no font. Built now, carried to the operator: the system face, departure D1 of section 9B. B: embed Inter 600, 700, 800 through expo-font (already in app.json:43): three font files, about half a day, and it changes every MaxBLD screen.
6. Email states. This lane restyles the states that exist (Check your email, Link expired) and takes the mock's words for them. "Confirm your email first", "Email confirmed" and "Send a new link" stay with task-476, named as departures D8 and D9 of section 9B (RR-0582 allows a departure only when a card owns the exact element, and task-476's card text names Confirm your email first and the Resend rules for the phone).
7. Pages with no owner: update-app.html (no minimum-version code under mobile/); the phone ask-for-a-link and set-password pages. These are gaps, not questions (nothing is dark: the frames are not built on the phone): no minimum-version code exists and the phone has no ask-for-a-link or set-password page; each needs server or deep-link work, has no owner, and is listed on the index for the operator. This lane builds none.
8. Not a question (RR-0546: Daylight is no choice). The lead-app screens are not MaxBLD pages (appShell.ts:33-37, RR-0499: they stay in the code, unreachable; APP_PRODUCT is parcel_tool). That includes the root layout reactivation modal and profile retry screen (_layout.tsx:282-337), which read a profile that only the lead app loads (_layout.tsx:99-102). NotificationToast.tsx:123 shows only on a push and MaxBLD sends none before task-270, so it is a named gap owned by task-270. The status bar style follows the product (step 3) so the dark lead screens keep a readable bar.

#### 9B. Named departures (RR-0582, RR-0581): one yes or no per row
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

#### 10. Size
Six commits after commit 0 (commit 6 is built, RR-0582). The counts of files are the Files line of section 6 after this fold. Three to four lane days (GUESS, no measured source), including commit 6. No migration, no API route.

#### 11. UNVERIFIED
- That a lane worktree can build for the simulator (M/ios is untracked and local; pods and keys were not checked), and that iPhone 17e is 390 pt wide.
- Whether SDK 58 still reads the root `splash.backgroundColor` or wants the splash plugin; the builder reads the SDK 58 docs first. A plugin would be a new item to name.
- Whether `userInterfaceStyle: light` alone darkens the Android status bar icons; the StatusBar line is there for that.
- NativeWind's handling of underline offset and uppercase letter spacing on device; the pictures settle it.
- The terms box rules were read (login.html:114-121: 44 px row, 14/20 in the second grey, 22 px box with ink accent, 12 gap, left aligned, the two links link-styled) but not compared with a built result.
- Whether a dead-export check objects to PARCEL_SEARCH_TOKENS left unread.
- Card 9's rework under RR-0581 to RR-0594 is not on its branch; it may add phone files. MF-103 free at cut time.
- Whether the SDK 58 React Native takes a boxShadow list (D2), and whether Maestro finds a lockup of nested spans as MaxBLD (auth.yaml:15): both are settled on the device.
- No test was run.

#### Critical Files for Implementation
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

## Implementation Notes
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

2026-11-30, commit 6 (Google and Apple on Create account, RR-0582): red proof/red-6.out (10 failed: seven Create account cases (or, Google, Apple, the linking sheet, the provider error, the second tap, one guard with Create account), the two source locks repointed to the hook, and the Log in page's use of the hook; the Log in provider cases passed on the old code and guard the move); green proof/green-6.out (8 suites, 162 tests, with phoneGate.coverage, confirmEmail, daylightApp, jwtClaims unedited); the whole phone set 79 suites, 1216 tests; phone typecheck 0. New mobile/src/hooks/useProviderSignIn.ts holds the Apple and Google handlers, linkingNewMethod, pendingIdentity, linkingExpectedEmail, the sheet ref, linkPendingIdentity, handleAuthError with its linking branch, GoogleSignin.configure and the in-flight guard (Apple, Google and the page's own flags, passed in), moved unchanged from sign-in.tsx; both pages mount AccountLinkingSheet from it. useAuth.test.ts (the Apple with nonce, Google without lock) and spec99.mandates.lint.test.ts section 7.7 (the apple and google cases) read the hook with their regexes unchanged; the email and phone cases stay on sign-in.tsx. Choices for the grounder: Create account keeps its own handleAuthError for its email and phone paths (no linking branch there, as before); the sheet's Back to log in on Create account goes to Log in (back with history, else replace), and the pending identity stays with the page that caught it, so the automatic link after the original sign-in happens only on Log in; Google and Apple on Create account do not wait for the terms box (the mock's note A9 binds the box to Create account only). Spec 93 dated note before Testing Gates.

2026-11-30, the G mark (RR-0605 item 3, MORNING-DECISIONS.md:3109, operator, verbatim: "3. yes"): Continue with Google carries Google's G mark again, the 20 px four-colour mark the button had before commit 4, 12 px before the words; the words are unchanged. New ruled departure D10 (section 9B): the mock draws the words only; ruled RR-0605 item 3. Also ruled by RR-0605: D1 (system font) accepted, item 4 "keep system font"; the unticked box words Tick the box to continue. approved, item 5 "yes" (carried question Q1 closed). Red proof/red-7.out (1 failed: the mark), green proof/green-7.out (3 suites, 80); phone typecheck 0. Spec 93 dated note.

2026-11-30 (orchestrator brief, RR-0605 item 2, MORNING-DECISIONS.md:3109, operator, verbatim: "2. Add"): mobile/package.json and mobile/package-lock.json join both Files lines through the backlog CLI, for adding expo-splash-screen and expo-system-ui; dated note at plan section 3 item 3 (the SDK 58 gate step).

2026-11-30, the two packages (RR-0605 item 2, MORNING-DECISIONS.md:3109, operator, verbatim: "2. Add"): npx expo install picked expo-splash-screen ~58.0.15 and expo-system-ui ~58.0.7 (the SDK 58 pins in expo/bundledNativeModules.json) and wrote package.json, then its npm install stopped on a peer conflict that was already there (expo-router 58.0.33 asks @testing-library/react-native >= 14 as an optional peer; the app pins 13.3.3); finished with npm install --legacy-peer-deps, the flag mobile-ci.yml:29, :48 and :78 already use. The lock diff (proof/package-lock.diff): +2 root dependency lines and +2 package entries (expo-splash-screen 58.0.15: @expo/config-plugins ~58.0.14, @expo/image-utils ^0.12.7, xml2js 0.6.0; expo-system-ui 58.0.7: @react-native/normalize-colors 0.88.1, debug ^4.3.2), all of them already in the tree; no other entry moved. The worktree's mobile/node_modules was a link into Buildo-wt-fresh467; it is now an APFS clone of that folder (cp -c) so the install wrote only inside this worktree. app.json: the root splash key (read by nothing in SDK 58: withSplashScreen does nothing without props, and @expo/prebuild-config has no splash step) moves into an expo-splash-screen plugin entry, #f4f1eb, contain, no image; expo-system-ui needs no entry (withDefaultPlugins.js:159 applies it once installed). No hand hide (the splash hides itself on first render, expo-splash-screen README:111). Red proof/red-8.out (2 failed: the splash entry in appIcon.test.ts and daylightApp.test.ts; the package pin passed at red because the install ran first, to read the plugin source), green proof/green-8.out (4 suites, 39, with nativeProjectConfig and notificationHandler.behaviour unedited). Spec 117 dated note.

2026-11-30, the splash on the SDK 58 prebuild (sim/prebuild3.log, ios/MaxBLD): the SplashScreenBackground colour set holds #f4f1eb and Info.plist UIUserInterfaceStyle is Light, but expo-splash-screen 58.0.15 writes the colour into the iOS launch storyboard only when an image is set (withIosSplashScreenStoryboardImage.js:33-48), so the iOS launch screen stays the system white until the splash image (RR-0575 (a), the later half). Android: the colour applies without an image (withAndroidSplashStyles.js:45) and expo-system-ui writes the light setting (withAndroidUserInterfaceStyle.js:55-69); read from the source, since the Android prebuild stops on a google-services.json that is not in this worktree. Nothing under mobile/ios edited by hand. Spec 117 dated note.

2026-11-30, the terms box on Google and Apple (RR-0612 item 5, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3140, operator, verbatim: "5. yes", to the question "Create account on the phone: must Google and Apple wait for the terms tick? ... Yes, require the tick (recommended)"): on Create account, Continue with Google and Continue with Apple wait for the terms box as the Create account button does: unticked, a tap opens no picker and shows Tick the box to continue. under the box (the same words, the same error line and the same check, one helper for all three); ticking clears it. Log in is unchanged. New ruled departure D11 (section 9B): the mock's note A9 binds the box to the Create account button only; ruled RR-0612 item 5. This replaces the commit 6 grounder choice "Google and Apple on Create account do not wait for the terms box". Spec 93 dated note.

2026-11-30, the terms box on Google and Apple, evidence: tests first in eba92cc28 (the Create account Google and Apple cases tick the box before they tap; one new case: unticked, Google and Apple open no picker and show Tick the box to continue. under the box, ticking clears it and Google then goes); the code in sign-up.tsx: requireTerms is the one check for Create account, Google and Apple, and the two buttons call handleGoogleWithTerms and handleAppleWithTerms; useProviderSignIn.ts and sign-in.tsx are not touched. The pre-commit hook runs no phone tests (its related run reads src/ and scripts/ only, .husky/pre-commit), so the red attempt landed as eba92cc28 and the phone cases are proven at the push station (pre-push mobile-tests); phone typecheck 0 (lane proof/typecheck-10.out). Picture pair: lane pictures/INDEX.md, session 4.

2026-11-30, owed to the later half (prereg MF-103-2, the second plan under the same queue row; ruled not this commit set by the orchestrator and grounder Cairn-Ground-O479, plan QUESTIONS-RULED question 4 A): scripts/surfaces/platform_shared/F10/surfaces/overlay_account_linking_sheet.descriptor.json and its census copy scripts/surfaces/_schema/census/mobile-product.json are stale since commit 6: the checks[].why at :149 (census :9991) says "The parent holds linkingExpectedEmail" (now mobile/src/hooks/useProviderSignIn.ts:68, the hook each page that mounts the sheet calls); outputs.why says the linkIdentity call lives in the parent screen (now the hook); the evidence pointers sign-in.tsx:164-190 and :194-227 point at moved lines; with them the plan-stage integration#7 family (dark_mode hardcoded fields, button texts, cites: 39 census rows, four descriptors) and the generated 127-surface-registry.md and 127-surface-review-queue.md.

2026-11-30, session 5 (fix after the close): the push station's full suite on efc75e012 FAILED (run efc75e012-20261130-135912, suite.log:3599-3680; lane proof/station-fail-efc75e012.txt): the NAV lock src/tests/surfaces/nav-by-route.logic.test.ts found five Create account findings this card added (NAV-2 on the two terms links; NAV-1 on the submit's setErrorTarget('fields') x2 and setErrorTarget('password')), which also failed RED #29, #30 and the task-271 T11 case. The card goes back to RUNNING for the fix and the whole-range review round 2 (grounder owed); BUILT again only at the round-2 close. The fifth station failure (src/tests/streetview-key.infra.test.ts) is two git-ignored local files in this worktree, not a change of this card (reported to the orchestrator).

2026-11-30, session 5, the NAV fix: tests first in src/tests/surfaces/nav-by-route.logic.test.ts: two disclosure entries for Create account's error line (Pressable#signup-submit, setErrorTarget('fields') count 2 and setErrorTarget('password') count 1, audit 24, the result of a submit as the Check your email state), the task-271 T11 case reads [17, 21, 24] (prior value and title kept as text), and a real-file case: the two terms links carry the link role and the role removed is reported (NAV-2). Then sign-up.tsx: accessibilityRole="link" on the Terms of Service and Privacy Policy links, as the Use a different email link in the same file already has.

2026-11-30, session 5, the NAV fix evidence: red lane proof/red-fix-r2.out (the commit attempt with the lock edits and this task file only, refused: 5 failed, the two terms links unexplained (NAV-2), RED #29 and #30 at 3, T11 [17, 21, 24, undefined], the new real-file case); green lane proof/green-fix-r2.out (the landed commit: the lock with the page).

## References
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
- compliance:inc-1-2 backlog/docs/increments/doc-3 - Increment-1-2-requirements.md
- compliance:ms-1-2 backlog/milestones/m-2 - increment-1·c-launch-shared-parts-[1-2].md
- docs/reports/lanes/2026-11-30/BL-MCAPP479/REPORT.md
- docs/reports/lanes/2026-11-30/BL-MCAPP479/GROUNDER.md
- docs/reports/lanes/2026-11-30/BL-MCAPP479/TRIAGE.md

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
- RR-0499 the MaxBLD app lives inside the one project (A); search page not converted to table rows; Expo upgrade yes — "unlcear why we would convert it - maybe a stale task. 10. upgrade" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2598)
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
- RR-0515 Start Increment 1C (McApp card 1) while the second phone walk findings are sorted
- RR-0516 Walk changes: no Continue on the semi question, no-report screen centred without checks, outside-Toronto message on Enter and when the city is typed
- RR-0517 Mock v2: search page, suggestions and no-report accepted; loading keeps the approved animation, the wheel of checks and the late button
- RR-0014 McSTORAGE-RULINGS.md:5
- RR-0159 Push 6 recapture; 1·A panel scope
- RR-0518 Loading animation stops on the cover with the live button, builds all options as a fixed set, button timing kept
- RR-0519 Loading animation: counter never lands on a made-up number, real sizes on the cover; one animation for every lot
- RR-0520 McApp card 1: the start-up page and the front-door gate approved as new components
- RR-0521 The three sign-in navigation fixes move from McApp card 1 to McApp card 2
- RR-0522 Lane guard accepts Fable for the planner
- RR-0523 McApp card 2: no-plan page at the front door; delete by a second screen; no plan name; Q1 and Q3 to be mocked
- RR-0524 McApp card 2: sign-in boxes on the sign-in page itself, no Back step
- RR-0525 McApp card 2: four new button actions, the Account binding and the Delete account page approved
- RR-0526 Docs-only fixes keep round 2; McApp card 2 Account binding file approved
- RR-0527 Semi lots get their own loading animation; interior renovation zooms inside by a cut-away
- RR-0161 Work pulling
- RR-0528 Walk fixes split in two cards: search-page fixes, loading-animation work
- RR-0529 McWeb checkout card: text boxes on the existing settings card, map saved automatically, manual drill closes it, retitle
- RR-0530 File-list check: do it without its own process, or inside a bigger task
- RR-0531 Start card 3 plan and walk-fix drafts; card 7 waits for checkout
- RR-0532 Walk-fix cards: W1 A, W2 A, W4 B, W5 A, W6 B, W8 A, W9 yes; W3 the animation wheel with real numbers or none; W7 to be shown
- RR-0533 Card 3: the earlier Tracked Lots mock is the design; the cut-down sketch is rejected
- RR-0534 W7 A; the animation's end cover is the approved report's own top with the landing-page icon
- RR-0535 Card 3: own table; new parts approved; report button reads Tracked; Q3 Q4 open
- RR-0536 Card 3: the three added sentences approved
- RR-0537 Tracked Lots row shows the favourite; heart is a report function next increment; CoA number for the favourite wanted
- RR-0162 Answer ONE-1
- RR-0538 Tracked Lots: largest option until a favourite; the number source left to the orchestrator's recommendation (A or C); \"View report\", branded
- RR-0539 Recommendations accepted: fix card for the three history-read tests; \"Largest option: …\"; icon beside \"View report\"
- RR-0541 McWeb card 7: existing Stripe prices; Daylight; page after purchase A; new parts approved
- RR-0542 Tracked Lots: empty size slot Not yet evaluated; Address not published; option names approved; largest option stands
- RR-0543 Tracked Lots list source C (stored result only); task-265 planned now
- RR-0544 answers on card 7, card 4, card 8, store on first open; larger cards — "1a 2 a - sotre on first open - just ensure this hasnt bee n built already Card 4 1a 2 yes 3 a Card 8 1A 2. a 3.b we also creating larger cards/tasks. This works better with out process so keep that in mind. 4a what are the major tasks remaining in McApp and McWeb? Let's me see the line-up per lane and the dependencies" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2809)
- RR-0545 the landing page is the MaxBLD Lot Intelligence artifact in Daylight — "Regarding the McWeb line-up ensure that we are using the MaxBLD Lot Intelligence aritfact in teh Daylight mode - this is the key approved landing page" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2819)
- RR-0546 McWeb card 9 with web account delete approved; card 8 form button approved; every web and app page is Daylight — "1 yes and add teh account delete 2. approved 3. when the push completed. All web is done in Daylight.  Every web or app page is in Dayligtht - no confusion" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2824)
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
- RR-0164 Answer ONE-4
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
- RR-0499 the MaxBLD app lives inside the one project (A); search page not converted to table rows; Expo upgrade yes (names RR-0499) — "unlcear why we would convert it - maybe a stale task. 10. upgrade" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2598)
- RR-0544 answers on card 7, card 4, card 8, store on first open; larger cards (names RR-0544) — "1a 2 a - sotre on first open - just ensure this hasnt bee n built already Card 4 1a 2 yes 3 a Card 8 1A 2. a 3.b we also creating larger cards/tasks. This works better with out process so keep that in mind. 4a what are the major tasks remaining in McApp and McWeb? Let's me see the line-up per lane and the dependencies" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2809)
- RR-0545 the landing page is the MaxBLD Lot Intelligence artifact in Daylight (names RR-0545) — "Regarding the McWeb line-up ensure that we are using the MaxBLD Lot Intelligence aritfact in teh Daylight mode - this is the key approved landing page" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2819)
- RR-0546 McWeb card 9 with web account delete approved; card 8 form button approved; every web and app page is Daylight (names RR-0546) — "1 yes and add teh account delete 2. approved 3. when the push completed. All web is done in Daylight.  Every web or app page is in Dayligtht - no confusion" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2824)

## Prior reviews and lane reports
### task-479 (this task)
- docs/reports/reviews/task-479/FINDINGS-PLAN.md
- docs/reports/reviews/task-479/FOLD-CHECK.md
- docs/reports/reviews/task-479/GROUNDER-PLAN.md
- docs/reports/reviews/task-479/QUESTIONS-RULED.md
- docs/reports/reviews/task-479/TRIAGE-PLAN.md
- docs/reports/reviews/task-479/seat-integration-1.md
- docs/reports/reviews/task-479/seat-reality-check-1.md
- docs/reports/reviews/task-479/seat-regression-1.md
- docs/reports/lanes/2026-11-30/BL-MCAPP479/REPORT.md (lane report naming task-479)
### task-474 (dependency)
- docs/reports/reviews/task-474/FINDINGS-PLAN.md
- docs/reports/reviews/task-474/FOLD-CHECK.md
- docs/reports/reviews/task-474/GROUNDER-PLAN.md
- docs/reports/reviews/task-474/QUESTIONS-RULED.md
- docs/reports/reviews/task-474/TRIAGE-PLAN.md
- docs/reports/reviews/task-474/seat-integration-1.md
- docs/reports/reviews/task-474/seat-reality-check-1.md
- docs/reports/reviews/task-474/seat-regression-1.md
- docs/reports/lanes/2026-11-28/BL-MCWEB466/REPORT.md (lane report naming task-474)
- docs/reports/lanes/2026-11-29/BL-MCAPP467/REPORT.md (lane report naming task-474)

## Dependencies
- task-474 McWeb card 9: MaxBLD web in Daylight: the landing matches the approved Lot Intelligence artifact, the built dark pages move to their approved Daylight designs, and web account delete · status: RUNNING
  final summary: (none yet)
