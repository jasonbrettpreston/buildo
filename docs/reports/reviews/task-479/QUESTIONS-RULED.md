# task-479 plan panel, round 1: questions ruled by the plan grounder (Cairn-Ground-P479)

Operator questions: three, carried to the operator and not yet answered (Q1 to Q3 below). Everything else is ruled here. No ruling outcome (ruling:RR-NNNN) is used on any id, so no outcome waits for a decision record (the gate checks that a ruling outcome names an RR or decision that exists; none does for these three): the lane launches on the folded plan with the built default of each question stated in the plan text, and his answers are applied as card changes afterwards (FOLD-RULING-NOTE.md).

Authority and bounds (MD = ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md), each read at its heading.
- RR-0581, MD:3000-3003: the landing's three details and the red Delete account link went back to card 9 (task-474); task-479 keeps its phone part and his RR-0575 additions. The proof is by pictures, before he looks, with no tooling added to the repo.
- RR-0582, MD:3005-3007: the pages must match Small Pages v8 exactly. So what the mock draws is built: Forgot password, Google and Apple on Create account, the box. RR-0586 item 3 (MD:3023) "no Apple" is the web only; the phone keeps Apple (login.html:329 draws Continue with Apple on iPhone only).
- RR-0583, MD:3009: the wordmark and tagline sit in the same place on every page, from one part; folded as one set of classes used by the three pages and pinned by one test.
- RR-0594, MD:3062 ("sounds good!"): the box is on create account; one server check runs wherever a signed-in person enters MaxBLD; recording is card 9's (src/app/auth/callback/route.ts). RR-0588, MD:3033, put the terms acceptance on the sign-in pages and not on a page of its own.
- RR-0545 and RR-0546, MD:2818 and :2823; MD:2889: Daylight is never a question or an option; a dark page is a defect.
- RR-0499, MD:2597: the lead-app screens stay in the code, unreachable (appShell.ts:33-37).
- RR-0558 (MD:2886, limit scope creep), RR-0367 item 2 as kept by RR-0514 and RR-0511 (MD:2667, :2653): CRITICAL, HIGH and MED are folded; LOW and NIT are folded in a few words or piled. RR-0359: nothing is folded before a separate grounder has ruled. RR-0570 (MD:2945): the integration seat's file list; RR-0575 (MD:2969): the splash page, the sign-in page and the icon are his three phone brand items.

## Point 1: Parts 1 and 2 of the card (plan-compliance-plan-protocol#1 and eleven duplicates)
- Eleven lens ids (and the three CRITICAL ones) say the landing's three details and the red Delete account link are unplanned. RR-0581 item 3 returned them to card 9. Folded once in section 1: one sentence names that owner and the later plan (prereg MF-103-2) for the Opening page, the icon and the splash image. The card Description still says three parts; correcting its text is a card edit for the orchestrator (it changes the Plan hash), not a plan fold.

## Point 2: no shared file with task-480 (integration#1)
- parcelSearch.ts is on task-480's Files line (count 2 in its task file). Verified: the emitter (scripts/surfaces/emit-mobile-theme.mjs) only evaluates parcelSearch.ts (it must stay import-free) and reads a member of it only for roles that name it; with all 18 roles pointed at tailwind.config.js keys, buildTheme returns 0 problems and 8 pairs (run in memory). The shelf has two readers, ParcelShelf.tsx and parcel-tool/_layout.tsx (:37, :54); nav-tab-switch.logic.test.ts reads only the router.push line there. So the shelf values move to a new import-free M/src/constants/shelf.ts, both readers repoint, and parcelSearch.ts leaves this Files line. The ordering rule is not needed. Cost: parcel-tool/_layout.tsx joins the line (480 does not name it).

## Point 3: the hook, the smallest form (regression#2)
- Spec 93 section 3.2 (manual linking) needs, on both pages: the in-flight mutex (sign-in.tsx:127-129), the email-match guard (:144-166), the pending identity and the sheet (:217, :691). One hook M/src/hooks/useProviderSignIn.ts owns them; both pages mount the sheet from it; useAuth.test.ts:623-640 and spec99.mandates.lint.test.ts:448-474 are repointed to the hook with their regexes verbatim; the email and phone cases keep reading sign-in.tsx. Both test files and the hook join the Files line.

## Point 4: Confirm password is tied to Forgot password (regression#1 and the Forgot password row)
- Confirm password goes only in the same commit set that adds Forgot password opening the web reset page (maxbld.ca/reset-password, host-policy.ts:45, in the expo-web-browser sheet that openMaxbldPage already uses: a system sheet with a fixed address, not a WebView).

## Point 5: the terms box and what the phone can call (RR-0594)
- The phone shows the box and refuses an unticked Create account. It records nothing: confirmations are ON, so signUp returns no session (sign-up.tsx:114-118), and the one existing call, PATCH /api/user-profile with tos_accepted_at (terms.tsx:80-83), needs a session. Recording is owed by name to card 9's server check (task-474). A phone-made account may be shown the lone box once on first entry; the box words claim no record.

## Point 6: state-4 banner and the other email states (reality-check#4, plan-ux#6)
- login.html:318 draws Confirm your email first on the page this lane builds. task-476's card text names Confirm your email first, Email confirmed and the Resend rules for the phone, so by RR-0582 (a departure only when a card owns the exact element) they are departures D8 and D9 of section 9B, owner task-476 (LATER, cut after card 9 folds).

## Point 7: what is left dark (mobile-99-p2#1 and four duplicates)
- Daylight is no question (MD:2889), so the plan's question 8 becomes a statement: the lead-app screens are not MaxBLD pages (RR-0499); the root layout reactivation modal and profile retry screen read a profile that only the lead app loads (_layout.tsx:99-102, enabled only for lead_gen), so they are lead-app screens; NotificationToast.tsx:123 shows only on a push, none before task-270, a named gap owned by task-270. The status bar follows the product.

## Point 8: findings answered by a rule or already true (REJECTED)
- toggleAirplaneMode (mobile-90#2) and a request timeout (error-paths#2) and flow credentials (security#5): pre-existing, restyle card. Press spring and haptics (eng-all#1): the mock draws a busy opacity only. Drift guard (eng-all#5): test C-11m runs --check. Dark twins (99-p2#6): lotMap precedent, the lock bans classes and hexes, not the prefix. Spec 99 out-of-scope list (99-p2#2) scopes Spec 99's own fix; 9.4a landed (99-p2#7). fe.33 and fe.07 (surface-136#4, #6): the (auth) screens stay unconverted (Spec 126 :930). Generic error sentence exists (error-paths#5); the empty form is refused before any request (error-paths#7); the Link expired page has Back to sign in (error-paths#6, plan-ux#6); the sheet is a system browser, not a WebView (security#3).

## Operator questions (carried; each with the default built now)

Q1. "When the terms box on Create account is not ticked and the person taps Create account, the mock draws no line for it. Is the web's own wording right for the phone: Tick the box to continue.?"
- Where the wording lives: scripts/surfaces/platform_shared/F16/surfaces/web_login.content.json:55, "terms.required": "Tick the box to continue." (the web's unticked-box line on its accept-terms page); the mock's note (create-account.html:326) says only that the error names the box if it is unticked.
- Recommendation: yes, the same words on web and phone.
- Answer "yes, the web's words" costs: nothing more (built as the default).
- Answer "other words" costs: one string in authPage.ts and one test line here; the web string stays card 9's if he wants the web to match.

Q2. "The mock is set in the Inter typeface. The phone loads no font, so it shows the system font (San Francisco on iPhone). Should the phone embed Inter to match the mock exactly, or keep the system font for now?"
- What the rules say: RR-0582 wants the mock exactly; "limit scope" (RR-0558) wants the pages working first. expo-font is already a dependency (mobile/package.json:35, app.json:44), so no new package is needed for bundled files.
- Recommendation: keep the system font now (the pictures will show the difference as row D1), and make Inter its own small card if he wants it.
- Answer "embed Inter" costs: three font files (600, 700, 800), a load step that holds the splash until they are ready, a font family key in mobile/tailwind.config.js (a file card 9 also edits, so shared by ordering), about half a day, and every MaxBLD screen changes look, not only these three pages.
- Answer "keep the system font" costs: nothing more (built); 800 shows as bold where the face has no 800.

Q3. "Section 9B lists nine places where the phone cannot or will not be exactly the mock. Do you accept each one (yes or no per row)?" Rows, each with the grounder's recommendation (yes to all) and what a no costs:
- D1 Font (Q2).
- D2 Shadows: iOS one layer of the two, Android elevation only. No costs: stacked layers on iOS by wrapping each button in a second View (two extra Views per button, goldens), Android cannot match (the lane would stop and ask).
- D3 Apple button is Apple's own. No costs: a custom Apple button, which Spec 93 :238 forbids (Apple's rules; App Store review risk).
- D4 Underline offset 3 px. No costs: underlines drawn as separate border Views under each link word (a new part).
- D5 Letter spacing as points. No costs: nothing buildable; Android rounding is the platform.
- D6 Focus ring as a 2 px border, not an outline with offset. No costs: a wrapper View per box drawing the offset ring (one new part, used by every form box).
- D7 Shelf row stays 82 high. No costs: changing PARCEL_SHELF_HEIGHT, a shared constant in task-480's parcelSearch.ts, and the bottom padding of the search and map pages; it would wait for 480 to fold.
- D8 Confirm your email first banner not built here (task-476). No costs: this lane takes the phone half of task-476 (the banner, the Resend rules with the server), a separate plan round.
- D9 Link expired's Send a new link and the Email confirmed page not built here (task-476). No costs: same.
- Answer "yes to all" costs: nothing more (built). A no on any row fails the lane's pass rule until that difference is built, and the cost above applies.

Launch: the lane launches on the folded plan; no decision record is needed or claimed: the questions are carried, not ruled. His answers, when they come, are recorded as decisions and applied as card changes on the board (FOLD-RULING-NOTE.md says what changes for each).
Grounded: the rulings above; every claim re-executed or re-read on 2026-11-30 (board head 5072cd9e8).
Recommendation: land the card with FOLD.json (after the seat files are fixed, see GROUNDER-PLAN.md); put the three questions to the operator.
