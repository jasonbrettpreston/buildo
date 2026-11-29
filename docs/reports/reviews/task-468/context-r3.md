# Review context for task-468 (no plan id) written 2026-11-29 by backlog-brief.mjs (round 3)

## Task
task-468 McWeb: web sign-out and the web Account page (W8), wired
status: RUNNING · milestone: m-2 · assignee: @lane-BL-MCWEB468 · labels: McWeb

## Description
Opened by the operator's ruling RR-0501 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2608, verbatim 'So we have four mega tasks for McApp - that looks good and three for McWeb.' and 'for McWeb also need to include wiring here') and RR-0496 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2583, verbatim 'signin/signout, Check-out/Account pages'). McWeb card 3 of 3. Today nothing under the MaxBLD web pages signs a user out, and the web Account page (Spec 126 W8) does not exist. It shares its wording with the app Account page (task-271). Includes the wiring of the pages to their actions. Not planned yet: no plan, no Files line.

## Acceptance criteria
- #1 A signed-in web user can sign out
- #2 The web Account page shows the plan and reports used, with support links, wired to live data

## Implementation Plan
Operator answers, RR-0544 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2808-2816, decision-325): Q1 A, sign-in lands on Account while the web lookup is off. Q2 A, the plan name and the sign-in email are shown read-only. Q3 B, web delete account is NOT built in this card (it joins a larger later card; the web Account has no Delete link here, and a person pending deletion sees the date and Log out). Q4 A, the form button with its four closed actions (Log out, Manage plan, Payment methods, Invoices); fe.31's approving sentence is RR-0547 (MD:2829-2832, decision-328), operator verbatim: "1. approved - form button on web Account page 2. approved 3. done.", recorded before the part is built, so there is no Q4 B branch and B3 builds all four actions. Q3 B's larger later card is McWeb card 9 "MaxBLD web in Daylight" (RR-0546, MD:2823-2827, decision-327, approved again at RR-0547 item 2; no task number yet), which holds web account delete. Every web page is Daylight (RR-0546 standing rule, his words "All web is done in Daylight. Every web or app page is in Dayligtht - no confusion"; RR-0541, MD:2790-2793; RR-0545, MD:2818-2822): web_account declares look: daylight with no dark fallback. Q1 A, Q2 A, Q3 B (RR-0544) and Q4 A (RR-0547) are ruled. Read sections 4 to 9 below with these answers; the OPERATOR QUESTIONS section is kept as the record of what was asked.

Planner: Cairn-Plan-468
Plan id: PLAN-468-v1

Card task-468, McWeb card 8 of 8 (web sign-out and the web Account page, Spec 126 W8, wired). Planned read-only on /Users/brettpreston_macmini/Buildo-wt-board, branch wf2/board, tip 22856feed. Nothing written; no test, hook, generator or model call run; no env file opened. Domain mode: Cross-Domain (MaxBLD web pages, auth and Stripe actions). Provider: claude (money and auth).

Four things the brief did not expect:
- **The queue row exists: MF-52.** Its title says "web (W8) and app (A6)" and "sign out" (.cursor/MCFRONTEND-QUEUE.md:396). So the prereg is prereg-MF-52-2.json (MF-52-1 is task-271's) and the panel record docs/reports/panels/MF-52.json already exists and is rewritten.
- **The portal action is already built** and refuses a deleted account (src/lib/stripe/parcel-checkout.ts:271-321; `openParcelPortal`, src/app/(maxbld)/parcel-tool/subscribe/actions.ts:42-52). No page calls it.
- **No web sign-out exists anywhere**, Buildo or MaxBLD. And the library's sign-out default would also sign the phone out (F3).
- **A signed-in web user has no way to reach an Account page.** The web search page has no Account link, and adding one moves shared phone files (F9, Q1).
- New since card 7's plan: RR-0541 (MD:2790-2793, 2026-11-28) answered card 7's Q2 (Daylight), Q3 (page after purchase A) and Q4 (new parts approved) and replaced RR-0540 item 1. Card 7's schema and binding growth is BUILT on branch wf2/mcweb466 (commit 4a6d8cd90: plans role `action` with the closed `plan` key, prose roles `link` and `mark`, prose `value`, page key `look: daylight`; register row FE-59, commit 523856fe3); its plans, success and cancel pages, the /subscribe host rows, `choosePlan` and the return-address change were not built when this plan was written and are built on its tip now (d51a29508). RR-0551 (MD:2849-2852, verbatim "do it !") cuts this card's lane now on that unfolded tip, accepting the rework risk; only the cut is set aside: this card still folds after card 7 and re-runs its checks on the folded tip; nothing here is conditional on a card 7 answer.

#### 1. RULES QUOTED
MD = ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md. Q = .cursor/MCFRONTEND-QUEUE.md. HB = docs/specs/02-web-admin/136_mcfrontend_handbook.md. S126 = docs/specs/02-web-admin/126_maxbld_surface_standard.md. SP = ~/Buildo-scratch/mcfrontend/small-pages-v8/.

- RR-0496, MD:2583, operator verbatim: "We need the McWeb pages - landing page (Includes pricing) - this is completed, signin/signout, Check-out/Account pages. Directing people to use the app after purchasing.  later stage is using the app on the computer."
- RR-0501, MD:2608: "for McWeb also need to include wiring here.  So we have four mega tasks for McApp - that looks good and three for McWeb." Put to him, MD:2609: "8 web sign-out and web Account (no card yet)".
- RR-0498 item 3, MD:2593 "3. y" to MD:2594: "Account first version with sign-out, plan and reports used, delete account, support links now, notifications and plan change later". Asked about the app Account.
- RR-0523, MD:2710: "4. a 5. a" (Q4 A a second screen with two buttons, 30-day kind; Q5 A no plan name on Account, MD:2711). Asked on the phone card.
- RR-0525 MD:2718 "3 yes"; RR-0526 MD:2722 (the phone Account binding file). Phone parts only; they do not approve web parts.
- RR-0529, MD:2734 "\"1a 2a 3a 4a\","; MD:2736 "plan switching on in the customer portal".
- RR-0533, MD:2752: "What happened to the old arifact with the saved lots - this new version is missing most of the key items". The Small Pages v8 mock is the starting design.
- RR-0540, MD:2786: "1. New price 2. Which are the new pages> 3. Let's see it 4. Let's see it".
- RR-0541, MD:2790-2793, operator verbatim: "Sorry, use the existing stripe prices.  All the mocks are approved. Daylight only.  Page after purchase A. New parts. Approved". It names task-468; it answers card 7's Q2, Q3 and Q4 and approves Daylight for the mocks. It does not approve this card's form-button part (card 7's four parts are the plan button, the link button, the check mark and the look value).
- RR-0544, MD:2808-2816 (decision-325): Q1 A, Q2 A, Q3 B, and "we also creating larger cards/tasks. This works better with out process so keep that in mind".
- RR-0545, MD:2818-2822: "ensure that we are using the MaxBLD Lot Intelligence aritfact in teh Daylight mode - this is the key approved landing page".
- RR-0546, MD:2823-2827 (decision-327): McWeb card 9 "MaxBLD web in Daylight" approved with web account delete; standing rule "All web is done in Daylight. Every web or app page is in Dayligtht - no confusion".
- RR-0547, MD:2829-2832 (decision-328), operator verbatim: "1. approved - form button on web Account page 2. approved 3. done." This is the fe.31 approving sentence for the form button with its four closed actions.
- MF-46 D-2 (b), RULED 2026-11-11 "8. y" (~/Buildo-scratch/mcfrontend/MF-46/DECISIONS-v1.md:10-11): one path for everyone; a user whose tos_accepted_at is empty sees the terms checkbox once, before the search page. Spec 33 section 8: a server page that reads rows gates itself first (cited by src/app/(maxbld)/parcel-tool/terms-accept/page.tsx:3).
- Card note 2026-11-26 (task-468): "The phone Account and no-plan page text ... and the web no-plan and web Account pages are to use the same words." and "Full name and email on Account: task-468 or a later card."
- S126:1077, W8: "A6 for the browser; Manage plan opens the Stripe portal directly". Route "not set". Queue MF-52.
- S126 connections: "Account -> Checkout (manage plan, web only)"; "Account -> Terms / Privacy / Support".
- S126 dated note 2026-11-11 item 9: "D-3 (a) a deleted account cannot open billing (403 `ACCOUNT_DELETED`)".
- Spec 96 section 10 (docs/specs/03-mobile/96_mobile_subscription.md, the `cancelled_pending_deletion` line and its 2026-11-26 note): "the user must not be shown any app content"; "it is not signed out (a forced sign-out would loop on the next sign-in)".
- S126 A1 row (S126:1057): "the app keeps the session, and an unexpected sign-out is a bug".
- Small Pages DECISIONS (SP/DECISIONS.md): :24 "Web: the three billing rows open the Stripe portal."; :25 MF-52 D-3 a; :73 B1 "web top bar Lookup · Tracked Lots · Account on every signed-in web page"; :78 B6 "payment failed (past_due) shows the banner \"Payment failed. Update your card\" and keeps access while Stripe retries (Account, app and web)"; :100 "\"Log in / Log out\" everywhere (A34)".
- Handbook section 2, read whole (fe.01 to fe.58). Rules this card rests on: fe.05 HB:46; fe.18 HB:85; fe.31 HB:124; fe.36 HB:139 ("redirect(), router.push/replace after an action ... leaving the origin uses window.location"); fe.37 HB:142 (one {value} slot; a failed read leaves its part out, never a 500); fe.48 HB:175 ("Anything in a Stitch export with no source ... is left out"); fe.50 HB:181 ("Checkout and billing are Stripe-hosted (Checkout, Customer Portal)"); fe.54 HB:193; fe.56 HB:199; fe.57 HB:202 (44 px).
- fe.46 (HB): "a new library, a new component kind or a new binding outside §11b.5 is an operator ruling before it is built" (126:75).
- MF-52 queue row, Q:396-402. Q:398: "the name and email (D-3 a) and the web Account (W8) are not built here (task-468 or a later card)".

#### 2. FACTS FOUND
- F1. **No Account page, no row.** No `account` folder under src/app/(maxbld)/parcel-tool/. The host table has no `/account` row (src/lib/auth/host-policy.ts:39-59). On maxbld.ca a path with no row is a 404 (src/middleware.ts:44-48). host-policy.ts is protected (mcbylaws/protected-paths.json:77).
- F2. **Sign-in is a server action** that writes httpOnly cookies through the server client (src/lib/supabase/actions.ts:45-47; src/lib/supabase/server.ts:24-33, cookieOptions httpOnly, secure, sameSite lax). Server actions may write cookies; a page render may not (server.ts setAll comment).
- F3. **No sign-out.** A case-blind search of src for signOut, sign-out, logout finds only comments (src/lib/admin/session.ts, src/lib/supabase/admin.ts, the delete route). The installed library's default is the global scope: `async signOut(options = { scope: 'global' })` (node_modules/@supabase/auth-js/dist/module/GoTrueClient.js:3347; its own warning at :3314). Global would end the phone session too.
- F4. **The portal helper exists.** `createParcelPortal(uid)` returns a url or one of six closed codes: NOT_SIGNED_IN, ACCOUNT_PENDING_DELETION, NO_CUSTOMER, STRIPE_NOT_CONFIGURED, PORTAL_NOT_CONFIGURED, UNEXPECTED (parcel-checkout.ts:55-61). It reads `stripe_customer_id, account_deleted_at`, refuses a deleted account and a `cancelled_pending_deletion` plan (:282-289), needs the saved portal id to start with `bpc_` (:294), and returns to `${base}/parcel-tool` (:305), pinned at src/tests/parcel-checkout.infra.test.ts:267. It passes no flow, so it opens the portal home only.
- F5. **The plan read serves the web as it is.** `readParcelToolUsage(db, uid)` (src/lib/entitlements/index.ts:645-680) gives status, reportsUsed, reportsLimit, reportsLeft, reportsLimitReached, resetsOn, resetsOnDisplay. A server page can call it with `sessionUid()` (src/lib/auth/require-parcel-tool-page.ts:30-41). It selects `plan_key` (:649) but does not return it. The API route's deleted check is in the route, not the lib (src/app/api/parcels/entitlement/route.ts:63-88), so the web page needs its own one-line read of `account_deleted_at`.
- F6. **Delete and Keep exist only as API routes.** POST /api/user-profile/delete (src/app/api/user-profile/delete/route.ts:22 onward) and /reactivate hold their logic inline; both read the session with `getUserIdFromSession` (cookie or bearer, src/lib/auth/get-user.ts:215). Neither path is on the maxbld.ca host table, so a browser on maxbld.ca gets a 404 for both. Web use needs either two host rows and a client caller, or the logic moved into a lib that a server action calls.
- F7. **How a plain web page is built** (re-verified): a page-table entry (scripts/surfaces/_schema/static-page.json, pages.<id>.<state>), a content file and descriptor in scripts/surfaces/parcel_product/F06/surfaces/, one entry in src/lib/surfaces/maxbld-static.ts:17-23, and a mount that calls `StaticBinding` (src/app/(maxbld)/parcel-tool/(static)/help/page.tsx).
- F8. **Limits of the binding on the board** (re-verified; card 7 grows them on wf2/mcweb466, 4a6d8cd90: prose roles `link` and `mark`, prose `value` on title, heading, paragraph and item, the plans role `action` with the closed `plan` key, the page key `look`; B3 is written against that built code, not the board's):
  - prose roles: title, heading, paragraph, item, retry, mailto (static-page.schema.json $defs.prose). No link, no form button.
  - hero has `nav` and `wordmark` link roles; footer has `link`. A hero of only wordmark and nav draws a plain page header (StaticBinding.tsx:219-222).
  - prose text does not carry a server value (`txt`, StaticBinding.tsx:136, against `textNode` :139).
  - the only action is `retry` (`handler`, :367-371).
  - dark: `screen: 'min-h-screen w-full bg-zinc-950'` (:78), under a layout forced dark (src/app/(maxbld)/parcel-tool/layout.tsx, `forceColorScheme="dark"`).
  - mapped parts: Stack, Group, Title, Text, List, ListItem, Button (bindings.json mapping.web.STATIC, :70). `Group` already takes a `component` (header, nav).
- F9. **The web search page has no Account link** (src/components/surfaces/web/SearchBinding.tsx:128-133, a wordmark only). Its content file is shared with the phone, and the phone's generated copy carries even the web-only footer keys (mobile/src/generated/surfaces/mobile_parcel_search.json holds 4 `footer` keys). So one new search word moves the phone copy, its goldens and the parity test.
- F10. **Sign-in lands on the search page**: `MAXBLD_POST_LOGIN = '/parcel-tool'` (host-policy.ts:122), used as the fallback in src/lib/auth/safe-redirect.ts:46 and pinned at src/tests/host-policy.logic.test.ts:231. The web lookup is off: `MAXBLD_WEB_LIVE: boolean = false` (src/lib/surfaces/maxbld-web.ts:19).
- F11. **Today's web no-plan text** is the search notice "Your subscription doesn't include the parcel tool right now. This isn't a missing address — reactivate to search lots again." (mobile_parcel_search.content.json:10, drawn by `WEB_UNAUTHORIZED_SITUATION`, maxbld-web.ts:34-37).
- F12. **The phone words** (scripts/surfaces/parcel_product/F01/surfaces/mobile_parcel_account.content.json:2-19 and mobile_parcel_opening.content.json:10-20): "Account"; "{used} of {limit} reports used"; "Your count resets on {date}."; "Your plan is managed on the web."; "This account has no active plan yet."; "We couldn't load your plan."; "Try again"; "Help & Support"; "Terms of Service"; "Privacy Policy"; "Log out"; "Delete account"; "It's set to be deleted on {date}.".
- F13. Surface states are a closed list of 14 (card 7 F10, scripts/surfaces/_schema/surface.schema.json). Not re-read here; see UNVERIFIED.
- F14. **McTest** already has two waiting web rows: step `account` and step `delete_account`, route "account (W8, not set)", owner MF-52 (tests/e2e/scenarios.json:363-376).
- F15. Ids: every number is claimed by mkdir in ~/Buildo-scratch/ids at build, the next free of each, and none is named in this plan (card 7 holds the numbers it has claimed on its branch: rounds, surface refs, FE-59 and its migration).
- F16. `full_name` is a column of user_profiles (migrations/114_user_profiles_mobile_columns.sql:9). The sign-in email is not in any served read; re-run on the local test database: user_profiles.email is null on 564 of 564 rows while auth.users.email is null on 0, so the sign-in email comes from the verified session, not the profile. Saved lots have no table yet (no migration names user_tracked_lots; task-269 is WAITS).
- F17. task-71 is BUILT; task-466 is LATER with a plan not yet reviewed; task-271 is BUILT. MF-92 (Daylight restyle of the search pages, task-322) is DONE on the board, so the search pages may already be light. Not re-checked page by page.

#### 3. THE FRAMES, EVERY ELEMENT AND STATE
The frame check (SMALL-PAGES-V8-FRAME-CHECK-20261126.txt) calls frame 15 Account "dated in part". Verified: it is. Frame 15 has five app states and two web states (SP/account.html:260-446). The web states are 6 and 7.

Frame 15, web state 6 "Account" and state 7 "Payment failed" (account.html:394-446):

| Element or state | Verdict |
|---|---|
| Header wordmark, link to `/` | Built as mocked (hero `wordmark`) |
| Header Lookup link | Not built here: the web lookup is off (F10). The row that flips `MAXBLD_WEB_LIVE` |
| Header Tracked Lots link | Not built here: web Tracked Lots is MF-51 (W7) |
| Header Account link | Built (hero `nav`, existing role) |
| Title "Account" | Built as mocked; the phone's word |
| Section heading "Profile" | Built (Q2 A): drawn only when the email row is drawn; a null email leaves out the row and the heading |
| Full name, editable; state 2 Save; state 3 "Name saved" and Dismiss | Not built here. The page binding has no text box, and the phone left it out (task-271 section 9). A later card (Q2) |
| Email, read-only | Built (Q2 A, RR-0544): the sign-in email, read from the verified session claims, shown only to its owner, never logged; null, empty or the dev sentinel leaves the row out |
| Section heading "Plan" | Built as mocked (new word, from the mock) |
| Plan: {Basic} | Built (Q2 A, RR-0544): the name is a content key chosen by the closed plan key (plan.name.basic, plan.name.pro), never capitalised in code; admin_managed shows the name and counts and no billing rows; a trial shows the trialled plan's name. RR-0523 Q5 A struck it on the phone; on the web it tells the person which plan the portal will change |
| "Current period ends {date}" and "Reports used {4} of {10}" rows | Changed by the 2026-11-26 card note (same words as the phone): two lines, "{used} of {limit} reports used" and "Your count resets on {date}." |
| "Monthly extra-report limit {10 extra reports ($9.90)}" | Not built: overage row (Q:352), as card 7 |
| "Tracked Lots {3}" | Not built here: no saved-lots table yet (F16). task-269, then MF-51 for the web |
| "Manage plan" row | Built: a form button that opens the Stripe portal (S126:1077; the existing action, F4) |
| "Payment methods" row | Built: the same action with Stripe's card-update flow |
| "Invoices" row | Built: opens the portal home, where Stripe lists invoices. Stripe has no invoices-only page (UNVERIFIED) |
| The three rows as links to `/account/billing...` | Changed: each is a form post, not a GET address. Opening the portal creates a Stripe session, and a GET can be prefetched or forged (fe.36, fe.50) |
| Section "Settings", "Notifications" row | Not built: RR-0498 item 3 "notifications ... later"; MF-59, task-270 |
| "Log out" button | Built: the new sign-out action |
| "Delete account" link to `/account/delete` | Not built (Q3 B, RR-0544): web account delete and Keep my account are McWeb card 9 (RR-0546). No link, and no sentence on this page promises a way to keep the account on the web |
| Footer: legal line, Terms of Service, Privacy Policy, Help & Support | Built as mocked, the shared footer. These are the "support links" of acceptance 2 |
| "© MaxBLD" | As card 7: whether the shared footer draws it is unverified |
| State 7 banner "Payment failed. Update your card. You keep access while we retry." | Built (DECISIONS :78 B6). "Update your card" is the Payment methods form button under the sentence, not a link inside it, because it is a form post |
| Mock note "403 ACCOUNT_DELETED: the portal does not open" | Built: the deleted state below |
| The Daylight look | Built: `look: daylight` (RR-0541, RR-0545, RR-0546). Log out is drawn as the mock draws it, the quiet tertiary text button (account.html:281, class btn g; "v7: Log out (tertiary)", account.html:446), not an amber primary; the three billing rows are full-width row buttons as account.html:398-401 draws them, without the chevron glyph (an element with no part, named here as the mock delta, fe.48) |

Frame 15 app states 1 to 5: the phone page, built by task-271. Not touched.

Not in the mock, built here (fe.54):

| State | What shows |
|---|---|
| No plan | "This account has no active plan yet." (phone words), a link to the plans, Log out |
| Plan lapsed, or counts unreadable | The Plan heading and the billing rows only; no count, never "no active plan yet" (the phone's plan_only rule) |
| Plan read failed | "We couldn't load your plan." and "Try again" (phone words), Log out |
| Account pending deletion | "It's set to be deleted on {date}." (phone words), Log out; no billing rows. The date sentence is drawn only when account_deleted_at is set; with a null date (a pending-deletion status written without it, a fixture case) the state shows Log out alone. No Keep my account here (Q3 B, McWeb card 9) |
| An action did not work (billing did not open, or Log out failed) | One new neutral line for both, wording his and shown before the push (draft "That didn't work. Try again."): it names neither billing nor sign-out, and the page still shows Log out, so a failed Log out never reads as billing and never as a success; the page is otherwise its stored state |

Closed state names for `web_account`: hit (plan and count), partial (payment failed), miss (plan, no count), empty (no plan), degraded (read failed), unauthorized (pending deletion), error (an action did not work: a portal code or SIGN_OUT). Seven goldens; the names are per surface, so card 7's expired-as-partial and this page's expired-as-miss are each page's own choice. Card 7's real states are empty, partial, error, hit, degraded and unauthorized, and the plans "state 4" is its hit state.

Frame 6 Plans, state 4: card 7's plan lists the lines it leaves to this card ("Go to Account", the header Account link, "Cancel any time in Account > Manage plan.": "card 8 adds them"). This card builds each row card 7 left to this card, as the approved mock draws it, on card 7's folded pages in card 7's real states (state 4 is its hit state, under RR-0541 Q3's ruled line, which replaces "Manage it in Account."); B5.

Frame 5 No plan (no-plan.html): three states, all app. There is no web frame. Its sentence "Your plan is managed on the web." is wrong on the web itself. Verdict: no separate web no-plan page is built. The 2026-11-26 note binds the Account no-plan state to the phone's words (T6 locks that); card 7's plans page is the other place a no-plan person lands and its words are the approved mock's (RR-0541), so the shared-wording lock does not cover it. The web no-plan places are the plans page (card 7's B5 sends a no-plan person there) and the Account no-plan state above, in the phone's words.

Frame 2 Log in (login.html, four states): built by MF-46 and task-271; frame check says current. Nothing changes here. After Log out the person lands on `/login`.

Frame 17 Delete account (delete-account.html, seven states, all app): the frame check is right that it is dated (RR-0523 Q4 A replaced the typed DELETE box and the Now choice). A web version depends on Q3. If built it is the phone's two-button page and words, never the mock's typed box.

Frame 16 Notifications, frame 7 Checkout return: not this card (MF-59; card 7).

#### 4. THE CHANGE, IN BUILD ORDER
Every code commit carries `Task: task-468` and `McFrontend-Task: MF-52`. The lane is cut on card 7's tip wf2/mcweb466 (RR-0551), re-reads every cited line there, and re-reads them again on the folded tip.

Reused, nothing rebuilt: `StaticBinding` and its page table; card 7's built `action` part (grown by one key, B3), prose roles `link` and `mark`, prose `value` and the `look` key; the hero `nav` and `wordmark` roles; the shared footer; `staticPage`, `staticTitle`, `keepValued`; `sessionUid`; `readParcelToolUsage`; `createParcelPortal` and `openParcelPortal`; the server Supabase client; `formatDateDmyFixed`; the host table; the safe-redirect guard.

Commit order (measured today on card 7: the gate answered FAIL:C:cite-not-in-rules, then FAIL:C:not-ruled, until the register row was committed alone before the commit that cites it): (0a) the new Spec 135 row alone (B3; its Ruling cell is RR-0547 verbatim); (0b) scripts/analysis/bylaw-validation/coa-expected/prereg-MF-52-2.json and docs/reports/panels/MF-52.json, RULED rows only (FE-05, FE-18, FE-31, FE-36, FE-37, FE-54, FE-59 and the new row), zero by-law moves, totals copied from the newest prereg at build; then the code. The round id is claimed by the lane with mkdir (next free at build).

B1. Sign-out (acceptance 1).
- NEW function `maxbldSignOutAction()` in src/lib/supabase/maxbld-actions.ts (the existing home of the MaxBLD auth actions). It calls the server client's `auth.signOut({ scope: 'local' })`, logs a failure with `logError`, clears the page cache for the layout, then `redirect('/login')` last and outside any try/catch. Reason for `local`: F3 and S126:1057.
- A failed sign-out call still redirects to `/login` only if the cookies are gone; if the call throws, the action re-reads the session and, when one remains, returns to `/account?error=SIGN_OUT`. Never a blank page.

B2. The portal with a flow (money file).
- src/lib/stripe/parcel-checkout.ts: `createParcelPortal(uid, flow = 'home')`, flow closed to `home | payment_method_update`. `payment_method_update` adds Stripe's `flow_data`. The return address becomes `${base}/account` in the LAST commit, once the page exists (card 7's pattern for checkout).
- src/app/(maxbld)/parcel-tool/subscribe/actions.ts: `openParcelPortal(flow)` passes the closed value through; an unknown value is treated as `home`.

B3. The binding, one closed-list growth (needs his sentence, Q4).
- static-page.schema.json: card 7 built the role `action` as a plans-section role carrying the closed key `plan`, required when the role is `action` and forbidden otherwise (4a6d8cd90). The role `action` also joins the prose roles, and the rule becomes: an `action` part carries exactly one of `plan` (basic | pro, in a plans section) or `act` (sign_out | manage_plan | payment_methods | invoices, in a prose section); no other role carries either. One part, one rule, no second role and no free text (read from the schema and binding on wf2/mcweb466).
- Register: a NEW Spec 135 row, the next free FE id claimed by mkdir at build; FE-59 is RULED for card 7 with its own text and lock and is not reopened. Ruling cell RR-0547 verbatim; Lock `src/tests/surfaces/static-web-binding.ui.test.tsx`; a Spec 128 section 4 dated note beside card 7's. Spec 136 is regenerated, so docs/reports/generated/rule-lists-by-kind.md moves.
- StaticBinding.tsx: `PART_KEYS` gains `act`; `checkPart` checks the pairing (`plan` in a plans section, `act` in a prose section) and fails closed on anything else; the `submit` check takes a closed name list (card 7's `choosePlan` plus the four); the form's server action is the function the mount passes under that name, `StaticActions` gains the four optional functions beside `choosePlan`, and a tree naming an action the mount did not pass throws. The `act` button posts no field. No click handler, no client state, no new component file, no new library. The Daylight class table gets two entries picked by the act (the quiet text style for sign_out, the row style for the three billing acts, from the mock); the dark table takes the same keys only if its type needs them, and a test fails any page without `look: daylight` that names an `act`.
- Prose `value` (title, heading, paragraph and item) is built by card 7 (FE-59) and reused; no new role. Each prose or plans part with a value names its read in the page table (fe.37).
- New prose role `notice` is NOT added: the payment-failed banner is a paragraph and the Payment methods button.

B4. The page.
- NEW surface `web_account` in scripts/surfaces/parcel_product/F06/surfaces/: descriptor and content. Session guard authenticated with its `auth_class_parity` check; web target only; `look: daylight`, declared unconditionally (RR-0546: no dark look anywhere). Surface ref claimed at build with mkdir, the next free; none is named here.
- Content: the phone's sentences copied word for word under the same key names where the key exists on the phone; new words only "Profile", "Email", "Plan", the two plan names (plan.name.basic and plan.name.pro, "Basic" and "Pro" as the mock and card 7 write them), "Manage plan", "Payment methods", "Invoices", "Go to Account" and card 7's other owed lines, the payment-failed sentence (the mock's, account.html:424), the one neutral action line, and the plans link text. The count and reset lines: the phone's templates stay in the content file under the phone's key names, the server fills them, and each finished line goes to its page part as the one value of a pass-through key whose text is exactly {value}, so fe.37's one slot holds and the shared-wording lock compares the phone templates. Excluded from the copy: account.delete, account.delete_page.*, account.back and account.plan.managed ("managed on the web" is wrong on the web); a test fails if any is present.
- static-page.json: `pages.web_account`, the seven states of section 3. bindings.json: one mount. converted-surfaces.json: one id; expected_count: 35 today, 38 once card 7's three pages are folded, so 39 here (measured at build, red first). maxbld-static.ts: one content entry.
- NEW src/lib/surfaces/maxbld-account.ts: the declared reads and the state choice.
  - Reads, each with the session uid as its only parameter: `readParcelToolUsage` (status and counts); one own SELECT of `plan_key` from entitlements for product parcel_tool (readParcelToolUsage selects plan_key but does not return it, and a new field on it would break the strict entitlement contract and the toEqual pins at parcel-tool-meter.logic.test.ts:299 and :308); one SELECT of `account_deleted_at` and `stripe_customer_id` from user_profiles by primary key; and the sign-in email, read from the verified session claims by one getClaims call in maxbld-account.ts. An empty or absent email (a phone-number sign-in) or the dev sentinel gives null: the Email row and the Profile heading are left out. The email is never passed to logInfo, logError or any context object. A non-UUID uid (dev mode) skips the reads: state empty.
  - The count sentence has two numbers and the binding takes one slot (fe.37). The server fills the phone's own template "{used} of {limit} reports used" from the content file and sends the finished line as the one value. No word is typed in code. The reset line is filled the same way; its date is derived (current_period_end, else the plan start, in whole months: MF-45 D-2 a), shown as the count's reset date and never as a billing date, and a trial's reset date can differ from its trial end date.
  - Status to state: `account_deleted_at` set, or status cancelled_pending_deletion: unauthorized (both columns are written together by the delete route, so a status without a date is a fixture case: the date sentence is drawn only when account_deleted_at is set, otherwise Log out alone). No row: empty. past_due with counts: partial. trial, active, admin_managed with counts: hit. expired, or an active plan whose counts are null: miss. A thrown read: degraded.
  - The deletion date is 30 days on, by `formatDateDmyFixed`, the typed 30 of the entitlement route (route.ts:41).
  - `?error=` is used only when it is one of the six portal codes or SIGN_OUT; nothing is echoed. ACCOUNT_PENDING_DELETION maps to unauthorized; NOT_SIGNED_IN to `/login?redirect=/account`; the rest, SIGN_OUT included, to error (the one neutral line).
  - admin_managed and any plan with no Stripe customer: the three billing rows are left out (one more column, `stripe_customer_id IS NOT NULL`, in the same profile read), so NO_CUSTOMER is not reachable by a button. admin_managed shows the plan name and counts and no added sentence (card 7 draws no billing for it either). The payment-failed banner sentence draws for every past_due (access is kept); its Payment methods button draws only with a stored customer, and every purchaser has one (parcel-checkout.ts:219-221), so a past_due row without one is an admin-set or fixture row and shows the sentence alone.
- NEW mount src/app/(maxbld)/parcel-tool/(static)/account/page.tsx (the route group does not change the URL, as (static)/help does not; a read failure then falls to (static)/error.tsx, web_maxbld_error, not to the search page's error boundary): force-dynamic; `sessionUid()` first, no session goes to `/login?redirect=/account`; then the terms gate (the existing `termsAccepted`, sending a person with no terms recorded to `/terms-accept?redirect=/account`, so billing is never reachable before terms: MF-46 D-2 (b), Spec 33 section 8); then the reads; passes the four actions.
- NEW src/app/(maxbld)/parcel-tool/(static)/account/actions.ts: three thin wrappers that call `openParcelPortal(flow)` and, on a returned code, `redirect('/account?error=<CODE>')` last and outside try/catch. No display text.
- host-policy.ts: one row, `{ path: '/account', match: 'exact', routeClass: 'authenticated', internal: '/parcel-tool/account' }` (protected path, owner y).

B5. Wiring (RR-0501).
- Reaching Account (Q1 A, RR-0544): `MAXBLD_POST_LOGIN` becomes `/account` while the web lookup is off; its own comment names it the post-login target (host-policy.ts:120-122), and it is the fallback of every absent or refused redirect and of /auth/callback, so all of those follow it. Pins that move red first: host-policy.logic.test.ts :230 (title) and :255 and :258 (the callback lands on the literal https://maxbld.ca/parcel-tool); maxbld-auth.logic.test.ts :84, :130 and :136-139 (literal %2Fparcel-tool fallbacks; the file joins the Files line). :231 uses the constant and follows it; :100 and :145 stay. What stays on search: requireParcelToolPage's two redirects (they carry where the visitor was, not a landing) and set-password's `next` with the LoginForm done link ("Search an address", web_login's own words, LoginForm.tsx:221; the returned `next` is unused): changing a web_login word is no ruling's (124a appendix: nothing is added that a ruling did not name), so a person who resets a password still lands on that link (risk 4). A test reds when MAXBLD_WEB_LIVE is true while the constant is still /account.
- Each row card 7 left to this card ("Go to Account", the header Account link, "Cancel any time in Account > Manage plan.") is built on card 7's FOLDED page table, content and goldens, in card 7's real states (its hit state, not "state 4"), as the approved mock draws it; "Manage it in Account." is not built (RR-0541 Q3's ruled line replaces it). The lane re-reads card 7 as folded and follows any row it changed.
- Account no-plan state links to `/subscribe`.
- tests/e2e/scenarios.json: the web `account` row's route becomes `/account`, owner text updated, still waits (the nightly harness is later, RR-0498 item 4); the `delete_account` row (:369-374) is re-owned in words to McWeb card 9 (RR-0546), and the MF-52 queue note records that web delete is card 9's.

B6. Docs and rows: dated notes in Spec 126 (W8 route `/account`, the §11b.3 row, the sign-out line), Spec 128 §4 and a new Spec 135 register row for the `act` key of the `action` role (B3), Spec 20 (the portal flow and return address), Spec 13 (the web sign-out and its scope); the regenerated handbook, the two 127 reports and the system map; the MF-52 queue row (status line and a dated note with RR-0496, RR-0501 RR-0544, RR-0546 and RR-0547, his approving sentence).

Card 7, as built and as owed (RR-0541 answered its Q2, Q3 and Q4; nothing below is conditional):

| Card 7 item | On wf2/mcweb466 | This card |
|---|---|---|
| Page key `look: daylight` | Built (4a6d8cd90) | `web_account` declares it; no dark fallback (RR-0541, RR-0546) |
| Prose role `link` | Built | Used for "Go to Account" and the plans link on the no-plan state; "Try again" on the failed state is the existing `retry` role, so every state keeps a drawn control |
| Plans role `action` and `choosePlan` | The schema, the binding and the `choosePlan` mount side are built (d51a29508) | B3 grows the same part by the closed key `act`: one code path |
| The ruled line on "You already have a plan" (RR-0541 Q3) | Read on the tip (card 7's pages, built there) | "Go to Account" sits under it |
| Card 7's pages, /subscribe host rows, `choosePlan` and the return-address change | Built on the tip the lane is cut from, wf2/mcweb466 (d51a29508; RR-0551) | The lane reads them there; if card 7's review changes the shared button or page parts, the pieces built on them are redone, and this card re-runs its checks on the folded tip |
| Plan name (`plan_key`) | Card 7's parcel-plans.ts has no plan-name map, and no usage read returns plan_key | maxbld-account.ts reads plan_key itself; the names are content keys |
| Card 7 B5 (a no-plan person sent from search to /subscribe) | Unchanged | Untouched here |

New strings: about 22 content keys in web_account.content.json, of which about 13 are the phone's own sentences. The new ones are shown to him before the push.

#### 5. TESTS FIRST
Each is red on the lane's cut tip before its code. The lane runs only the related tests through the commit hook; the full suite runs only through the push station.

- T1 NEW src/tests/maxbld-account-actions.infra.test.ts (mocked server client and Stripe lib):
  - sign-out calls `signOut` once with `{ scope: 'local' }`; planted `global` or no argument is red;
  - it redirects to `/login`, outside try/catch;
  - after a sign-out call that returns an error, and after one that throws, with a session still present, the action goes to `/account?error=SIGN_OUT` and logs; with none present it goes to `/login`;
  - each portal wrapper passes its closed flow; a returned code redirects to `/account?error=CODE`; a url redirects to it.
  - Red today: no function, no file.
- T2 src/tests/parcel-checkout.infra.test.ts: `payment_method_update` sends Stripe's flow data; `home` sends none; an unknown flow is `home`; the return address is `${base}/account` (:267 moves, red until the last commit). The deleted-account refusals stay green.
- T3 src/tests/parcel-checkout-actions.infra.test.ts: `openParcelPortal(flow)` forwards only the two closed values.
- T4 src/tests/surfaces/static-page.logic.test.ts: `web_account` validates. Planted: an `action` with both `plan` and `act`, with neither, with `plan` in a prose section or `act` in a plans section; an `act` outside the four values; `act` on a role other than `action`; `action` with an href; a number in a part. Red today: unknown role.
- T5 src/tests/surfaces/static-web-binding.ui.test.tsx: an `act` part renders a form with one submit button, no onClick and no posted field; a plan part still renders as card 7 built it; a tree naming an action the mount did not pass throws; every control is 44 px; a 375 px render of web_account holds the same; a prose value fills its one slot. Planted: a link drawn for an action.
- T6 NEW src/tests/surfaces/web-account.logic.test.ts:
  - the state for each of the six statuses, no row, a deleted profile, and a thrown read; a pending-deletion status with a null account_deleted_at (no date sentence, Log out alone); past_due with no stored customer (the banner sentence, no Payment methods button); a null, empty or absent email (no Email row, no Profile heading); the email never in a logger call (a planted email, every logger call searched); the plan name from a content key by the closed plan key, no capital typed in code; admin_managed (name and counts, no billing rows); none of the excluded phone keys present; no terms recorded sends the person to /terms-accept?redirect=/account; the dev sentinel gives empty with no read; every fixture from src/tests/factories.ts, extended for any missing field;
  - every read's only bound parameter is the session uid;
  - the count line equals the phone template filled with the same numbers;
  - **the shared-wording lock**: every key that web_account.content.json shares with mobile_parcel_account.content.json and mobile_parcel_opening.content.json has the same text; planted one changed word is red;
  - no billing row when there is no Stripe customer, a deleted account or admin_managed;
  - the code table is total over the six portal codes and SIGN_OUT, and SIGN_OUT draws the same neutral line as a portal code, which names neither billing nor sign-out; an unknown `?error=` falls to the stored state and echoes nothing;
  - the mount exports force-dynamic and gates on the session first;
  - the content file has no http, www, $ or digit.
- T7 src/tests/host-policy.logic.test.ts: the `/account` row is authenticated and rewritten; `/account` on another host is not MaxBLD; a signed-out visitor is sent to `/login?redirect=/account` and the safe-redirect guard keeps that path; `MAXBLD_POST_LOGIN` (Q1 A) with the red-first pins of B5 and the guard that reds if the web lookup is switched on while the constant is still /account.
- T8 goldens, src/tests/fixtures/surfaces/web_account/: seven, one per state. Pins move red first in surface-conformance, surface-validate and admin-media.golden; render-smoke covers the page. card 7's three pages, once folded, change only by the lines B5 adds; the golden directories of web_help, web_terms, web_privacy, web_landing and web_maxbld_error show no diff. src/tests/surfaces/auth-class-parity.infra.test.ts runs over every descriptor and checks web_account's authenticated guard against its host row (no edit expected; run it red-first).
- T9 src/tests/surfaces/nav-by-route.logic.test.ts: re-run; a form post is not a navigation control. Edited only if the lock reports the new buttons.
- T10 NEW src/tests/maxbld-account.security.test.ts (the security layer for an auth-guarded surface, standards 5.2): a sign-out or portal post with no session goes to /login?redirect=/account; /account signed out and with a foreign cookie goes to /login; a hostile or unknown `?error=` falls to the stored state, echoes nothing and is never a redirect target; the email and plan of one user never appear for another; the mount exports force-dynamic.

Red logs go in docs/reports/reviews/task-468/, each with its PASS line; each test file is run on its own with the "Run specific tests" command of the CLAUDE.md Allowed Commands table.

#### 6. SECURITY, MONEY AND FAILURE PATHS
Paths for the security review: maxbld-actions.ts (sign-out), parcel-checkout.ts and subscribe/actions.ts (portal), account/actions.ts, account/page.tsx, maxbld-account.ts, host-policy.ts.

- **Sign-out forgery.** Sign-out is a POST server action, never a GET address, so a link, an image or a prefetch cannot sign anyone out. The session cookie is sameSite lax (server.ts:31), so a cross-site form post carries no session. Next's own origin check on server actions is a third line (UNVERIFIED behind the host rewrite, as in card 7).
- **Scope.** `local` only: the phone and other browsers stay signed in (F3). Signing out everywhere is not offered.
- **Cache after sign-out.** The page is per user, force-dynamic and never cached; the action clears the client page cache before the redirect. Back after Log out re-requests the page and the middleware sends the visitor to `/login`. The walk gates it: the Account response's Cache-Control header is read and must hold no-store (or private and no-cache); the mount exports force-dynamic (T10) and the action clears the client cache before the redirect; if the header is wrong the push waits.
- **Dev mode.** In dev mode the middleware re-issues the dev cookie, so Log out returns to the page signed in. Production only behaviour; the walk is done on a non-dev stack.
- **Signed-out visitor.** Middleware: `/login?redirect=/account`. The mount's own check is the second line. An action called with no session returns NOT_SIGNED_IN and goes to the same address.
- **Portal.** Stripe-hosted (fe.50). The page sends a closed flow name and nothing else; the customer id comes from the stored row by the session uid. The returned address is accepted only on billing.stripe.com (parcel-checkout.ts:307).
- **Portal return.** Stripe returns to `/account`. The page reads nothing from the address and shows the stored state. A change made in the portal shows once the webhook lands; until then the old plan shows. No "confirming" state is added (risk 3).
- **Deleted account.** No billing row is drawn and the lib refuses again (:282-289). It is not signed out by force (Spec 96 note). It sees the date line and Log out. There is no web route to keep or delete the account here (Q3 B; both are McWeb card 9, RR-0546), and no sentence on the page promises one: the person keeps it by logging in on the phone, which has its own Keep path (task-271).
- **Expired plan.** No count is shown and no "no active plan yet"; the billing rows stay so a past customer can see invoices; the plans link shows if card 7's `link` exists.
- **Payment failed.** Access is kept (B6); the banner shows, and the card-update button shows with a stored Stripe customer (B4).
- **Double click.** Two portal sessions can be created; each is harmless and short-lived.
- **`?error=`.** Closed list, never echoed, never a redirect target.
- **Personal data.** The sign-in email (Q2 A, ruled), shown only to its owner, read from the verified session claims, never logged (T6 plants one and searches every logger call).
- Every catch logs with `logError`; no page 500s on a failed read. A returned portal code needs no second log: the lib logs PORTAL_NOT_CONFIGURED, STRIPE_NOT_CONFIGURED and UNEXPECTED itself (parcel-checkout.ts:293-319) and logs NO_CUSTOMER and the deleted refusals at info.

#### 7. DB IMPACT
None. No migration, no setting, no column. Verified: every value comes from existing columns (entitlements status, plan_key, current_period_end; user_profiles account_deleted_at, stripe_customer_id) and the saved portal id of migration 322.

The new SELECT in maxbld-account.ts moves scripts/steps/_schema/src-sql-ledger.json, rewritten with its generator before the commit that stages it.

#### 8. OPERATOR STEPS AND WALK
1. Q1 to Q4 are ruled: Q1 A, Q2 A, Q3 B (RR-0544) and Q4 A with his own sentence at RR-0547 (MD:2829-2832); nothing is asked again.
2. Owner y at the push (host-policy.ts, the queue file, the prereg, the panel record).
3. Task-71's steps if not yet done: the sandbox keys in the app's environment by his hand; the portal id saved in the admin (group "MaxBLD Stripe").
4. Read the new sentences before the push.
5. Walk, on a browser pointed at the MaxBLD host, not in dev mode, with the sandbox:
   - log in with a paid test account: the Account page shows "N of M reports used" and the reset date, the same numbers as the phone;
   - Manage plan opens Stripe; return lands on Account;
   - Payment methods opens Stripe's card page;
   - Log out lands on Log in; Back does not show the Account page; the phone is still signed in;
   - log in with a no-plan account: "This account has no active plan yet.";
   - type `/account` signed out: Log in, then Account after signing in;
   - an account pending deletion: the date line, no billing rows, no promise of a web keep;
   - Back after Log out: the Account response's Cache-Control header is read (the gate of section 6);
   - Payment methods: the saved portal configuration must have the payment-method update feature enabled in Stripe (the configuration of RR-0529, MD:2736), else the click lands on the one neutral line; the operator enables it first;
   - a past_due test account shows the banner; one with no stored customer shows the sentence alone;
   - a person with terms not recorded who types /account is sent to the terms step first.

#### 9. NOT BUILT HERE, AND WHERE IT GOES
- Full name edit, Save and "Name saved": a later card (needs a text box in the page binding). Email and plan name: built (Q2 A).
- Web Delete account and Keep my account: McWeb card 9 "MaxBLD web in Daylight" (RR-0546 and RR-0547; not yet cut, no task number), not a small card of its own.
- Notifications row: MF-59, task-270.
- Monthly extra-report limit: the overage row (Q:352).
- Tracked Lots count and header link: task-269, then MF-51.
- Header Lookup link and the full three-link top bar on the search page: the row that flips `MAXBLD_WEB_LIVE` (and Q1 B).
- A "confirming" state after the portal: not asked for; noted as risk 3.
- Sign out of every device: no ruling asks for it.
- The automated journey for the two McTest rows: MF-79.
- The Daylight restyle of the built dark pages (landing, Help, Terms, Privacy, the sign-in pages and the search page): McWeb card 9 (RR-0545, RR-0546).
- The phone Account page: unchanged.

#### 10. RISKS AND SIZE
1. The count line is filled on the server from a content template. If the unused-key check counts that template as an orphan, the fallback is one extra hidden-from-nobody key use in the page table; measured at build, red first.
2. The form-button role is new render code in the one web page binding. A mistake there touches Help, Terms and the landing; the goldens of web_help, web_terms, web_privacy, web_landing and web_maxbld_error must stay byte-identical (T8), and card 7's pages change only by the B5 lines.
3. After a plan change in the portal the page can show the old plan for some seconds.
4. Q1 A changes where every MaxBLD web sign-in lands. It must be reverted by the row that turns the web lookup on; that row gets a dated line, and a test reds if the switch flips with the constant unchanged.
5. Card 7's plan round is closed and its schema, binding and pages are built on its unfolded tip, which this lane is cut from (RR-0551). Expected merge conflicts after it folds: subscribe/actions.ts (`choosePlan` beside `openParcelPortal(flow)`), parcel-checkout.ts and its test (card 7's success and cancel addresses against the :267 return pin), the MAXBLD_ROUTES array and the host-policy tests, the converted, golden and string counts, and the static-page.schema.json comment; the lane re-reads card 7 on the tip before the first commit and again as folded.
6. The pins (converted count, golden count, string count) are not measured here.
7. Size M to L: GUESS, about 2.5 lane-days, because card 7's schema and binding are already built and this card grows the part by one key; no measured basis (the nearest comparable is card 7's own estimate). Q3 B and Q1 A are ruled, so no extra days are carried.

Files: scripts/analysis/bylaw-validation/coa-expected/prereg-MF-52-2.json, docs/reports/panels/MF-52.json, scripts/surfaces/_schema/static-page.json, scripts/surfaces/_schema/static-page.schema.json, scripts/surfaces/_schema/bindings.json, scripts/surfaces/_schema/converted-surfaces.json, scripts/surfaces/_schema/census/web-product.json, scripts/surfaces/_schema/surface-rule-map.json, scripts/surfaces/parcel_product/F06/surfaces/, src/components/surfaces/web/StaticBinding.tsx, src/lib/surfaces/maxbld-static.ts, src/lib/surfaces/maxbld-account.ts, src/lib/stripe/parcel-checkout.ts, src/lib/supabase/maxbld-actions.ts, src/app/(maxbld)/parcel-tool/(static)/account/, src/app/(maxbld)/parcel-tool/subscribe/actions.ts, src/lib/auth/host-policy.ts, scripts/steps/_schema/src-sql-ledger.json, tests/e2e/scenarios.json, src/tests/surfaces/static-page.logic.test.ts, src/tests/surfaces/static-web-binding.ui.test.tsx, src/tests/surfaces/surface-conformance.logic.test.ts, src/tests/surfaces/surface-validate.logic.test.ts, src/tests/surfaces/admin-media.golden.test.ts, src/tests/surfaces/render-smoke.logic.test.ts, src/tests/surfaces/contract-binding.logic.test.ts, src/tests/surfaces/nav-by-route.logic.test.ts, src/tests/surfaces/surface-goldens.ts, src/tests/surfaces/web-account.logic.test.ts, src/tests/fixtures/surfaces/, src/tests/host-policy.logic.test.ts, src/tests/parcel-checkout.infra.test.ts, src/tests/parcel-checkout-actions.infra.test.ts, src/tests/maxbld-account-actions.infra.test.ts, src/tests/maxbld-account.security.test.ts, src/tests/maxbld-web-pages.logic.test.ts, src/tests/maxbld-auth.logic.test.ts, src/tests/surfaces/auth-class-parity.infra.test.ts, docs/specs/02-web-admin/126_maxbld_surface_standard.md, docs/specs/02-web-admin/128_surface_standard_policy.md, docs/specs/02-web-admin/135_mcfrontend_decisions_register.md, docs/specs/02-web-admin/136_mcfrontend_handbook.md, docs/specs/02-web-admin/20_stripe_web_checkout.md, docs/specs/00-architecture/13_authentication.md, docs/specs/00-architecture/00_system_map.md, docs/reports/generated/127-surface-registry.md, docs/reports/generated/rule-lists-by-kind.md, docs/reports/generated/127-surface-review-queue.md, .cursor/MCFRONTEND-QUEUE.md, src/tests/surfaces/web-subscribe.logic.test.ts, src/tests/surfaces/web-subscribe.ui.test.tsx

Resolver, run on that line (`node scripts/analysis/rule-lists.mjs resolve --files "..." --type build --letter 1-2`): lists surface-136, eng-all, step-132, plan-protocol, inc-1-2, ms-1-2; "unmatched": []; no error.

Notes on the line:
- The two first-commit paths are the first two entries. The queue row is MF-52 (Q:396); no new MF row is needed. Its status line still names task-271 and must be rewritten for task-468 in the work commit.
- contract-binding.logic.test.ts, nav-by-route.logic.test.ts, maxbld-web-pages.logic.test.ts and surface-rule-map.json are touched only if a pin or a generator moves.
- Q1 B and Q3 A are not taken (RR-0544), so their files are not on the line. The resolver was re-run on the line above after these edits (the commit order, B3 and B5 add no new list).
- The registry row, the prereg and the panel record of the commit order are on the line; docs/reports/generated/rule-lists-by-kind.md moves with the regenerated handbook (card 7 moved it the same way).
- The Daylight look is card 7's built `look` key, so src/app/globals.css does not move.
- A generated file that moves outside the line stops the lane.

#### OPERATOR QUESTIONS
Ruled by the operator (RR-0544, RR-0547): Q1 A, Q2 A, Q3 B, Q4 A. The text below is the record of what was asked; the Q4 B branch, the Q3 A and Q1 B sizings and the "depends on" cells are not taken.
Q1. How a signed-in person reaches Account on the web. The mock puts Lookup, Tracked Lots and Account at the top of every signed-in page. Today sign-in lands on the web search page, which has no Account link and whose search is switched off.
- A: while the web lookup is off, sign-in lands on Account. One setting in the address table. The search page gets its top bar when the web tool goes live.
- B: sign-in keeps landing on search, and the search page gets an Account link now. This moves the shared search page files and the phone's copy of them; about a day more.
- Recommendation: A.

Q2. Rows the mock shows that the phone's first version left out: the plan name ("Basic") and the sign-in email.
- A: show both on the web, read-only. The plan name tells the person what Manage plan will change. Editing the name stays later.
- B: the same as the phone: neither.
- Recommendation: A.

Q3. Delete account on the web. The mock's web Account has a Delete account link, but the mock draws the delete page for the app only, and the server side works only for the app today.
- A: build it here: the phone's two-button page and words, plus Keep my account for a person inside the 30 days. About 1.5 days more; it reworks the delete and keep routes, so the security review grows.
- B: its own small card right after this one. Until then the web Account has no Delete link, and a person pending deletion sees the date and Log out.
- Recommendation: B. The card's acceptance names sign-out, plan, reports and support links; delete is in the app already.

Q4. One new part, which needs your own approving sentence (fe.31): a form button in a text section of the web page binding, with four closed actions (Log out, Manage plan, Payment methods, Invoices). No new component file.
- A: approve.
- B: approve Log out and Manage plan only; Payment methods and Invoices are left out and the payment-failed banner points to Manage plan.
- Recommendation: A. Without the form button nobody can sign out on the web.

Engineering choices, not his:
- Sign-out ends this browser's session only.
- Sign-out and billing are form posts, not addresses.
- No separate web no-plan page; the plans page and the Account no-plan state serve it.
- The portal return address moves to `/account` in the last commit.
- State names are mapped onto the closed list (section 3).

#### UNVERIFIED
- Whether Next checks the origin of a server action behind the maxbld.ca rewrite; whether a force-dynamic page sends no-store; whether the action's cache clear is enough for Back. The walk step covers all three.
- Stripe facts from memory, not checked against its docs (Context7 was not available read-only): the portal `flow_data` type `payment_method_update`; that the portal home lists invoices and payment methods under his portal configuration; that there is no invoices-only page.
- The closed list of 14 state names and the golden keying: taken from card 7's F10, not re-read.
- Whether the unused-key check, surface-validate and the conformance arms accept a server-filled template key, a `value` on prose text and the new role without their own edits; the new pin counts.
- The surface ref: claimed by mkdir at build, the next free; none is named here.
- Whether the task-71 operator steps are done (keys, the portal id saved); no database was read.
- Whether the shared footer draws "© MaxBLD".
- How the MaxBLD pages are reached for a non-dev local walk.
- Whether the built search pages are light after MF-92; I confirmed only that the plain-page binding and the layout are dark.
- Not read: Spec 20 whole, Spec 13 whole, Spec 128 §4 and the Spec 135 text the notes go into, the web_landing descriptor, the mock's stylesheet and screenshots (frame text and design notes were read whole for account, delete-account, no-plan and login), SP/build.mjs, task-71's body beyond its header, card 7's hb-v1.txt.
- A note on a source: the frame-check file is written in the form of an agent's report. I treated it as a list to verify, and checked frames 2, 5, 15 and 17 against the mock and the rulings myself.

STATUS: ready

Plan review round 1: 58 folded, 0 task, 0 ruling, 0 wontfix, 6 pile; grounder docs/reports/reviews/task-468/GROUNDER-PLAN.md; triage docs/reports/reviews/task-468/TRIAGE-PLAN.md
plan-compliance-inc-1-2#1 HIGH folded read from the verifi
plan-compliance-inc-1-2#2 HIGH folded web_account declares
plan-compliance-inc-1-2#3 MED folded Q1 A, Q2 A, Q3 B (RR
plan-compliance-inc-1-2#4 MED folded Each row card 7 left
plan-compliance-ms-1-2#1 HIGH folded web_account declares
plan-compliance-ms-1-2#2 HIGH folded RR-0541 (MD:2790-279
plan-compliance-ms-1-2#3 MED folded fe.31's approving se
plan-compliance-ms-1-2#4 MED folded read from the verifi
plan-compliance-plan-protocol#1 HIGH folded RR-0541 (MD:2790-279
plan-compliance-plan-protocol#4 MED folded read from the verifi
plan-compliance-step-132#1 HIGH folded web_account declares
plan-compliance-step-132#2 HIGH folded read from the verifi
plan-compliance-step-132#3 MED folded fe.31's approving se
plan-compliance-step-132#4 MED folded its words are the ap
plan-compliance-surface-136#1 HIGH folded fe.31's approving se
plan-compliance-surface-136#2 HIGH folded web_account declares
plan-compliance-surface-136#3 MED folded a NEW Spec 135 row,
plan-engineering-eng-all#2 MED folded T10 NEW src/tests/ma
plan-engineering-eng-all#3 MED folded a 375 px render of w
plan-error-paths#1 MED folded That didn't work. Tr
plan-error-paths#2 MED folded after a sign-out cal
plan-error-paths#3 MED folded the date sentence is
plan-error-paths#5 MED folded Card 7 item | On wf2
plan-error-paths#6 MED folded The walk gates it: t
plan-security#1 MED folded The walk gates it: t
plan-ux#1 MED folded That didn't work. Tr
plan-ux#2 MED folded Card 7 item | On wf2
plan-ux#5 MED folded read from the verifi
in#1 HIGH folded part carries exactly
in#2 HIGH folded Commit order (measur
in#3 MED folded Pins that move red f
in#4 MED folded so billing is never
in#5 HIGH folded read from the verifi
in#6 MED folded No Keep my account h
in#7 MED folded Card 7's real states
in#8 MED folded the route group does
rc#2 HIGH folded read from the verifi
rc#3 MED folded the date sentence is
rc#4 MED folded the name is a conten
rc#5 MED folded its date is derived
rc#6 MED folded so billing is never
rg#1 MED folded Pins that move red f
rg#2 HIGH folded part carries exactly
rg#3 MED folded fe.31's approving se
rg#5 MED folded the golden directori

## Implementation Notes
2026-11-26 (task-271, McApp card 2): shared wording. The phone Account and no-plan page text (mobile_parcel_account.content.json and the Opening's no-plan page) and the web no-plan and web Account pages are to use the same words. Web no-plan and web Account: task-468 (plan section 9 of task-271). Full name and email on Account: task-468 or a later card.

Dated note 2026-11-28 (M-246, prior text kept; RR-0541 · task-468 · Backlog; operator, verbatim: "Sorry, use the existing stripe prices.  All the mocks are approved. Daylight only.  Page after purchase A. New parts. Approved")

Dated note 2026-11-28 (M-246, prior text kept; RR-0544 · task-468 · Backlog; operator, verbatim: "1a 2 a - sotre on first open - just ensure this hasnt bee n built already Card 4 1a 2 yes 3 a Card 8 1A 2. a 3.b we also creating larger cards/tasks. This works better with out process so keep that in mind. 4a what are the major tasks remaining in McApp and McWeb? Let's me see the line-up per lane and the dependencies")

Dated note 2026-11-28 (M-246, prior text kept; RR-0545 · task-468 · Backlog; operator, verbatim: "Regarding the McWeb line-up ensure that we are using the MaxBLD Lot Intelligence aritfact in teh Daylight mode - this is the key approved landing page")

Dated note 2026-11-28 (M-246, prior text kept; RR-0546 · task-468 · Backlog; operator, verbatim: "1 yes and add teh account delete 2. approved 3. when the push completed. All web is done in Daylight.  Every web or app page is in Dayligtht - no confusion")

Dated note 2026-11-28 (M-246, prior text kept; RR-0547 · task-468 · Backlog; operator, verbatim: "1. approved - form button on web Account page 2. approved 3. done.")

Dated note 2026-11-28 (M-246, prior text kept; RR-0551 · task-468 · Backlog; operator, verbatim: "do it !")

2026-11-28 taken on the board at lane launch (lane BL-MCWEB468, worktree /Users/brettpreston_macmini/Buildo-wt-mcweb468, branch wf2/mcweb468), RR-0240

2026-11-28 merge (lane BL-MCWEB468; RR-0551, MD:2850 "do it !"): card 7 brought in by git merge wf2/mcweb466 (tip d51a29508), merge commit 76af6776d through the real hooks (related run 1336 passed, GATE OK, POLICY CHECKS OK); one conflict, the task-466 notes block (both sides appended notes), resolved by keeping both blocks in order (board side first), no other file edited. Verified on the tip: the /subscribe host rows, choosePlan, look daylight, prose link and mark, the plans action, register row FE-59, expected_count 38; current-checks clean (emit-mobile-surfaces --check, generate-surface-registry --check, rule-lists page --check).

2026-11-28 commit 0 (lane BL-MCWEB468): prereg-MF-52-2.json (round 211, claimed in ~/Buildo-scratch/ids/round-211; no by-law path, nothing moves; rules[] FE-05, FE-18, FE-31, FE-36, FE-37, FE-54, FE-59 and FE-60; totals copied from prereg-MF-86-2.json, the newest prereg) and the panel record docs/reports/panels/MF-52.json rewritten for task-468 (the task-271 record kept as a note), committed alone and first (.cursor/MCBYLAWS-QUEUE.md:109). Departure from plan section 4 commit order (0a row, 0b prereg): the prereg comes first and already lists FE-60, then the row alone, then the work: the card 7 order (c559fe017, 0cd0d503a, 523856fe3), which the gate accepted; gate arm C reads the register and the prereg at the parent of the citing commit, so both are in place before B3. Ids claimed: round-211, FE-60.

2026-11-28 B1 red (lane BL-MCWEB468): T1 sign-out part (src/tests/maxbld-account-actions.infra.test.ts) staged alone with the task file; the commit attempt is refused (red-B1.out in the lane folder).

2026-11-28 B1 (lane BL-MCWEB468): maxbldSignOutAction in src/lib/supabase/maxbld-actions.ts: auth.signOut({ scope: 'local' }) (this browser only, F3), revalidatePath('/', 'layout'), redirect last outside try/catch to /login; a failed sign-out that leaves a session (or a re-read that throws) goes to /account?error=SIGN_OUT and logs. Spec 13 §3.3 dated note. T1 sign-out part red first (red-B1.out: typecheck refusal, no exported member maxbldSignOutAction).

2026-11-28 B2 red (lane BL-MCWEB468): T2 (parcel-checkout.infra) and T3 (parcel-checkout-actions.infra) staged alone with the task file; the commit attempt is refused (red-B2.out).

2026-11-28 B2 (lane BL-MCWEB468): createParcelPortal(uid, flow = 'home') with the closed list PORTAL_FLOWS (home | payment_method_update) and portalFlowOf (anything else is home); payment_method_update sends flow_data { type: 'payment_method_update' } (checked in the installed stripe 22.1.0 types, BillingPortal SessionCreateParams.FlowData.Type: resolves that plan UNVERIFIED item); openParcelPortal(flow) forwards only the closed value. The return address stays /parcel-tool until the last work commit. The actions test mock keeps the real module's portalFlowOf (only the two Stripe-calling functions faked, the db faked). Spec 20 dated note; system map regenerated. T2, T3 red first (red-B2.out: typecheck refusal, 5 errors).

2026-11-28 B3 red (lane BL-MCWEB468): T4 (static-page.logic, the act key block; card 7's prose roles pin moved with a dated comment) and T5 (static-web-binding.ui block (g)) staged alone with the task file; the commit attempt is refused (red-B3.out).

2026-11-28 B3 (lane BL-MCWEB468): static-page.schema.json: part.act closed to sign_out | manage_plan | payment_methods | invoices; prose roles gain action; the action rule is exactly one of plan or act (oneOf), neither on any other role; prose items refuse plan, plans items refuse act. StaticBinding.tsx: PART_KEYS gains act; checkPart pairs plan with a plans section and act with a prose section and fails closed; a prose action is a form Stack with one submit Button (no name, no value, no click handler) whose submit names the mount action (closed list choosePlan, signOut, managePlan, paymentMethods, invoices); StaticActions gains the four; a missing action throws; an act on a page without look daylight throws (RR-0546); two Daylight classes (the quiet Log out, the full-width billing row; no chevron glyph, no part draws it), the dark table carries the same keys for its type. Spec 128 §4 dated note; Spec 136 and surface-rule-map.json regenerated (generate-surface-handbook.mjs --write); rule-lists-by-kind.md regenerated (rule-lists.mjs page --write). T4, T5 red first (red-B3.out: related run 9 failed); card 7's prose roles pin moved with a dated comment.

2026-11-28 B4 red (lane BL-MCWEB468): T6 web-account.logic (new), T10 maxbld-account.security (new), T1 portal-wrapper part (maxbld-account-actions.infra), T7 the /account row (host-policy.logic), T5 (g2) the web_account goldens render (static-web-binding.ui), and the T8 count pins (surface-conformance, surface-validate, admin-media.golden, static-page, static-web-binding, maxbld-web-pages) staged alone with the task file; the commit attempt is refused (red-B4.out).

2026-11-28 B4 (lane BL-MCWEB468): the web Account page, web_account S-101 (claimed ~/Buildo-scratch/ids/S-101), STATIC, look daylight, at maxbld.ca /account (host-policy.ts: one authenticated row, a protected path, owner y at the push). Seven states (hit, partial, miss, empty, degraded, unauthorized, error) in static-page.json; content web_account.content.json (24 keys; the shared phone keys account.title, account.no_plan.text, account.failed.text, account.retry, account.sign_out word for word); census row, descriptor (--emit-descriptors), bindings.json mount, converted-surfaces.json (expected_count 38 -> 39), STATIC_CONTENT entry; 7 goldens from the repo golden builder (buildGoldens, lane script edits/write-goldens.ts; the plain pages', landing's and card 7's 18 goldens unchanged). src/lib/surfaces/maxbld-account.ts: accountSession (session then terms gate), readSessionEmail (one getClaims; never logged), readAccount (readParcelToolUsage, one profile SELECT, card 7's readPlanKey; state from the stored rows first; the closed code table over the six portal codes and SIGN_OUT; billing acts only with a stored customer, not deleted, not admin_managed). Mount (static)/account/page.tsx (force-dynamic) and actions.ts (managePlan, paymentMethods, invoices over openParcelPortal). Spec 126 §11b.7 W8 dated note; 127 reports and the SQL ledger regenerated. Departures: (1) the count, reset and deletion lines are filled from the phone content files themselves (mobile_parcel_account account.plan.used, account.plan.resets; mobile_parcel_opening opening.deleted.text), not copies in the web content file: a copied template is an orphan key to SV-SBIND (scripts/surfaces/screen-checks.mjs:404), and one home is the stronger shared-wording lock; the plan names are card 7's plans.<key>.name (its readSuccess pattern), not new plan.name.* keys, for the same reason. (2) Try again on the degraded state is a prose link to /account, not the retry role: the retry role is a client callback (an error boundary's reset) that a server page cannot pass, so it would draw a disabled button (FE-36: navigation is a route). (3) On the payment-failed state the one Payment methods button sits under the banner sentence and the plan rows keep Manage plan and Invoices, so no button is drawn twice. (4) Fixtures inline (card 7 pattern): src/tests/factories.ts is not on the Files line. (5) The session read is in maxbld-account.ts (accountSession over sessionUid), so the mount under (static) imports no gate module (static-page T5 still holds; its file list pin gains the two files with a dated comment). (6) The 375 px render of T5 is the 44 px size check on every control (jsdom has no layout). Tests T6, T7, T10, the T1 wrapper part, T5 (g2) and the T8 pins red first (red-B4.out: typecheck refusal, 6 errors, missing modules).

2026-11-28 B5 red (lane BL-MCWEB468): the post-login pins (host-policy.logic: the fallback title, the callback lands on /account twice, the switch guard; maxbld-auth.logic: the terms action next and maxbldAfterSignIn three times) staged alone with the task file; the commit attempt is refused (red-B5.out).

2026-11-28 B5 part 1 (lane BL-MCWEB468): MAXBLD_POST_LOGIN becomes '/account' while the web lookup is off (RR-0544 Q1 A), so every absent or refused MaxBLD redirect, the terms step and /auth/callback land on Account; requireParcelToolPage's two redirects and set-password's next stay on search (plan B5). A host-policy test reds when MAXBLD_WEB_LIVE is true while the constant is still /account. tests/e2e/scenarios.json: the web account step's route is /account (still waits, MF-79 second pass); the delete_account step is re-owned in words to McWeb card 9 (RR-0546), owner field kept MF-52 (the catalogue check needs a queue row id; card 9 has none yet). Red first (red-B5.out: related run 5 failed).

2026-11-28 last work commit red (lane BL-MCWEB468): T2's return address pin (parcel-checkout.infra) staged alone with the task file; the commit attempt is refused (red-B6.out).

2026-11-28 last work commit (lane BL-MCWEB468): the Customer Portal return_url moves from /parcel-tool to /account (parcel-checkout.ts), after the page exists (ac3a5eeb0); Spec 20 dated note. Spec 126 §11b.7 dated note on the W8 wiring (sign-in lands on Account while the web lookup is off, the portal returns to Account, Log out lands on Log in). Rows: the MF-52 status line replaced (RUNNING for task-468; next the station suite, the output review, the grounder, the owner y and the operator steps) with a dated note carrying RR-0496, RR-0501, RR-0544, RR-0546 and RR-0547 verbatim. T2 return pin red first (red-B6.out: related run 1 failed). Owed, outside the Files line: the card 7 rows of B5 (Go to Account under You already have a plan, the header Account link on the three plans pages, Cancel any time in Account > Manage plan.) need src/tests/surfaces/web-subscribe.logic.test.ts, whose exact link and content lists pin card 7's pages; reported to the orchestrator, not built.

2026-11-28 (lane BL-MCWEB468; orchestrator pre-approved decision D-93, ~/Buildo-scratch/DECISIONS-PREAPPROVED-20261108.md; precedent D-91): the Files line gains src/tests/surfaces/web-subscribe.logic.test.ts, card 7's own test, whose blocks (b), (e) and (f) pin the exact link and content lists of the three plans pages, so the three card 7 rows of B5 (part 2, in the grounded plan) cannot be committed without it. The path was missed by the plan, not a new scope; no other path is added.

2026-11-28 B5 part 2 red (lane BL-MCWEB468; D-93): web-subscribe.logic (blocks b, e, f moved with dated comments; a new block for the three rows) and the string pins (surface-conformance, surface-validate) staged alone with the task file; the commit attempt is refused (red-B5b.out).

2026-11-28 B5 part 2 (lane BL-MCWEB468; D-93): the three card 7 rows on card 7's pages as the approved mock draws them: the header Account link (nav, /account) on every state of web_plans, web_checkout_success and web_checkout_cancel; Go to Account (prose link, /account) under You already have a plan on the plans hit state (plans.html:304); Cancel any time in Account > Manage plan. (a second plans foot, plans.cancel) on the empty and partial states (plans.html:269). Manage it in Account. is not built (RR-0541 Q3). Content keys nav.account (three files), hit.account, plans.cancel; the 11 card 7 goldens rewritten by the golden builder (the other 14 web goldens unchanged). Red first (red-B5b.out: related run 7 failed).

2026-11-28 (lane BL-MCWEB468; orchestrator pre-approved decision D-94, ~/Buildo-scratch/DECISIONS-PREAPPROVED-20261108.md; precedent D-93): the Files line gains src/tests/surfaces/web-subscribe.ui.test.tsx, card 7's render test: the station suite on 563b8019e failed in it (~/Buildo-scratch/push-station/fail/563b8019ea555cc66f2642a12b8089519618b887.fail, T14 :61, web_plans empty plans.cancel), because its decode helper reverses only three of the five characters React escapes, so the approved sentence "Cancel any time in Account > Manage plan." (RR-0553, wording fixed) is not found in the html. No other path is added.

2026-11-28 fix (lane BL-MCWEB468; D-94): the station suite on 563b8019e failed 1 of 28,796 (~/Buildo-scratch/push-station/fail/563b8019ea555cc66f2642a12b8089519618b887.fail; web-subscribe.ui T14 :61, web_plans empty plans.cancel): cause confirmed by reading: React writes > in text as &gt; (escapeTextForBrowser, node_modules/react-dom/cjs/react-dom-server-legacy.node.development.js:688-717), and the test's decode helper reversed only ' " and &. The helper now reverses the whole table (& < > " '), &amp; last, so every content key compares raw; the wording (RR-0553) is unchanged. Red: the station fail record. Same pattern, not widened (no string of theirs holds < or > today; & ' " are already decoded): the decode copies in static-web-binding.ui, web-landing.ui and search-web-binding.ui; web_account's strings hold none of < > (its golden render (g2) passed in B4).

## References
- docs/reports/reviews/task-468/GROUNDER-PLAN.md
- docs/reports/reviews/task-468/TRIAGE-PLAN.md
- docs/reports/reviews/task-468/seat-integration-1.md
- docs/reports/reviews/task-468/seat-reality-check-1.md
- docs/reports/reviews/task-468/seat-regression-1.md
- compliance:surface-136 docs/specs/02-web-admin/136_mcfrontend_handbook.md
- compliance:eng-all docs/specs/00_engineering_standards.md
- compliance:step-132 docs/specs/01-pipeline/132_step_standard_handbook.md
- compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
- compliance:inc-1-2 backlog/docs/increments/doc-3 - Increment-1-2-requirements.md
- compliance:ms-1-2 backlog/milestones/m-2 - increment-1·c-launch-shared-parts-[1-2].md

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
- RR-0496 app first: the app tasks grouped as McApp (incl. saving a lot or report); McWeb pages; McLive and McNightlyTests proposed for later — "These grouped tasks are McApp." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2583)
- RR-0497 loading plan: 1 A, 2 A, 3 A; saving a lot is McApp; no cloud database move until the increments are complete
- RR-0156 Push 6 literal test
- RR-0498 McApp and McWeb: Account first version yes; nightly tests later; card for plans, success and cancel pages; 8 db test failures onto the loose-ends card; paid test user to its limit on the test database — "Obviously, users will need to save lots 3. y 4. yes later 5. y" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2593)
- RR-0499 the MaxBLD app lives inside the one project (A); search page not converted to table rows; Expo upgrade yes
- RR-0500 saving a lot builds now with McApp
- RR-0501 Increment 1-C plan approved: McApp four cards first, then McWeb three with wiring; polish and later items to the last increment — "So we have four mega tasks for McApp - that looks good and three for McWeb." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2608)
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
- RR-0523 McApp card 2: no-plan page at the front door; delete by a second screen; no plan name; Q1 and Q3 to be mocked — "for q2 it belongs at the front door - why make them search first" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2710)
- RR-0524 McApp card 2: sign-in boxes on the sign-in page itself, no Back step
- RR-0525 McApp card 2: four new button actions, the Account binding and the Delete account page approved — "3 yes" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2718)
- RR-0526 Docs-only fixes keep round 2; McApp card 2 Account binding file approved — "approved McaPP card 2 The approval sentence for the Account binding file (McApp card 2)" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2722)
- RR-0527 Semi lots get their own loading animation; interior renovation zooms inside by a cut-away
- RR-0161 Work pulling
- RR-0528 Walk fixes split in two cards: search-page fixes, loading-animation work
- RR-0529 McWeb checkout card: text boxes on the existing settings card, map saved automatically, manual drill closes it, retitle — "1a 2a 3a 4a" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2734)
- RR-0530 File-list check: do it without its own process, or inside a bigger task
- RR-0531 Start card 3 plan and walk-fix drafts; card 7 waits for checkout
- RR-0532 Walk-fix cards: W1 A, W2 A, W4 B, W5 A, W6 B, W8 A, W9 yes; W3 the animation wheel with real numbers or none; W7 to be shown
- RR-0533 Card 3: the earlier Tracked Lots mock is the design; the cut-down sketch is rejected — "this new version is missing most of the key items" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2752)
- RR-0534 W7 A; the animation's end cover is the approved report's own top with the landing-page icon
- RR-0535 Card 3: own table; new parts approved; report button reads Tracked; Q3 Q4 open
- RR-0536 Card 3: the three added sentences approved
- RR-0537 Tracked Lots row shows the favourite; heart is a report function next increment; CoA number for the favourite wanted
- RR-0162 Answer ONE-1
- RR-0538 Tracked Lots: largest option until a favourite; the number source left to the orchestrator's recommendation (A or C); \"View report\", branded
- RR-0539 Recommendations accepted: fix card for the three history-read tests; \"Largest option: …\"; icon beside \"View report\"
- RR-0541 McWeb card 7: existing Stripe prices; Daylight; page after purchase A; new parts approved — "Sorry, use the existing stripe prices.  All the mocks are approved. Daylight only.  Page after purchase A. New parts. Approved" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2791)
- RR-0542 Tracked Lots: empty size slot Not yet evaluated; Address not published; option names approved; largest option stands
- RR-0543 Tracked Lots list source C (stored result only); task-265 planned now
- RR-0544 answers on card 7, card 4, card 8, store on first open; larger cards — "1a 2 a - sotre on first open - just ensure this hasnt bee n built already Card 4 1a 2 yes 3 a Card 8 1A 2. a 3.b we also creating larger cards/tasks. This works better with out process so keep that in mind. 4a what are the major tasks remaining in McApp and McWeb? Let's me see the line-up per lane and the dependencies" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2809)
- RR-0545 the landing page is the MaxBLD Lot Intelligence artifact in Daylight — "Regarding the McWeb line-up ensure that we are using the MaxBLD Lot Intelligence aritfact in teh Daylight mode - this is the key approved landing page" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2819)
- RR-0546 McWeb card 9 with web account delete approved; card 8 form button approved; every web and app page is Daylight — "1 yes and add teh account delete 2. approved 3. when the push completed. All web is done in Daylight.  Every web or app page is in Dayligtht - no confusion" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2824)
- RR-0547 the form button on the web Account page approved; card 9 approved — "1. approved - form button on web Account page 2. approved 3. done." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2830)
- RR-0548 McWeb card 9 answers Q1 B Q2 B Q3 A
- RR-0163 Answer ONE-2
- RR-0549 McWeb card 9 five new parts approved
- RR-0550 generated 127 surface reports exempt from the output review
- RR-0551 cut McWeb card 8 lane now on card 7 unfolded branch — "do it !" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2850)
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
- RR-0496 app first: the app tasks grouped as McApp (incl. saving a lot or report); McWeb pages; McLive and McNightlyTests proposed for later (names RR-0496) — "These grouped tasks are McApp." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2583)
- RR-0498 McApp and McWeb: Account first version yes; nightly tests later; card for plans, success and cancel pages; 8 db test failures onto the loose-ends card; paid test user to its limit on the test database (names RR-0498) — "Obviously, users will need to save lots 3. y 4. yes later 5. y" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2593)
- RR-0501 Increment 1-C plan approved: McApp four cards first, then McWeb three with wiring; polish and later items to the last increment (names RR-0501) — "So we have four mega tasks for McApp - that looks good and three for McWeb." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2608)
- RR-0523 McApp card 2: no-plan page at the front door; delete by a second screen; no plan name; Q1 and Q3 to be mocked (names RR-0523) — "for q2 it belongs at the front door - why make them search first" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2710)
- RR-0525 McApp card 2: four new button actions, the Account binding and the Delete account page approved (names RR-0525) — "3 yes" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2718)
- RR-0526 Docs-only fixes keep round 2; McApp card 2 Account binding file approved (names RR-0526) — "approved McaPP card 2 The approval sentence for the Account binding file (McApp card 2)" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2722)
- RR-0529 McWeb checkout card: text boxes on the existing settings card, map saved automatically, manual drill closes it, retitle (names RR-0529) — "1a 2a 3a 4a" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2734)
- RR-0533 Card 3: the earlier Tracked Lots mock is the design; the cut-down sketch is rejected (names RR-0533) — "this new version is missing most of the key items" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2752)
- RR-0541 McWeb card 7: existing Stripe prices; Daylight; page after purchase A; new parts approved (names task-468, RR-0541) — "Sorry, use the existing stripe prices.  All the mocks are approved. Daylight only.  Page after purchase A. New parts. Approved" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2791)
- RR-0544 answers on card 7, card 4, card 8, store on first open; larger cards (names task-468, RR-0544) — "1a 2 a - sotre on first open - just ensure this hasnt bee n built already Card 4 1a 2 yes 3 a Card 8 1A 2. a 3.b we also creating larger cards/tasks. This works better with out process so keep that in mind. 4a what are the major tasks remaining in McApp and McWeb? Let's me see the line-up per lane and the dependencies" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2809)
- RR-0545 the landing page is the MaxBLD Lot Intelligence artifact in Daylight (names task-468, RR-0545) — "Regarding the McWeb line-up ensure that we are using the MaxBLD Lot Intelligence aritfact in teh Daylight mode - this is the key approved landing page" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2819)
- RR-0546 McWeb card 9 with web account delete approved; card 8 form button approved; every web and app page is Daylight (names task-468, RR-0546) — "1 yes and add teh account delete 2. approved 3. when the push completed. All web is done in Daylight.  Every web or app page is in Dayligtht - no confusion" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2824)
- RR-0547 the form button on the web Account page approved; card 9 approved (names task-468, RR-0547) — "1. approved - form button on web Account page 2. approved 3. done." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2830)
- RR-0551 cut McWeb card 8 lane now on card 7 unfolded branch (names task-468, RR-0551) — "do it !" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2850)
- Card 8 wording on the plans pages approved: Go to Account; Cancel any time in Account > Manage plan. (names task-468) — "looks good! " (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2860)
- All of card 8's new Account-page wording approved (names task-468) — "meant for all of it" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2865)

## Prior reviews and lane reports
### task-468 (this task)
- docs/reports/reviews/task-468/FINDINGS-PLAN.md
- docs/reports/reviews/task-468/FOLD-CHECK.md
- docs/reports/reviews/task-468/GROUNDER-PLAN.md
- docs/reports/reviews/task-468/QUESTIONS-RULED.md
- docs/reports/reviews/task-468/TRIAGE-PLAN.md
- docs/reports/reviews/task-468/seat-integration-1.md
- docs/reports/reviews/task-468/seat-reality-check-1.md
- docs/reports/reviews/task-468/seat-regression-1.md
- docs/reports/lanes/2026-11-26/BL-MCAPP271/REPORT.md (lane report naming task-468)

## Dependencies
- (none)
