# Spec 90 — Mobile Engineering Protocol & Architecture (The Pivot)

> ⚠ **Supabase migration in progress** (2026-07-18 program — Spec 113 `docs/specs/00-architecture/113_supabase_infrastructure.md`). Firebase/Cloud-SQL/GCS content in this doc reflects the **current implementation**; it is rewritten in **Phase 2** of `.cursor/active_task.md`.

> **Prevention loop (frontend/mobile home):** the frontend-tagged rows of the prevention registry (`docs/specs/00_engineering_standards.md` §14) live here. New CRITICAL/HIGH review findings (Spec 08 roster — incl. the User-Advocate/UX lens) that yield a *mobile* rule become protocol requirements in this spec and, where deterministic, a gate.

## 1. Goal & User Story
**Goal:** Build a truly native Expo application for tradespeople, relying on the Next.js backend for all heavy lifting. This establishes the foundation for offline reliability, native push notifications, and elite list performance. *Note: Push infrastructure is a cross-domain dependency requiring coordination with the Next.js backend for token registration and payload triggering.*
**User Story:** As a tradesperson standing in a concrete basement with poor cell service, I need my Lead Feed to open instantly without crashing, allow me to scroll through thousands of local permits flawlessly, and ping my lock-screen the second a high-value job changes phases.

## 2. Platform & Device Matrix
This single Expo codebase targets three environments (Minimum OS requirements: iOS 16+ / Android 10+):
1. **Mobile (iOS/Android):** Primary target. UI must accommodate notches, dynamic islands, and safe areas.
2. **Tablet (iPad/Android):** UI must be responsive. Use NativeWind breakpoints (e.g., `md:flex-row`) to convert stacked mobile cards into side-by-side or grid layouts.
3. **Web (Expo Web):** Compiles to a PWA. *Fallback constraint:* `@shopify/flash-list` does not support Web. You must implement a standard `<FlatList>` or TanStack Virtual fallback for the web target.

> Dated note 2026-11-09 (M-246, prior text kept; spec review R-8, `~/Buildo-scratch/mcfrontend/PROGRAMME/SPEC-REVIEW-mobile-web.md`): descriptor-governed web surfaces render as Next.js RSC (Spec 126 §5.3; Spec 128 R-22); the MaxBLD web pages use the web library of Spec 126 §11b.4. The Expo Web build target is unruled.

**Theme Constraint:** The app must natively support System Dark Mode. NativeWind `dark:` variants are required for all UI components.

> Dated note 2026-11-09 (MF-42 · McFrontend queue · lane G; M-246, prior text kept; operator, verbatim: "P42 decisions approved" and "approved smaller version"; record `~/Buildo-scratch/mcfrontend/phase1/open-questions.md`, "Operator ruling 2026-11-09: MF-42 decisions"): measured at `ffb6b0610`, no `.tsx` file under `mobile/src` or `mobile/app` uses a `dark:` class, and the brand-primary surfaces are dark-mode-only (Spec 117 §3.4). How the React Native Reusables components carry their dark values is MF-35's to rule (coordinator direction, pending operator confirmation). Measured fact only; no rule changes.

> Dated note 2026-11-30 (M-246, prior text kept; MF-103 · McFrontend queue · lane BL-MCAPP479, task-479; RR-0546, `~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2824`, operator, verbatim: "Every web or app page is in Dayligtht - no confusion"): the MaxBLD phone app is Daylight only. `mobile/app.json` sets `userInterfaceStyle` to `light` and the status bar is dark on the light ground; the library theme carries the same Daylight values under `:root` and `.dark:root` (Spec 117 section 7 note of the same date). The `dark:` twins in class strings stay, inert, as in `mobile/src/constants/lotMap.ts`; "must natively support System Dark Mode" above does not hold for MaxBLD pages.

## 3. The Prime Directive: "Dumb Glass" Architecture
You are an expert React Native / Expo developer. You are operating strictly in the **Mobile Domain**. 
This mobile application is a "Dumb Glass" client. It **MUST NOT** perform complex data mutation, geographic PostGIS math, or algorithmic sorting. All heavy computational lifting is handled entirely by the Next.js API Backend. 

The mobile app's sole responsibility is:
1. Capturing device state (GPS coordinates, push tokens).
2. Fetching pre-calculated JSON from the backend.
3. Rendering the UI at 60fps.

*Clarification:* This prohibits server-authoritative computed state. Ephemeral **optimistic UI state** (e.g., toggling a "Save" icon instantly before the server confirms) is highly encouraged and expected.

## 4. The Tech Stack Constraints
You must strictly adhere to the following stack:
* **Framework:** Expo SDK (React Native) utilizing Expo Router.
* **Core Native UI:** `react-native-reanimated` v3 and `react-native-gesture-handler` (required for 60fps animations and swipe gestures).
* **Styling:** NativeWind v4 (Tailwind CSS for React Native).
> ⚠️ **AMENDMENT 2026-09-15 (WF1 "Spec 126/127/128 surface standard") — two measured prose-vs-code drifts in this section. Additive; the original lines are retained below, unedited.**
>
> 1. **Auth is Supabase, not Firebase.** Measured: `mobile/package.json` declares `@supabase/supabase-js 2.110.7` and **no `@react-native-firebase/*` dependency at all**. The "Firebase Auth via `@react-native-firebase/auth`" line below predates the Supabase migration (Spec 113) and was never updated. Token persistence via Keychain/Keystore is still accurate in substance — it is the provider that is wrong.
> 2. **There is no monorepo and no `packages/shared-types`.** Measured: no workspace of that name exists in either tree. Zod schemas are **transcribed per tree** today, which is precisely the defect Spec 126 §5.2 closes by *generating* the mobile mirror from the CONTRACT descriptor — the parcel cost contract is currently declared at **four** sites and locked at **one**, and the two Zod declarations disagree in strictness (`src/app/api/parcels/lookup/types.ts` uses `.strict()` six times; `mobile/src/lib/schemas.ts` uses `.passthrough()`/`z.record` five times — the client is looser than the server it mirrors).
>
> **§3's "Dumb Glass" prime directive is unaffected and is reinforced** — Spec 126 §5.3 makes it enforceable rather than merely stated, and preserves its optimistic-UI carve-out verbatim.

* **Auth:** Firebase Auth via `@react-native-firebase/auth` (native module). Native Keychain (iOS) / Keystore (Android) handles token persistence; Play Integrity (Android) and APN silent-push (iOS) handle phone-auth bot prevention — no JS-rendered reCAPTCHA. Native dev build required (Spec 98); Expo Go is not supported.
* **Server State:** `@tanstack/react-query` (v5).
* **Client State:** `zustand` v5.
* **Local Persistence:** `react-native-mmkv` (Synchronous C++ storage).
* **Hardware:** `expo-location`, `expo-notifications`, `expo-haptics`.
* **Infrastructure:** EAS (Expo Application Services) for CI/CD builds (`eas build`) and Over-The-Air updates (`eas update`).

> Dated note 2026-11-29 (M-246, prior text kept; MF-101 · McFrontend queue · lane BL-MCAPP467, task-467; RR-0544, operator, verbatim: "Card 4 1a 2 yes 3 a" (`~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2809`; put as "1 a: SDK 58. 2 yes: add @react-native/jest-preset. 3 a: iPhone proof only.", :2813)): the phone app moves to Expo SDK 58 (expo 58.1.0), React Native 0.88, react-native-reanimated 4.7.1 with react-native-worklets 0.13.0, and react-native-gesture-handler 3. The "v3" on the Core Native UI line above is left as it is; the app has run reanimated 4 since the Phase 0 commit 96e3d8cf5 (2026-04-22), and this note records the version. The minimum OS is iOS 16.4 (the SDK 56 changelog: "Minimum iOS / tvOS bumped to 16.4"); this note amends the "iOS 16+" of section 2. SDK 58 generates the UIKit scene life cycle that Xcode 27 requires (SceneDelegate.swift and a UIApplicationSceneManifest entry), so the app builds from the project with no edit under mobile/ios. The only hand state left for a local build is the ignored credentials (GoogleService-Info.plist and the phone's public env values), copied from the main tree's mobile folder. iPhone proof only (RR-0544 "3 a"); the Android build is not proven by this note.

> Dated note 2026-12-24 (M-246, prior text kept; MF-165 · McFrontend queue · lane mcnav578, task-578, ADOPT.NAV; RR-1349, RR-1350, RR-1352, RR-1354, RR-1382): the category chip loop and the option rail animate with React Native's own ScrollView scrollTo and LayoutAnimation (chip centring 420 ms, rail centring 380 ms, rail fades 250 ms, the lock note 260 ms in and held 2,600 ms); every duration is 0 under Reduce Motion (mobile/src/lib/reportSizing.ts motionOf). No new package, no Reanimated worklet, no store.

## 5. Strict Anti-Patterns (NEVER DO THESE)
If you attempt to use any of the following web paradigms in this project, you have failed:
* **NO HTML/DOM:** Never use `<div>`, `<span>`, `<a>`, `<p>`, or `<button>`. 
* **NO Web Libraries:** Never import `shadcn/ui`, `@tremor/react`, `framer-motion`, or `lucide-react`. 
* **NO DOM APIs:** Never use `window`, `document`, `localStorage`, `navigator.geolocation`.
* **NO `useEffect` for Fetching:** Never fetch API data inside a `useEffect`. Always use TanStack Query.
* **NO Inline `renderItem`:** Never pass an inline arrow function to a FlashList/FlatList `renderItem`. Always use `useCallback` or extract the function.
* **NO standard `<Image>`:** Never use the base React Native `<Image>` for external URLs.

## 6. The Component Philosophy: React Native Reusables
We do not npm-install generic UI components. We use **React Native Reusables** (via `npx rn-reusables add [component]`). The code lives inside our repository, giving us full ownership of Tailwind styling and native dependency adjustments without version conflicts.

> Dated note 2026-11-09 (MF-42 · McFrontend queue · lane G; M-246, prior text kept; operator, verbatim: "P42 decisions approved" and "approved smaller version"; record `~/Buildo-scratch/mcfrontend/phase1/open-questions.md`, "Operator ruling 2026-11-09: MF-42 decisions"): the command named above is not the CLI's package name: the CLI is `@react-native-reusables/cli` (version 0.7.1, registry `nativewind`; measured by the MF-42 plan lane), recorded in `scripts/surfaces/_schema/vendor-rnr.manifest.json`, with `mobile/components.json` aliases into the protected vendor dir `mobile/src/vendor/rnr/` (Spec 126 §11b.4). MF-35 runs it.

> Dated note 2026-11-09 (McFrontend Phase 2; M-246, prior text kept; operator, verbatim: "D-0-D-4 approved D-3 we should used our existing components and approach as detailed in the mobile build specs"; record `~/Buildo-scratch/mcfrontend/phase1/open-questions.md`, "Operator rulings 2026-11-09: programme card v2.1 Part A, D-9"): React Native Reusables is confirmed as the mobile library for MaxBLD pages (D-3). The CLI output is generated and never edited; it is vendored unmodified under a protected manifest (the vendor folder and its rule: Spec 126 §11b.4). It is installed by MF-35.

## 7. State & Data Flow Protocol
* **The API Contract:** The Next.js `src/app/api/*` routes are the absolute source of truth.
* **Validation (Monorepo):** Zod schemas are shared via a `packages/shared-types` monorepo workspace to guarantee the mobile app and Next.js backend are never out of sync.
* **Offline Mutation Queue:** Mutations (like saving a lead) made while offline MUST be queued using TanStack Query's offline mutation cache, backed by MMKV, ensuring they flush to the server upon reconnection.

  > Dated note 2026-12-21 (M-246, prior text kept; MF-144 · McFrontend queue · lane mchousepage556, task-556 C2; PLAN-556-v5 section 3.7, built on its default pending the operator, plan section 14 Q4): dated exception for the house details submit (POST /api/parcels/house-details): it is not queued offline; offline it sends nothing and shows "You are offline. Add the house details when the connection returns." A queued entry could land after the user left and spend one of the day's tries. If the operator says no, the submit joins the offline mutation cache and the offline line is dropped.

  > Dated note 2026-12-23 (M-246, prior text kept; MF-153 · McFrontend queue · lane mcshell565, task-565 C3; PLAN-565-v3 section 5.2, built on its default pending the operator): dated exception for the report's lot heart (POST and DELETE /api/parcels/tracked from the bar's address pill, and the Tracked toast's Undo): the writes are online-only and not queued; offline the press fails and shows the failure line in the toast's place (track.failed or untrack.failed), the heart unchanged. A queued track or untrack could land after the user left the lot and flip a heart they no longer see. If the operator says no, the two writes join the offline mutation cache.
* **State Architecture & Ownership:** All Zustand stores, MMKV blobs, TanStack Query keys, and cross-layer bridges MUST conform to **Spec 99 — Mobile State Architecture & Ownership Protocol** (`docs/specs/03-mobile/99_mobile_state_architecture.md`). Adding a new field, store, or bridge requires either matching an existing pattern in Spec 99 §3-§5 or a Spec 99 amendment. Three render-loop incidents in 2026-05-02 traced to dual-source-of-truth violations precipitated this requirement.

> Dated note 2026-12-01 (M-246, prior text kept; MF-106 · McFrontend queue · lane mcreport484, task-484 commit 1; RR-0662, operator, verbatim: "1. reco approved" (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3384); RR-0661, operator, verbatim: "A1 yes" (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3376)): a dated exception to the Offline Mutation Queue rule above and to the Optimistic Updates rule of section 14, for the report's favourite heart only (FE-63). The heart follows the Track this lot pattern: the press waits for the server's answer with a busy state, the Tracked Lots cache is updated on 200, a failure shows one content line and the prior state; no offline queue, no instant flip and rollback. Every other mutation keeps the two rules.

## 8. Hardware & Geolocation Protocol
1. **Foreground Only:** Request ONLY foreground location (`requestForegroundPermissionsAsync()`). Background location invokes heavy App Store privacy scrutiny and is unnecessary for this feature.
2. **App Store Compliance:** Ensure `NSLocationWhenInUseUsageDescription` is explicitly defined in `app.json` under `expo.ios.infoPlist`.
3. **Debounce Map Pan:** Do not fire a TanStack Query refetch on every millimeter of map movement; wait for a 500ms pause.

## 9. UI & Styling Rules
* Touch targets for all interactive elements MUST be a minimum of `44px` by `44px`.
* Use the established design system tokens from **Spec 74** (e.g., `bg-bg-feed`, `text-amber-hardhat`). 
* **Font Loading:** Use `expo-font` to load custom fonts, keeping the Splash Screen visible until fonts are ready to prevent FOIT (Flash of Unstyled Text).
* Accommodate device Safe Areas using `react-native-safe-area-context`.

## 10. Testing Mandate
* **E2E / UI Testing (Maestro):** Specs are written in YAML and run directly against the iOS Simulator/Android Emulator. *Operational Note: Maestro Cloud will be used for CI to avoid the 10x cost premium of macOS GitHub Action runners.*
* **Unit Testing (Jest):** Jest + React Native Testing Library for logic hooks. Minimum 80% coverage threshold.
* **Offline Resilience Test:** Maestro flows MUST include a step that executes `toggleAirplaneMode` to verify the MMKV offline cache and empty states render without crashing.

## 11. Best-in-Class: Observability
* **Native Crash Reporting:** `@sentry/react-native`. *Critical:* Sentry source maps MUST be uploaded automatically during EAS Build using the `@sentry/react-native/app-plugin` in `app.json`.
* **Product Telemetry:** `posthog-react-native`. Track funnel events (`lead_viewed`, `job_claimed`). **Strip all PII**.

## 12. Best-in-Class: Scaling & Performance
* **FlashList Mastery:** Use `@shopify/flash-list` for native GPU memory recycling.
  * **v1 (legacy):** required an explicit `estimatedItemSize` prop for the recycler to pre-size cells.
  * **v2 (current — `^2.3.1` per `mobile/package.json`, since Spring 2026):** `estimatedItemSize` is **removed from the public API**. The new render engine auto-measures item heights at first render and reuses the measurements; passing the prop is now a TypeScript error (`Property 'estimatedItemSize' does not exist on type 'FlashListProps'`). Per-item-type recycling is still preserved via `getItemType` (e.g., `flight-board.tsx` tags 'header' vs 'card'). If a future version reintroduces the prop or exposes a `_estimatedItemSize` measurement override, this section becomes the canonical site to update.
  * **Use the typed `AnimatedFlashList` wrapper** (`mobile/app/(app)/index.tsx` + `flight-board.tsx`) so generic narrowing survives `Animated.createAnimatedComponent` (resolved 2026-04-30 by H4 commit `21520d9`).
* **Image Caching:** You MUST use `expo-image` for aggressive disk caching (SDWebImage/Glide).
* **Cache Management:** Configure TanStack Query with strict timeouts. Recommended: `gcTime: 86400000` (24h) and `staleTime: 300000` (5m) for the main feed. The MMKV persister requires `@tanstack/query-async-storage-persister`.
* **Bundle Optimization:** `react-native-maps` adds ~15MB. Use Expo's `metro.config.js` to exclude Apple Maps bundles from Android builds.

> Dated note 2026-12-04 (M-246, prior text kept; MF-114 · task-499 commit N · lane mcapp499; RR-0771, operator, verbatim: "A yes B yes C 30"): the loading story (BuildAnimation, a JavaScript-driven SvgXml stage) has a frame-rate pass mark: 30 frames a second with no stall over 100 ms, measured on a Release build on a phone, on a never-opened detached lot (task-499 plan section 8, step M). The measured figure is owed: step M is the operator's and had not been run when this note was written; it is recorded in docs/reports/lanes/2026-12-04/mcapp499/fps.out when it is.

## 13. Best-in-Class: Bug Prevention
* **EAS Update (Over-The-Air Patches):** The ultimate bug prevention. JavaScript bundle fixes will bypass App Store review via Expo Application Services (EAS), allowing us to fix logical bugs in production in minutes.
* **The Zod Boundary:** Every JSON response fetched via TanStack Query MUST be parsed through a Zod schema before hitting the UI to prevent fatal native app crashes from API drift.
* **TypeScript Strictness:** `"strict": true` and `"noImplicitAny": true`. 

## 14. Best-in-Class: User Experience (The "Native" Feel)
* **Pull-to-Refresh:** Standard mobile expectation. Use `RefreshControl` combined with `queryClient.invalidateQueries()`.
* **Empty States:** A new user in a low-permit area must see a "No leads in your area" state with an "Expand radius" CTA button.
* **Optimistic Updates:** When a user taps "Save Lead", use `onMutate` to flip the UI instantly. Rollback on failure.
* **Instant Rehydration:** Use `react-native-mmkv` to cache the feed. On cold boot, the app must paint page 1 from cache instantly, then fetch fresh data in the background silently.
* **Tactile Feedback:** Use `expo-haptics` on major interactions.
  > Dated note 2026-12-23 (M-246, prior text kept; MF-153 · task-565 C3; PLAN-565-v3 section 5.2, pending the operator): dated exception for the lot heart's pop: it is a LayoutAnimation scale over the mock's .3 s (the icon re-keyed by its state, its creation scaled; skipped under Reduce Motion), not a Reanimated withSpring; press feedback stays the closed table's Button. Undo: wrap the press in Reanimated. The heart press is lightImpact, a track 200 successNotification and a failed write errorNotification (mobile/src/lib/haptics.ts).
