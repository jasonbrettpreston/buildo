# Seat: integration: task-271 plan (PLAN-271-v2)

Basis: board ~/Buildo-wt-board branch wf2/board, head 71e04df3b. Card 1 is folded (af9924543); the card 1 build commit e904d8d3e is in history. The plan was written against branch wf2/mcapp313 tip a76b3cca6 and board 2c00e2c0e. I read the whole task file (plan lines 82-229) and FINDINGS-PLAN.md (the lens list); I did not repeat those findings. Files read: sign-in.tsx, sign-up.tsx, appShell.ts, MaxbldAppGate.tsx, OpeningBinding.tsx, PageTableBinding.tsx head, SemiQuestionBinding.tsx, account.tsx, parcel-tool/_layout.tsx, parcelSearchMatch.ts, maxbldHelp.ts, useParcelLookup.ts, errors.ts, apiClient.ts, authStore.ts, entitlement route/types/test, user-profile route, delete and reactivate routes, envelope.ts, error-mapping.ts, static-page.schema.json, static-page.json (opening row), nav-by-route.logic.test.ts, signIn/maxbldAppGate/openingScreens/phoneGate/accountDeletion tests, the surface-conformance, surface-validate and page-arm pins, the account and entitlement descriptors, auth-class-parity-exceptions.json, policy lib.mjs and chk3, maestro auth.yaml and sign-up.yaml, backlog cards 269, 467, 468, 466, 71.

Checked and clean (cite exists and says what the plan says, or is within 1-3 lines):
- F1 account.tsx:30-53 placeholder; converted-surfaces.json:20 lists mobile_parcel_account in the parked list.
- F2 authStore.signOut :151-178; settings.tsx:455-470 sign-out control; decideAuthGateRoute.ts branch 'maxbld-sign-in' (:83).
- F3 delete route: INSERT-if-missing :37, idempotency :56-57, entitlements fan-out :83, Stripe cancel :122-144; 183 lines.
- F4 reactivate 400 at :63-67 (really :62-68); AuthGate reactivation :250-315; apiClient.ts:49-58 and errors.ts:49-57; shouldRetryParcelLookup :66-74 refuses AccountDeletedError.
- F5 types.ts:10-20 is the seven nullable fields, `.strict()`; useParcelEntitlement :300-309.
- F6 decideMaxbldGate :65-72 has no plan arm; MaxbldAppGate is 81 lines, tryAgain :64-69.
- F8 static-page.schema.json action enum is back, retry, push, select (:531-538); open_help is not in it (SurfaceRenderer.tsx:131-132 only).
- F9 host-policy.ts:51-53 /help, /terms, /privacy public; maxbldHelp.ts:12-28.
- F10 sign-in.tsx is 715 lines; AuthMode :38; mode :62; Keyboard.dismiss :356; isAuthenticating :357; no ScrollView or KeyboardAvoidingView (grep empty); no forgot-password.
- F11 nav lock rows 15, 16, 22 at :313/:315/:317; list :351; assertion :383; setMode('idle') at :454 and :609 sit in a callback and a sheet onChange, not Pressables, so deleting the Back Pressable leaves no stray NAV-1.
- F13 lib.mjs:54 RULING_RE and :64 quote length 12; chk3-nothing-new.mjs:23; chk3_component_globs includes mobile/src/components/**.
- F15 pins: surface-conformance :247 (converted 19), :269 (19 surfaces, 108 goldens, 450 strings), :402 ([16, 8, 28]); page-arm.logic.test.ts:111 (3 of 3).
- parcelSearchMatch.ts:259-267 activeParcelTab; _layout.tsx Stack :55-61 (the plan says :55-62; fine).
- Source-scan locks that survive M9 if the phone button stays after the Apple and Google block: phoneGate.coverage (`{PHONE_AUTH_ENABLED && (` within 900 chars of testID="phone-button"), useAuth.test.ts:623. accountDeletion.coverage.test.ts scans only the lead _layout and decideAuthGateRoute, which the plan does not touch.
- Related cards: 269, 467, 468, 466, 71 have no plan or Files text naming any file in this plan. Collision risk is only the shared pins and files the plan's own ORDER AND SHARED FILES paragraph already lists.

Moved or imprecise cites (none changes the meaning):
- sign-in.tsx error line is :579-581 (plan :576-579); sign-up link block :584-596 (plan :584-594); "Continue with Email" Pressable :507-519 (plan :509-520); Email boxes branch starts :524. All within 3 lines.
- Plan section 1 says board 2c00e2c0e and tip a76b3cca6; the board is now 71e04df3b with card 1 folded (af9924543). The plan's own order rule ("re-reads every line cited into ... after the fold") is therefore live, and the checks above are that re-read.
- contract_parcels_entitlement descriptor evidence cites route.ts :27/:28/:29/:36/:42 (see in#4); these were already stale after card 1.

## in#1 HIGH: S1's profile read breaks two existing pinned test files the plan does not list
Plan: section 4 S1 ("one read by primary key: SELECT account_deleted_at FROM user_profiles WHERE user_id = $1") and section 5 T1; the Files line names only parcels-entitlement.infra.test.ts.
Evidence: src/tests/parcels-entitlement.infra.test.ts:63 `throw new Error(\`unexpected query: ${text}`)` in the db() mock, which answers only settings, entitlements, logic_variables and usage_events, so every existing 200 case there turns into a 500. :181 `expect(poolQuery.mock.calls.some((c) => /user_profiles/.test(String(c[0])))).toBe(false)` is card 1's lock that the route reads no user_profiles; S1 inverts it. :166-172 tradeLessProfile() answers /FROM user_profiles/ with a trade-less row that has no account_deleted_at. src/tests/parcel-routes.security.test.ts:53 imports entitlementGET, :106 runs it in a route table, and its db() at :72-91 has `throw new Error(\`unexpected pool query: ${text}`)` with no user_profiles arm. That file is not in the Files line.
Fix: T1 states that db() in both files gains a user_profiles arm (default: no row), that :181 is rewritten to "reads account_deleted_at only, by session uid, and nothing else from user_profiles" (the lock stays a real one), and add parcel-routes.security.test.ts to Files.

## in#2 HIGH: the 403 body cannot be built with the route's usual helper; the phone parser reads flat fields
Plan: S1 "403, code ACCOUNT_DELETED, account_deleted_at, days_remaining ... deletes_on_display"; M1 "AccountDeletedError carries an optional third value".
Evidence: src/features/leads/api/envelope.ts:78-79 `safeDetails !== undefined ? { code, message, details: safeDetails } : { code, message }`; err() nests extras under error.details (reportLimitReached does this, error-mapping.ts:37-38). mobile/src/lib/apiClient.ts:54-57 reads `errObj.account_deleted_at` and `errObj.days_remaining` flat, and user-profile/route.ts:93-98 builds the flat body by hand with NextResponse.json and NO_STORE_HEADERS. The entitlement route imports only err-based helpers (route.ts:23-25).
Fix: S1 says the 403 is built by hand in the user-profile/route.ts:93-102 shape (flat fields in error, `Cache-Control: no-store`), not through err(). T1 asserts `body.error.account_deleted_at`, `.days_remaining` and `.deletes_on_display` at top level of error. Otherwise apiClient reads "" and 0 and the Keep page prints a blank date.

## in#3 MED: the maxbldAppGate test's mocks hide what M2 and M3 need
Plan: M2 (`deleted` input is "the read's error"), M3 (signOut, reactivate post, invalidate), T7.
Evidence: mobile/__tests__/maxbldAppGate.behaviour.test.tsx:33 `let mockEnt: Ent = { data: undefined, status: 'pending', fetchStatus: 'fetching', refetch: jest.fn() }` has no `error` field; :36 the authStore mock's selector state has `signOut: jest.fn()` but no `accessToken`; :43 `@tanstack/react-query` is mocked as `useQueryClient` only; no apiClient mock exists. MaxbldAppGate.tsx:26 destructures `{ data, status, fetchStatus, refetch }` and never `error`.
Fix: T7 names the harness edits (mockEnt gains `error`; a fetchWithAuth mock for the reactivate POST; invalidateQueries spied) and M2 says the gate takes `error` from useParcelEntitlement.

## in#4 LOW: the entitlement descriptor's cited line numbers go stale a second time
Plan: S2 and the Files line (the descriptor is listed; the route header is "owed" in section 7).
Evidence: contract_parcels_entitlement.descriptor.json evidence cites `src/app/api/parcels/entitlement/route.ts:27 (GET export)`, `:28`, `:29` (401), `:36` (429), `:42` (500). In the file the GET starts at :36 (and `getCurrentUserContext` follows; card 1's header comment is :8-10). S1 shifts it again. The descriptor's data_story still says "reads 3 tables" and "One caller today", and the route header says "Status: 200 · 401 ... 500". Spec-notes-1b.logic.test.ts:35 compares types.ts fields to the descriptor, so types.ts must stay untouched (the plan does that).
Fix: S2 re-points the five cites after S1 lands and updates data_story (adds user_profiles read, the 403, the second caller) and the route's Status line.

## in#5 MED: Opening rows 1 and 2 are unconditional, so the no-plan page shows wordmark and tagline above "Welcome back"
Plan: M4 "no plan (state empty): header "Welcome back"; notice ...".
Evidence: static-page.json:1490+ mobile_parcel_opening sections 1-2 are `{"kind":"text","id":"wordmark","role":"header","content":"opening.wordmark"}` and `tagline`, with no `when`; the schema allows one positive flag per `when`. openingScreens.golden.test.ts:108-114 pins `heads` = ['opening.wordmark','opening.tagline'] for loading, offline and error only. The plan adds a third header ("Welcome back" / "Keep your account?") without saying whether the two stay above it, and the approved mock is not cited.
Fix: M4 states the decision (keep the two headers, add a third header role under `when`) or adds a flag to hide them; T10 pins the chosen header list for the three new goldens.

## in#6 MED: Opening state names for the three new goldens do not match the descriptor's state list shape
Plan: section 4 "3 goldens (empty, miss, unauthorized)"; F7.
Evidence: mobile_parcel_opening.descriptor.json states are loading, offline, error (each `"name"` with a same-named `"golden"`); the golden capture reads mobile/__tests__/fixtures/opening.situations.json (scripts/surfaces/opening-golden-capture.ts:6-10, :23-25), whose `inputs` are OpeningSituation = `{ kind: 'loading'|'offline'|'error' }` (OpeningBinding.tsx:34-35). The plan's flags no_plan, none, deleted, keeping (M4) do not map one-to-one onto states empty, miss, unauthorized (four flags, three states; `keeping` has no golden). The same for Account: states loading, hit, empty, degraded, static, error. The SV-SCREEN and S-golden arms may require descriptor state names to come from a closed list; I did not run surface-validate.mjs (UNVERIFIED).
Fix: add one table to M4/M5: flag -> state -> golden -> situation kind, including whether `keeping` is a golden; and have the builder run surface-validate before the red-first pin edits.

## in#7 LOW: the account surface's parity exception and the opening's are both listed, but shell_app_tabs and the 127 generated files are not
Plan: Files line lists auth-class-parity-exceptions.json only "if a pinned text or a generator check moves"; 127-surface-registry.md and 127-surface-review-queue.md are listed.
Evidence: auth-class-parity-exceptions.json:65-67 has the entry "R-18 P-1 SURFACE mobile_parcel_account: declares no auth_class_parity check" (the surface now reads contract_parcels_entitlement, so this should be re-read, not skipped); :90-93 holds the opening's. scripts/surfaces/platform_shared/F14/surfaces/shell_app_tabs.descriptor.json mentions mobile_parcel_opening (grep hit), so it is a possible consumer that the plan ignores.
Fix: change "only if" to "re-read; edited if the S-parity arm reports a stale or missing entry" and add shell_app_tabs.descriptor.json to the read list.

## in#8 LOW: sign-up.yaml and spec 93 text that name "Continue with Email" are not in the notes owed
Plan: section 6 last bullet mentions only maestro/auth.yaml (:19, :31-34); section 7 names Spec 93 section 5.
Evidence: mobile/maestro/auth.yaml:19 `tapOn: "Continue with Email"` (confirmed); mobile/maestro/sign-up.yaml:32 comment `# not "Continue with Email" (which routes existing users into the email form).` describes behaviour M9 deletes; docs/specs/03-mobile/93_mobile_auth.md:94, :225, :463 draw and describe the "Continue with Email" button and its form (three places, not one section).
Fix: section 7 lists sign-up.yaml's comment and the three spec 93 places; the launch-gate card line covers both flows.

## in#9 LOW: "a button row gains an optional field page" has no named code owner for the schema arm and the S-page checks
Plan: M8; F8 "Each screens row needs its own binding module (screen-checks.mjs pageCallers)"; T5.
Evidence: PageTableBinding.tsx:69 builds button onPress as `{ action: b.action }` only; :21 NoticePart button type is `Omit<ButtonRow, 'idle'|'target'|'busy'>`, so `page` must pass through both the plain button (:65-70) and the in-notice button (:21, :104). The plan lists PageTableBinding.tsx but names neither path, and `screen-checks.mjs` (scripts/surfaces/screen-checks.mjs, exists) is not in the Files line though it carries the closed name lists the S-page arm validates.
Fix: M8 names both button paths in PageTableBinding.tsx and adds scripts/surfaces/screen-checks.mjs to Files (or states it is read-only for this card after measurement).

Already there under another name: none found. Reuse list in section 3 checks out (logQueryInvalidate exists at mobile/src/lib/queryTelemetry; formatDateDmyFixed exists at src/lib/parcels/lot-size-entry.ts:121; the mobile app cannot import it, so the date must be served, as the plan has it).

UNVERIFIED: surface-validate, S-gen and S-golden behaviour after the edits (no runs allowed); whether any generator derives the 127 pages from the descriptor states; the whole of PageTableBinding.tsx beyond :1-110; card 1's grounder-fold deltas versus the plan's tip a76b3cca6 (I read the board as it is, not the tip); reactivate/route.ts restore logic beyond :26-70 and the catch-all at :173; web files (src/tests/maxbld-auth.logic.test.ts looks unaffected, read only by grep); database facts for personas in F14 (reality-check seat's).

STATUS: 9 findings (0 CRITICAL, 2 HIGH, 3 MED, 4 LOW); the cites hold within 1-3 lines, but S1 breaks two unlisted test files and its 403 body shape does not match the phone parser.
