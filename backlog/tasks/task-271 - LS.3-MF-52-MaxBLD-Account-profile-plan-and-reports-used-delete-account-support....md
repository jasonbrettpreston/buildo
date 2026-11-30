---
id: TASK-271
title: >-
  LS.3 MF-52 MaxBLD Account: profile, plan and reports used, delete account,
  support...
status: DONE
assignee:
  - '@lane-BL-MCAPP271'
created_date: '2026-11-19T04:57:00Z'
updated_date: '2026-11-30T21:19:00Z'
due_date: '2026-11-26'
labels:
  - 1-2
  - plan:LS.3
  - evidence:planned
  - comp:PAN
  - comp:FIVE
  - comp:SC
  - comp:STAT
  - comp:BLD
  - comp:HS
  - McApp
milestone: m-2
dependencies:
  - TASK-71
  - TASK-269
  - TASK-270
references:
  - docs/reports/plan-import/raw/2026-11-19/sequence.json#1-2/LS.3
  - .cursor/MCFRONTEND-QUEUE.md#L383 sha256=e765b55d4054
  - >-
    ~/Buildo-scratch/lanes-20261117/inc-plan/1-2/BUILD-PASS.md#L1
    sha256=f820d870862f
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
  - >-
    compliance:inc-1-2 backlog/docs/increments/doc-3 -
    Increment-1-2-requirements.md
  - >-
    compliance:ms-1-2 backlog/milestones/m-2 -
    increment-1·c-launch-shared-parts-[1-2].md
  - docs/reports/lanes/2026-11-26/BL-MCAPP271/REPORT.md
  - docs/reports/lanes/2026-11-26/BL-MCAPP271/GROUNDER.md
  - docs/reports/lanes/2026-11-26/BL-MCAPP271/TRIAGE.md
documentation:
  - backlog/docs/increments/doc-3 - Increment-1-2-requirements.md
priority: low
type: build
project: McIncrement
ordinal: 3003
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Full title: LS.3 MF-52 MaxBLD Account: profile, plan and reports used, delete account, support contact (notification settings ship with MF-59); waits MF-45, MF-46, MF-47, MF-49, MF-51 and the Security seat

snapshot: docs/reports/plan-import/raw/2026-11-19/ (sequence.json sha256 12b1774a3bf4)
Estimate: GUESS 2 days

Plan text at the snapshot: WAITS (queue)
landingPush: launch (see PUSHES.md)
slicePart: launch: account
who (plan text): lane
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Pre-register the expected moves, committed alone — "Pre-register the task's `rules[]` and expected moves" (.cursor/MCBYLAWS-QUEUE.md:109)
- [x] #2 Failing tests are written into the plan and reviewed at plan altitude — "are written INTO the plan and reviewed at PLAN altitude" (docs/specs/00-architecture/08_agents.md:465)
- [ ] #3 `write_scope` declared in the brief — "The brief file opens with a front-matter block" (docs/specs/00-architecture/08_agents.md:144)
- [x] #4 PLAN panel run with the lens set, never one generic pass — "NEVER run one generic pass" (docs/specs/00-architecture/08_agents.md:334)
- [x] #5 Fold validated by a grounder that re-executes every claim — "one grounder re-executes every claim in the fold" (docs/specs/00-architecture/08_agents.md:458)
- [x] #6 Built red first, then green, on the tip — "Red tests first, then the code, through the real hooks." (docs/specs/00-architecture/08_agents.md:490)
- [x] #7 OUTPUT panel record committed with the work — "is committed with the work (R-KM)." (.cursor/MCBYLAWS-QUEUE.md:116)
- [x] #8 McFrontend build only: queue row first — "No McFrontend work starts without its row in" (docs/specs/02-web-admin/126_maxbld_surface_standard.md:72)
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [x] #1 The rule the task rests on is quoted with file:line in the task, or the task is a card for the missing rule — "Quote the rule first" (.cursor/MCBYLAWS-QUEUE.md:107)
- [x] #2 The tests were written first and proven red, then green — "Every lock is proven in BOTH directions" (docs/specs/00-architecture/08_agents.md:462)
- [x] #3 The work is committed through the real hooks, none bypassed — "Red tests first, then the code, through the real hooks." (docs/specs/00-architecture/08_agents.md:490)
- [x] #4 The named test is green before the task is called done — "Never declare a task done until" (CLAUDE.md:32)
- [x] #5 Any operator ruling the task needed is recorded verbatim as a dated note or a decision-log row — "A ruling enters a row as a verbatim dated note." (docs/specs/00-architecture/137_mcqueue.md:109)
- [x] #6 The task file and its queue row are updated in the same commit as the work — "The status line changes in the same commit as the work." (docs/specs/00-architecture/137_mcqueue.md:84)
- [ ] #7 DONE carries its evidence (commit sha, test, hook result) — "The work landed and the evidence exists" (docs/specs/00-architecture/137_mcqueue.md:63)
- [ ] #8 Nothing was added that the card or ruling did not name — "no change adds a tool, field or rule its card or ruling did not name" (docs/specs/01-pipeline/124a_step_standard_policy_appendix.md:988)
- [ ] #9 The principles the task serves are named — "Each task names the ones it serves." (.cursor/MCBYLAWS-QUEUE.md:104)
- [ ] #10 The close-out reply ends with one STATUS line and at most one question — "Every reply ends with one line" (docs/specs/00-architecture/08_agents.md:505)
<!-- DOD:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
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
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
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

2026-11-26 output review round 2 (lane BL-MCAPP271), after the station pass on db386cf44: context docs/reports/reviews/task-271/context-r5.md (backlog-brief.mjs), five code-review lens inputs in-out-code-review-p1..p5 (lens-input over 3702e36b0..HEAD, the Files line, exempt paths out; the same names overwritten, no stale part) and their outputs out-code-review-p1..p5, TASK and FINDINGS.md regenerated: 24 findings (CRITICAL 0, HIGH 0, MED 5, LOW 13, NIT 6), untriaged. Round-2 grounder owed; the task stays RUNNING. check-lane-close --outcomes was tried on the round-1 grounder folder outside the lane layout and did not work from there (the launch commit is unknown outside the lane folder).

2026-11-30: accepted as walked 26 Nov (operator, RR-0612 item 3); acceptance criterion 3 is N/A (accepted without it).
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Review round 1: 1 fixed, 0 task, 0 ruling, 0 wontfix, 13 pile; grounder ~/Buildo-scratch/lanes-20261126/BL-MCAPP271/grounder/r1/GROUNDER.md; triage ~/Buildo-scratch/lanes-20261126/BL-MCAPP271/grounder/r1/TRIAGE.md

Review round 2: 0 fixed, 0 task, 0 ruling, 0 wontfix, 10 pile; grounder docs/reports/lanes/2026-11-26/BL-MCAPP271/GROUNDER.md; triage docs/reports/lanes/2026-11-26/BL-MCAPP271/TRIAGE.md
Landed: commit 0 e92653fa3 (prereg-MF-52-1.json, round 206, and the panel record); work 6fce4c969 through the real hooks (station pass); round 1 records 9d84d6807; round 1 fix db386cf44 (out-code-review-p3#1, station pass); round 1 line edc58167f; round 2 records 7ddbe59f7. AC #3 (write_scope in the brief) is left unticked: N/A for a lane build brief (no write_scope in BRIEF.md), the operator's call. The card closes BUILT, not DONE: the phone walks of plan section 5 (mctest-paid, -noplan, -leadgen, -cancelled, -atlimit, -deleted; the sign-in walk on the smallest iPhone; the second user after Log out; Help, Terms and Privacy with Done) are the operator's and stay open.
<!-- SECTION:FINAL_SUMMARY:END -->
