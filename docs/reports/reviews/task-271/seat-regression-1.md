# Seat: regression: task-271 plan (PLAN-271-v2)

Basis: board ~/Buildo-wt-board branch wf2/board, head 71e04df3b (card 1 folded). I read the whole task-271 file (plan, notes), docs/reports/reviews/task-271/FINDINGS-PLAN.md (first 5 KB only), MD:2596-2725, and these files:
- mobile/app/(auth)/sign-in.tsx; mobile/app/(auth)/sign-up.tsx:340-356
- mobile/src/lib/appShell.ts; mobile/src/lib/errors.ts; mobile/src/lib/apiClient.ts
- mobile/src/lib/auth/decideAuthGateRoute.ts; mobile/src/components/parcel/MaxbldAppGate.tsx
- mobile/src/hooks/useParcelLookup.ts; mobile/app/_layout.tsx; mobile/app/(app)/_layout.tsx
- mobile/maestro/auth.yaml and sign-up.yaml
- mobile/__tests__/appShell.test.ts; src/tests/surfaces/nav-by-route.logic.test.ts:300-320
- src/app/api/parcels/entitlement/route.ts; src/tests/parcels-entitlement.infra.test.ts; src/tests/parcel-tool-meter.logic.test.ts:322-342
- src/lib/entitlements/index.ts (readParcelToolUsage)
- src/app/api/user-profile/delete/route.ts and reactivate/route.ts
Read-only git (log, blame, show). No tests, no database.

Not repeated from the plan lenses (already in FINDINGS-PLAN): RR-0526 treated as open, RR-0312 and RR-0503 reversals not named, Zod parse for the 403 body, Maestro Spec 90 §10.

## Checked and clean
- Sign-in, Back clears nothing. The old Back kept email and password on purpose (80ed14d17, "Email/password preserved on Back"). Choice B keeps that, since the boxes never unmount.
- Sign-in, phone sheet wiring. setMode appears only at sign-in.tsx:454, :497, :511, :567, :609. Removing 'email' leaves the phone-sheet onChange(-1) -> 'idle' (:608-611) intact.
- Sign-in, account linking. linkPendingIdentity is called from every handler (:266, :329, :369, :428). handleBackToSignIn (:446) only calls setMode('idle'). Nothing in the linking path reads mode === 'email'.
- Sign-in, the only unmount path. The "Continue with Email" press called resetTransientState(), which clears only errorMessage and otpError (:111-114). It never cleared the pending identity. Dropping the press loses no linking state.
- Keyboard.dismiss(). Card 1 added it in e904d8d3e (phone walk finding 7). The plan keeps it as the handler's first line.
- Lead app and AccountDeletedError. The lead AuthGate calls the constructor with two arguments (errors.ts:49-57). An optional third field is source-compatible. The lead hooks (useLeadDetail, useFlightJobDetail, useUserProfile) only test instanceof.
- Lead app and the gate. MaxbldAppGate mounts only when APP_PRODUCT === 'parcel_tool' ((app)/_layout.tsx:303). decideAuthGateRoute returns early for the MaxBLD arm (:77-86). The lead build is unaffected by the new gate answers.
- Entitlement route callers. The lead app never calls /api/parcels/entitlement. The callers are the MaxBLD gate, parcel-tool/index.tsx and useWallState.
- shouldRetryParcelLookup already refuses to retry a 403 or AccountDeletedError (useParcelLookup.ts:68-71).
- Delete route. Its create-if-missing insert (delete/route.ts:37) writes only user_id. It adds no entitlement row. Reactivate (:150-157) touches only rows in cancelled_pending_deletion. So the plan's "mctest-noplan ends as it began" holds.

## rg#1 HIGH: the entitlement route's order of reads and its 429 test locks are rewritten without being listed
Plan: S1, "After the user context and before the rate limit, one read by primary key: SELECT account_deleted_at FROM user_profiles".
Evidence: src/tests/parcels-entitlement.infra.test.ts:84 locks "rate limited -> 429 ... nothing read but the settings", with `expect(otherReads()).toHaveLength(0)`. :101 locks the settings-500 cases with "nothing else read" and "no limiter call". Route header route.ts:11 says "the count is the setting ... read through readSearchSettings after auth and before the limiter". A profile read placed before the limiter makes a rate-limited caller cost a primary-key query on every call. That lets an over-limit caller keep hitting the database, and it turns both locks red. T1 lists only new cases, and the Files line names neither lock as an edit.
Fix: say where the read goes. Put it after the limiter and the settings read (the 403 then costs a limited read), or state that the two locks are rewritten and why. Add both tests to T1 as "edited".

## rg#2 HIGH: contract_parcels_entitlement is pinned as "no 403 class, no entitlement guard", and the plan adds a 403 class
Plan: S2, "The contract descriptor of contract_parcels_entitlement gains the 403 class and its three fields."
Evidence: src/tests/parcel-tool-meter.logic.test.ts:340 `expect(d.errors.classes.map((c) => c.class)).toEqual(['401', '429', '500'])`. The same test asserts `guards.entitlement` is 'none'. The route header (route.ts:6, :18) says "A display, never a gate" and "Status: 200 · 401 ... · 500". Both are operator-stated design (the 2026-11-11 note, "we have the tokens now"). This test (T14b, MF-45) is not in the plan's test list or Files line. The route header edit appears only in the notes owed.
Fix: add parcel-tool-meter.logic.test.ts:340 to the edited tests (['401','403','429','500']). Add to the route header's Status line and the dated note that the route now carries one 403, ACCOUNT_DELETED.

## rg#3 HIGH: the "stable gate" lock and Spec 99 §6.5 are reversed in the plan's wording but never named as changed
Plan: M2, "deleted ... answers 'deleted' first, with or without data" and "data with status null answers 'no_plan'". T2 adds "null arriving after active flips to the no-plan page".
Evidence: appShell.ts:61-62 "Once the read has data the answer never flips back to the Opening ... The plan is not checked here: the server 403 on the parcel routes is the plan check (RR-0503 Q1 A)". appShell.test.ts:59 "stable gate (Spec 99 §6.5): once there is data a failed refetch keeps enter, a 401 included (the server is the fence)". MaxbldAppGate.tsx:6 says the same, citing RR-0503 Q1 A. The plan changes M10's comment (useParcelLookup.ts:286) but names none of these three texts. It also rewrites the test input (new required fields deleted, noPlan, checking), so the existing DATA fixture and the "every lead route redirects" case need an edit. Spec 99 §6.5 appears in the notes owed only as "Spec 99 sections 4, 5, 6.5", with no statement of what flips.
Fix: list appShell.ts:61-62 and the MaxbldAppGate.tsx header as amended text. Say the stable-gate test is narrowed ("a failed refetch keeps enter" holds; a served 403 ACCOUNT_DELETED or a status-null answer does not). Make the new input fields optional so the old cases stay unedited.

## rg#4 MED: nav-lock rows 15, 16 and 22 were "owed: MF-49 (A1 ...)", a different fix from the one now done; the audit and queue text are not updated
Plan: M9 and T11, "Row 15 goes because its control is gone; row 16 goes because its control is gone."
Evidence: nav-by-route.logic.test.ts:313-316 `why: "owed: MF-49 (A1: the email form becomes a route param ...)"` and `'owed: MF-49 (A1: router.back() with role and label once #15 is a route)'`. The operator accepted these on 2026-11-11 ("yes", per the lock's header comment). RR-0524 now settles B (no route, no Back). The plan's notes owed name Specs 93/99/100/126 and the queue rows MF-52 and MF-75. They do not name NAV-AUDIT-20261111.md rows 15 and 16, or the MF-49 queue text that promised a route param.
Fix: add to notes owed: a dated line on NAV-AUDIT-20261111.md rows 15 and 16 ("retired by RR-0524, not fixed as A1") and on the MF-49 row.

## rg#5 MED: Spec 93 text still says the email form is a separate step, in three places; the plan cites one section
Plan: section 7, "Spec 93 section 5 (the sign-in screen has no email step)".
Evidence: docs/specs/03-mobile/93_mobile_auth.md:94 and :225 are the wireframes, each showing "[ Continue with Email ]". :463 reads "tapping 'Continue with Email' navigates to /(auth)/sign-in?method=email or opens an inline form". The plan names only "section 5". A dated note limited to that section leaves the wireframes contradicting the build.
Fix: widen the Spec 93 note to the wireframes (:94, :225) and the method line (:463).

## rg#6 MED: the "no app content for a deleted account" rule is satisfied by the date column only, and the seeded deleted persona shows the gap
Plan: F14 and the walks, "mctest-deleted: the seed sets no deletion date, so it does NOT show 'Keep your account?'; it enters".
Evidence: Spec 96 §10 step 2, which the plan itself quotes, says a cancelled_pending_deletion account "must not be shown any app content". M2 admits status cancelled_pending_deletion ("any other status enters as today"). The delete route sets both the column and the status in one transaction (delete/route.ts:77-89), so real accounts have both. The seed breaks that pairing, and the gate trusts the column alone. A row with status cancelled_pending_deletion and a null date (an admin write or a half-failed path) enters the app.
Fix: either route status cancelled_pending_deletion with a null date to the no-plan page in M2, or state in the risks that the column is authoritative and the seed is the odd case. Do not leave the rule "satisfied" by silence.

## rg#7 MED: the sign-in screen changes from "unmount on Back" to "boxes always mounted"; the plan's tests do not lock one real behaviour
Plan: M9, "Row 22: ... canGoBack() ? back() : replace('/(auth)/sign-in')" and "the provider buttons no longer hide while a person types".
Evidence: sign-up.tsx:350 `router.replace('/(auth)/sign-in')` is the only link back. It always built a fresh sign-in, so any email typed on sign-in was cleared when going to sign-up and back. The plan now returns to the same screen with the typed password still in memory, after the user may have typed a different email into sign-up. T9 locks "the email box still holds what was typed" only after a failed sign-in, not the password across the sign-up round trip.
Fix: say in T9 whether the password is meant to survive a sign-up round trip, and test the chosen answer. If not intended, clear the password on blur or on push.

## rg#8 LOW: the error line moves away from the buttons that most often set it
Plan: M9, "Email box, Password box, 'Sign in', the red error line, 'or', Google, Apple".
Evidence: the one red line today sits under whichever block shows (sign-in.tsx:576-579), so a Google or Apple failure reads right under that button. Now the same line sits above "or", Google and Apple. The Google and Apple error texts (mapSupabaseError and the local lines at :320, :359, :383) would appear above the buttons that failed. T9 locks the order only for email.
Fix: add a case for a Google failure showing the line, and either accept it in a note or render the line under both blocks.

## rg#9 LOW: the maestro sign-up flow's comment and the other flows depend on "Continue with Email"
Plan: section 6, "mobile/maestro/auth.yaml:19 taps 'Continue with Email' ... rewritten at the launch gate, not here".
Evidence: mobile/maestro/sign-up.yaml:32 has the comment "not 'Continue with Email' (which routes existing users into the email form)". That text becomes false. Grep found the tap only in auth.yaml:19. The plan names no other flow, and I did not check which flows run auth.yaml through runFlow (UNVERIFIED).
Fix: add sign-up.yaml:32 to the launch-gate rewrite list and have the lane grep for runFlow of auth.yaml.

## rg#10 LOW: the closed action list grows by four with no lock of the rule that closed it
Plan: M8, "the screens action list gains sign_out, delete_account, keep_account, open_page".
Evidence: static-page.schema.json:531-538 holds "back, retry, push, select" as a closed list. RR-0525 ("3 yes") approves the actions. The same text pins the open_help pattern: a tree naming an action the host did not pass throws. Notes owed cover Spec 126 §11b, but nothing says where an existing count pin of the closed list moves (T5 covers behaviour only). The test file static-page.logic.test.ts:275-286 is named for the URL checks only.
Fix: add to T5 the pin of the list contents (a planted fifth, unknown action is red) so the list stays closed after growing.

UNVERIFIED:
- Whether other open branches (task-269, task-467) have conflicting edits in sign-in.tsx, parcel-tool/_layout.tsx or the census. I did not list branches or diffs.
- Whether any tests outside the ones named (parcel-routes.security.test.ts:106 calls the entitlement GET with a mocked pool) break when the profile read is added; that is the integration seat's.
- Which maestro flows run auth.yaml.
- The git history of sign-up.tsx:350.
- The rest of FINDINGS-PLAN.md past the first 5 KB, so some of the above may repeat a lens finding.

STATUS: 10 findings (0 CRITICAL, 3 HIGH, 4 MED, 3 LOW); the plan's sign-in restructure and AccountDeletedError change are safe, but the entitlement-route read order, the 403 contract pin, and the stable-gate lock and its comments need amendments.
