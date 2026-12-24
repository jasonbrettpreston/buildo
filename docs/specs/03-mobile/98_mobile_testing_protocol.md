# Spec 98 — Mobile Testing Protocol & Local Environment

> ⚠ **Supabase migration in progress** (2026-07-18 program — Spec 113 `docs/specs/00-architecture/113_supabase_infrastructure.md`). Firebase/Cloud-SQL/GCS content in this doc reflects the **current implementation**; it is rewritten in **Phase 2** of `.cursor/active_task.md`.

**Status:** ACTIVE
**Cross-references:** Spec 90 (Engineering Protocol), Spec 93 (Auth), Spec 94 (Onboarding), Spec 96 (Subscription)

## 1. Goal & Scope
**Goal:** Establish a bulletproof, reproducible testing environment for the Buildo mobile app, focusing on End-to-End (E2E) testing via Maestro, unit testing via Jest, and safe data-seeding practices.
**Scope:** This spec defines the Windows/Android local development startup routine, the organization of Maestro E2E test flows, database cloning for realistic test data, and the unit testing boundaries for Zustand stores and routing guards.

## 2. Local Environment Setup (Windows / Android)
This is the canonical startup routine for developing and testing the Buildo native app locally on a Windows machine.

### 2.1 Prerequisites
- **Android Studio:** Installed with a configured Virtual Device (Emulator). Target: Pixel 8 (API 34+).
- **Maestro CLI:** Installed via WSL or Windows command line.
- **Postgres CLI Tools:** `pg_dump` and `pg_restore` installed and added to the Windows System PATH.
- **Expo CLI:** `npm install -g eas-cli`

### 2.2 Boot Sequence
**Step 1: Boot the Physical Environment (Emulator)**
Always start the emulator via Android Studio before running any Expo commands to ensure background ADB daemons initialize correctly.
1. Open Android Studio.
2. Open Device Manager.
3. Click Play on the Pixel 8 emulator. Wait for the home screen.

**Step 2: Boot the App (Metro Bundler)**
Open a PowerShell terminal at the project root:
```powershell
cd mobile
npx expo run:android
```
*Note: `run:android` compiles the native C++/Java shell (Firebase, Reanimated) and boots the Metro bundler. Leave this terminal open. To recover from a red-screen crash, press `r` in this terminal to reload the JS bundle.*

**Step 3: Seed Local Database (Production Clone)**
To test real-world scrolling, ranking, and UI rendering, tests must run against production-volume data. Do NOT point the local app at the live production database. Open a second PowerShell terminal:
```powershell
# 1. Download a snapshot of production
pg_dump "postgresql://<PROD_USER>:<PASSWORD>@<HOST>:5432/<DB_NAME>" -F c -f buildo_prod.dump

# 2. Restore to local Postgres instance
pg_restore --clean --if-exists --no-owner --host=localhost --port=5432 --username=postgres --dbname=buildo buildo_prod.dump
```

## 3. End-to-End (E2E) Testing Strategy
**Tool:** Maestro
**Location:** `mobile/maestro/`

Maestro is used to validate critical user journeys from the perspective of a black-box user. Tests interact with the rendered UI accessibility layer, not internal state.

### 3.1 State Management in Tests
Every Maestro YAML file must explicitly define its state expectations using `clearState`:
- **`clearState: true` (Clean Slate):** Used for Auth and Onboarding flows. Wipes MMKV cache and Firebase Auth session before the test runs, simulating a fresh App Store install.
- **`clearState: false` (Persistent State):** Used for Feed, Settings, and Flight Board flows. Assumes the user has already completed onboarding. Requires manual setup (or a setup script) to populate the local MMKV state before running.

### 3.2 Required Test Suites (Launch Blockers)
The following YAML flows must pass cleanly before any production release:
- **`auth.yaml`**: `clearState: true`. Validates sign-in (email/password), sign-out reset behavior, and account linking UI.
- **`onboarding-leads.yaml`**: `clearState: true`. Validates trade selection lock, address geocoding bounds validation, and routing to the Lead Feed.
- **`onboarding-tracking.yaml`**: `clearState: true`. Validates bypassing address input, supplier selection, and routing to the Flight Board.
- **`scroll-feed.yaml`**: `clearState: false`. Validates infinite scrolling, empty states (NO LEADS IN RANGE), and tap-to-save interactions.
- **`subscription-paywall.yaml`**: Validates the 14-day expiry lock, the lead-count display on the paywall, and the "Maybe later" inline-blur feed state.

### 3.3 Maestro Execution Commands
Run from the mobile directory in PowerShell:
```powershell
# Run a specific flow
maestro test maestro/auth.yaml

# Open Maestro Studio to inspect UI elements and auto-generate YAML commands
maestro studio
```

## 4. Unit & Integration Testing Strategy
**Tool:** Jest + jest-expo
**Location:** `mobile/__tests__/`

Unit tests focus strictly on business logic, state machines, and Expo Router guards. UI component snapshot testing is deliberately excluded (Maestro handles UI validation).

> Dated note 2026-11-10 (M-246, prior text kept; MF-35 · McFrontend queue · lane MF-35 build; H9, P35-D6 as recommended; operator, verbatim: "approved except for 9 - the report should still show with the google street view photo if its not available - just the photo space should not show"; record `~/Buildo-scratch/mcfrontend/phase1/open-questions.md`, "Operator ruling 2026-11-09: Wave 1 decision batch"; plan `~/Buildo-scratch/mcfrontend/MF-35/plan.v3.md`): a render smoke (throws / renders non-empty / finds its test ids, labels and host props) and a screen-behaviour test are not snapshots. React Native Testing Library is the tool Spec 90 names for logic hooks (90:88); MF-35 extends its use to the mobile binding and the parcel search screen, and adds it as a dev dependency (`@testing-library/react-native` 13.3.3 with `react-test-renderer` 19.1.0). No Maestro flow covers parcel-tool today.

### 4.1 Required Test Boundaries

This section is **non-exhaustive**. The normative test mandate set lives in **Spec 99 §8 (Test Mandates)** — every implementation MUST satisfy:
- **§8.1** — idempotency tests for every bridge (B1 server→TanStack, B2 TanStack→Zustand, B3 mutation rollback, B4 auth invalidation, B5 sign-out reset, B6 mid-session 401 refresh).
- **§8.2** — router branch coverage (AuthGate's 9 routing arms per §5.3).
- **§8.3** — gate-stability tests (no `isFetching` in render gates per §6.5).
- **§8.5** — store-enumeration grep test (`mobile/__tests__/storeReset.coverage.test.ts`) — every `create<*Store>(` in `mobile/src/store/*.ts` has a `.getState().reset()` call in `clearLocalSessionState`.

The boundaries below are illustrative examples within those mandates.

**AuthGate & Routing (`subscriptionGate.test.ts`)** — Spec 99 §8.2 + §8.3
- Validates that unauthenticated users are forced to `/(auth)`.
- Validates that incomplete profiles are forced to `/(onboarding)`.
- Validates that `subscription_status = 'expired'` forces `<PaywallScreen>`.
- Validates that `account_deleted_at = NOT NULL` forces sign-out.

**Zustand Stores (`store.test.ts`)** — Spec 99 §8.1 (idempotency) + §8.5 (store-enumeration)
- `authStore`: `signOut()` must trigger the §B5 fan-out (`filterStore.reset()`, `userProfileStore.reset()`, `paywallStore.reset()`, `notificationStore.reset()`, `onboardingStore.reset()`, `flightBoardSeenStore.reset()` + `queryClient.clear()` + `mmkvPersister.removeClient()`).
- `paywallStore`: Must default to `visible: false, dismissed: false` on cold boot. Method renamed `clear()` → `reset()` on 2026-05-03 per Spec 99 §3.4 + §9.19.

> Dated note 2026-11-10 (M-246, prior text kept; MF-35 · McFrontend queue · lane MF-35 build; operator, verbatim: "D15 b, D16 a, D17 a D18 a, D-2 a , D-9 a, D-1 a"; record `~/Buildo-scratch/mcfrontend/phase1/open-questions.md`, "Operator rulings 2026-11-10: MF-35 v3 and MF-51 decisions"; plan `~/Buildo-scratch/mcfrontend/MF-35/plan.v3.md`): the §B5 fan-out above also calls `recentSearchesStore.reset()` (MF-35; Spec 99 §3.4c). `mobile/__tests__/recentSearchesStore.test.ts` pins the store's own reset, and `storeReset.coverage.test.ts` finds it with no count change.

**Data Transformations (`utils.test.ts`)**
- `snapCoord.ts`: Verify 500m snapping logic and Toronto bounding box re-validation.
- `formatCurrency.ts`: Verify CAD formatting for permit valuations.

**Parcel Cost Tool (Spec 100)** — Spec 90 §13 (Zod boundary) + Spec 100 §6
- `useParcelLookup.test.ts`: `fetchParcelLookup` Zod-parses the whitelist envelope (`raw.data`); miss (`match:null, parcel:null`) is a valid parse; drift → `ParcelLookupSchemaError`; the CROSS-CONTRACT LOCK (a server-emitted `parcelId` from the SEARCH response pipes into the LOOKUP path, same schema); `shouldRetryParcelLookup` skips 400/403/429/drift.
- `parcelCostFormat.test.ts`: envelope-fallback label ("maximum envelope" when `opt_aor` null), absent ≠ `fits:false`, `getCostLine`/`costLineState`, currency/FSI/area formatters, and `SponsorSlot` renders `null` while flag-off.

> Dated note 2026-12-22 (M-246, prior text kept; MF-147 · McFrontend queue · lane mcadoptcompare, task-559; RR-1266, operator, verbatim: "The mock itself is great because it has all the key tests and things we need"; RR-1267, operator, verbatim: "1. yes"): the second validation route is a browser measurement, not a snapshot. A dev-only route, mobile/app/(auth)/report-compare.tsx, draws the report host from a captured test page in a browser through react-native-web, with web-only stand-ins in mobile/metro.config.js that act only under a lane flag, so native and production builds are unchanged; the comparison tool scripts/analysis/report-compare.mjs, run with its own e2e config tests/e2e/report-compare.config.ts, measures it against the approved phone report mock on the seven switches and writes evidence tables of keys and measures only, never a mock page, text or snapshot. The route body runs only when __DEV__ is true and otherwise redirects. This is a measurement route only and does not rule the Expo web build as a product target (Spec 90 section 2 stays unruled). The measurement is a lane or local step, not a CI step. What a browser cannot show (the real font scale, sheet physics, the native map, safe areas, haptics) stays with the device look. The snapshot rule above is unchanged.

> Dated note 2026-12-23 (prior text kept; MF-153 · McFrontend queue · lane mcshell565, task-565, ADOPT.SHELL; PLAN-565-v3 section 8; grounder ruling G-C6-ruled-open; RR-1367): the browser measurement gains the report frame's shell rows. The width switch gains 768 (768 by 1024, tested before the large height as the mock host does); state long pairs on the v21 test page with the mock's own drawn address fed to the app as its address, so one address is on both sides; the harness draws the host between the mock's 44 px status strip and 83 px tabs and takes dev-only inputs for the address, units, the bar's heart and a shown Tracked strip, the loading story with a frozen clock, and a gear press (the route stays stateless). A new set, shell, measures the bar, gear, settings sheet, top bubble (in both units), Tracked strip, cost note and wordmark against the mock's own state hook and its bar, gear and settings elements, with the hit boxes of back, heart, gear, i and Undo. In that set the groups other cards close are counted apart with the card named (the loader and the opening camera: task-576; chips and rail: task-578; the option's title and ad: task-566; the sheets, lot rows, by-law specs and variances: task-579; the concepts name bubble and blueprints: task-567; the picture card's contents: task-575), cut text at 200 % is counted apart as accepted (mcadopt-standard rule 2), and two ruled differences from the mock stand (RR-1367): the cost note reads "The cost is an estimate." and the settings sheet draws its title and Units only. The other sets keep their tables as before.

> Dated note 2026-12-24 (M-246, prior text kept; MF-165 · McFrontend queue · lane mcnav578, task-578, ADOPT.NAV; RR-1349, RR-1350, RR-1352, RR-1354, RR-1382): the browser measurement gains the rows cats (the chip strip, the mock's state().chipsRect) and rail (state().rail.rect), and each rail chip and each category chip of the loop's middle copy pairs by its key (SHELL_PROBES in scripts/analysis/report-compare.mjs). The one-option page draws only the shown option, so the harness route takes the job's option as the input option and draws the page at it. The ruled-open entries for the chips, the options opener and the off-centre bar heart are removed with the options sheet. Phone behaviour tests: mobile/__tests__/reportNav.behaviour.test.tsx (P3 to P8).

## 5. Continuous Integration (CI)
**Tool:** GitHub Actions + EAS (Expo Application Services)

**Pull Request Checks:** On every PR targeting `main`, GitHub Actions runs:
- `npm run typecheck` (TypeScript compiler)
- `npm run test` (Jest unit tests)

**Pre-Build Checks:** EAS Build runs the above sequence natively before attempting an iOS/Android build. If tests fail, the build is aborted to save queue time and credits.

**E2E Automation (Phase 2):** Maestro tests will be integrated into GitHub Actions via Maestro Cloud to run automatically against staging builds.

> Dated note 2026-11-24 (task-462, RR-0462, step 4 of the approved quick plan): the phone typecheck and phone tests also run before every push, as steps `mobile-typecheck` and `mobile-tests` of `.husky/pre-push-checks.sh` (before the web suite, no coverage written); Mobile CI still runs after the push.

> Dated note 2026-11-24 (task-463, RR-0462, step 5 of the approved quick plan): there is no phone lint step. The phone app has no lint tool installed, so the lint item is removed from this list and the unused `lint` script from `mobile/package.json`.

> Dated note 2026-11-29 (M-246, prior text kept; MF-101 · McFrontend queue · lane BL-MCAPP467, task-467; RR-0544, operator, verbatim: "Card 4 1a 2 yes 3 a" (`~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2809`; put as "1 a: SDK 58. 2 yes: add @react-native/jest-preset. 3 a: iPhone proof only.", :2813)): the Node floor. Expo SDK 58 tooling requires Node "22.13 or newer on the 22 line, 24.3 or newer on the 24 line, or Node.js 26 and later"; odd-numbered majors such as 23 and 25 are not supported. Mobile CI runs Node 22 in every job. The fresh-build proof: a phone build counts as built with no local patch only when it is made in a fresh worktree that never held mobile/ios: right after `npx expo prebuild --platform ios --clean`, SceneDelegate.swift exists, Info.plist holds UIApplicationSceneManifest and no file under mobile/ios carries a LOCAL TEST PATCH mark; the sha256 list of the files under mobile/ios (Pods and build left out) taken before and after pod install and the simulator build shows no difference. mobile/ios is ignored by git, so these commands, not git status, are the proof.

## 6. Historical Context & Past Issues
To prevent future developers from falling into the same local development traps, we document the major environment issues that forced the transition to this protocol.

### 6.1 The "Pointing" Issues (Path Configuration)
There were persistent issues related to Windows environment variables failing to point correctly to the ADB (Android Debug Bridge) and Android SDK paths. The system would lose track of where the necessary Android build tools were located. This caused frustrating moments where the emulator was running perfectly in Android Studio, but Expo or Maestro couldn't connect to it because they couldn't find the `adb` executable. *Fix: Ensure ANDROID_HOME and platform-tools are permanently added to the Windows System PATH.*

### 6.2 The Great Migration: Expo Go vs. Development Builds
**The Errors:** The project hit massive dependency mismatches between React Native, Expo Go, and the Reanimated library, resulting in fatal TurboModule and worklet compatibility errors.
**The Solution:** Expo Go is a sandboxed testing app and cannot run custom native code. Because the Buildo app requires heavy native modules (like Firebase Auth, Apple Sign-In, and Sentry), the transition to a standalone "Development Build" was mandatory. That is why the boot sequence now explicitly uses `npx expo run:android` to physically compile a custom version of the app directly onto the emulator, rather than relying on Expo Go.

### 6.3 Navigation and Missing Plugins
After moving to the native development build, two significant configuration bugs emerged:
- **Expo Router Timing Crash:** There were navigation-related crashes where the Expo Router tried to aggressively redirect users (e.g., sending an unauthenticated user to the onboarding flow) before the root app layout had finished mounting.
- **Plugin Resolution Failures:** There were native build failures related to missing or improperly configured Expo plugins in `app.json`, specifically `@sentry/react-native/app-plugin`, which aborted the native compile step.
