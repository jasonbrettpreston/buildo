# Review context for task-467 (no plan id) written 2026-11-28 by backlog-brief.mjs (round 1)

## Task
task-467 McApp: Expo upgrade so the phone app builds on current Xcode with no hand fix
status: LATER · milestone: m-2 · assignee: none · labels: McApp

## Description
Opened by the operator's ruling RR-0499 item 10 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2598, verbatim '10. upgrade'). Phone-walk finding 10 (2026-11-25): on Xcode 27 the app needed a local hand patch (the scene set-up) to run on the operator's phone; the patch is on one Mac only and not in the project. Any TestFlight or store build would hit the same failure. Upgrade Expo to the version that builds on current Xcode and remove the need for the hand patch. Timing not ruled: needed before the first TestFlight or store build. Not planned yet: no plan, no Files line.

## Acceptance criteria
- #1 The phone app builds and runs on the operator's phone from the project with no local patch
- #2 Phone typecheck, phone tests and Mobile CI pass on the upgraded version

## Implementation Plan
PLAN-467-v2 (planner Cairn-Plan-467b, 2026-11-28)

Task-467, McApp card 4 of 4: Expo upgrade to SDK 58. Revision of PLAN-467-v1. Read-only. Nothing written, built, installed or run. Replaces v1 on the card word for word.

#### Changed from v1

- The three operator answers are folded in (RR-0544, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2809, verbatim "Card 4 1a 2 yes 3 a"). No options are left open for target, added package or Android.
- The Files line now carries the two first-commit paths and passes the shape the checker reads. I could not run the checker on the new line, because it reads the card and I write no files. The stops come from two regular expressions; both new paths match them.
- **Queue row: no row in .cursor/MCFRONTEND-QUEUE.md names this card.** I put it under MF-49, the app's own row ("inside the one Expo project", queue line 354). That is my choice, not a found fact; the grounder or orchestrator should confirm it. Detail under "MF row".
- v1's "first commit is plan review evidence under docs/reports/reviews/task-467/" is replaced by the prereg and the panel record.
- v1 said the lane has an untracked `mobile/ios` to delete. Wrong: a fresh lane has none. The hand-patched folder is in the board worktree only.
- v1 said one shared phone install. There are two real ones, main tree and board worktree, both on expo 54.0.34. Both must be reinstalled at landing.
- v1 said `.github/workflows` may be protected. Measured: only `.github/workflows/test.yml` is on the protected list; mobile-ci.yml is not.
- v1 said goldens may shift with React Native 0.88 host props. Overstated: the phone goldens are binding props trees and move only if a binding file is edited.
- v1 cited `Sentry.init` at mobile/app/_layout.tsx:54. It is at :53.
- Green target is now 70 suites / 1121 tests (card 3 branch), 72 suites with this card's two tests. v1 said 67 files.
- Five paths added to the line: the queue file, the system map, the generated rule-lists page, mobile/scripts/safe-start.mjs, and mobile/App.tsx with mobile/index.ts. One dropped: mobile/eas.json.
- Three new code risks found: the `shouldShowAlert` key, the `iosDisplayInForeground` plugin option, and the explicit reanimated plugin in mobile/babel.config.js.
- Three web facts were re-fetched today and hold: expo `latest` 58.1.0, the jest-expo 58.0.16 peer on `@react-native/jest-preset`, and the SDK 58 package table. The changelog quotes were not re-fetched.

Headline: aligning packages on SDK 54 cannot fix this. Only SDK 58 has the fix by default, and it is a four-version jump with code changes. There were two hand fixes on 2026-11-25, not one. Target, as ruled: SDK 58, iPhone proof only, one added dev package.

#### 1. Rules quoted

- Ruling: "10. upgrade" (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2598, RR-0499).
- Ruling: "Card 4 1a 2 yes 3 a" (same file :2809, RR-0544). Read there as: "1 a: SDK 58. 2 yes: add @react-native/jest-preset. 3 a: iPhone proof only."
- Finding: "10. App on Expo SDK 54 does not launch when built with Xcode 27 (scene lifecycle); local patch only." (~/Buildo-scratch/lanes-20261125/PHONE-WALK-FINDINGS-20261125.md:15).
- Stack: "**Framework:** Expo SDK (React Native) utilizing Expo Router." and "**Core Native UI:** `react-native-reanimated` v3 and `react-native-gesture-handler`" (docs/specs/03-mobile/90_mobile_engineering_protocol.md:36-37). No spec names an SDK number.
- Minimum OS: "Minimum OS requirements: iOS 16+ / Android 10+" (90_mobile_engineering_protocol.md:12). SDK 58 needs iOS 16.4.
- Dev build: "Native dev build required (Spec 98); Expo Go is not supported." (90_mobile_engineering_protocol.md:46).
- Vendored code: "The CLI output is generated and never edited" (90_mobile_engineering_protocol.md, dated note 2026-11-09 under section 6).
- New library: "a new library, component kind or binding is an operator ruling first" (docs/specs/02-web-admin/136_mcfrontend_handbook.md:124, fe.31). Met for the one added package by RR-0544 "2 yes".
- Queue row: "No McFrontend work starts without its row in `.cursor/MCFRONTEND-QUEUE.md`" and "Wider scope than the row is a new row, not a longer brief" (docs/specs/02-web-admin/126_maxbld_surface_standard.md:72).
- Lesson: "Audit `package.json` against Expo's deprecation list before any Expo SDK / Gradle bump." (tasks/lessons.md:55).
- Push gate: "pre-push also runs `mobile-typecheck` and `mobile-tests`" (CLAUDE.md:34; .husky/pre-push-checks.sh:12-13).
- Done: "Never declare a task done until `npm run test` passes." (CLAUDE.md:32). "Every test file MUST have a `SPEC LINK` header." (CLAUDE.md:31).
- Scope: "no change adds a tool, field or rule its card or ruling did not name" (card DoD 8, docs/specs/01-pipeline/124a_step_standard_policy_appendix.md:988).

#### 2. Facts found

The failure and the hand fixes
- Xcode here is 27.2 (27B52). Phone is iPhone OS 27.2.1 (last.ips header). Carried from v1.
- Crash: EXC_BREAKPOINT in `___UIApplicationEvaluateRuntimeIssueForNoSceneLifecycleAdoption_block_invoke` at launch (~/Buildo-scratch/lanes-20261125/phone-crash/last.ips, frame 0). Carried from v1.
- Hand fix 1 is in the board worktree, re-measured today. /Users/brettpreston_macmini/Buildo-wt-board/mobile/ios/MaxBLD/AppDelegate.swift has 2 "LOCAL TEST PATCH" marks. Info.plist there has `UIApplicationSceneManifest`.
- Hand fix 2: the first build failed with 9 deployment-target errors for resource bundle targets (phone-xcodebuild-1.log:1225-1238, carried from v1). The board worktree's Pods project holds 264 deployment-target settings (re-measured). That it was a manual edit is inferred.
- The main tree (~/Buildo) has no `mobile/ios`. A fresh lane has none either.
- `mobile/ios` and `mobile/android` are ignored by git (mobile/.gitignore, `/ios`, `/android`). No native project file is tracked. Config is mobile/app.json. So the fix must come from packages and app.json.
- mobile/GoogleService-Info.plist is ignored and app.json names it. A fresh worktree needs it copied in.

Which SDK supports Xcode 27
- Carried from v1, not re-fetched: SDK 58 uses the scene life cycle by default; SDK 57 has it as an opt-in through `expo-build-properties`; SDK 54 has no fix (https://expo.dev/changelog/sdk-57, /sdk-58).
- Carried from v1, not re-fetched: the deployment-target error is fixed in expo-modules-autolinking 57.0.5. The installed version is 3.0.25 (re-measured).
- Re-fetched today (registry.npmjs.org): expo `latest` 58.1.0, `sdk-57` 57.0.34, `sdk-54` 54.0.38.
- Carried from v1: SDK 58 = React Native 0.88, React 19.3.0, Node 22.13+, iOS 16.4+, Xcode 26.4+. Node on this Mac is v24.22.0 (measured).
- Carried from v1: Expo recommends upgrading one SDK at a time.

The project, as it will be after card 3 (branch wf2/mcapp269, tip 2c0d6d3c0)
- Card 3 is not yet on wf2/board (ancestor check today). The lane is cut after it folds.
- Card 3 changes 28 files under mobile/. It does not touch mobile/package.json, mobile/package-lock.json, mobile/app.json, mobile/app/(app)/_layout.tsx, FlightCard.tsx, BlurredFeedPlaceholder.tsx or maxbldAppGate.behaviour.test.tsx. The only overlap with this card is by folder (mobile/src/, mobile/__tests__/, mobile/app/).
- Card 3 adds three test files: trackedPage.behaviour.test.tsx, trackedScreens.golden.test.ts, useTrackedLots.test.ts. That makes 70 test files (67 on the board today). The orchestrator's figure for that branch is 70 suites / 1121 tests; I did not run it.
- Card 3 adds `jest.mock('@/hooks/useTrackedLots', ...)` lines to five existing tests. This card does not edit that hook, so those lines need no change.
- Card 3 adds mobile/src/components/surfaces/TrackedBinding.tsx. Like every file in that folder it is on the gate's `frontend` list.
- There are 9 golden test files on that branch. Each compares a binding's props tree to a JSON file (scripts/surfaces/opening-golden-capture.ts:5-7 says so for its surface).
- mobile/package.json on that branch: expo ~54.0.33, react-native 0.81.5, react 19.1.0, expo-router ~6.0.23, jest-expo ~54.0.0, typescript ~5.9.2. Jest config lives inside package.json (no jest.config file).
- app.json: `newArchEnabled: true` at top level; `edgeToEdgeEnabled: true` under `android`; `ios.supportsTablet: true`; the notifications plugin has `iosDisplayInForeground: true`.
- Two real phone installs exist, both expo 54.0.34: ~/Buildo/mobile/node_modules (the one lanes link to, scripts/analysis/backlog-lane.mjs:151) and /Users/brettpreston_macmini/Buildo-wt-board/mobile/node_modules.
- Mobile CI: Node '20' in three jobs (.github/workflows/mobile-ci.yml:26, :45, :75), `npm ci --legacy-peer-deps`. It has `workflow_dispatch`.
- mobile/scripts/safe-start.mjs:48 refuses Node under 18 with the words "Expo SDK 54 requires Node 18+".
- mobile/babel.config.js adds `react-native-reanimated/plugin` by hand outside tests.
- The installed expo package carries `bundledNativeModules.json` and `template.tgz` (measured on 54.0.34).
- Simulator runtime iOS 27.2 is installed on this Mac (carried from v1).

Breaking changes that touch this app (SDK 55 to 58; changelog text carried from v1)
- SDK 55: `newArchEnabled` and `edgeToEdgeEnabled` leave app.json; expo-blur needs a `BlurTargetView` wrapper. `BlurView` is used at mobile/src/components/paywall/BlurredFeedPlaceholder.tsx:14 and :46.
- SDK 56: expo-router no longer depends on react-navigation. Hits mobile/app/(app)/_layout.tsx:27 (`BottomTabBar` and `BottomTabBarProps` from `@react-navigation/bottom-tabs`, used at :66, :88, :234) and the mock at mobile/__tests__/maxbldAppGate.behaviour.test.tsx:50. That test mounts the layout at :66. It is the only test that mounts a module this card edits.
- SDK 56 also makes `expo/fetch` the global fetch and ships TypeScript 6.0.3.
- SDK 58: strict TypeScript API; `InteractionManager` and the `Touchable` root export removed. The app uses `TouchableOpacity` (mobile/app/_layout.tsx:8, :291-333), not `Touchable`. No `InteractionManager` and no `react-native/Libraries` import in app code (grep on the card 3 branch).
- Notifications: the handler returns false for every field (mobile/app/_layout.tsx:59-72). It still carries the old `shouldShowAlert` key at :67.
- react-native-gesture-handler 3.3.0 has no root `Swipeable` export (carried from v1). Used at mobile/src/components/feed/FlightCard.tsx:10, :52, :119-210.
- jest-expo 58.0.16 has a required peer `@react-native/jest-preset` "^0.88.1" (re-fetched today). It is not installed now.

#### 3. The change, in build order

Step 0, lane set-up (before any commit). Cut the lane only after card 3 is on the board. Remove the lane's `mobile/node_modules` link (the link only) and install into a real folder in the lane. Never install through the link. Claim the prereg number and the round at build.

Commit 1: scripts/analysis/bylaw-validation/coa-expected/prereg-MF-49-2.json and docs/reports/panels/MF-49.json. The prereg carries RULED register rows only and the totals of the newest prereg at build, as prereg-MF-49-1.json does. No by-law move.

Commit 2 (red): the two tests in section 4, with red evidence under docs/reports/reviews/task-467/. Same commit:
- A dated note in Spec 90 section 4: SDK 58, React Native 0.88, reanimated 4, iOS 16.4 minimum, "the app builds from the project with no edit under mobile/ios".
- A dated note in Spec 98: the fresh-build proof and Node 22 in section 5. The note must not contain the words `npm run lint` (src/tests/hooks-composition.infra.test.ts:613 pins that section).
- Regenerate docs/reports/generated/rule-lists-by-kind.md. It records the byte size of Specs 90 and 98 (lines 41-42 there) and the pre-commit hook checks it.
- Regenerate docs/specs/00-architecture/00_system_map.md only if the hook's map test fails. Write the notes without `src/` paths so it should not.

Commits 3 to 5, one per SDK hop, 55 then 56 then 57: `npx expo install expo@^NN.0.0 --fix` in mobile, lockfile regenerated with legacy peer deps, then phone typecheck and phone tests by file before the next hop. Code fixes ride with their hop:
- Hop 55: app.json drops `newArchEnabled` and `android.edgeToEdgeEnabled`. BlurredFeedPlaceholder gets `BlurTargetView` if typecheck or the docs demand it.
- Hop 56: run the router codemod. The `BottomTabBar` import moves off `@react-navigation/bottom-tabs`; that package is removed. The mock at maxbldAppGate.behaviour.test.tsx:50 moves to the new import path in the same commit.
- Hop 57: no code change expected.

Commit 6, hop 58:
- Packages to the table below; add `@react-native/jest-preset`.
- `Swipeable` in FlightCard moves to the gesture-handler 3 form.
- Strict TypeScript fixes. Remove `shouldShowAlert` if the type no longer has it. Drop the explicit reanimated plugin from babel.config.js if the build reports a duplicate.
- mobile-ci.yml Node '20' to '22' in all three jobs.
- safe-start.mjs Node floor to 22 with SDK 58 in its message.
- The tests from commit 2 go green.

Commit 7, close: the MF-49 queue row gets a dated note (RR-0499 item 10 and RR-0544 verbatim, task-467, the evidence) in the same commit as the task file. The panel record gets its output.

Then the native proof (sections 5 and 7), the reviews, the push through the station, and the Mobile CI run started by hand: `gh workflow run mobile-ci.yml --ref <pushed branch>`.

Package moves, final values (expo@58.1.0 bundledNativeModules.json, re-fetched today, unless said)
- expo ~54.0.33 to ~58.1.0
- react 19.1.0 to 19.3.0; react-native 0.81.5 to 0.88.1
- expo-apple-authentication to ~58.0.3; expo-blur to ~58.0.6; expo-crypto to ~58.0.9; expo-font to ~58.0.12; expo-haptics to ~58.0.8; expo-image to ~58.0.19; expo-linking to ~58.0.17; expo-location to ~58.0.23; expo-notifications to ~58.1.10; expo-router to ~58.0.33; expo-sharing to ~58.0.24; expo-status-bar to ~58.0.5; expo-web-browser to ~58.1.0
- react-native-gesture-handler ~2.28.0 to ~3.3.0; react-native-reanimated ~4.1.1 to 4.7.1; react-native-worklets ~0.8.1 to 0.13.0; react-native-screens to ~4.30.1; react-native-safe-area-context to ~5.11.1; react-native-svg to 15.16.0; react-native-maps 1.20.1 to 1.29.11; @react-native-community/slider to 5.2.1; @react-native-community/netinfo 11.4.1 to 12.0.1; @shopify/flash-list to ~2.3.2; @sentry/react-native ~7.2.0 to ~8.28.1
- dev: jest-expo ~54.0.0 to ~58.0.16; react-test-renderer 19.1.0 to 19.3.0 (must equal react). Carried from v1, not re-fetched: babel-preset-expo to ~58.0.27, @types/react to ~19.3.0, typescript to ~6.0.3.
- ADDED (dev): @react-native/jest-preset ^0.88.1. Ruled yes (RR-0544).
- REMOVED: @react-navigation/bottom-tabs ^7.15.11.
- Must NOT move (not in Expo's table; move only if the build proves it must, and report it): @react-native-async-storage/async-storage (table says 2.2.0, already met), @gorhom/bottom-sheet, nativewind, tailwindcss, react-native-mmkv, react-native-nitro-modules, @react-native-google-signin/google-signin 13.3.1, lucide-react-native, posthog-react-native, input-otp-native, @rn-primitives/slot, @testing-library/react-native 13.3.3, jest ^30.3.0, @types/jest, supabase, tanstack, zustand, zod, react-hook-form, cva, clsx, tailwind-merge.
- Also untouched: root package.json and root lockfile; files under mobile/src/vendor and mobile/src/generated (never hand edited; mobile/src/vendor/rnr is a protected path).
- `expo-build-properties` is not added on the SDK 58 path.

#### 4. Tests first

Red on the lane base, green after hop 58. Both are node-only phone tests with a SPEC LINK to Spec 90 section 4.
- T1 mobile/__tests__/expoSdkPins.test.ts: reads mobile/package.json and the installed `expo/bundledNativeModules.json`. Asserts expo major is 58; every direct dependency the table lists satisfies the table's range; react-test-renderer equals react; `@react-navigation/bottom-tabs` is absent; `@react-native/jest-preset` is present; mobile/package-lock.json's expo version matches. Red today. A plant (one wrong pin) must turn it red again.
- T2 mobile/__tests__/nativeProjectConfig.test.ts: asserts app.json has no `newArchEnabled` and no `edgeToEdgeEnabled`; mobile-ci.yml uses Node 22 or higher in every job; installed expo-modules-autolinking is 57.0.5 or higher. If the installed expo 58 still ships `template.tgz`, it also lists the archive in memory and asserts a `SceneDelegate.swift` entry. It writes nothing. Red today.
- The existing 70 phone test files are the regression lock: 70 suites / 1121 tests on the card 3 branch. With T1 and T2 the green target is 72 suites, with no existing test removed or skipped.
- Run phone tests by file through the phone package script at each hop. The full suite runs only through the push station. Mobile CI is started by hand after the push.
- The 9 golden tests are locks. They compare binding props trees, so a package move alone should not shift them.
- A dependency upgrade has no deeper unit red. The real proof is the native build in section 7.

#### 5. Failure paths and back-out

- Each hop is one commit. A failed hop is dropped with a revert of that commit in the lane; the lane's real node_modules is reinstalled from the last good lockfile.
- Stop and report, do not push on, if any of these happens:
  - a golden test moves (regenerating goldens is not on this card);
  - a file under mobile/src/vendor or mobile/src/generated would need an edit;
  - a must-not-move package has to move;
  - a second added package is needed;
  - typecheck needs a blanket opt-out of the strict TypeScript API;
  - a file outside the Files line is needed.
- A type fix inside mobile/src/components/surfaces/ is allowed by the line, but it is a `frontend` path. The gate then reads the MF-49 panel record and prereg from commit 1. Keep such a fix to types only and re-run that surface's golden test.
- Nothing reaches the board until hop 58 is green and the simulator launch works. Before that, back-out is deleting the lane.
- After landing, back-out is reverting the lane's commits and reinstalling both phone installs from the old lockfile.
- Landing hazard. Lanes link to ~/Buildo/mobile/node_modules, and the board worktree has its own real install. At the fold the orchestrator reinstalls both (`npm ci --legacy-peer-deps` in each `mobile`) before the station runs on the board tip. Until then phone typecheck and T1 fail there. Any open lane based before the upgrade then fails phone typecheck at push until it takes the upgrade. Land when no other phone lane is open.
- The board worktree's hand-patched `mobile/ios` is an SDK 54 project. After landing it is stale. The orchestrator removes it before any build from the board; it is untracked, so no commit.

#### 6. DB impact

None. No migration, no API route, no schema file is touched. The root install is untouched. One runtime note: SDK 56 makes `expo/fetch` the global fetch, so every phone request goes through new code. The walk covers sign-in and a search for that reason.

#### 7. Operator steps and walk

Without the phone (lane or orchestrator, this Mac):
- Phone typecheck, phone tests, then Mobile CI by hand after the push.
- Fresh-build proof: new worktree at the lane tip, real install, copy in GoogleService-Info.plist and the phone env values, `npx expo prebuild --platform ios --clean`, pod install, build for the iOS 27.2 simulator, launch, confirm it stays up. Then `git status` shows no tracked change and no file under mobile/ios was edited after prebuild. That is the "no local patch" proof. Record the logs under ~/Buildo-scratch.
- The prebuild, pod install and Xcode build are orchestrator steps, not lane commits (mobile/ios is ignored). The lane may run them for evidence.

With the phone (acceptance 1), operator, about 15 minutes of build then 10 minutes of walk. iPhone only, as ruled.
1. Phone plugged in and unlocked.
2. Orchestrator builds the same fresh worktree for the device and installs it. Expect 10 to 15 minutes; the first SDK 58 build may be longer.
3. He opens MaxBLD. It must start with no crash.
4. He signs in (email, then Google, then Apple if he uses it), searches one address, opens a report, opens Tracked Lots (card 3), opens Account, signs out.
5. Lead app check, since it shares the project: sign in as a lead user, scroll the feed, swipe a flight card, open the map, see the tab bar hide and return.

#### 8. Not done here, and where it goes

- Android build proof: ruled out of this card (RR-0544 "3 a"). Note for the going-live cards.
- TestFlight and store builds, EAS credentials, the placeholder values in mobile/eas.json: going-live cards 287, 16, 15. mobile/eas.json is off the Files line for that reason.
- Maestro job in Mobile CI (never runs on dispatch): phone test runs cards 286, 73.
- The reanimated shim in metro.config.js stays. Its comments that name SDK 54 (mobile/metro.config.js:11, mobile/src/mocks/reanimated-shim.js:6) are left; removing the shim is its own card.
- Spec 90:37 and mobile/.cursorrules:28 say reanimated "v3". The dated note records the measured version; rewriting those lines is not this card.
- docs/specs/03-mobile/97_mobile_settings_notifications_offboarding.md:330 names `useBottomTabBarHeight()` from `@react-navigation/bottom-tabs`, the package this card removes. No code uses it. A note on Spec 97 is a follow-up.
- React Testing Library 14, new router features, Expo UI, SwiftPM: not named, not done.

#### 9. Risks and size

Size: large. Four SDK hops, about 30 package moves, one added, one removed, code edits in at least four files, the CI file, two tests, two spec notes, one queue note. Expect two to three lane days plus the walk.
- Highest risk: packages outside Expo's table on React Native 0.88 (nativewind 4.2, mmkv 4.3 with nitro 0.35, bottom-sheet 5.2 on gesture-handler 3, google-signin 13.3.1 under the scene life cycle). Only a native build tells.
- Sentry 7 to 8 is a major move. `Sentry.init` options at mobile/app/_layout.tsx:53 may need a rename. Seventeen test files mock `@sentry/react-native` by name; the mocks hold if the function names do.
- TypeScript 6 plus the strict API may surface many type errors. Fallback inside the card: hold typescript at ~5.9.2 with `expo.install.exclude`, and say so.
- The notifications plugin option `iosDisplayInForeground` and the handler key `shouldShowAlert` may be gone in expo-notifications 58. Prebuild and typecheck will tell.
- The hand-added reanimated plugin in babel.config.js may double up with what the SDK 58 preset adds.
- `ios.supportsTablet: true` with the scene life cycle: iPad windows behave differently. iPhone only is ruled, so it is a note.
- Google sign-in and deep links under the scene life cycle: URL callbacks arrive on the scene now. Walk step 4 covers it.
- The jest module mapping `^expo/src/winter(.*)$` (mobile/package.json jest block) may no longer match the SDK 58 path. If tests fail on import.meta, the mapping moves; mobile/__mocks__/ is on the line.

Files: scripts/analysis/bylaw-validation/coa-expected/prereg-MF-49-2.json, docs/reports/panels/MF-49.json, .cursor/MCFRONTEND-QUEUE.md, mobile/package.json, mobile/package-lock.json, mobile/app.json, mobile/babel.config.js, mobile/metro.config.js, mobile/tsconfig.json, mobile/App.tsx, mobile/index.ts, mobile/scripts/safe-start.mjs, mobile/app/, mobile/src/, mobile/__tests__/, mobile/__mocks__/, .github/workflows/mobile-ci.yml, docs/specs/03-mobile/90_mobile_engineering_protocol.md, docs/specs/03-mobile/98_mobile_testing_protocol.md, docs/specs/00-architecture/00_system_map.md, docs/reports/generated/rule-lists-by-kind.md

Line check: 21 entries, all plain comma-separated paths, no glob, no bracket outside a route folder. Entry 1 matches the checker's prereg pattern and entry 2 its panel-record pattern (~/Buildo-scratch/panel-tools/files-line-check.mjs). Those were the two stops it printed on v1's line today. The first line that starts with that word wins, so this must be the only such line on the card.

Rule lists that attach (`node scripts/analysis/rule-lists.mjs resolve --files "<the line above>" --type build --letter 1-2`, run today): mobile-90, mobile-98, mobile-99, surface-136 (section "2. Rules"), eng-all, plan-protocol, inc-1-2, ms-1-2 (Project objectives; Increment objectives). `exempt` and `unmatched` are both empty. Same set as v1.

MF row: MF-49, by my choice. What I found:
- No row in .cursor/MCFRONTEND-QUEUE.md names the Expo upgrade, task-467 or RR-0499 item 10.
- Cards 1 to 3 run under MF-49, MF-52 and MF-51. MF-49 is the app's own row; its done-condition speaks of store submission. Its prereg 1 and panel record exist, so this card takes prereg 2 and rewrites the record, as card 8 does with MF-52.
- The other reading is a new row, by Spec 126:72 "Wider scope than the row is a new row". The next free id is MF-100 (queue line 5), and PLAN-474 (McWeb card 9) already names MF-100. A new row here would take whichever id is free at build, so its id cannot be fixed on the line today.
- If the grounder rules a new row, only the two first-commit paths and the row note change.
- The gate asks for the panel record only when a commit touches a `frontend` path (mcbylaws/protected-paths.json; scripts/analysis/mcbylaws/panel.mjs header). For this card that means a file under mobile/src/components/surfaces/.

#### OPERATOR QUESTIONS

None. Target, added package and Android are ruled by RR-0544. The row choice above is for the grounder or orchestrator, not the operator.

#### UNVERIFIED

- That MF-49 is the right row. No row or ruling says so.
- Whether the prereg must be committed alone before the panel record. prereg-MF-49-1.json says "committed alone and first"; card 8's plan puts both in one step. The grounder decides; both paths are on the line either way.
- The revised line was not run through files-line-check.mjs, because the checker reads the card. It was checked against the checker's two patterns by reading its source.
- 70 suites / 1121 tests: the orchestrator's figure. I counted 70 test files on wf2/mcapp269 and ran nothing.
- That nativewind, mmkv, nitro modules, bottom-sheet, google-signin 13.3.1, lucide, posthog and input-otp-native build and run on React Native 0.88. No build was run.
- The public import path for `BottomTabBar` in expo-router 58 (the codemod decides).
- Where `Swipeable` lives in gesture-handler 3.
- That hand fix 2 was a manual edit.
- Whether expo 58 still ships `template.tgz` (measured on 54.0.34 only). If not, T2 keeps its other assertions.
- Whether `shouldShowAlert`, `iosDisplayInForeground` and the explicit reanimated babel plugin break under SDK 58.
- Whether the system map moves from the two spec notes. It is on the line in case.
- Whether `expo install --fix` writes a lockfile that `npm ci --legacy-peer-deps` accepts with no extra step.
- The changelog quotes for SDK 55 to 58, the autolinking fix and the template contents are carried from v1. Today's three re-fetches went through a summarising fetch tool, not raw files.
- Which worktree the push station runs the phone checks in. Section 5 assumes it uses one of the two installs named.
- Apple's store deadline for Xcode 27 builds: not looked up.
- Build time on SDK 58: the 10 to 15 minutes is from the SDK 54 logs.

#### Critical Files for Implementation
- /Users/brettpreston_macmini/Buildo-wt-board/mobile/package.json
- /Users/brettpreston_macmini/Buildo-wt-board/mobile/app.json
- /Users/brettpreston_macmini/Buildo-wt-board/mobile/app/(app)/_layout.tsx
- /Users/brettpreston_macmini/Buildo-wt-board/mobile/src/components/feed/FlightCard.tsx
- /Users/brettpreston_macmini/Buildo-wt-board/.github/workflows/mobile-ci.yml

STATUS: ready

## Implementation Notes
2026-11-25 (RR-0501, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2608): McApp card 4 of 4 (Expo upgrade).

Dated note 2026-11-28 (M-246, prior text kept; RR-0544 · task-467 · Backlog; operator, verbatim: "1a 2 a - sotre on first open - just ensure this hasnt bee n built already Card 4 1a 2 yes 3 a Card 8 1A 2. a 3.b we also creating larger cards/tasks. This works better with out process so keep that in mind. 4a what are the major tasks remaining in McApp and McWeb? Let's me see the line-up per lane and the dependencies")

## References
- (none)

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
- RR-0496 app first: the app tasks grouped as McApp (incl. saving a lot or report); McWeb pages; McLive and McNightlyTests proposed for later
- RR-0497 loading plan: 1 A, 2 A, 3 A; saving a lot is McApp; no cloud database move until the increments are complete
- RR-0156 Push 6 literal test
- RR-0498 McApp and McWeb: Account first version yes; nightly tests later; card for plans, success and cancel pages; 8 db test failures onto the loose-ends card; paid test user to its limit on the test database
- RR-0499 the MaxBLD app lives inside the one project (A); search page not converted to table rows; Expo upgrade yes — "unlcear why we would convert it - maybe a stale task. 10. upgrade" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2598)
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
- RR-0523 McApp card 2: no-plan page at the front door; delete by a second screen; no plan name; Q1 and Q3 to be mocked
- RR-0524 McApp card 2: sign-in boxes on the sign-in page itself, no Back step
- RR-0525 McApp card 2: four new button actions, the Account binding and the Delete account page approved
- RR-0526 Docs-only fixes keep round 2; McApp card 2 Account binding file approved
- RR-0527 Semi lots get their own loading animation; interior renovation zooms inside by a cut-away
- RR-0161 Work pulling
- RR-0528 Walk fixes split in two cards: search-page fixes, loading-animation work
- RR-0529 McWeb checkout card: text boxes on the existing settings card, map saved automatically, manual drill closes it, retitle
- RR-0530 File-list check: do it without its own process, or inside a bigger task
- RR-0531 Start card 3 plan and walk-fix drafts; card 7 waits for checkout
- RR-0532 Walk-fix cards: W1 A, W2 A, W4 B, W5 A, W6 B, W8 A, W9 yes; W3 the animation wheel with real numbers or none; W7 to be shown
- RR-0533 Card 3: the earlier Tracked Lots mock is the design; the cut-down sketch is rejected
- RR-0534 W7 A; the animation's end cover is the approved report's own top with the landing-page icon
- RR-0535 Card 3: own table; new parts approved; report button reads Tracked; Q3 Q4 open
- RR-0536 Card 3: the three added sentences approved
- RR-0537 Tracked Lots row shows the favourite; heart is a report function next increment; CoA number for the favourite wanted
- RR-0162 Answer ONE-1
- RR-0538 Tracked Lots: largest option until a favourite; the number source left to the orchestrator's recommendation (A or C); \"View report\", branded
- RR-0539 Recommendations accepted: fix card for the three history-read tests; \"Largest option: …\"; icon beside \"View report\"
- RR-0541 McWeb card 7: existing Stripe prices; Daylight; page after purchase A; new parts approved
- RR-0542 Tracked Lots: empty size slot Not yet evaluated; Address not published; option names approved; largest option stands
- RR-0543 Tracked Lots list source C (stored result only); task-265 planned now
- RR-0544 answers on card 7, card 4, card 8, store on first open; larger cards — "1a 2 a - sotre on first open - just ensure this hasnt bee n built already Card 4 1a 2 yes 3 a Card 8 1A 2. a 3.b we also creating larger cards/tasks. This works better with out process so keep that in mind. 4a what are the major tasks remaining in McApp and McWeb? Let's me see the line-up per lane and the dependencies" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2809)
- RR-0545 the landing page is the MaxBLD Lot Intelligence artifact in Daylight
- RR-0546 McWeb card 9 with web account delete approved; card 8 form button approved; every web and app page is Daylight
- RR-0547 the form button on the web Account page approved; card 9 approved
- RR-0548 McWeb card 9 answers Q1 B Q2 B Q3 A
- RR-0163 Answer ONE-2
- RR-0549 McWeb card 9 five new parts approved
- RR-0550 generated 127 surface reports exempt from the output review
- RR-0551 cut McWeb card 8 lane now on card 7 unfolded branch
- RR-0552 task-475 also adds a review-table row for the step scorecard reports
- Card 8 wording on the plans pages approved: Go to Account; Cancel any time in Account > Manage plan.
- All of card 8's new Account-page wording approved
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
- RR-0499 the MaxBLD app lives inside the one project (A); search page not converted to table rows; Expo upgrade yes (names RR-0499) — "unlcear why we would convert it - maybe a stale task. 10. upgrade" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2598)
- RR-0501 Increment 1-C plan approved: McApp four cards first, then McWeb three with wiring; polish and later items to the last increment (names RR-0501) — "So we have four mega tasks for McApp - that looks good and three for McWeb." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2608)
- RR-0544 answers on card 7, card 4, card 8, store on first open; larger cards (names task-467, RR-0544) — "1a 2 a - sotre on first open - just ensure this hasnt bee n built already Card 4 1a 2 yes 3 a Card 8 1A 2. a 3.b we also creating larger cards/tasks. This works better with out process so keep that in mind. 4a what are the major tasks remaining in McApp and McWeb? Let's me see the line-up per lane and the dependencies" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2809)

## Prior reviews and lane reports
### task-467 (this task)
- (none)

## Dependencies
- (none)
