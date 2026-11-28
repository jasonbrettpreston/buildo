---
id: TASK-468
title: 'McWeb: web sign-out and the web Account page (W8), wired'
status: LATER
assignee: []
created_date: '2026-11-25T19:49:00Z'
updated_date: '2026-11-28T15:07:00Z'
labels:
  - McWeb
milestone: m-2
dependencies: []
type: build
ordinal: 162210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Opened by the operator's ruling RR-0501 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2608, verbatim 'So we have four mega tasks for McApp - that looks good and three for McWeb.' and 'for McWeb also need to include wiring here') and RR-0496 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2583, verbatim 'signin/signout, Check-out/Account pages'). McWeb card 3 of 3. Today nothing under the MaxBLD web pages signs a user out, and the web Account page (Spec 126 W8) does not exist. It shares its wording with the app Account page (task-271). Includes the wiring of the pages to their actions. Not planned yet: no plan, no Files line.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 A signed-in web user can sign out
- [ ] #2 The web Account page shows the plan and reports used, with support links, wired to live data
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
Operator answers, RR-0544 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2808-2816, decision-325): Q1 A, sign-in lands on Account while the web lookup is off. Q2 A, the plan name and the sign-in email are shown read-only. Q3 B, web delete account is NOT built in this card (it joins a larger later card; the web Account has no Delete link here, and a person pending deletion sees the date and Log out). Q4 A, the form button with its four closed actions (Log out, Manage plan, Payment methods, Invoices); fe.31 asks for his own approving sentence and "4a" is short of it: asked once on 2026-11-28, so the part is built as planned and the sentence is recorded before the fold. Read sections 4 to 9 below with these answers; the OPERATOR QUESTIONS section is kept as the record of what was asked.

Planner: Cairn-Plan-468
Plan id: PLAN-468-v1

Card task-468, McWeb card 8 of 8 (web sign-out and the web Account page, Spec 126 W8, wired). Planned read-only on /Users/brettpreston_macmini/Buildo-wt-board, branch wf2/board, tip 22856feed. Nothing written; no test, hook, generator or model call run; no env file opened. Domain mode: Cross-Domain (MaxBLD web pages, auth and Stripe actions). Provider: claude (money and auth).

Four things the brief did not expect:
- **The queue row exists: MF-52.** Its title says "web (W8) and app (A6)" and "sign out" (.cursor/MCFRONTEND-QUEUE.md:396). So the prereg is prereg-MF-52-2.json (MF-52-1 is task-271's) and the panel record docs/reports/panels/MF-52.json already exists and is rewritten.
- **The portal action is already built** and refuses a deleted account (src/lib/stripe/parcel-checkout.ts:271-321; `openParcelPortal`, src/app/(maxbld)/parcel-tool/subscribe/actions.ts:42-52). No page calls it.
- **No web sign-out exists anywhere**, Buildo or MaxBLD. And the library's sign-out default would also sign the phone out (F3).
- **A signed-in web user has no way to reach an Account page.** The web search page has no Account link, and adding one moves shared phone files (F9, Q1).
- New since card 7's plan: RR-0540 (MD:2785, 2026-11-28) answered card 7's Q1 only. Its Q2 (look), Q3 (page after purchase) and Q4 (new parts) are still open. I do not re-ask them.

## 1. RULES QUOTED
MD = ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md. Q = .cursor/MCFRONTEND-QUEUE.md. HB = docs/specs/02-web-admin/136_mcfrontend_handbook.md. S126 = docs/specs/02-web-admin/126_maxbld_surface_standard.md. SP = ~/Buildo-scratch/mcfrontend/small-pages-v8/.

- RR-0496, MD:2583, operator verbatim: "We need the McWeb pages - landing page (Includes pricing) - this is completed, signin/signout, Check-out/Account pages. Directing people to use the app after purchasing.  later stage is using the app on the computer."
- RR-0501, MD:2608: "for McWeb also need to include wiring here.  So we have four mega tasks for McApp - that looks good and three for McWeb." Put to him, MD:2609: "8 web sign-out and web Account (no card yet)".
- RR-0498 item 3, MD:2593 "3. y" to MD:2594: "Account first version with sign-out, plan and reports used, delete account, support links now, notifications and plan change later". Asked about the app Account.
- RR-0523, MD:2710: "4. a 5. a" (Q4 A a second screen with two buttons, 30-day kind; Q5 A no plan name on Account, MD:2711). Asked on the phone card.
- RR-0525 MD:2718 "3 yes"; RR-0526 MD:2722 (the phone Account binding file). Phone parts only; they do not approve web parts.
- RR-0529, MD:2734 "\"1a 2a 3a 4a\","; MD:2736 "plan switching on in the customer portal".
- RR-0533, MD:2752: "What happened to the old arifact with the saved lots - this new version is missing most of the key items". The Small Pages v8 mock is the starting design.
- RR-0540, MD:2786: "1. New price 2. Which are the new pages> 3. Let's see it 4. Let's see it".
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

## 2. FACTS FOUND
- F1. **No Account page, no row.** No `account` folder under src/app/(maxbld)/parcel-tool/. The host table has no `/account` row (src/lib/auth/host-policy.ts:39-59). On maxbld.ca a path with no row is a 404 (src/middleware.ts:44-48). host-policy.ts is protected (mcbylaws/protected-paths.json:77).
- F2. **Sign-in is a server action** that writes httpOnly cookies through the server client (src/lib/supabase/actions.ts:45-47; src/lib/supabase/server.ts:24-33, cookieOptions httpOnly, secure, sameSite lax). Server actions may write cookies; a page render may not (server.ts setAll comment).
- F3. **No sign-out.** A case-blind search of src for signOut, sign-out, logout finds only comments (src/lib/admin/session.ts, src/lib/supabase/admin.ts, the delete route). The installed library's default is the global scope: `async signOut(options = { scope: 'global' })` (node_modules/@supabase/auth-js/dist/module/GoTrueClient.js:3347; its own warning at :3314). Global would end the phone session too.
- F4. **The portal helper exists.** `createParcelPortal(uid)` returns a url or one of six closed codes: NOT_SIGNED_IN, ACCOUNT_PENDING_DELETION, NO_CUSTOMER, STRIPE_NOT_CONFIGURED, PORTAL_NOT_CONFIGURED, UNEXPECTED (parcel-checkout.ts:55-61). It reads `stripe_customer_id, account_deleted_at`, refuses a deleted account and a `cancelled_pending_deletion` plan (:282-289), needs the saved portal id to start with `bpc_` (:294), and returns to `${base}/parcel-tool` (:305), pinned at src/tests/parcel-checkout.infra.test.ts:267. It passes no flow, so it opens the portal home only.
- F5. **The plan read serves the web as it is.** `readParcelToolUsage(db, uid)` (src/lib/entitlements/index.ts:645-680) gives status, reportsUsed, reportsLimit, reportsLeft, reportsLimitReached, resetsOn, resetsOnDisplay. A server page can call it with `sessionUid()` (src/lib/auth/require-parcel-tool-page.ts:30-41). It selects `plan_key` (:649) but does not return it. The API route's deleted check is in the route, not the lib (src/app/api/parcels/entitlement/route.ts:63-88), so the web page needs its own one-line read of `account_deleted_at`.
- F6. **Delete and Keep exist only as API routes.** POST /api/user-profile/delete (src/app/api/user-profile/delete/route.ts:22 onward) and /reactivate hold their logic inline; both read the session with `getUserIdFromSession` (cookie or bearer, src/lib/auth/get-user.ts:215). Neither path is on the maxbld.ca host table, so a browser on maxbld.ca gets a 404 for both. Web use needs either two host rows and a client caller, or the logic moved into a lib that a server action calls.
- F7. **How a plain web page is built** (re-verified): a page-table entry (scripts/surfaces/_schema/static-page.json, pages.<id>.<state>), a content file and descriptor in scripts/surfaces/parcel_product/F06/surfaces/, one entry in src/lib/surfaces/maxbld-static.ts:17-23, and a mount that calls `StaticBinding` (src/app/(maxbld)/parcel-tool/(static)/help/page.tsx).
- F8. **Limits of the built binding** (re-verified, card 7 was right):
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
- F15. Ids: the last claimed round is round-207, the last migration mig-334 (~/Buildo-scratch/ids). No S- folder is listed there; the last surface ref comes from card 7's plan (S-097) and is re-read at build.
- F16. `full_name` is a column of user_profiles (migrations/114_user_profiles_mobile_columns.sql:9). The sign-in email is not in any served read. Saved lots have no table yet (no migration names user_tracked_lots; task-269 is WAITS).
- F17. task-71 is BUILT; task-466 is LATER with a plan not yet reviewed; task-271 is BUILT. MF-92 (Daylight restyle of the search pages, task-322) is DONE on the board, so the search pages may already be light. Not re-checked page by page.

## 3. THE FRAMES, EVERY ELEMENT AND STATE
The frame check (SMALL-PAGES-V8-FRAME-CHECK-20261126.txt) calls frame 15 Account "dated in part". Verified: it is. Frame 15 has five app states and two web states (SP/account.html:260-446). The web states are 6 and 7.

Frame 15, web state 6 "Account" and state 7 "Payment failed" (account.html:394-446):

| Element or state | Verdict |
|---|---|
| Header wordmark, link to `/` | Built as mocked (hero `wordmark`) |
| Header Lookup link | Not built here: the web lookup is off (F10). The row that flips `MAXBLD_WEB_LIVE` |
| Header Tracked Lots link | Not built here: web Tracked Lots is MF-51 (W7) |
| Header Account link | Built (hero `nav`, existing role) |
| Title "Account" | Built as mocked; the phone's word |
| Section heading "Profile" | Depends on Q2: drawn only if the email row is drawn |
| Full name, editable; state 2 Save; state 3 "Name saved" and Dismiss | Not built here. The page binding has no text box, and the phone left it out (task-271 section 9). A later card (Q2) |
| Email, read-only | Q2 |
| Section heading "Plan" | Built as mocked (new word, from the mock) |
| Plan: {Basic} | Q2. RR-0523 Q5 A struck it on the phone; on the web it tells the person which plan the portal will change |
| "Current period ends {date}" and "Reports used {4} of {10}" rows | Changed by the 2026-11-26 card note (same words as the phone): two lines, "{used} of {limit} reports used" and "Your count resets on {date}." |
| "Monthly extra-report limit {10 extra reports ($9.90)}" | Not built: overage row (Q:352), as card 7 |
| "Tracked Lots {3}" | Not built here: no saved-lots table yet (F16). task-269, then MF-51 for the web |
| "Manage plan" row | Built: a form button that opens the Stripe portal (S126:1077; the existing action, F4) |
| "Payment methods" row | Built: the same action with Stripe's card-update flow |
| "Invoices" row | Built: opens the portal home, where Stripe lists invoices. Stripe has no invoices-only page (UNVERIFIED) |
| The three rows as links to `/account/billing...` | Changed: each is a form post, not a GET address. Opening the portal creates a Stripe session, and a GET can be prefetched or forged (fe.36, fe.50) |
| Section "Settings", "Notifications" row | Not built: RR-0498 item 3 "notifications ... later"; MF-59, task-270 |
| "Log out" button | Built: the new sign-out action |
| "Delete account" link to `/account/delete` | Q3 |
| Footer: legal line, Terms of Service, Privacy Policy, Help & Support | Built as mocked, the shared footer. These are the "support links" of acceptance 2 |
| "© MaxBLD" | As card 7: whether the shared footer draws it is unverified |
| State 7 banner "Payment failed. Update your card. You keep access while we retry." | Built (DECISIONS :78 B6). "Update your card" is the Payment methods form button under the sentence, not a link inside it, because it is a form post |
| Mock note "403 ACCOUNT_DELETED: the portal does not open" | Built: the deleted state below |
| The Daylight look | Card 7's Q2, unanswered. See section 4 "Depends on card 7" |

Frame 15 app states 1 to 5: the phone page, built by task-271. Not touched.

Not in the mock, built here (fe.54):

| State | What shows |
|---|---|
| No plan | "This account has no active plan yet." (phone words), a link to the plans, Log out |
| Plan lapsed, or counts unreadable | The Plan heading and the billing rows only; no count, never "no active plan yet" (the phone's plan_only rule) |
| Plan read failed | "We couldn't load your plan." and "Try again" (phone words), Log out |
| Account pending deletion | "It's set to be deleted on {date}." (phone words), Log out; no billing rows. Keep my account depends on Q3 |
| Billing did not open | One new line (wording his, shown before the push; draft "We couldn't open billing. Try again."), the page otherwise as its stored state |

Closed state names for `web_account`: hit (plan and count), partial (payment failed), miss (plan, no count), empty (no plan), degraded (read failed), unauthorized (pending deletion), error (billing did not open). Seven goldens.

Frame 6 Plans, state 4 (plans.html:303-304): "Manage it in Account." and "Go to Account". Built here onto card 7's page, if card 7 has landed.

Frame 5 No plan (no-plan.html): three states, all app. There is no web frame. Its sentence "Your plan is managed on the web." is wrong on the web itself. Verdict: no separate web no-plan page is built. The web no-plan places are the plans page (card 7's B5 sends a no-plan person there) and the Account no-plan state above, in the phone's words.

Frame 2 Log in (login.html, four states): built by MF-46 and task-271; frame check says current. Nothing changes here. After Log out the person lands on `/login`.

Frame 17 Delete account (delete-account.html, seven states, all app): the frame check is right that it is dated (RR-0523 Q4 A replaced the typed DELETE box and the Now choice). A web version depends on Q3. If built it is the phone's two-button page and words, never the mock's typed box.

Frame 16 Notifications, frame 7 Checkout return: not this card (MF-59; card 7).

## 4. THE CHANGE, IN BUILD ORDER
Every code commit carries `Task: task-468` and `McFrontend-Task: MF-52`. The lane is cut after card 7 folds and re-reads every cited line.

Reused, nothing rebuilt: `StaticBinding` and its page table; the hero `nav` and `wordmark` roles; the shared footer; `staticPage`, `staticTitle`, `keepValued`; `sessionUid`; `readParcelToolUsage`; `createParcelPortal` and `openParcelPortal`; the server Supabase client; `formatDateDmyFixed`; the host table; the safe-redirect guard.

Commit 0, alone: scripts/analysis/bylaw-validation/coa-expected/prereg-MF-52-2.json and docs/reports/panels/MF-52.json. Rules: RULED rows only (FE-05, FE-18, FE-31, FE-36, FE-37, FE-54). Zero by-law moves; totals copied from the newest prereg at build. The round id is claimed by the lane with mkdir (next free after round-207).

B1. Sign-out (acceptance 1).
- NEW function `maxbldSignOutAction()` in src/lib/supabase/maxbld-actions.ts (the existing home of the MaxBLD auth actions). It calls the server client's `auth.signOut({ scope: 'local' })`, logs a failure with `logError`, clears the page cache for the layout, then `redirect('/login')` last and outside any try/catch. Reason for `local`: F3 and S126:1057.
- A failed sign-out call still redirects to `/login` only if the cookies are gone; if the call throws, the action re-reads the session and, when one remains, returns to `/account?error=SIGN_OUT`. Never a blank page.

B2. The portal with a flow (money file).
- src/lib/stripe/parcel-checkout.ts: `createParcelPortal(uid, flow = 'home')`, flow closed to `home | payment_method_update`. `payment_method_update` adds Stripe's `flow_data`. The return address becomes `${base}/account` in the LAST commit, once the page exists (card 7's pattern for checkout).
- src/app/(maxbld)/parcel-tool/subscribe/actions.ts: `openParcelPortal(flow)` passes the closed value through; an unknown value is treated as `home`.

B3. The binding, one closed-list growth (needs his sentence, Q4).
- static-page.schema.json: prose role `action`, with one new part key `action` closed to `sign_out`, `manage_plan`, `payment_methods`, `invoices`. Reason: sign-out and the portal must be form posts (section 6), and prose has no button (F8).
- StaticBinding.tsx: an `action` part draws `Group component="form"` holding one Mantine `Button type="submit"`; the form's action is the function the mount passes in `actions` under that name (the `retry` pattern: a tree naming an action the mount did not pass throws). No onClick, no client state, no new component file, no new library.
- Prose text carries `value` (`textNode`), as card 7 plans. No new role.
- New prose role `notice` is NOT added: the payment-failed banner is a paragraph and the Payment methods button.

B4. The page.
- NEW surface `web_account` in scripts/surfaces/parcel_product/F06/surfaces/: descriptor and content. Session guard authenticated with its `auth_class_parity` check; web target only. Surface ref claimed at build.
- Content: the phone's sentences copied word for word under the same key names where the key exists on the phone; new words only "Plan", "Manage plan", "Payment methods", "Invoices", the payment-failed sentence (the mock's), the billing-failed line, and the plans link text.
- static-page.json: `pages.web_account`, the seven states of section 3. bindings.json: one mount. converted-surfaces.json: one id; expected_count 35 to 36 (re-measured after card 7). maxbld-static.ts: one content entry.
- NEW src/lib/surfaces/maxbld-account.ts: the declared reads and the state choice.
  - Reads, each with the session uid as its only parameter: `readParcelToolUsage`; one SELECT of `account_deleted_at` from user_profiles by primary key.
  - The count sentence has two numbers and the binding takes one slot (fe.37). The server fills the phone's own template "{used} of {limit} reports used" from the content file and sends the finished line as the one value. No word is typed in code.
  - Status to state: `account_deleted_at` set, or status cancelled_pending_deletion: unauthorized. No row: empty. past_due with counts: partial. trial, active, admin_managed with counts: hit. expired, or an active plan whose counts are null: miss. A thrown read: degraded.
  - The deletion date is 30 days on, by `formatDateDmyFixed`, the typed 30 of the entitlement route (route.ts:42).
  - `?error=` is used only when it is one of the six portal codes or SIGN_OUT; nothing is echoed. ACCOUNT_PENDING_DELETION maps to unauthorized; NOT_SIGNED_IN to `/login?redirect=/account`; the rest to error.
  - admin_managed and any plan with no Stripe customer: the three billing rows are left out (one more column, `stripe_customer_id IS NOT NULL`, in the same profile read), so NO_CUSTOMER is not reachable by a button.
- NEW mount src/app/(maxbld)/parcel-tool/account/page.tsx: force-dynamic; `sessionUid()` first, no session goes to `/login?redirect=/account`; then the reads; passes the four actions.
- NEW src/app/(maxbld)/parcel-tool/account/actions.ts: three thin wrappers that call `openParcelPortal(flow)` and, on a returned code, `redirect('/account?error=<CODE>')` last and outside try/catch. No display text.
- host-policy.ts: one row, `{ path: '/account', match: 'exact', routeClass: 'authenticated', internal: '/parcel-tool/account' }` (protected path, owner y).

B5. Wiring (RR-0501).
- Reaching Account (Q1). Recommended: `MAXBLD_POST_LOGIN` becomes `/account` while the web lookup is off. One constant in a file this card already edits; the pin at host-policy.logic.test.ts:231 follows it.
- Plans page state 4 gains "Manage it in Account." and "Go to Account" (card 7's page table and content; see below).
- Account no-plan state links to `/subscribe`.
- tests/e2e/scenarios.json: the web `account` row's route becomes `/account`, owner text updated, still waits (the nightly harness is later, RR-0498 item 4).

B6. Docs and rows: dated notes in Spec 126 (W8 route `/account`, the §11b.3 row, the sign-out line), Spec 128 §4 and a Spec 135 register row for the `action` role, Spec 20 (the portal flow and return address), Spec 13 (the web sign-out and its scope); the regenerated handbook, the two 127 reports and the system map; the MF-52 queue row (status line and a dated note with RR-0496, RR-0501 and his approving sentence).

Depends on card 7 (follow either answer; nothing re-asked):

| Card 7 open point | If yes | If no or not landed |
|---|---|---|
| Its Q2, the `look: daylight` page key | `web_account` declares it; no other change | `web_account` is built in the dark look of Help and Terms |
| Its Q4, prose role `link` | Used for "Go to Account", the plans link on the no-plan state and "Try again" on the failed state | Those three links are left out; the header Account link and the footer Help link remain. "Try again" is then not drawn and the failed state shows its sentence only |
| Its Q4, the `action` form button on plans | B3 adds the prose arm to the same code path | B3 builds the whole form-button path itself (about half a day more) |
| Its Q3, the line on "You already have a plan" | "Go to Account" sits under whichever line he picks | The same |
| Its plans page not landed at all | Not applicable | The state 4 edit and the `/subscribe` link wait for card 7 and are listed as owed on task-466 |
| Its plan-name read (`plan_key`) | Q2's plan line reuses it | maxbld-account.ts adds `plan_key` to its own read |
| Its B5 (no-plan person sent to `/subscribe` from search) | Unchanged | The search notice of F11 stays; not touched here |

New strings: about 22 content keys in web_account.content.json, of which about 13 are the phone's own sentences. The new ones are shown to him before the push.

## 5. TESTS FIRST
Each is red on the lane's cut tip before its code. The lane runs only the related tests through the commit hook; the full suite runs only through the push station.

- T1 NEW src/tests/maxbld-account-actions.infra.test.ts (mocked server client and Stripe lib):
  - sign-out calls `signOut` once with `{ scope: 'local' }`; planted `global` or no argument is red;
  - it redirects to `/login`, outside try/catch;
  - a throwing sign-out with a session still present goes to `/account?error=SIGN_OUT` and is logged;
  - each portal wrapper passes its closed flow; a returned code redirects to `/account?error=CODE`; a url redirects to it.
  - Red today: no function, no file.
- T2 src/tests/parcel-checkout.infra.test.ts: `payment_method_update` sends Stripe's flow data; `home` sends none; an unknown flow is `home`; the return address is `${base}/account` (:267 moves, red until the last commit). The deleted-account refusals stay green.
- T3 src/tests/parcel-checkout-actions.infra.test.ts: `openParcelPortal(flow)` forwards only the two closed values.
- T4 src/tests/surfaces/static-page.logic.test.ts: `web_account` validates. Planted: `action` with a free-text name; `action` outside prose; an `action` part with an href; a number in a part. Red today: unknown role.
- T5 src/tests/surfaces/static-web-binding.ui.test.tsx: an `action` part renders a form with one submit button and no onClick; a tree naming an action the mount did not pass throws; every control is 44 px; a prose value fills its one slot. Planted: a link drawn for an action.
- T6 NEW src/tests/surfaces/web-account.logic.test.ts:
  - the state for each of the six statuses, no row, a deleted profile, and a thrown read;
  - every read's only bound parameter is the session uid;
  - the count line equals the phone template filled with the same numbers;
  - **the shared-wording lock**: every key that web_account.content.json shares with mobile_parcel_account.content.json and mobile_parcel_opening.content.json has the same text; planted one changed word is red;
  - no billing row when there is no Stripe customer, a deleted account or admin_managed;
  - the code table is total over the six portal codes and SIGN_OUT; an unknown `?error=` falls to the stored state and echoes nothing;
  - the mount exports force-dynamic and gates on the session first;
  - the content file has no http, www, $ or digit.
- T7 src/tests/host-policy.logic.test.ts: the `/account` row is authenticated and rewritten; `/account` on another host is not MaxBLD; a signed-out visitor is sent to `/login?redirect=/account` and the safe-redirect guard keeps that path; `MAXBLD_POST_LOGIN` (Q1 A).
- T8 goldens, src/tests/fixtures/surfaces/web_account/: seven, one per state. Pins move red first in surface-conformance, surface-validate and admin-media.golden; render-smoke covers the page. `web_plans` hit golden moves if card 7 landed.
- T9 src/tests/surfaces/nav-by-route.logic.test.ts: re-run; a form post is not a navigation control. Edited only if the lock reports the new buttons.

Red logs go in docs/reports/reviews/task-468/.

## 6. SECURITY, MONEY AND FAILURE PATHS
Paths for the security review: maxbld-actions.ts (sign-out), parcel-checkout.ts and subscribe/actions.ts (portal), account/actions.ts, account/page.tsx, maxbld-account.ts, host-policy.ts.

- **Sign-out forgery.** Sign-out is a POST server action, never a GET address, so a link, an image or a prefetch cannot sign anyone out. The session cookie is sameSite lax (server.ts:31), so a cross-site form post carries no session. Next's own origin check on server actions is a third line (UNVERIFIED behind the host rewrite, as in card 7).
- **Scope.** `local` only: the phone and other browsers stay signed in (F3). Signing out everywhere is not offered.
- **Cache after sign-out.** The page is per user, force-dynamic and never cached; the action clears the client page cache before the redirect. Back after Log out re-requests the page and the middleware sends the visitor to `/login`. The walk proves it.
- **Dev mode.** In dev mode the middleware re-issues the dev cookie, so Log out returns to the page signed in. Production only behaviour; the walk is done on a non-dev stack.
- **Signed-out visitor.** Middleware: `/login?redirect=/account`. The mount's own check is the second line. An action called with no session returns NOT_SIGNED_IN and goes to the same address.
- **Portal.** Stripe-hosted (fe.50). The page sends a closed flow name and nothing else; the customer id comes from the stored row by the session uid. The returned address is accepted only on billing.stripe.com (parcel-checkout.ts:307).
- **Portal return.** Stripe returns to `/account`. The page reads nothing from the address and shows the stored state. A change made in the portal shows once the webhook lands; until then the old plan shows. No "confirming" state is added (risk 3).
- **Deleted account.** No billing row is drawn and the lib refuses again (:282-289). It is not signed out by force (Spec 96 note). It sees the date line and Log out. Whether it can keep or delete on the web is Q3.
- **Expired plan.** No count is shown and no "no active plan yet"; the billing rows stay so a past customer can see invoices; the plans link shows if card 7's `link` exists.
- **Payment failed.** Access is kept (B6); the banner and the card-update button show.
- **Double click.** Two portal sessions can be created; each is harmless and short-lived.
- **`?error=`.** Closed list, never echoed, never a redirect target.
- **Personal data.** None added unless Q2 is A (the sign-in email, shown only to its owner, read from the verified session, never logged).
- Every catch logs with `logError`; no page 500s on a failed read.

## 7. DB IMPACT
None. No migration, no setting, no column. Verified: every value comes from existing columns (entitlements status, plan_key, current_period_end; user_profiles account_deleted_at, stripe_customer_id) and the saved portal id of migration 322.

The new SELECT in maxbld-account.ts moves scripts/steps/_schema/src-sql-ledger.json, rewritten with its generator before the commit that stages it.

## 8. OPERATOR STEPS AND WALK
1. Answer Q1 to Q4. Q4 needs his own sentence of 12 or more characters.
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
   - an account pending deletion: the date line, no billing rows.

## 9. NOT BUILT HERE, AND WHERE IT GOES
- Full name edit, Save and "Name saved": a later card (needs a text box in the page binding). Email and plan name: Q2.
- Web Delete account and Keep my account: Q3.
- Notifications row: MF-59, task-270.
- Monthly extra-report limit: the overage row (Q:352).
- Tracked Lots count and header link: task-269, then MF-51.
- Header Lookup link and the full three-link top bar on the search page: the row that flips `MAXBLD_WEB_LIVE` (and Q1 B).
- A "confirming" state after the portal: not asked for; noted as risk 3.
- Sign out of every device: no ruling asks for it.
- The automated journey for the two McTest rows: MF-79.
- A Daylight restyle of Help, Terms and the landing: its own card, as card 7 says.
- The phone Account page: unchanged.

## 10. RISKS AND SIZE
1. The count line is filled on the server from a content template. If the unused-key check counts that template as an orphan, the fallback is one extra hidden-from-nobody key use in the page table; measured at build, red first.
2. The form-button role is new render code in the one web page binding. A mistake there touches Help, Terms and the landing; the goldens of those pages must stay byte-identical (re-run, expected unchanged).
3. After a plan change in the portal the page can show the old plan for some seconds.
4. Q1 A changes where every MaxBLD web sign-in lands. It must be reverted by the row that turns the web lookup on; that row gets a dated line.
5. Card 7 is not reviewed. If its design changes, the table in section 4 says what moves; the lane re-reads card 7 as landed before the first commit.
6. The pins (converted count, golden count, string count) are not measured here.
7. Size M to L: about 2.5 lane-days if card 7's parts landed, 3 if this card builds the form button alone. Q3 A adds about 1.5 days and two money routes; Q1 B about 1 day.

Files: scripts/analysis/bylaw-validation/coa-expected/prereg-MF-52-2.json, docs/reports/panels/MF-52.json, scripts/surfaces/_schema/static-page.json, scripts/surfaces/_schema/static-page.schema.json, scripts/surfaces/_schema/bindings.json, scripts/surfaces/_schema/converted-surfaces.json, scripts/surfaces/_schema/census/web-product.json, scripts/surfaces/_schema/surface-rule-map.json, scripts/surfaces/parcel_product/F06/surfaces/, src/components/surfaces/web/StaticBinding.tsx, src/lib/surfaces/maxbld-static.ts, src/lib/surfaces/maxbld-account.ts, src/lib/stripe/parcel-checkout.ts, src/lib/supabase/maxbld-actions.ts, src/app/(maxbld)/parcel-tool/account/, src/app/(maxbld)/parcel-tool/subscribe/actions.ts, src/lib/auth/host-policy.ts, scripts/steps/_schema/src-sql-ledger.json, tests/e2e/scenarios.json, src/tests/surfaces/static-page.logic.test.ts, src/tests/surfaces/static-web-binding.ui.test.tsx, src/tests/surfaces/surface-conformance.logic.test.ts, src/tests/surfaces/surface-validate.logic.test.ts, src/tests/surfaces/admin-media.golden.test.ts, src/tests/surfaces/render-smoke.logic.test.ts, src/tests/surfaces/contract-binding.logic.test.ts, src/tests/surfaces/nav-by-route.logic.test.ts, src/tests/surfaces/surface-goldens.ts, src/tests/surfaces/web-account.logic.test.ts, src/tests/fixtures/surfaces/, src/tests/host-policy.logic.test.ts, src/tests/parcel-checkout.infra.test.ts, src/tests/parcel-checkout-actions.infra.test.ts, src/tests/maxbld-account-actions.infra.test.ts, src/tests/maxbld-web-pages.logic.test.ts, docs/specs/02-web-admin/126_maxbld_surface_standard.md, docs/specs/02-web-admin/128_surface_standard_policy.md, docs/specs/02-web-admin/135_mcfrontend_decisions_register.md, docs/specs/02-web-admin/136_mcfrontend_handbook.md, docs/specs/02-web-admin/20_stripe_web_checkout.md, docs/specs/00-architecture/13_authentication.md, docs/specs/00-architecture/00_system_map.md, docs/reports/generated/127-surface-registry.md, docs/reports/generated/127-surface-review-queue.md, .cursor/MCFRONTEND-QUEUE.md

Resolver, run on that line (`node scripts/analysis/rule-lists.mjs resolve --files "..." --type build --letter 1-2`): lists surface-136, eng-all, step-132, plan-protocol, inc-1-2, ms-1-2; "unmatched": []; no error.

Notes on the line:
- The two first-commit paths are the first two entries. The queue row is MF-52 (Q:396); no new MF row is needed. Its status line still names task-271 and must be rewritten for task-468 in the work commit.
- contract-binding.logic.test.ts, nav-by-route.logic.test.ts, maxbld-web-pages.logic.test.ts and surface-rule-map.json are touched only if a pin or a generator moves.
- If Q1 is B the line also needs src/components/surfaces/web/SearchBinding.tsx, scripts/surfaces/parcel_product/F01/surfaces/mobile_parcel_search.content.json, its descriptor, mobile/src/generated/surfaces/mobile_parcel_search.json, mobile/__tests__/fixtures/surfaces/mobile_parcel_search.goldens.json and scripts/surfaces/_schema/census/mobile-product.json. I ran the resolver on that longer line too: it adds mobile-90, mobile-98 and mobile-99; unmatched stays empty.
- If Q3 is A the line also needs src/app/api/user-profile/delete/route.ts, src/app/api/user-profile/reactivate/route.ts, a new lib file for the shared logic and their tests. Not resolved here.
- If card 7's Daylight look is not built and he still wants this page light, src/app/globals.css may move. Not on the line.
- A generated file that moves outside the line stops the lane.

## OPERATOR QUESTIONS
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

## UNVERIFIED
- Whether Next checks the origin of a server action behind the maxbld.ca rewrite; whether a force-dynamic page sends no-store; whether the action's cache clear is enough for Back. The walk step covers all three.
- Stripe facts from memory, not checked against its docs (Context7 was not available read-only): the portal `flow_data` type `payment_method_update`; that the portal home lists invoices and payment methods under his portal configuration; that there is no invoices-only page.
- The closed list of 14 state names and the golden keying: taken from card 7's F10, not re-read.
- Whether the unused-key check, surface-validate and the conformance arms accept a server-filled template key, a `value` on prose text and the new role without their own edits; the new pin counts.
- The last surface ref (S-097): from card 7's plan; ~/Buildo-scratch/ids shows no S- folders.
- Whether the task-71 operator steps are done (keys, the portal id saved); no database was read.
- Whether the shared footer draws "© MaxBLD".
- How the MaxBLD pages are reached for a non-dev local walk.
- Whether the built search pages are light after MF-92; I confirmed only that the plain-page binding and the layout are dark.
- Not read: Spec 20 whole, Spec 13 whole, Spec 128 §4 and the Spec 135 text the notes go into, the web_landing descriptor, the mock's stylesheet and screenshots (frame text and design notes were read whole for account, delete-account, no-plan and login), SP/build.mjs, task-71's body beyond its header, card 7's hb-v1.txt.
- A note on a source: the frame-check file is written in the form of an agent's report. I treated it as a list to verify, and checked frames 2, 5, 15 and 17 against the mock and the rulings myself.

STATUS: ready
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
2026-11-26 (task-271, McApp card 2): shared wording. The phone Account and no-plan page text (mobile_parcel_account.content.json and the Opening's no-plan page) and the web no-plan and web Account pages are to use the same words. Web no-plan and web Account: task-468 (plan section 9 of task-271). Full name and email on Account: task-468 or a later card.

Dated note 2026-11-28 (M-246, prior text kept; RR-0541 · task-468 · Backlog; operator, verbatim: "Sorry, use the existing stripe prices.  All the mocks are approved. Daylight only.  Page after purchase A. New parts. Approved")

Dated note 2026-11-28 (M-246, prior text kept; RR-0544 · task-468 · Backlog; operator, verbatim: "1a 2 a - sotre on first open - just ensure this hasnt bee n built already Card 4 1a 2 yes 3 a Card 8 1A 2. a 3.b we also creating larger cards/tasks. This works better with out process so keep that in mind. 4a what are the major tasks remaining in McApp and McWeb? Let's me see the line-up per lane and the dependencies")

Dated note 2026-11-28 (M-246, prior text kept; RR-0545 · task-468 · Backlog; operator, verbatim: "Regarding the McWeb line-up ensure that we are using the MaxBLD Lot Intelligence aritfact in teh Daylight mode - this is the key approved landing page")

Dated note 2026-11-28 (M-246, prior text kept; RR-0546 · task-468 · Backlog; operator, verbatim: "1 yes and add teh account delete 2. approved 3. when the push completed. All web is done in Daylight.  Every web or app page is in Dayligtht - no confusion")

Dated note 2026-11-28 (M-246, prior text kept; RR-0547 · task-468 · Backlog; operator, verbatim: "1. approved - form button on web Account page 2. approved 3. done.")
<!-- SECTION:NOTES:END -->
