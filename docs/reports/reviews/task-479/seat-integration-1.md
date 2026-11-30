# Seat: integration: task-479 plan (PLAN-479-phone-now)
Saved by: the orchestrator, from the seat's hand-back message, verbatim. The seat ran as a read-only agent and wrote no file in the repo; no word of the findings below is the orchestrator's.

Nothing was run, written or checked out. One slip: I wrote three small scratch files in the session scratchpad directory (not in any repo) to compare Files lines. Board tip is now f9dc206f4, one commit past the plan's efcb90a45. That commit only touches the task file.

## Plan claims I confirmed
- **Table readers.** PARCEL_SHELF_HEX is read only by `mobile/src/components/parcel/ParcelShelf.tsx` (:26, :44, :84, :86) and `mobile/app/(app)/parcel-tool/_layout.tsx` (:37, :54). PARCEL_SEARCH_TOKENS is read only by mobile-theme.json (:4, :20, :21). PARCEL_SEARCH_HEX is read by ParcelShelf.tsx (:44, :58) and mobile-theme.json (:14). No test imports any of them. `daylightSearchPages.golden.test.ts:8` is a comment.
- **Emitter.** `emit-mobile-theme.mjs:100` reads any quoted six-digit key of `tailwind.config.js`. The input sha covers only the spec and the resolved role hexes (:130-142). So the `report-*` remap needs no change to `tailwind.config.js` and does not trip the 35-colour pin. Card 9 adding report-band, report-wordmark and report-amber-hi to that config does not change the sha.
- **Conformance test.** The test reads `--destructive`, `red-alert`, `text-muted` and `3.08` at :751-755. The plan's ":756-757" is really :754-755. The 18-role pin is at :732. Card 9's hunks in that file are at :252-572 and are disjoint. Task-480 does not name the file.
- **Source-scan tests** (`phoneGate.coverage`, `confirmEmail`, `spec99.mandates`, `routerHygiene`, `storeReset`) stay green if the testIDs, call shapes and handlers stay as they are. Findings 4 and 5 are the exceptions.

### integration#1 (HIGH): `mobile/src/constants/parcelSearch.ts` is on task-480's Files line, so the file is shared
Evidence:
- Task-480 task file Files line, and `~/Buildo-scratch/lanes-20261130/mcapp-480/FILES-LINE.txt`, both carry `mobile/src/constants/parcelSearch.ts`.
- `PLAN-v2.md:17-23` edits that file's search keys: "wordmark text-2xl (PS:252), tagline 12 px (PS:254)", and PS:262, :264, :280.
- `PLAN-479-phone-now.md` section 5 lists the file as neither shared nor off-limits.
- The brief says "share NO file". The plan's table-level argument (check 1) holds for readers, but not for the file.
- `OVERLAP-CHECK-phone-half.md:44` itself says "I could not confirm 480 does not use them."

Why it matters: both cards edit the same file, with a merge or ordering dependency. Task-480 also edits `lotMap.ts`, which imports `PARCEL_SHELF_HEIGHT` from this file (`lotMap.ts:8`, :95).

Smallest plan change: either
- move the shelf table to a new import-free file such as `mobile/src/constants/shelf.ts`, with the new keys active and marker (the plan already makes a new `authPage.ts`; the emitter's constants file would stay `parcelSearch.ts`); or
- name the file in section 5 as "shared by ordering, edits confined to :217-226 and the PARCEL_SEARCH_TOKENS block", and add a fold-order rule.

The first option keeps the file off the line entirely. PARCEL_SEARCH_TOKENS can then be left alone.

### integration#2 (HIGH): the conformance test file is covered by card 9's Files line
Evidence: `task-474*.md` Files line holds the directory entry `src/tests/surfaces/`. On the 474 branch the file has hunks at :252, :277, :416, :530 and :572. Plan section 2 says "Card 9's hunks ... :252-572: disjoint".

Why it matters: this is a shared file in the strict sense. The hunks are disjoint, but the plan's "no shared file" statement is not literally true.

Smallest plan change: list it in section 5 and in the overlap file as "shared with 474, disjoint hunks, fold order irrelevant". Or take the contrast pins out of that file. The fix to :751-755 can't move, because it is that file's own text.

### integration#3 (MED): `.cursor/MCFRONTEND-QUEUE.md` line 5 and Spec 117 are on all three Files lines
Evidence:
- Queue line 5 reads "Next free id: **MF-102**". Card 9's branch shows the same line, with a dated note naming MF-100.
- `117_maxbld_brand.md` is on 474's (branch diff +8) and 480's Files lines.

Why it matters: the plan does say "shared by ordering", but section 5 is the only place. The MF-103 claim already exists in `~/Buildo-scratch/ids` (I saw MF-103 there).

Smallest plan change: state the id bump on line 5 as the only edit to that line (MF-102 becomes MF-104, or "highest wins"), and say the Spec 117 note goes in a dated block at the end.

### integration#4 (MED): sign-up.yaml cite is wrong, and auth.yaml has an already-broken step
Evidence:
- Plan section 5 says "sign-up.yaml:84 `signup-confirm-input`". The file is 56 lines. The id is at `maestro/sign-up.yaml:48`.
- `maestro/auth.yaml:19` reads `- tapOn: "Continue with Email"`. `sign-in.tsx:4` says the page has no such step. The plan lists only auth.yaml :18 and :36.
- CI runs `maestro test maestro/` (`.github/workflows/mobile-ci.yml:56`).
- The mock removes Confirm password, but `sign-up.yaml:47-49` taps it.

Why it matters: the builder will miss the dead step in auth.yaml. If Confirm password goes under question 2 A, sign-up.yaml fails at :48.

Smallest plan change: correct the cites. State that auth.yaml:19 is removed and sign-up.yaml:47-49 is removed. Keep the ids `sign-up-link`, `signup-header` and `signup-submit`, plus `email-input`, `password-input` and `email-submit`.

### integration#5 (MED): class pins in `signIn.behaviour.test.tsx` conflict with the `authPage.ts` table
Evidence:
- `signIn.behaviour.test.tsx:147` matches the regex `testID="sign-up-link"[\s\S]{0,200}className="min-h-\[44px\] justify-center"`.
- `:159` expects the literal `className="min-h-[44px] justify-center"` on the `sign-in-link` Pressable in `sign-up.tsx`.
- `:146` expects `accessibilityLabel` `'Sign up'`.
- `:155` expects `'Sign in'`.
- The plan puts one class table in `authPage.ts`, while keeping ":147 and :159 class pins".

Why it matters: if these Pressables take `className={AUTH.link}`, both regexes fail. The pins are only "kept" if those two links keep a literal class.

Smallest plan change: add a sentence that the two links keep their literal 44 px class inline. Or retarget the pins to read the table value, since the test file is on the line anyway.

### integration#6 (MED): `authPage.ts` may duplicate an existing table; also `expo-system-ui` is not installed
Evidence:
- `mobile/src/constants/reportPage.ts` (REPORT_PAGE_LAYOUT, e.g. :30-40) already holds report-* class strings for page, scroll, retry, back and field buttons. `lotMap.ts` uses `dark:` twins (:50-62).
- `reportPage.ts` is pinned by `reportScreens.golden.test.ts`, `wallScreens.golden.test.ts`, `openingScreens.golden.test.ts` and `report-colours.logic.test.ts:42,77,92`. Card 9 touches `reportScreens.golden`, and task-480 lists `reportPage.ts`. So it is the wrong home, and a new module is justified.
- `ls mobile/node_modules | grep expo-system-ui` finds nothing, and `package.json` has no such entry. `expo-splash-screen` is also absent from `package.json` and from the `app.json` plugins.

Why it matters:
- Expo requires `expo-system-ui` for `userInterfaceStyle` on Android, so the plan's guess that `light` alone fixes the Android status bar may be wrong. The plan lists this as UNVERIFIED, but a new dependency would be a package.json and lock change that is not on the Files line.
- The root `splash.backgroundColor` edit may not reach the native splash without the plugin, which would make the `appIcon.test.ts` red-first step meaningless.

Smallest plan change: say in the plan that `authPage.ts` reuses the `reportPage.ts` strings by copy (not import), because that file is pinned. Make the SDK 58 splash and `expo-system-ui` check a gate before commit 3.

### integration#7 (LOW): census descriptors go stale in content, not only line cites
Evidence:
- `"dark_mode": "hardcoded"` appears once in each of `mobile_sign_in`, `mobile_sign_up`, `mobile_auth_confirm`, `overlay_account_linking_sheet`, `overlay_error_boundary` (3 times) and `shell_auth_stack` under `scripts/surfaces/platform_shared/F10/surfaces/`.
- The same field appears in `census/mobile-product.json`, with button text such as "Sign in with Google".
- No test reads `dark_mode` (grep over `surface-registry.infra.test.ts` and `surface-validate.mjs` found nothing).
- Cites: sign-in 39 in the census (17 in the registry), sign-up 31 (15), confirm 17 (12), ErrorBoundary 29 (17), `_layout` 59 (34), ParcelShelf 6.

Why it matters: it won't fail a check, but the "later half" refresh must also fix content, not only cites.

Smallest plan change: widen question 4 A to "cites and dark_mode and button text".

### integration#8 (LOW): a gated and an exempt-file comment
- `daylightSearchPages.golden.test.ts:8` says the shelf constants are exemptions "because those screens still read them". After commit 1 that is false for the shelf. This is a NIT, and it is a comment only.
- `phoneGate.coverage.test.ts:23-24` windows `{0,900}` and `{0,600}` are measured from `{PHONE_AUTH_ENABLED && (` to the testID, not from the page start. They are safe unless the plan lengthens that block.

### integration#9 (LOW): question 2 A (Google/Apple on Create account) breaks more tests than the plan lists
Evidence:
- `spec99.mandates.lint.test.ts:448-474` requires `track('auth_method_*', {method:'apple'|'google'...})` in `sign-in.tsx`. `useAuth.test.ts` at about :623-631 source-locks Apple with a nonce and Google without one inside `sign-in.tsx`. If the handlers move to a hook, both fail.
- Plan section 5 says this, but the Files line (section 6) does not carry either file.

Smallest plan change: only if 2 A is chosen, add both files to the line, and decide whether the hook keeps the literal `track(...)` calls in `sign-in.tsx`.

## File list (RR-0570)

| Path | What it reads or pins | On Files line |
|---|---|---|
| mobile/src/constants/parcelSearch.ts | PARCEL_SHELF_HEX, PARCEL_SEARCH_TOKENS, PARCEL_SEARCH_HEX; imported by lotMap.ts and 8 bindings; on task-480's line | yes (shared with 480) |
| mobile/src/components/parcel/ParcelShelf.tsx | shelf and `PARCEL_SEARCH_HEX.primary`; no test reads it | yes |
| mobile/app/(app)/parcel-tool/_layout.tsx | reads `PARCEL_SHELF_HEX.screen`; `nav-tab-switch.logic.test.ts:36` reads the `router.push(PARCEL_TAB_ROUTE[tab] as never)` line | no (should stay unedited) |
| mobile/src/constants/lotMap.ts | imports `PARCEL_SHELF_HEIGHT`; on 480's line | no |
| scripts/surfaces/_schema/mobile-theme.json | role sources; contrast pairs | yes |
| scripts/surfaces/emit-mobile-theme.mjs | role reader, sha | no (runs only) |
| mobile/global.css, mobile/theme.rnr.generated.js | generated by the emitter | yes |
| mobile/tailwind.config.js | `report-*` keys; 35-pin; 474 adds keys | no (correct) |
| src/tests/surfaces/surface-conformance.logic.test.ts | :732, :751-755; also 474's directory entry | yes (shared with 474) |
| src/tests/surfaces/report-colours.logic.test.ts | mobile equals web colour keys; reads `reportPage.ts` | no |
| mobile/app.json | `userInterfaceStyle`, `splash` | yes |
| mobile/__tests__/appIcon.test.ts | splash `#09090b` and the keys of `app.json` | yes |
| mobile/__tests__/nativeProjectConfig.test.ts | `app.json` keys, location text, Sentry plugin | no (passes unedited) |
| mobile/ios/ | local, git-ignored; has UIUserInterfaceStyle and SplashScreenBackground | no (not tracked) |
| mobile/package.json, package-lock.json | would change if `expo-system-ui` is added | no |
| mobile/app/_layout.tsx | StatusBar; read by `accountDeletion.coverage`, `offline`, `routerTelemetry`, `schemas`, `authGate`, `notificationHandler.behaviour` | yes |
| mobile/app/(auth)/sign-in.tsx | read by `phoneGate`, `spec99.mandates`, `useAuth` (source lock), `signIn.behaviour` | yes |
| mobile/app/(auth)/sign-up.tsx | read by `confirmEmail`, `phoneGate`, `signIn.behaviour` (:152) | yes |
| mobile/app/(auth)/confirm.tsx | testIDs `confirm-*` | yes |
| mobile/src/components/auth/GoogleSignInButton.tsx, AccountLinkingSheet.tsx, PhoneInputField.tsx, OtpInputField.tsx | mocked in `signIn.behaviour` | yes |
| mobile/src/components/ErrorBoundary.tsx | classes `bg-bg-feed`, `text-red-alert`; mocked in two tests | yes |
| mobile/src/constants/authPage.ts | new | yes |
| mobile/src/constants/reportPage.ts | pinned by the report, wall and opening goldens; 480 and 474 both touch | no (correct) |
| mobile/src/lib/supabaseErrors.ts | `useAuth.test.ts:472-494`, `signIn.behaviour:66`, `confirmEmail.ts:128` | yes |
| mobile/src/lib/maxbldHelp.ts | `maxbldHelp.test.ts`; `static-page.logic.test.ts` T8 (:288-306); the closed `MaxbldPage` list in `static-page.schema.json:1097` | yes (schema no; see UNVERIFIED) |
| mobile/__tests__/signIn.behaviour.test.tsx, useAuth.test.ts, maxbldHelp.test.ts | wording and class pins | yes |
| mobile/__tests__/daylightApp.test.ts, signUp.behaviour.test.tsx, parcelShelf.behaviour.test.tsx | new | yes |
| mobile/__tests__/phoneGate.coverage, confirmEmail, spec99.mandates.lint, routerHygiene.lint, routerTelemetry, schemas, authGate, accountDeletion.coverage, offline, notificationHandler.behaviour, maxbldAppGate.behaviour, storeReset.coverage | source scans of the pages and the layout | no (see #5 and #9) |
| mobile/__tests__/daylightSearchPages.golden.test.ts | the search layout; comment :8 | no |
| mobile/maestro/auth.yaml, sign-up.yaml | texts and ids (#4) | yes |
| other maestro flows | none uses sign-in selectors | no |
| docs/specs/03-mobile/93_mobile_auth.md | dark text beyond :204-293 (:90-91, :221-222, :250, :337, :474) | yes (:204-293 only; cites incomplete) |
| docs/specs/00-architecture/117_maxbld_brand.md | dated notes; on 474's and 480's lines | yes (shared) |
| .cursor/MCFRONTEND-QUEUE.md | line 5 "Next free id" | yes (shared with 474 and 480) |
| scripts/surfaces/_schema/census/mobile-product.json, F10 descriptors (6), 127-surface-registry.md | line cites and `dark_mode`; byte-equal tests at `surface-registry.infra.test.ts` :113, :277 | no (deferred, see #7) |
| src/tests/surfaces/surface-validate.logic.test.ts :147-149, .infra :26, mcfront-proof.infra :55-56 | stubs and an inputs list | no |
| mobile/src/vendor/rnr/components/ui/*.tsx | `text-foreground`, `bg-primary`, `bg-destructive` classes; read by `SurfaceRenderer.tsx` | no |
| scripts/analysis/bylaw-validation/coa-expected/prereg-MF-103-1.json, docs/reports/panels/MF-103.json, the task-479 file | new | yes |

## UNVERIFIED
- I did not run any test or check, so "stays green" is by reading, not by running.
- I did not read the 474 branch's Files line in full. The directory entry `src/tests/surfaces/` shows in the raw line, but my comma-split listing may have lost other entries.
- Whether the root `splash` key reaches the native splash in SDK 58 without `expo-splash-screen`.
- Whether `maxbldHelp.ts` `MaxbldPage` is compared with the `static-page.schema.json` closed list. I found no test that does. Adding a reset-password key (question 1 A) may still need the schema list.
- Whether a dead-export lint objects to PARCEL_SEARCH_TOKENS being left unread.
- That `PARCEL_SEARCH_HEX.primary` (and the `onPrimary` key used by mobile-theme.json) stay readable after commit 2 changes the `--primary-foreground` source.
- The contrast figures (3.41, 5.61, 3.62, 4.56) were not recomputed here.
- The `report-field` and `report-no` hex-to-HSL round trips; the emitter would check these.
