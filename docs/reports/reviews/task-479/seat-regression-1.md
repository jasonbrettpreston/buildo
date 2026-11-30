# Seat: regression: task-479 plan (PLAN-479-phone-now)
Saved by: the orchestrator, from the seat's hand-back message, verbatim. The seat ran as a read-only agent and wrote no file in the repo; no word of the findings below is the orchestrator's.

Read-only pass. No test was run. The plan is mostly safe on the theme flip, because library roles are read only by MaxBLD parcel screens. The real risks are the unconditional `<StatusBar style="dark" />`, removing Confirm password with no phone reset, the Google/Apple hook move on Create account, and a few wording and pin collisions.

### regression#1 (HIGH): Confirm password is removed while the phone has no password reset (question 1 B leaves "Forgot password?" off), so a mistyped sign-up password is unrecoverable on the phone
Evidence:
- `mobile/app/(auth)/sign-up.tsx:99` `if (password !== confirmPassword) {` and `:100` `setErrorMessage('Passwords do not match.');`. It dates from the first auth commit, 2df1f7b7c.
- Spec 93 `docs/specs/03-mobile/93_mobile_auth.md:471`: "Password confirmation field: same styling, `autoComplete="new-password"`".
- The plan's own admission, section 9 question 1: "the phone has no reset flow".
- Confirmations are ON (P2-D4), so the first password is only used after the emailed link is tapped.
Why it matters: the typo-guard was the only protection. After the change the user confirms their email, then cannot log in. Under question 1 B nothing on the phone gets them out. The plan's Show control covers a typo only while the user is looking at the field.
Smallest plan change: tie the two questions together. Either take question 1 A (Forgot password opening maxbld.ca/reset-password) as a precondition of removing Confirm password, or keep Confirm password until a reset path exists. In both cases record the Spec 93 §5 line 471 change as a dated note with the reason.

### regression#2 (HIGH): the Google/Apple hook move (question 2 A) drops the linking guard, the in-flight mutex and the account-linking sheet that Create account does not have
Evidence:
- `sign-in.tsx:124-126`: "Global 'any auth method in flight' — used as a mutex so the user can't start a second method while the first is pending and corrupt the linkingNewMethod / pendingIdentity state."
- `sign-in.tsx:140-166`: "Only links if the just-completed sign-in's email matches the email that produced the linking error… a user who dismisses the sheet and signs in to an unrelated account would have the pending identity attached to the wrong uuid."
- `sign-in.tsx:215-217`: `if (pending) setPendingIdentity(pending); linkingSheetRef.current?.expand();`
- `sign-up.tsx` has no `AccountLinkingSheet` or `isAuthenticating` (grep: none). Its `handleAuthError` (`:87-92`) only maps `email_exists` to "That email is already registered."
- Locks: `useAuth.test.ts:~623` ("sign-in.tsx wires Apple WITH nonce and Google WITHOUT (source lock)") reads `sign-in.tsx` source. It matches `nonce:\s*hashedNonce` and the exact `signInWithIdToken({ provider: 'google', token: googleIdToken })` shape. `spec99.mandates.lint.test.ts:446-474` (§7.7) requires `track('auth_method_attempted'|'succeeded'|'failed', { method: 'apple'|'google' …` inside `sign-in.tsx` itself.
- The reasons are Spec 93 §2.3 and §8.3 and the "Nonce mismatch" failure mode at :510.
Why it matters: a Google tap on Create account with an existing email shows a plain error. The pending identity is lost, which is the Manual Linking contract (Spec 93 §3.2). Moving the handlers breaks both source scans unless the regexes are repointed. If a loosened regex lets the Google call gain a `nonce` key, the free Google library path breaks, and that failure looks like "wrong credentials".
Smallest plan change: in commit 6, the hook must own the linking state (`pendingIdentity`, `linkingExpectedEmail`, `isAuthenticating`, `linkPendingIdentity`) and the sheet must mount on both pages. Repoint the two scans to the hook file and keep their regexes verbatim. Alternatively take question 2 B, which keeps the handlers where they are.

### regression#3 (MED): an unconditional `<StatusBar style="dark" />` and `userInterfaceStyle: light` make the lead-app screens that stay dark have dark status-bar icons on a dark ground
Evidence:
- Lead screens are zinc/`bg-feed` classes in `app/(app)/index.tsx`, `flight-board.tsx`, `[lead].tsx`, `map.tsx`, `settings.tsx` and `app/(onboarding)/*`. The root layout has dark overlays at `app/_layout.tsx:284-325` (`bg-zinc-900`, `bg-zinc-950`).
- `src/lib/appShell.ts` comment: "the lead-app screens stay in the code unreachable"; the switch is `APP_PRODUCT: 'parcel_tool' | 'lead_gen'`, "keeps the lead path compiled for the other app".
- The plan, section 3 commit 3, adds one global element: `<StatusBar style="dark" />` in `app/_layout.tsx`.
Why it matters: dormant today, since `APP_PRODUCT` is 'parcel_tool'. If it flips, the clock and battery are near-invisible on every lead screen. The plan says some lead files stay dark on purpose, so it knows they exist. Separately, `userInterfaceStyle: light` turns the native keyboard, Alert, Switch and iOS Apple Maps on the lead map (`LeadMapPane.tsx:80-83`) light under dark UI. Before, "automatic" followed the phone. Not a regression for MaxBLD.
Smallest plan change: `<StatusBar style={APP_PRODUCT === 'parcel_tool' ? 'dark' : 'light'} />`, and one sentence in the Spec 117 note saying the lead app is not light-safe if the switch flips.

### regression#4 (MED): the splash colour change contradicts Spec 117 §5 and task-313 M7, and `appIcon.test.ts:48-52` pins the old value
Evidence:
- `appIcon.test.ts:48` "the splash keeps #09090b and no image (M7)", with `:51` `toEqual({ resizeMode: 'contain', backgroundColor: '#09090b' })`.
- Spec 117 `:197`: "do not introduce a different splash color as a placeholder".
- The task-313 M7 reason: "so there is no light flash" because sign-in was dark. That premise ends when sign-in goes light, so the change is right in intent.
- The plan holds RR-0575 (a), the splash page and bigger wordmark, yet changes the bare colour now.
Why it matters: `#f4f1eb` with no image gives a blank light flash until the first Log in frame, and the operator asked for a splash with a bigger MaxBLD. The plan's Spec 117 note must supersede :197 explicitly, or a later reader will "restore" `#09090b`.
Smallest plan change: name the supersession of :197 and M7 in the dated note, and say the bare colour is an interim state pending RR-0575 (a).

### regression#5 (MED): no `expo-system-ui`, no splash plugin and no `SplashScreen` call, so `userInterfaceStyle: light` and the splash colour may not take effect on Android (SDK 58)
Evidence:
- `mobile/package.json` has `expo-status-bar ~58.0.5` at :43 and no `expo-system-ui` or `expo-splash-screen` (grep: none).
- `grep SplashScreen app src` returns nothing.
- Task-467 commit 817a1a3b3 removed `newArchEnabled` and `edgeToEdgeEnabled` from `app.json`, so edge-to-edge is now the default on Android.
Why it matters: my recollection of the Expo docs, not checked here, is that Android needs `expo-system-ui` to honour `userInterfaceStyle`. With edge-to-edge the status bar has no background of its own, so a Log in page edge-to-edge under a dark-mode phone could show light icons on paper. The plan's UNVERIFIED covers icon colour but not this.
Smallest plan change: the builder reads the SDK 58 docs (already planned) and decides on `expo-system-ui` before commit 3. Do not pass `backgroundColor` to `StatusBar`; it is ignored under edge-to-edge.

### regression#6 (MED): rewording "Sign in" to "Log in" collides with pinned labels and leaves old wording on the pages not restyled
Evidence:
- `signIn.behaviour.test.tsx:146` pins the link label: `['button', 'Sign up']`. The plan keeps ":147 and :159 class pins" but the `:157` assertion `accessibilityLabel="Sign in"` on `sign-up.tsx:354` changes with the rewording.
- Unchanged strings: `AccountLinkingSheet.tsx:61` "Sign in with your original method" (Spec 93 :337) and `confirm.tsx:77` "Sign up again or request a new confirmation email."
- `sign-up.tsx:388` "Sign up with your phone" (the gated phone path).
- `maestro/auth.yaml:19-27` already uses `Continue with Email`, `email-input` and `email-submit`, which no longer exist (Spec 93 note at :345). The plan edits only `:18` and `:36`.
Why it matters: a trades user sees "Log in" on one page and "Sign in" in the linking sheet and the Check your email text. Maestro keeps failing at :19 after the plan's edit, so the plan's flow fix is not enough.
Smallest plan change: list the `signIn.behaviour` label cases (:146, :157) as edits and add them to the reword in commit 5. Reword the sheet and confirm copy together, or say it is left as is. Fix `auth.yaml` :19-27, or record it as already broken.

### regression#7 (MED): `supabaseErrors.ts` reaches the Check your email / Link expired pages and the Create account page through shared code, and a pin sits on one string
Evidence:
- `supabaseErrors.ts:15` and `:21` are the two strings the plan edits.
- Callers of `mapSupabaseError`: `sign-in.tsx:223`, `sign-up.tsx:89` and `src/lib/confirmEmail.ts:128`.
- The pins: `useAuth.test.ts:472` ("Incorrect email or password.") and `:490` ("That email is already registered."); `signIn.behaviour.test.tsx:66`, which also pins the incorrect-password string; `confirmEmail.test.ts:162` (rate limit only).
- `weak_password` (:21, "Password must be at least 6 characters.") and the plan's new client-side "Use at least 6 characters." duplicate each other. Server `minimum_password_length = 6` (`supabase/config.toml:195`).
Why it matters: the sign-up and confirm paths show the reworded text, which the plan says is task-476's ground. The two six-character messages can differ.
Smallest plan change: reword `weak_password` to the mock's "Use at least 6 characters." so the client check and the server error read the same. Name `signIn.behaviour.test.tsx:66` and `useAuth.test.ts:490` as ON, or leave `:15` and `:21` untouched.

### regression#8 (LOW): the `PARCEL_SHELF_HEX.screen` change and the Compass icon are not locked to anything that stays
Evidence:
- `ParcelShelf.tsx:38` `fill={active ? PARCEL_SEARCH_HEX.primary : 'transparent'}` and `:30` Compass; `:87` `paddingBottom: Math.max(PARCEL_SHELF_MIN_BOTTOM_PAD, insets.bottom)`.
- `PARCEL_SHELF_HEIGHT = 82` feeds `SEARCH_BOTTOM_PADDING = 106` (`parcelSearch.ts:323`) and `LOT_MAP_BOTTOM_PADDING` (`lotMap.ts:95`).
- `parcel-tool/_layout.tsx:49` `backgroundColor: PARCEL_SHELF_HEX.screen`. Task-467's typed-route cast `router.push(PARCEL_TAB_ROUTE[tab] as never)` is in the same layout (564f51fa6).
Why it matters: keeping the height at 82 is right. The shelf at 94% white overlays scrolled paper content, so the bottom 106 px padding is what keeps the last row readable. The plan leaves `_layout.tsx` unedited, so the cast is safe. Any new Log in footer or Forgot password `router.push` needs the same `as never`.
Smallest plan change: add one line to commit 1's red test saying total shelf = 82 + max(24, inset) is unchanged. Say that new router calls in commits 4 and 5 keep the casts.

### regression#9 (LOW): theme contrast pair removed and PARCEL_SEARCH_TOKENS left unread
Evidence:
- `mobile-theme.json` pair `{ "fg": "--primary", "bg": "--background", "role": "text" }`. `vendor/rnr/components/ui/button.tsx:73` has the link variant `text-primary`, used by `SearchBinding.tsx:221` and `LotMapBinding.tsx:116`.
- Both use explicit colour classes, which win through `cn`.
- Dead-export rules: `knip.json` has project `src/**` only, so the mobile constants are not scanned. No gate objects.
Why it matters: nothing reads `text-primary` as an amber link today. A future link button without an explicit class would land at 1.91:1 with no pair to catch it. The paper theme leaves the dark values in `PARCEL_SEARCH_TOKENS` undeleted for the later half, which is fine, but the lock exempts it by name.
Smallest plan change: keep a non-text pair for `--primary` on `--card`, and say in the dated note that the link variant must always carry its own text class.

### regression#10 (NIT): where the theme flip is harmless, and why
Evidence:
- `mobile-theme.json` ($comment): "The same values go under :root and .dark:root (P35-D2 a)". So `.dark:root` flips with `:root` and `dark:` twins are inert.
- Only `SurfaceRenderer.tsx:23-27` and the five vendored components read the library roles (grep `bg-background|text-foreground|…`: only `parcelSearch.ts` and `vendor/rnr`). The feed, flight board, onboarding, settings, sheets and toasts use `zinc-*`, `bg-feed` and `text-text-*`, so they do not turn light-on-light.
- The map pages already set `userInterfaceStyle: 'light'` (`LotMapBinding.tsx:173`).
Why it matters: this answers question 1. No lead screen changes from the theme alone. The exposures are the native-chrome and status-bar items in #3 and #5.
Smallest plan change: none.

## UNVERIFIED
- Whether SDK 58 requires `expo-system-ui` for `userInterfaceStyle` on Android (#5). Recalled from the docs, not read.
- Whether `parcelScreens.golden.test.ts` or `reportScreens.golden` capture classes that resolve through the vendored Input or Icon role colours (placeholder and icon colour roles change from dark to paper). I saw that it imports `vendor/rnr` but did not read the goldens.
- `useAuth.test.ts:623` is quoted from my read of lines 610-640. The exact line of the "source lock" `it` may be off by a few lines.
- Whether a mount order issue arises with two `AccountLinkingSheet` mounts (sign-in and sign-up) sharing a `pendingIdentity` store. I did not read the sheet's ref API.
- I did not read Spec 117 §7 lines :222, :260 and :282, nor the Maestro `sign-up.yaml:84` the plan cites (the confirm tap I found is at :47-49).
