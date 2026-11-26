# Review context for task-271 (LS.3) written 2026-11-26 by backlog-brief.mjs (round 5)

## Task
task-271 LS.3 MF-52 MaxBLD Account: profile, plan and reports used, delete account, support...
status: RUNNING · milestone: m-2 · assignee: @lane-BL-MCAPP271 · labels: 1-2, plan:LS.3, evidence:planned, comp:PAN, comp:FIVE, comp:SC, comp:STAT, comp:BLD, comp:HS, McApp

## Description
Full title: LS.3 MF-52 MaxBLD Account: profile, plan and reports used, delete account, support contact (notification settings ship with MF-59); waits MF-45, MF-46, MF-47, MF-49, MF-51 and the Security seat

snapshot: docs/reports/plan-import/raw/2026-11-19/ (sequence.json sha256 12b1774a3bf4)
Estimate: GUESS 2 days

Plan text at the snapshot: WAITS (queue)
landingPush: launch (see PUSHES.md)
slicePart: launch: account
who (plan text): lane

## Acceptance criteria
- #1 Pre-register the expected moves, committed alone — "Pre-register the task's `rules[]` and expected moves" (.cursor/MCBYLAWS-QUEUE.md:109)
- #2 Failing tests are written into the plan and reviewed at plan altitude — "are written INTO the plan and reviewed at PLAN altitude" (docs/specs/00-architecture/08_agents.md:465)
- #3 `write_scope` declared in the brief — "The brief file opens with a front-matter block" (docs/specs/00-architecture/08_agents.md:144)
- #4 PLAN panel run with the lens set, never one generic pass — "NEVER run one generic pass" (docs/specs/00-architecture/08_agents.md:334)
- #5 Fold validated by a grounder that re-executes every claim — "one grounder re-executes every claim in the fold" (docs/specs/00-architecture/08_agents.md:458)
- #6 Built red first, then green, on the tip — "Red tests first, then the code, through the real hooks." (docs/specs/00-architecture/08_agents.md:490)
- #7 OUTPUT panel record committed with the work — "is committed with the work (R-KM)." (.cursor/MCBYLAWS-QUEUE.md:116)
- #8 McFrontend build only: queue row first — "No McFrontend work starts without its row in" (docs/specs/02-web-admin/126_maxbld_surface_standard.md:72)

## Implementation Plan
Planner: Cairn-Plan-271
Plan id: PLAN-271-v2 (replaces v1; folds RR-0523, RR-0524, RR-0525)

Card task-271, McApp card 2 of 4 (Account and no-plan; absorbs task-357; carries the three sign-in navigation fixes). Planned against card 1 as built, not yet folded: branch wf2/mcapp313 in ~/Buildo-wt-mcapp313, tip a76b3cca6 (build commit e904d8d3e; `git diff --stat b31fc6bc3 HEAD -- mobile src scripts/surfaces` printed nothing, so the code I cited in v1 has not moved; an output grounder is still ruling 31 findings on card 1). Board ~/Buildo-wt-board 2c00e2c0e; card 1 is folded at af9924543 and the plan grounder re-read the cited lines at board head 71e04df3b (sign-in.tsx: Continue with Email :508-519, Back :564-574, error line :579-581, Sign up link :584-596). Read-only: no file written, no test or database run, no dotenv file opened, no git state change.

1. RULES QUOTED (MD = ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md)
- RR-0498 item 3, MD:2593-2594, "3. y" to: "Account first version with sign-out, plan and reports used, delete account, support links now, notifications and plan change later".
- RR-0501 MD:2608: card 2 is "Account and no-plan (271 + 357)". RR-0312 MD:1216 and RR-0454 item 4 MD:2353: the way to sign up "waits for the buying work". RR-0312 (operator, 2026-11-19: "b. with no plan - it needs to an error page that inludes a way to sign up") asked for a sign-up way on the no-plan page. RR-0454 (operator "4 yes", MD:2352; ruled MD:2353: "(4) The way to sign up of RR-0312 waits for the buying work.") overtakes the sign-up part of RR-0312 for this card, so the no-plan page has no sign-up way (sections 6 and 9).
- RR-0521 MD:2702 "yes": the three sign-in navigation fixes move to this card.
- RR-0523 MD:2710, verbatim: "for q2 it belongs at the front door - why make them search first - however we need to do the walk thru's as well. Q3 can yo mock these 4. a 5. a". Read there as Q2 A with the walks still possible, Q4 A, Q5 A.
- RR-0524 MD:2714, verbatim: "Why do we need a back button? Choice B is the user friendly one - we dont want alot of pages or buttons for users to push through agreed". Q1 B.
- RR-0525 MD:2718, verbatim: "3 yes", to the put text (shown with the mock https://claude.ai/artifact/M7RvPBTxD7unpDe7RVngrf, MD:2717-2718) naming the four button actions, mobile/src/components/surfaces/AccountBinding.tsx and mobile/app/(app)/parcel-tool/delete-account.tsx. All approved.
- RR-0503 MD:2618, operator "1 a": a person with no plan reaches search and sees the no-plan notice until card 2 lands (put text MD:2619). RR-0505 MD:2628, operator "a": a deleted account reaches search with that notice until card 2 (task-271). The sentence "card 1 must not reach real users before card 2 (task-271) lands" is the orchestrator's Read-as at MD:2630, not his words. This card closes both: RR-0523 Q2 A puts the no-plan page at the front door, and the Keep page and Log out close RR-0505's gap.
- Spec 96 section 10 step 2: a cancelled_pending_deletion account "must not be shown any app content". Spec 97 sections 3.1 and 3.2 (97_mobile_settings_notifications_offboarding.md:163-218): delete, sign out, and the 30-day reactivation.
- Spec 136 fe.05, fe.31, fe.36, fe.48, fe.54, fe.56, fe.57. MF-52 queue row (.cursor/MCFRONTEND-QUEUE.md:395-402). Phone walk finding 35 (PHONE-WALK-FINDINGS-20261125.md:52): "No ability to sign in and out."

2. FACTS FOUND
F1. The Account tab is a placeholder (mobile/app/(app)/parcel-tool/account.tsx:30-53). Its surface S-073 mobile_parcel_account exists and is parked (scripts/surfaces/_schema/converted-surfaces.json:20).
F2. Sign-out exists: authStore.signOut (mobile/src/store/authStore.ts:151-178) then clearLocalSessionState (query cache, persister, every peer store, recent searches). Its only control is on the lead settings screen (settings.tsx:455-470), unreachable in MaxBLD. With no user the MaxBLD arm of AuthGate goes to sign-in (decideAuthGateRoute.ts, branch maxbld-sign-in).
F3. Delete: POST /api/user-profile/delete exists and needs no change (src/app/api/user-profile/delete/route.ts:22-183: creates the profile row if missing :37, marks the account and every entitlement in one transaction :48-89, schedules the Stripe cancel :122-144). 30-day kind only. No phone screen calls it (settings.tsx:7-9, :452).
F4. Reactivation exists on the server (reactivate/route.ts:26 onward; 400 after 30 days :63-67) and on the phone only in the lead AuthGate (mobile/app/_layout.tsx:250-315), fed by GET /api/user-profile's 403 ACCOUNT_DELETED (user-profile/route.ts:86-101). MaxBLD no longer calls that route. The phone already maps any 403 ACCOUNT_DELETED to AccountDeletedError (apiClient.ts:49-58; errors.ts:49-57) and the plan read does not retry on it (useParcelLookup.ts:66-74).
F5. The plan read: status, reportsUsed, reportsLimit, reportsLeft, reportsLimitReached, resetsOn, resetsOnDisplay (src/app/api/parcels/entitlement/types.ts:10-20); all null is no plan. No plan name, no email. Hook: useParcelEntitlement (useParcelLookup.ts:300-309).
F6. The front door: decideMaxbldGate (mobile/src/lib/appShell.ts:65-72) has no plan arm; MaxbldAppGate.tsx:24-81 draws the Opening (S-097) and wires Try again to refetch (:64-73).
F7. The wall surface already uses the state name error, so the names the task-357 note planned on the wall no longer fit (mobile_parcel_wall.descriptor.json states).
F8. Page table limits (scripts/surfaces/_schema/static-page.schema.json): rows are bar, status, text, notice, choices, button; actions closed at back, retry, push, select (:531-538); no text-input row. A notice part may bind an error-body value (SemiQuestionBinding.tsx:36, :87). A button with a null target is disabled (PageTableBinding.tsx button()). Each screens row needs its own binding module (screen-checks.mjs pageCallers).
F9. maxbldHelp.ts:12-28 opens https://maxbld.ca/help in the in-app browser; /help, /terms, /privacy are public rows (src/lib/auth/host-policy.ts:51-53).
F10. Sign-in today (mobile/app/(auth)/sign-in.tsx, 715 lines):
- Modes: AuthMode is idle, email, phone-input, phone-otp (:38), held in local state (:62).
- idle shows, in this order: Apple (iPhone only), "Sign in with Google", "or", "Continue with Phone" only when PHONE_AUTH_ENABLED, "Continue with Email" (:469-522). PHONE_AUTH_ENABLED is false (mobile/src/lib/featureFlags.ts:24), so the phone method is not reachable in any build; its sheet stays wired.
- email shows the Email and Password boxes and "Sign in" (:524-563), then a text "Back" that sets idle with no role and no label (:564-574). The provider buttons are hidden while the form shows.
- One red error line under whichever block shows (:576-579); texts come from mapSupabaseError and three local lines (:320, :359, :383).
- Card 1 added Keyboard.dismiss() as the first line of the email handler (:355-356). The content is a centred View with no ScrollView and no KeyboardAvoidingView (grep finds neither).
- No forgot-password control and no reset call anywhere in the file (grep for orgot, reset-password, resetPasswordForEmail: nothing).
- The sign-up link is at the bottom, absolutely placed, a push with role and label (:584-594).
- Sign-up's link back is `router.replace('/(auth)/sign-in')` on a Pressable with no role (sign-up.tsx:350).
F11. The nav lock (src/tests/surfaces/nav-by-route.logic.test.ts): row 15 is `Pressable#email-button` `setMode('email')` (:313), row 16 is `Pressable` `setMode('idle')` (:315), row 22 is sign-up's replace with no role (:317); the list is [15, 16, 22, 29, 30] (:351, asserted :383). An entry that matches nothing fails the lock too.
F12. The approved login mock (small-pages-v8/login.html:260-272): Email and Password boxes on the page, "Log in", then "or", then Google, then Apple; no Continue with email, no Back.
F13. The new-component check covers only files under mobile/src/components/** (docs/reports/policy/policy-config.json chk3_component_globs; scripts/analysis/policy-checks/chk3-nothing-new.mjs:23). A ledger row needs a ruling id of the form MD:date:line and a verbatim operator quote of 12 or more characters (scripts/analysis/policy-checks/lib.mjs:54, :64). Card 1's rows cite MD:2026-11-26:2698 with RR-0520's own sentence.
F14. Test users (tests/e2e/scenarios.json personas; scripts/mctest/seed-personas.mjs): mctest-paid has parcel_tool active with 1 report used; mctest-noplan has no entitlement row; mctest-leadgen has only lead_gen active; mctest-cancelled is expired; mctest-atlimit is at its limit; mctest-deleted has cancelled_pending_deletion on parcel_tool, but the seed writes no account_deleted_at (the seed's only profile write is the row with a trade, :144).
F15. Counts on the card 1 tip (the builder re-measures): converted 19, parked 9, in scope 35; 108 goldens; 450 strings; S-page 3 of 3; bindings 16 modules, 28 mounts (surface-conformance.logic.test.ts:247, :269, :402; page-arm.logic.test.ts:111).

3. WHAT IS REUSED (nothing rebuilt)
authStore.signOut; the delete and reactivate routes; AccountDeletedError and the 403 mapping; useParcelEntitlement; the Opening surface, OpeningBinding, MaxbldAppGate; the page table, PageTableBinding, SurfaceRenderer; the opening pattern for a screens row; maxbldHelp.ts; ParcelShelf and the Stack; surface S-073 (converted, not replaced); the sign-in screen's own boxes, handler, error line and Keyboard.dismiss; formatDateDmyFixed.

4. THE CHANGE, IN BUILD ORDER
Commit 0: the pre-registration alone (the task's rules[] and expected moves, MCBYLAWS-QUEUE.md:109; the expected moves are the lists in sections 4 and 5). The PLAN panel record (docs/reports/reviews/task-271) is the orchestrator's evidence commit; the OUTPUT panel record is committed with the work (R-KM, MCBYLAWS-QUEUE.md:116).

Server (no migration, no setting):
S1. src/app/api/parcels/entitlement/route.ts. After the rate limit and before readParcelToolUsage, inside the existing try (so the locks at parcels-entitlement.infra.test.ts:84-89 and :101-109 stay true, and a limited caller costs no profile read), one read by primary key whose only parameter is ctx.uid: SELECT account_deleted_at FROM user_profiles WHERE user_id = $1. When set: 403 built by hand in the shape of user-profile/route.ts:91-102 (NextResponse.json with NO_STORE_HEADERS; not err(), which nests extras under error.details, envelope.ts:79): error.code ACCOUNT_DELETED, and flat inside error account_deleted_at, days_remaining (the arithmetic of user-profile/route.ts:87-90) and one new field deletes_on_display (30 days on, by formatDateDmyFixed), because apiClient.ts:54-57 reads them flat. No row or a null column changes nothing. A thrown read is the existing internalError 500 (logged by logError, error-mapping.ts:82). The 30 is the typed constant of the two existing routes (user-profile/route.ts:90, reactivate/route.ts:63, Spec 97 section 3), not a new setting and not a new field. Lookup and lot-size are not changed (a deleted account's entitlements are all cancelled, delete/route.ts:83).
S2. The contract descriptor of contract_parcels_entitlement gains the 403 class and its three fields; its evidence cites to route.ts (stale since card 1) are re-pointed after S1 lands, its data_story gains the user_profiles read, the 403 and the second caller, and the route header's Status line gains 403 ACCOUNT_DELETED. src/tests/parcel-tool-meter.logic.test.ts:340 pins the classes as ['401', '429', '500'] and moves to ['401', '403', '429', '500'], red first; guards.entitlement stays 'none'.

Phone:
M1. errors.ts and apiClient.ts: AccountDeletedError carries an optional third value deletes_on_display, taken only when it is a string (else empty), as the limit's details are typed-checked at apiClient.ts:62-65. The lead caller is unchanged.
M2. appShell.ts, decideMaxbldGate; still a leaf. New inputs deleted, noPlan, checking; new answers 'deleted' and 'no_plan':
- deleted (the read's error, taken from useParcelEntitlement's error field, is AccountDeletedError) answers 'deleted' first, with or without data;
- checking answers 'loading' (a local flag for the re-read the person asked for, never isFetching);
- data with status null or cancelled_pending_deletion answers 'no_plan' (a cancelled_pending_deletion row whose account_deleted_at the read does not serve, as the seeded mctest-deleted, is never shown app content: Spec 96 section 10 step 2, "must not be shown any app content", RR-0505; a forced sign-out would loop on the next sign-in), except on parcel-tool/account and parcel-tool/delete-account, which enter (App Store 5.1.1(v), mock note A3);
- any other status enters as today; an expired plan keeps task-452's reactivate screen;
- checkFailed (the re-read the person asked for ended in error; never the first read) answers 'error', so a failed re-read is not drawn as the still-no-plan line;
- the new inputs deleted, noPlan, checking and checkFailed are optional (default false), so the existing cases stay unedited. This narrows the stable gate (Spec 99 section 6.5): a failed refetch with data still keeps 'enter' (appShell.test.ts:59 stays true), but a served ACCOUNT_DELETED, or data whose status is null, no longer enters. The texts that say otherwise are amended in the same commit: appShell.ts:61-63 ("The plan is not checked here"), MaxbldAppGate.tsx:5-6 and :9-11, and useParcelLookup.ts:286-288 (M10).
M3. MaxbldAppGate.tsx draws the Opening for both new answers. retry on the no-plan page: set checking, refetch, clear checking, then set asked when the refetch ended without error, else set checkFailed. sign_out: authStore.signOut. push: the Account tab. keep_account: POST /api/user-profile/reactivate, then invalidate ['parcel-entitlement'] with logQueryInvalidate; a failed post goes to Sentry without the token and refetches ['parcel-entitlement'] (a lost response after the server restored the account answers 400 NOT_DELETED on a second press, reactivate/route.ts:54-58, so the read decides): a read without the 403 enters, otherwise the existing error state is drawn. Every Opening return stays above <Slot.
M4. Opening rows and OpeningBinding flags no_plan, none, deleted, keeping; values route, keep; var path errors.403.deletes_on_display. Rows 1 and 2 (wordmark, tagline) are unconditional (static-page.json mobile_parcel_opening) and stay above every new state; the new header is a third header row under its own when. Flag to state to golden: no_plan to empty to the empty golden; none (the re-read found no plan) to miss to the miss golden; deleted to unauthorized to the unauthorized golden; keeping is an overlay on deleted (Keep my account disabled while it runs) with no golden of its own, covered by T7. The builder runs surface-validate before the red-first pin edits. The new rows:
- no plan (state empty): header "Welcome back"; notice "This account has no active plan yet.", small "Your plan is managed on the web. It's the same MaxBLD account."; button "I've set up my plan" (retry) with the hint "Tap after your plan is active."; "Account" (push); "Log out" (sign_out).
- still no plan (state miss): the same plus "We couldn't find a plan yet. Try again in a minute."
- deleted inside 30 days (state unauthorized): header "Keep your account?"; "It's set to be deleted on {date}."; "Keep my account" (keep_account, disabled while it runs); "Log out".
M5. Account page. S-073 becomes a screens row with the new thin binding mobile/src/components/surfaces/AccountBinding.tsx (flags loading, plan, plan_only, no_plan, failed, confirm, delete_failed; var paths reportsUsed, reportsLimit, resetsOnDisplay; values route, go). The flags come from the served read: no_plan when status is null or cancelled_pending_deletion; plan when status is set and reportsUsed, reportsLimit and resetsOnDisplay are all non-null; plan_only when status is set and any of the three is null (a lapsed plan, or an active one whose limits cannot be read, entitlements/index.ts:650 and :656), which draws only "Your plan is managed on the web." in its own state plan_only, never a blank count and never "no active plan". account.tsx takes the wall host's shape. Rows: header "Account"; status "Loading your plan…" (state loading); plan notice (state hit): "{used} of {limit} reports used", small "Your count resets on {date}.", "Your plan is managed on the web." (no plan name, RR-0523 item 5); no-plan notice (state empty); failed notice with Try again (state degraded); and in every state the buttons Help & Support, Terms of Service, Privacy Policy (open_page), Log out (sign_out), Delete account (push).
M6. Delete page: new route mobile/app/(app)/parcel-tool/delete-account.tsx, a second mount of the same surface, registered in parcel-tool/_layout.tsx:55-62. State static: back bar; header "Delete account"; "This deletes your profile and Tracked Lots." and "Log back in within 30 days to keep it. After that it can't be undone."; "Delete account" (delete_account, disabled while it runs); "Keep my account" (back, canGoBack else replace to Account). Two buttons, no typing, 30-day kind (RR-0523 item 4). Success: signOut, then AuthGate lands on sign-in. Failure (state error): "We couldn't delete your account. Try again."; nothing is signed out. The failure also refetches ['parcel-entitlement']: if the server had committed the delete and only the response was lost, the read answers the 403 and the gate draws the Keep page (M2), so the page never says "couldn't delete" for an account that is deleted.
M7. activeParcelTab lights Account for delete-account (parcelSearchMatch.ts:259-267).
M8. Closed-list growth (RR-0525): the screens action list gains sign_out, delete_account, keep_account, open_page; a button row gains the optional field page with the closed values help, terms, privacy. SurfaceRenderer gets the four optional actions (the open_help pattern: a tree naming one the host did not pass throws). maxbldHelp.ts gains MAXBLD_TERMS_URL, MAXBLD_PRIVACY_URL and openMaxbldPage(page).
M9. Sign-in, choice B (RR-0524): the boxes on the page, no email step, no Back.
- The idle block becomes, top to bottom: Email box, Password box, "Sign in", the red error line, "or", Google, Apple (iPhone only), then the gated phone button where it is today. This is the mock's order (F12) and puts the boxes and the error line highest, farthest from the keyboard. The boxes, the button, the handler, the texts and every class are today's, moved, not restyled.
- Deleted: the "Continue with Email" Pressable (:509-520), the Back Pressable (:564-574), the `mode === 'email'` branch, and 'email' from AuthMode. Row 15 goes because its control is gone; row 16 goes because its control is gone. No route param is added.
- Keyboard: the content sits in React Native's own KeyboardAvoidingView and ScrollView (keyboardShouldPersistTaps "handled"; no new dependency), so a small phone can scroll the error line and the provider buttons into view; the sign-up link leaves its absolute place and ends the scroll. Keyboard.dismiss() in the handler stays (card 1).
- The provider buttons no longer hide while a person types; isAuthenticating already blocks a second method mid-flight (:357).
- Row 22: sign-up's link gets accessibilityRole and a label and does canGoBack() ? back() : replace('/(auth)/sign-in'). Both links (this one and the sign-in screen's Sign up link, which leaves its absolute place) get min-h-[44px] with centred text (docs/specs/00_engineering_standards.md:14), and T9 asserts the class on both. Sign-in opens sign-up by push (:586), so back returns to the same sign-in with anything typed still there.
- Phone sheet, account linking, Apple and Google handlers, telemetry names: untouched.
M10. The comment at useParcelLookup.ts:286-288 ("A display, never a gate") is amended: the read also picks the front door's no-plan page; the server 403 stays the control.

Surfaces and goldens: opening content +11 keys, 3 goldens (empty, miss, unauthorized); account content new (about 17 keys), 7 goldens (loading, hit, plan_only, empty, degraded, static, error); a capture script and situations file for the account surface on the opening's pattern; slices by emit-mobile-surfaces.mjs; bindings.json +1 module, +2 mounts; mobile_parcel_account moves from parked to converted; census entries of both surfaces and of binding_mobile_list; the two generated 127 pages. Projected pins, each moved red first and measured: converted 19 to 20, parked 9 to 8; goldens 108 to 118; strings 450 to about 478; S-page 4 of 4; bindings [17, 8, 30]; nav exceptions [29, 30].
Policy ledger: one row, chk3-new-component for mobile/src/components/surfaces/AccountBinding.tsx. delete-account.tsx, the capture script, the content, situations, golden and test files are outside the check's globs (F13) and need no row. The row's ruling id is MD:2026-11-26:2722 (RR-0526) and its quote is the operator's own words on that line: approved McaPP card 2 The approval sentence for the Account binding file (McApp card 2). Card 1's rows use MD:2026-11-26:2698 in the same form.

5. TESTS FIRST (each red on the card 1 tip before its code, then green)
T1. src/tests/parcels-entitlement.infra.test.ts (real handler, mocked pool): account_deleted_at set gives 403 ACCOUNT_DELETED with days_remaining and deletes_on_display equal to formatDateDmyFixed of the date 30 days on; no profile row gives today's 200; null column 200; the read throwing gives 500, logged; no session 401; the 403 body has no email and no uid. The 403 body is asserted flat: body.error.account_deleted_at, .days_remaining and .deletes_on_display, with Cache-Control no-store. The read's only bound parameter is the session uid (a second user's row is never read). The order is asserted: no profile read when the settings read fails or the limiter refuses. Edited existing cases: the db() mock (:51-65, which throws on an unknown query) and the one in src/tests/parcel-routes.security.test.ts (:72-91, run through the route table at :106) each gain a user_profiles arm (default: no row); case (a) at :181 ("reads no user_profiles") becomes "reads only account_deleted_at, by the session uid, and nothing else from user_profiles"; case (b) at :166-172 answers account_deleted_at null.
T2. mobile/__tests__/appShell.test.ts: deleted answers 'deleted' with and without data; status null answers 'no_plan' on index, [parcelId], tracked, disambiguate, semi-question and enters on account and delete-account; checking answers 'loading'; expired, trial, active, past_due, admin_managed enter; no isFetching in the input; the leaf rule holds. Planted: tracked added to the allowed routes; the deleted test moved below the data test. Also: status cancelled_pending_deletion answers 'no_plan' on the lookup route and enters on account and delete-account; checkFailed answers 'error'; the stable-gate case (appShell.test.ts:59) is kept, with a served-ACCOUNT_DELETED case beside it; a read that errors with no data answers 'error' and never 'enter' (appShell.ts:69).
T3. parcelSearchMatch.test.ts: activeParcelTab('/parcel-tool/delete-account') is account; a lot id containing that word stays lookup.
T4. apiClient.test.ts: deletes_on_display is carried; absent it is empty and the lead fields are unchanged.
T5. pageTable.logic.test.ts, surfaceRenderer.smoke.test.tsx, static-page.logic.test.ts: open_page with page terms draws onPress {action, page}; each new action calls its host function once; a tree naming one the host lacks throws; a page value outside the list fails the schema. The page field is added once, in the button builder (PageTableBinding.tsx:65-71, onPress { action, page }), which the plain button and the in-notice button (:21, :104) both call, and T5 draws both. The closed action list is pinned by its contents (back, retry, push, select and the four new ones), and a planted fifth, unknown action is red.
T6. maxbldHelp.test.ts and static-page.logic.test.ts (:275-286): the terms and privacy addresses equal MAXBLD_ORIGIN + /terms and /privacy; a wrong host is red.
T7. maxbldAppGate.behaviour.test.tsx: status null draws "Welcome back", no Slot; the button refetches once, shows Connecting, then the still-no-plan line or the Slot; Log out calls signOut; Account pushes; a no-plan person on the account route gets the Slot; AccountDeletedError draws "Keep your account?" with the served date; Keep posts once (a second press posts nothing) then refetches; a failed post draws the error state; null arriving after active flips to the no-plan page. Harness edits (the mocks at :33-43 give none of these): mockEnt gains error and the refetch result; the authStore mock gains accessToken; @tanstack/react-query is mocked with invalidateQueries spied; a fetchWithAuth mock serves the reactivate post. Added cases: a refetch that rejects draws the Opening error and not the still-no-plan line; a Keep failure refetches and a read without the 403 enters; status cancelled_pending_deletion draws the no-plan page.
T8. NEW accountPage.behaviour.test.tsx: the count and served date; the no-plan line; the failed notice and Try again; Log out and Delete account present and working in all four states; the three links call openMaxbldPage(help | terms | privacy). Delete page: one post then signOut, in that order; a second press posts nothing; a failed post shows the line and does not sign out; Keep my account goes back, or replaces with no history.
T9. signIn.behaviour.test.tsx, rewritten for B (card 1's two cases press email-button, which is deleted, so they are red the moment the test is updated and stay red until M9):
- on first render, with no press: email-input, password-input, email-submit and the Google button are all present; no element has testID email-button; no text "Continue with Email"; no text "Back";
- order in the tree: email-input, password-input, email-submit, the error line, then the Google button;
- card 1's two cases without the email-button press: wrong password calls Keyboard.dismiss before signInWithPassword and shows "Incorrect email or password."; an empty form shows "Enter your email and password.";
- after a failed sign-in the email box still holds what was typed, and after Sign up and back both boxes still hold what was typed (intended, as the old Back kept them, sign-in.tsx:568; memory only);
- the boxes sit inside a ScrollView inside a KeyboardAvoidingView (structure only);
- pressing Google while the email sign-in is in flight starts nothing (the existing guard);
- sign-up: the link has a role and a label; with history it calls back, without it replace.
The keyboard itself cannot be proven in jest; the walk step below proves it.
T10. openingScreens.golden.test.ts (+3) and NEW accountScreens.golden.test.ts (7): one golden per state (the seventh is plan_only), the heads of the three new opening goldens pinned (wordmark, tagline, then the new header), the Delete page text saying 30 days equal to T1's 30 days on, every key used, the quoted mock lines equal the content, and neither content file contains http, www, $ or maxbld.ca.
T11. nav-by-route.logic.test.ts: entries 15, 16, 22 removed, EXCEPTION_AUDIT_ROWS [29, 30]. Red first: with the entries removed and the code unchanged the lock reports three unexplained findings. Both directions: with the code changed and an entry kept, the lock reports that entry as matching 0 (:  "expected 1, found 0"). Planted: a Pressable that calls setMode with a literal put back in a copy of sign-in is NAV-1; the sign-up link without a role is NAV-3; back without canGoBack is NAV-5. The two phone rows (disclosure, audit 17) stay.
T12. The count pins of section 4, each red first; parcel-tool-fence.infra.test.ts: the no-plan and deleted returns come before <Slot (planted Slot above them is red).
Re-run, expected unchanged: authGate.test.ts, routerTelemetry.test.ts, subscriptionGate.test.ts, wallScreens.golden.test.ts, parcelSearchScreen.behaviour.test.tsx, phoneGate.coverage.test.ts, useAuth.test.ts, user-profile-delete-stripe.infra.test.ts; the search goldens byte-identical.

THE PHONE WALKS (RR-0523 "we need to do the walk thru's as well"), on the local test stack with the seeded users (F14):
- mctest-paid: passes the front door to search; Account shows the count ("1 of N reports used" as seeded); Log out works. Every search and report walk still runs with this user.
- mctest-noplan: sees the no-plan page at once; can open Account, Log out, Delete account; cannot search.
- mctest-leadgen: sees the same no-plan page; cannot search on the phone any more (the server would still admit it).
- mctest-cancelled: enters; a search shows task-452's reactivate screen. mctest-atlimit: enters; the limit screen as today.
- mctest-deleted: the seed sets no deletion date, so it does NOT show "Keep your account?"; its status cancelled_pending_deletion sends it to the no-plan page (M2), where it sees no app content (Spec 96 section 10 step 2) and can open Account or Log out; a search is not reachable. The delete and keep walk is done instead with mctest-noplan: Delete account, sign in again, see "Keep your account?", keep it; it has no plan row and no Stripe customer, so it ends as it began and the walk can be repeated. Do not stop between Delete and Keep with mctest-noplan: the seed never clears account_deleted_at (seed-personas.mjs:144, ON CONFLICT DO NOTHING), so a re-seed does not recover it. Do not walk delete with mctest-paid: keeping it afterwards leaves the plan expired (reactivate/route.ts catch-all) and the user would need re-seeding; a real paying customer with a live Stripe subscription gets that status back on Keep (reactivate/route.ts:96-101), the seeded user has no Stripe customer.
- Sign-in: on the smallest iPhone to hand, type a wrong password with the keyboard up; the red line is readable without closing the keyboard by hand, and Google and Sign up can be reached by scrolling. Sign up and back keeps a typed email.
- Second user after Log out sees none of the first one's recent searches. Help, Terms, Privacy open with Done.
Set-up: none beyond the test server running this branch and the personas being seeded as the catalogue says. A re-seed is a test-stack write and needs the operator's GO.

6. RISKS AND LIMITS
Paths for the security review: src/app/api/user-profile/delete/route.ts and reactivate/route.ts (called, not changed); src/app/api/parcels/entitlement/route.ts (the new 403 and profile read); authStore.signOut and clearLocalSessionState; apiClient.ts; sign-in.tsx and sign-up.tsx; MaxbldAppGate.tsx.
- Sign-in is the one door for every user and it is restructured. The risk is layout with the keyboard up on a small phone; jest proves structure only, the walk proves the rest, and the card does not close without that walk step.
- Other sessions are not revoked at delete (delete/route.ts:146-173); the parcel routes refuse them anyway.
- Money: the phone only calls the delete route; a double press is stopped and the route is idempotent (:56-57). No price, no purchase control, no link out.
- Access change: a lead-plan-only account is held at the no-plan page (RR-0523 Q2 A).
- No way to sign up from the no-plan page (RR-0454 item 4); the close-out says so.
- Saved lots do not exist until task-269, which adds their removal on delete.
- A lapsed plan, or an active one whose counts cannot be read, draws only "Your plan is managed on the web." on the Account page (plan_only), never "no active plan yet".
- After day 30 and before the purge, Keep fails and returns to the Keep page; Log out is always there.
- mobile/maestro/auth.yaml:19 taps "Continue with Email" and :31-34 taps the lead Settings tab; the flow was already failing after card 1 and is rewritten at the launch gate, not here.

7. NOTES OWED (backlog CLI; dated notes, prior text kept)
Spec 99 section 3 (the account_deleted_at row, :129: MaxbldAppGate becomes a reader through the 403), section 4 (the ['parcel-entitlement'] row, :241: the sentences "a display, never a gate" and "offline and error only, the one gate use of the read; the plan is still the server 403" are superseded by RR-0523 Q2 A, quoted), section 5.3 (the MaxBLD arm note, :467: the parcel_tool plan is checked by the server gate (RR-0503 Q1 A), and the forced sign-out of a deleted account waits for card 2, are closed by this card), section 6.5 (the stable gate narrowed, M2) and the section 10 amendment sentence: the section 3, 4 and 5 changes are made under this card's plan review as the adversarial review (the card 1 precedent); Spec 100 section 4; Spec 126 section 11b (the four actions, the page field, the sign-in change, each with the operator's words); Spec 93 section 5 (the sign-in screen has no email step) and the three places of 93_mobile_auth.md that draw or describe Continue with Email (:94, :225, :463); Spec 96 section 10 step 2 and Spec 97 section 3 (the MaxBLD path; RR-0505's gap closed); the entitlement route header; the MF-52 queue row (.cursor/MCFRONTEND-QUEUE.md:395-396; its Status is WAITS, expired 2026-11-18, waiting on MF-47 and MF-51) becomes Status: RUNNING · since 2026-11-26 · expires when task-271 is BUILT, the card 1 form of the MF-49 row (:354), with a dated note that the first version is RR-0498 item 3 (notification settings, the plan-change link and the Stripe portal come later: MF-59, task-466, task-71) and that RR-0526 approved the Account binding file; the MF-75 row (.cursor/MCFRONTEND-QUEUE.md:502) gets a dated line that nav audit rows 15 and 16 are retired by RR-0524 (the boxes on the page, no Back), not fixed as the A1 route param the lock's why text promised, and row 22 is fixed (the scratch audit ~/Buildo-scratch/mcfrontend/NAV-AUDIT-20261111.md is not in the repo, so the line goes in that row); the same row records that RR-0312's sign-up way is overtaken by RR-0454 item 4 (MD:2353) and that the front door change is RR-0523 Q2 A ("it belongs at the front door - why make them search first") beside RR-0503 Q1 A ("until card 2 lands"), so Specs 99 and 126 section 11b do not keep saying a no-plan person reaches search; task-271 Files line; a line on task-269 (removal on delete), task-468 (shared wording) and the launch-gate card (auth.yaml, and the comment at sign-up.yaml:32).

8. OPEN CHOICES
Settled: Q1 B (RR-0524), Q2 A, Q4 A, Q5 A (RR-0523), Q3 yes (RR-0525).
No open point. RR-0526 (MD:2722, 2026-11-26, operator verbatim: "No change - Docs-only fixes skip round 2 in future, - approved McaPP card 2 The approval sentence for the Account binding file (McApp card 2).") approves the Account binding file in his own words; part (2) of the question put to him (MD:2723) was exactly the ledger row's approval. The ledger row for AccountBinding.tsx cites MD:2026-11-26:2722 and the quote of section 4 (12 or more characters, lib.mjs:64). His words on RR-0525 ("3 yes", 5 characters) stay the approval of the four actions and the Delete account page. The lane builds AccountBinding.tsx with the rest; there is no stop.

9. NOT BUILT, AND WHERE IT GOES
- From the login mock, left out (fe.48, and "minimum first"): the "Log in" title and wording, box labels, Show password, "Forgot password?" (no reset flow exists on the phone; no card found, one is owed), the "Confirm your email first" banner and Resend link, "Logging in…" on the button, the mock's error wording, the light Daylight look, the tagline change ("Leads for the trades." stays), the footer links, "Create account" wording. Home: a sign-in restyle card, not yet on the board.
- Full name and email on Account (a new read of personal data, MF-52 D-3 a): task-468 or a later card. The plan name: with checkout (task-71, task-466). Notification settings: task-270. Plan change, extra-report limit, portal: task-71, task-466.
- Tracked Lots count and removal on delete: task-269.
- The payment-failed banner, "delete now", the typed DELETE box, the "Account scheduled for deletion" page, the trial and plan-end lines, footer links on the no-plan page, the "Checking your plan…" text: left out.
- The way to sign up: the buying work. Web no-plan and web Account: task-468. Haptics and spring: task-458, task-459. Maestro: the launch gate.

ORDER AND SHARED FILES. Card 1 folds first (its output grounder may still change lines). After the fold this card re-reads every line cited into: appShell.ts, MaxbldAppGate.tsx, OpeningBinding.tsx, decideAuthGateRoute.ts, sign-in.tsx (the block line numbers in F10 and M9), signIn.behaviour.test.tsx, entitlement/route.ts, get-user-context.ts, static-page.json, bindings.json, converted-surfaces.json, census/mobile-product.json, policy-ledger.json, the opening descriptor, content, goldens and situations, and the pins in surface-validate, surface-conformance, page-arm, static-page, admin-media.golden, surface-goldens.ts, parcel-tool-fence. Not touched by card 1, so stable unless another fold moves them: nav-by-route.logic.test.ts:313-318 and :351, sign-up.tsx:350, account.tsx, parcelSearchMatch.ts:259-267, the delete and reactivate routes. Shared with task-269: parcel-tool/_layout.tsx, the census, the pins. Shared with task-467: sign-in.tsx.

GUESS estimate: 5.5 build days (server 0.5; gate and Opening states 1; Account and delete pages 1.5; actions and schema 0.5; sign-in 1 to 1.5; pins and notes 0.5).

Files: src/app/api/parcels/entitlement/route.ts, src/tests/parcels-entitlement.infra.test.ts, src/tests/parcel-routes.security.test.ts, src/tests/parcel-tool-meter.logic.test.ts, scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json, scripts/surfaces/_schema/census/contracts.json, mobile/src/lib/errors.ts, mobile/src/lib/apiClient.ts, mobile/src/lib/appShell.ts, mobile/src/lib/maxbldHelp.ts, mobile/src/lib/parcelSearchMatch.ts, mobile/src/hooks/useParcelLookup.ts, mobile/src/components/parcel/MaxbldAppGate.tsx, mobile/src/components/surfaces/OpeningBinding.tsx, mobile/src/components/surfaces/AccountBinding.tsx, mobile/src/components/surfaces/PageTableBinding.tsx, mobile/src/components/surfaces/SurfaceRenderer.tsx, mobile/app/(app)/parcel-tool/account.tsx, mobile/app/(app)/parcel-tool/delete-account.tsx, mobile/app/(app)/parcel-tool/_layout.tsx, mobile/app/(auth)/sign-in.tsx, mobile/app/(auth)/sign-up.tsx, scripts/surfaces/_schema/static-page.json, scripts/surfaces/_schema/static-page.schema.json, scripts/surfaces/_schema/bindings.json, scripts/surfaces/_schema/converted-surfaces.json, scripts/surfaces/_schema/census/mobile-product.json, scripts/surfaces/_schema/auth-class-parity-exceptions.json, scripts/surfaces/parcel_product/F01/surfaces/mobile_parcel_opening.descriptor.json, scripts/surfaces/parcel_product/F01/surfaces/mobile_parcel_opening.content.json, scripts/surfaces/parcel_product/F01/surfaces/mobile_parcel_account.descriptor.json, scripts/surfaces/parcel_product/F01/surfaces/mobile_parcel_account.content.json, scripts/surfaces/platform_shared/F14/surfaces/binding_mobile_list.descriptor.json, scripts/surfaces/account-golden-capture.ts, mobile/src/generated/surfaces/mobile_parcel_opening.json, mobile/src/generated/surfaces/mobile_parcel_account.json, mobile/__tests__/fixtures/opening.situations.json, mobile/__tests__/fixtures/account.situations.json, mobile/__tests__/fixtures/surfaces/mobile_parcel_opening.goldens.json, mobile/__tests__/fixtures/surfaces/mobile_parcel_account.goldens.json, src/tests/fixtures/surfaces/mobile_parcel_opening/, src/tests/fixtures/surfaces/mobile_parcel_account/, mobile/__tests__/appShell.test.ts, mobile/__tests__/maxbldAppGate.behaviour.test.tsx, mobile/__tests__/openingScreens.golden.test.ts, mobile/__tests__/accountScreens.golden.test.ts, mobile/__tests__/accountPage.behaviour.test.tsx, mobile/__tests__/signIn.behaviour.test.tsx, mobile/__tests__/parcelSearchMatch.test.ts, mobile/__tests__/apiClient.test.ts, mobile/__tests__/pageTable.logic.test.ts, mobile/__tests__/surfaceRenderer.smoke.test.tsx, mobile/__tests__/maxbldHelp.test.ts, mobile/__tests__/phoneGate.coverage.test.ts, mobile/__tests__/useAuth.test.ts, src/tests/surfaces/nav-by-route.logic.test.ts, src/tests/surfaces/static-page.logic.test.ts, src/tests/surfaces/page-arm.logic.test.ts, src/tests/surfaces/surface-validate.logic.test.ts, src/tests/surfaces/surface-conformance.logic.test.ts, src/tests/surfaces/admin-media.golden.test.ts, src/tests/surfaces/surface-goldens.ts, src/tests/surfaces/parcel-tool-fence.infra.test.ts, src/tests/surface-registry.infra.test.ts, docs/reports/policy/policy-ledger.json, docs/reports/generated/127-surface-registry.md, docs/reports/generated/127-surface-review-queue.md, docs/reports/generated/rule-lists-by-kind.md, docs/specs/03-mobile/93_mobile_auth.md, docs/specs/03-mobile/96_mobile_subscription.md, docs/specs/03-mobile/97_mobile_settings_notifications_offboarding.md, docs/specs/03-mobile/99_mobile_state_architecture.md, docs/specs/03-mobile/100_mobile_parcel_cost_tool.md, docs/specs/02-web-admin/126_maxbld_surface_standard.md, .cursor/MCFRONTEND-QUEUE.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-52-1.json, docs/reports/panels/MF-52.json, scripts/steps/_schema/src-sql-ledger.json, src/tests/surfaces/contract-binding.logic.test.ts, mobile/src/hooks/useKeepAccount.ts
(phoneGate.coverage.test.ts, useAuth.test.ts, surface-registry.infra.test.ts, auth-class-parity-exceptions.json and rule-lists-by-kind.md are edited only if a pinned text or a generator check moves. mobile/maestro/auth.yaml is not on the line.)

Plan review round 1: 62 folded, 0 task, 0 ruling, 0 wontfix, 8 pile; grounder docs/reports/reviews/task-271/GROUNDER-PLAN.md; triage docs/reports/reviews/task-271/TRIAGE-PLAN.md
plan-compliance-inc-1-2#1 HIGH folded No open point. RR-05
plan-compliance-inc-1-2#4 MED folded the pre-registration
plan-compliance-inc-1-2#6 MED folded is the orchestrator'
plan-compliance-mobile-90#1 HIGH folded No open point. RR-05
plan-compliance-mobile-98#2 HIGH folded No open point. RR-05
plan-compliance-mobile-99-p1#1 MED folded are superseded by RR
plan-compliance-mobile-99-p1#2 HIGH folded ruling id is MD:2026
plan-compliance-mobile-99-p1#3 MED folded MaxbldAppGate become
plan-compliance-mobile-99-p1#4 MED folded front door change is
plan-compliance-mobile-99-p2#1 MED folded made under this card
plan-compliance-mobile-99-p2#2 HIGH folded No open point. RR-05
plan-compliance-mobile-99-p2#4 MED folded becomes Status: RUNN
plan-compliance-mobile-99-p2#7 MED folded the pre-registration
plan-compliance-mobile-99-p2#8 MED folded is the orchestrator'
plan-compliance-ms-1-2#1 HIGH folded No open point. RR-05
plan-compliance-ms-1-2#5 MED folded the pre-registration
plan-compliance-plan-protocol#2 HIGH folded No open point. RR-05
plan-compliance-plan-protocol#5 MED folded the pre-registration
plan-compliance-plan-protocol#6 MED folded the pre-registration
plan-compliance-step-132#1 HIGH folded No open point. RR-05
plan-compliance-surface-136#1 HIGH folded No open point. RR-05
plan-compliance-surface-136#2 MED folded a forced sign-out wo
plan-engineering-eng-all#6 MED folded get min-h-[44px] wit
plan-error-paths#1 MED folded set asked when the r
plan-error-paths#2 MED folded The failure also ref
plan-error-paths#4 MED folded a lost response afte
plan-error-paths#7 MED folded plan_only when statu
in#1 HIGH folded each gain a user_pro
in#2 HIGH folded built by hand in the
in#3 MED folded Harness edits (the m
in#5 MED folded Rows 1 and 2 (wordma
in#6 MED folded Rows 1 and 2 (wordma
rc#1 MED folded nothing else from us
rc#2 MED folded 30 is the typed cons
rc#3 MED folded plan_only when statu
rg#1 HIGH folded After the rate limit
rg#2 HIGH folded src/tests/parcel-too
rg#3 HIGH folded the new inputs delet
rg#4 MED folded nav audit rows 15 an
rg#5 MED folded 93_mobile_auth.md th
rg#6 MED folded a forced sign-out wo
rg#7 MED folded after Sign up and ba

## Implementation Notes
2026-11-25 (RR-0498 item 3, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2593, operator '3. y'): Account first version = sign-out, plan and reports used, delete account, support links; notification settings and the plan-change link come later (with alerts and checkout). McApp.

2026-11-25 (RR-0501, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2608): McApp card 2 of 4 (Account and no-plan); it absorbs task-357 (the no-plan page), which is dead as a separate card (RR-0488).

2026-11-26 (RR-0521, MORNING-DECISIONS.md:2702, operator "yes"): the three sign-in navigation fixes (nav lock rows 15, 16, 22) move here from task-313; the Back behaviour on sign-in is decided in this card's plan.

2026-11-26 taken on the board at lane launch (lane BL-MCAPP271, worktree /Users/brettpreston_macmini/Buildo-wt-mcapp271, branch wf2/mcapp271), RR-0240

2026-11-26 (lane BL-MCAPP271), commit 0 of plan section 4: scripts/analysis/bylaw-validation/coa-expected/prereg-MF-52-1.json (the prereg committed alone and first, .cursor/MCBYLAWS-QUEUE.md:109; in-file round 206, claimed in ~/Buildo-scratch/ids/round-206; no by-law path, nothing moves, totals as the newest prereg MF-49-1; rules[] FE-05, FE-18, FE-31, FE-36, FE-54, the RULED Spec 135 ids among the plan's rules; the RR list in its rulings field) and docs/reports/panels/MF-52.json (the panel record). The work commit follows as its child.

2026-11-26 (lane BL-MCAPP271, plan grounder Cairn-Ground-P271): the Files line is corrected on the lane's copy of the card. The ten ' (new)' marks are dropped (filesEntries, scripts/analysis/rule-lists.mjs:177-180, splits on commas and trims only, and scripts/hooks/check-task-files.mjs:36 matches each entry as a path or directory prefix, so 'X (new)' matched nothing). Two commit 0 paths are added, as card 1 did (d64c6aacd): scripts/analysis/bylaw-validation/coa-expected/prereg-MF-52-1.json (round 206, the pre-registration, .cursor/MCBYLAWS-QUEUE.md:109) and docs/reports/panels/MF-52.json (the record the arm-C judgement reads, panel.mjs recordPath). The board's plan and its Plan hash 7f18540dc3f4 are unchanged.

2026-11-26 build (lane BL-MCAPP271): red proof 1, the server tests T1 (parcels-entitlement.infra, parcel-routes.security) and the S2 class pin (parcel-tool-meter.logic) staged alone with this task file before S1 and S2 exist; the pre-commit related run refuses it (red-server.out in the lane dir).

2026-11-26 build (lane BL-MCAPP271): red proof 2, the root-suite locks (static-page.logic, nav-by-route.logic, parcel-tool-fence.infra, page-arm.logic, surface-validate.logic, surface-conformance.logic, admin-media.golden, surface-goldens) and the phone tests (T2-T10) staged with this task file while every non-test change was parked outside the tree (park dir in the lane folder, MANIFEST.json); the pre-commit related run refuses it (red-root.out) and the phone tests fail on the parked tree (red-phone.out). The mobile jest tests are not run by the commit hook; their red and green runs are the lane's own jest runs, at the orchestrator's request (phone-tests-green.out).

2026-11-26 build (lane BL-MCAPP271), the work commit. Built S1, S2, M1-M10 and T1-T12 of PLAN-271-v2, the account capture script and situations, the dated notes (Specs 99 sections 3, 4, 5.3 and 6.5; 100 section 4; 126 section 11b.7; 93 section 5; 96 (the cancelled_pending_deletion line); 97 section 3; the entitlement route header), the MF-52 status line and dated note and the MF-75 dated line, and the policy ledger row for AccountBinding.tsx (MD:2026-11-26:2722). Measured: converted 20, parked 8, 118 goldens, 479 strings, S-page 4 of 4, bindings [17, 8, 30], nav exceptions [29, 30]. Deviations and points for the grounder: (1) the Account flag list adds account (on for every state of the Account tab), because a row takes one when-flag and the plan's seven flags cannot draw Help, Terms, Privacy, Log out and Delete account on the tab and not on the Delete account page; (2) the plan_only golden's state is partial (the closed state vocabulary of surface.schema.json has no plan_only); (3) bindings.json non_display_keys gains page, keep and go (SV-SBIND reads them as raw strings otherwise; the topic precedent); (4) the contract descriptor's 403 class carries fields [account_deleted_at, days_remaining, deletes_on_display] (SV-SBIND checks an errors.403.<field> ref against it); (5) on the no-plan page the still-no-plan line is a part of the no-plan notice and the hint Tap after your plan is active. is a status row; (6) the Delete account page's failure is not sent to Sentry: a converted surface's mount may import only the framework and the project paths (bindings.json mount_internal), so it re-reads the entitlement read instead; the front door's failed Keep does go to Sentry; (7) the dated lines on task-269, task-468 and the launch-gate card are NOT written: those task files are outside this task's Files line (scripts/hooks/check-task-files.mjs) and are owed to the orchestrator; (8) docs/reports/reviews/task-271/context-r3.md was written by the brief re-run the orchestrator asked for at commit 0 and is committed with this work; (9) the sign-in content's new KeyboardAvoidingView and ScrollView wrap the existing block without re-indenting it (moved, not restyled). Phone walk items are the operator's and stay unticked.

2026-11-26 (lane BL-MCAPP271, plan grounder Cairn-Ground-P271): the Files line gains scripts/steps/_schema/src-sql-ledger.json and src/tests/surfaces/contract-binding.logic.test.ts. The new SQL in route.ts (S1) moves the generated ledger (scripts/analysis/src-sql-ledger.mjs --check, run by .husky/pre-commit), and the three keys added to bindings.json non_display_keys move the pin at contract-binding.logic.test.ts:41 (82 to 85, last four onSubmitEditing, page, keep, go). The board's plan and Plan hash 7f18540dc3f4 are unchanged.

2026-11-26 (lane BL-MCAPP271, plan grounder Cairn-Ground-P271): the Files line gains mobile/src/hooks/useKeepAccount.ts. The Keep-account post, its invalidate and its Sentry report move out of the mount MaxbldAppGate.tsx (surface-conformance C-2: a mount imports only framework and @/ paths), as the web mount error.tsx reports through a @/lib helper. static-page.schema.json keeps the web $defs.page and names the new list $defs.page_name. static-page.logic.test.ts T9 gains the Account row. The board's plan and Plan hash 7f18540dc3f4 are unchanged.

2026-11-26 (lane BL-MCAPP271, after the plan grounder Cairn-Ground-P271's rulings): the plan's plan_only state is built as state partial; the flag stays plan_only. Fixes of the refused attempt: static-page.schema.json $defs.page restored as at HEAD and the page list is $defs.page_name; static-page.logic BINDINGS gains the Account; the Keep post, invalidate and Sentry moved into mobile/src/hooks/useKeepAccount.ts (it also returns clearFailed, which Try again calls, the same logic as before); OpeningBinding writes the error class key as the string '403'; the useParcelLookup.ts cites moved :300 -> :303; the opening descriptor's evidence names useKeepAccount.ts and its goldens are re-stamped (fingerprint only); the registry regenerated. The non_display_keys pin moved 82 -> 85 and the src-sql-ledger was regenerated (grounder rulings).

2026-11-26 output review round 1 (lane BL-MCAPP271), after the station pass on 6fce4c969 (RR-0467): context docs/reports/reviews/task-271/context-r4.md (backlog-brief.mjs), five code-review lens inputs in-out-code-review-p1..p5 (rule-lists.mjs lens-input over 3702e36b0..HEAD, the Files line, exempt paths out) and their outputs out-code-review-p1..p5 (scripts/deepseek-review.js review in the brief's form), TASK and FINDINGS.md in docs/reports/lanes/2026-11-26/BL-MCAPP271/: 25 findings (HIGH 1, MED 5, LOW 14, NIT 5), untriaged. Grounder owed; the task stays RUNNING.

2026-11-26 output review round 1 fix (lane BL-MCAPP271, grounder Cairn-Ground-O271): out-code-review-p3#1 (MED): checkPlan now clears the Keep failure (clearKeepFailed) so Try again after a failed re-check and a failed Keep returns to Keep your account?; test added in maxbldAppGate.behaviour.test.tsx, red first (red-r1fix.out). The 13 LOW and NIT ids are recorded in TRIAGE.md.

## References
- docs/reports/plan-import/raw/2026-11-19/sequence.json#1-2/LS.3
- .cursor/MCFRONTEND-QUEUE.md#L383 sha256=e765b55d4054
- ~/Buildo-scratch/lanes-20261117/inc-plan/1-2/BUILD-PASS.md#L1 sha256=f820d870862f
- docs/reports/reviews/task-271/GROUNDER-PLAN.md
- docs/reports/reviews/task-271/TRIAGE-PLAN.md
- docs/reports/reviews/task-271/seat-integration-1.md
- docs/reports/reviews/task-271/seat-reality-check-1.md
- docs/reports/reviews/task-271/seat-regression-1.md
- compliance:surface-136 docs/specs/02-web-admin/136_mcfrontend_handbook.md
- compliance:eng-all docs/specs/00_engineering_standards.md
- compliance:step-132 docs/specs/01-pipeline/132_step_standard_handbook.md
- compliance:mobile-90 docs/specs/03-mobile/90_mobile_engineering_protocol.md
- compliance:mobile-98 docs/specs/03-mobile/98_mobile_testing_protocol.md
- compliance:mobile-99 docs/specs/03-mobile/99_mobile_state_architecture.md
- compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
- compliance:inc-1-2 backlog/docs/increments/doc-3 - Increment-1-2-requirements.md
- compliance:ms-1-2 backlog/milestones/m-2 - increment-1·c-launch-shared-parts-[1-2].md

## Documents
- backlog/docs/increments/doc-3 - Increment-1-2-requirements.md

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
- RR-0454 No switch on exact match; task 14 after launch; limit and no-plan screens wait for the buying work — "1 no switch 2 yes 3 yes 4 yes 5 please explain - isnt this a shared component for the nxt 1c" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2352)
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
- RR-0467 task 452 line three is wording A; station runs on the fix commit before the review — "1 What is a lot service - doesnt make sense 2. a 3 what is this? 4 yes" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2424)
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
- RR-0488 dead label only for absorbed cards; pushed cards move on to done; phone walk a standing proof step; search proof split — "But tasks that finish and are pushed then move through as normal as done." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2547)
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
- RR-0498 McApp and McWeb: Account first version yes; nightly tests later; card for plans, success and cancel pages; 8 db test failures onto the loose-ends card; paid test user to its limit on the test database — "Obviously, users will need to save lots 3. y 4. yes later 5. y" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2593)
- RR-0499 the MaxBLD app lives inside the one project (A); search page not converted to table rows; Expo upgrade yes
- RR-0500 saving a lot builds now with McApp
- RR-0501 Increment 1-C plan approved: McApp four cards first, then McWeb three with wiring; polish and later items to the last increment — "So we have four mega tasks for McApp - that looks good and three for McWeb." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2608)
- RR-0502 review skip list: add the generated phone picture copies (card 465 blocker)
- RR-0503 card 313 front door: no-plan user reaches search and sees the notice (1 A); start-up screen differences accepted (3 A) — "maybe its faster just to rebuild from scratch clen 3. a" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2618)
- RR-0504 stay with A: the MaxBLD app stays inside the one project
- RR-0505 card 313: a deleted account reaches search with the no-plan notice until card 2 (A) — "Operator, verbatim: " (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2628)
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
- RR-0520 McApp card 1: the start-up page and the front-door gate approved as new components — "Approved - The approval sentence for McApp card 1's two new components (the start-up page and the front-door gate)" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2698)
- RR-0521 The three sign-in navigation fixes move from McApp card 1 to McApp card 2 — "yes" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2702)
- RR-0522 Lane guard accepts Fable for the planner
- RR-0523 McApp card 2: no-plan page at the front door; delete by a second screen; no plan name; Q1 and Q3 to be mocked — "for q2 it belongs at the front door - why make them search first" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2710)
- RR-0524 McApp card 2: sign-in boxes on the sign-in page itself, no Back step — "Choice B is the user friendly one" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2714)
- RR-0525 McApp card 2: four new button actions, the Account binding and the Delete account page approved — "3 yes" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2718)
- RR-0526 Docs-only fixes keep round 2; McApp card 2 Account binding file approved — "approved McaPP card 2 The approval sentence for the Account binding file (McApp card 2)" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2722)
- RR-0527 Semi lots get their own loading animation; interior renovation zooms inside by a cut-away
- RR-0161 Work pulling
- RR-0528 Walk fixes split in two cards: search-page fixes, loading-animation work
- RR-0529 McWeb checkout card: text boxes on the existing settings card, map saved automatically, manual drill closes it, retitle
- RR-0530 File-list check: do it without its own process, or inside a bigger task
- RR-0531 Start card 3 plan and walk-fix drafts; card 7 waits for checkout
- RR-0162 Answer ONE-1
- RR-0163 Answer ONE-2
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
- RR-0312 No plan: an error page with a way to sign up (task-352 question 2) — "b. with no plan - it needs to an error page that inludes a way to sign up" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:1216)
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

### backlog/docs/increments/doc-3 - Increment-1-2-requirements.md lines 1-25 of 25
~~~
---
id: doc-3
title: Increment 1-2 requirements
type: specification
created_date: '2026-11-19T04:56:00Z'
updated_date: '2026-11-19T04:56:00Z'
---
# Increment 1-2 requirements

Source: elements-by-inc.json, built.json (as of origin 154e7b13f), matrix-verified.json, current.json of the snapshot docs/reports/plan-import/raw/2026-11-19.

## Built state
No report elements of its own. Built or ready in this group: MF-47 checkout, MF-87, MF-52, MF-59 and similar launch rows are listed under McFrontend ready.
counts: {"BUILT":0,"BUILT-NO-DATA":0,"NOT BUILT":0}


## Scenario
Launch-shared: no report elements of its own (the page parts are listed under increment 1; search under S)

## Elements
| id | element | where | status | deliverers | built |
|---|---|---|---|---|---|

## Scenarios (matrix-verified.json)
- Detached house (pitched roof o1, flat roof o2): cards o1 o2; rows per category 0_lot=55 1_maxbuild=44 2_cost=50 3_images_side_above=29 4_coa_project=36 5_facts_header_image=25 6_details=127 7_search=38 suite_extra=0
~~~
(read the rest at backlog/docs/increments/doc-3 - Increment-1-2-requirements.md)

### Requirements: backlog/docs/increments/doc-3 - Increment-1-2-requirements.md (not readable: ENOENT; read it at Requirements: backlog/docs/increments/doc-3 - Increment-1-2-requirements.md)

### McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-3 - Increment-1-2-requirements.md (not readable: ENOENT; read it at McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-3 - Increment-1-2-requirements.md)

### McStorage policy for this increment: none in the snapshot (2026-11-19): doc-16 section 5 has no row for group 1-2; docs/reports/plan-import/raw/2026-11-19/storage-by-group.json has no key 1-2: none in the snapshot (2026-11-19) (not readable: ENOENT; read it at McStorage policy for this increment: none in the snapshot (2026-11-19): doc-16 section 5 has no row for group 1-2; docs/reports/plan-import/raw/2026-11-19/storage-by-group.json has no key 1-2: none in the snapshot (2026-11-19))

## Decisions naming this task
- RR-0454 No switch on exact match; task 14 after launch; limit and no-plan screens wait for the buying work (names RR-0454) — "1 no switch 2 yes 3 yes 4 yes 5 please explain - isnt this a shared component for the nxt 1c" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2352)
- RR-0467 task 452 line three is wording A; station runs on the fix commit before the review (names RR-0467) — "1 What is a lot service - doesnt make sense 2. a 3 what is this? 4 yes" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2424)
- RR-0488 dead label only for absorbed cards; pushed cards move on to done; phone walk a standing proof step; search proof split (names RR-0488) — "But tasks that finish and are pushed then move through as normal as done." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2547)
- RR-0498 McApp and McWeb: Account first version yes; nightly tests later; card for plans, success and cancel pages; 8 db test failures onto the loose-ends card; paid test user to its limit on the test database (names RR-0498) — "Obviously, users will need to save lots 3. y 4. yes later 5. y" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2593)
- RR-0501 Increment 1-C plan approved: McApp four cards first, then McWeb three with wiring; polish and later items to the last increment (names RR-0501) — "So we have four mega tasks for McApp - that looks good and three for McWeb." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2608)
- RR-0503 card 313 front door: no-plan user reaches search and sees the notice (1 A); start-up screen differences accepted (3 A) (names RR-0503) — "maybe its faster just to rebuild from scratch clen 3. a" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2618)
- RR-0505 card 313: a deleted account reaches search with the no-plan notice until card 2 (A) (names task-271, RR-0505) — "Operator, verbatim: " (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2628)
- RR-0520 McApp card 1: the start-up page and the front-door gate approved as new components (names RR-0520) — "Approved - The approval sentence for McApp card 1's two new components (the start-up page and the front-door gate)" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2698)
- RR-0521 The three sign-in navigation fixes move from McApp card 1 to McApp card 2 (names task-271, RR-0521) — "yes" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2702)
- RR-0523 McApp card 2: no-plan page at the front door; delete by a second screen; no plan name; Q1 and Q3 to be mocked (names RR-0523) — "for q2 it belongs at the front door - why make them search first" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2710)
- RR-0524 McApp card 2: sign-in boxes on the sign-in page itself, no Back step (names RR-0524) — "Choice B is the user friendly one" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2714)
- RR-0525 McApp card 2: four new button actions, the Account binding and the Delete account page approved (names RR-0525) — "3 yes" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2718)
- RR-0526 Docs-only fixes keep round 2; McApp card 2 Account binding file approved (names task-271, RR-0526) — "approved McaPP card 2 The approval sentence for the Account binding file (McApp card 2)" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2722)
- RR-0312 No plan: an error page with a way to sign up (task-352 question 2) (names RR-0312) — "b. with no plan - it needs to an error page that inludes a way to sign up" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:1216)

## Prior reviews and lane reports
### task-271 (this task)
- docs/reports/reviews/task-271/FINDINGS-PLAN.md
- docs/reports/reviews/task-271/FOLD-CHECK.md
- docs/reports/reviews/task-271/GROUNDER-PLAN.md
- docs/reports/reviews/task-271/QUESTIONS-RULED.md
- docs/reports/reviews/task-271/TRIAGE-PLAN.md
- docs/reports/reviews/task-271/seat-integration-1.md
- docs/reports/reviews/task-271/seat-reality-check-1.md
- docs/reports/reviews/task-271/seat-regression-1.md
- docs/reports/lanes/2026-11-19/BL-R10/REPORT.md (lane report naming task-271)
- docs/reports/lanes/2026-11-19/BL-R12/REPORT.md (lane report naming task-271)
### task-71 (dependency)
- docs/reports/lanes/2026-11-19/BL-A6/REPORT.md (lane report naming task-71)
- docs/reports/lanes/2026-11-19/BL-R13/REPORT.md (lane report naming task-71)
### task-269 (dependency)
- (none)
### task-270 (dependency)
- (none)

## Dependencies
- task-71 LS.1 MF-47 web checkout: branch built (migration 322 job built); needs the operator... · status: LATER
  final summary: (none yet)
- task-269 LS.4 MF-51 v1 tracked lots: list, API, track toggle, latest nearby approval (no... · status: WAITS
  final summary: (none yet)
- task-270 LS.5 MF-59 tracked-lots CoA alert delivery (push, email, unsubscribe, Account... · status: LATER
  final summary: (none yet)
