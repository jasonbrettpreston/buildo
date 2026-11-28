---
id: TASK-467
title: 'McApp: Expo upgrade so the phone app builds on current Xcode with no hand fix'
status: LATER
assignee: []
created_date: '2026-11-25T19:41:00Z'
updated_date: '2026-11-28T16:14:00Z'
labels:
  - McApp
milestone: m-2
dependencies: []
type: build
ordinal: 161210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Opened by the operator's ruling RR-0499 item 10 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2598, verbatim '10. upgrade'). Phone-walk finding 10 (2026-11-25): on Xcode 27 the app needed a local hand patch (the scene set-up) to run on the operator's phone; the patch is on one Mac only and not in the project. Any TestFlight or store build would hit the same failure. Upgrade Expo to the version that builds on current Xcode and remove the need for the hand patch. Timing not ruled: needed before the first TestFlight or store build. Not planned yet: no plan, no Files line.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 The phone app builds and runs on the operator's phone from the project with no local patch
- [ ] #2 Phone typecheck, phone tests and Mobile CI pass on the upgraded version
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
PLAN-467-v2 (planner Cairn-Plan-467b, 2026-11-28)

Task-467, McApp card 4 of 4: Expo upgrade to SDK 58. Revision of PLAN-467-v1. Read-only. Nothing written, built, installed or run. Replaces v1 on the card word for word.

## Changed from v1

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

## 1. Rules quoted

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

## 2. Facts found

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

## 3. The change, in build order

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

## 4. Tests first

Red on the lane base, green after hop 58. Both are node-only phone tests with a SPEC LINK to Spec 90 section 4.
- T1 mobile/__tests__/expoSdkPins.test.ts: reads mobile/package.json and the installed `expo/bundledNativeModules.json`. Asserts expo major is 58; every direct dependency the table lists satisfies the table's range; react-test-renderer equals react; `@react-navigation/bottom-tabs` is absent; `@react-native/jest-preset` is present; mobile/package-lock.json's expo version matches. Red today. A plant (one wrong pin) must turn it red again.
- T2 mobile/__tests__/nativeProjectConfig.test.ts: asserts app.json has no `newArchEnabled` and no `edgeToEdgeEnabled`; mobile-ci.yml uses Node 22 or higher in every job; installed expo-modules-autolinking is 57.0.5 or higher. If the installed expo 58 still ships `template.tgz`, it also lists the archive in memory and asserts a `SceneDelegate.swift` entry. It writes nothing. Red today.
- The existing 70 phone test files are the regression lock: 70 suites / 1121 tests on the card 3 branch. With T1 and T2 the green target is 72 suites, with no existing test removed or skipped.
- Run phone tests by file through the phone package script at each hop. The full suite runs only through the push station. Mobile CI is started by hand after the push.
- The 9 golden tests are locks. They compare binding props trees, so a package move alone should not shift them.
- A dependency upgrade has no deeper unit red. The real proof is the native build in section 7.

## 5. Failure paths and back-out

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

## 6. DB impact

None. No migration, no API route, no schema file is touched. The root install is untouched. One runtime note: SDK 56 makes `expo/fetch` the global fetch, so every phone request goes through new code. The walk covers sign-in and a search for that reason.

## 7. Operator steps and walk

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

## 8. Not done here, and where it goes

- Android build proof: ruled out of this card (RR-0544 "3 a"). Note for the going-live cards.
- TestFlight and store builds, EAS credentials, the placeholder values in mobile/eas.json: going-live cards 287, 16, 15. mobile/eas.json is off the Files line for that reason.
- Maestro job in Mobile CI (never runs on dispatch): phone test runs cards 286, 73.
- The reanimated shim in metro.config.js stays. Its comments that name SDK 54 (mobile/metro.config.js:11, mobile/src/mocks/reanimated-shim.js:6) are left; removing the shim is its own card.
- Spec 90:37 and mobile/.cursorrules:28 say reanimated "v3". The dated note records the measured version; rewriting those lines is not this card.
- docs/specs/03-mobile/97_mobile_settings_notifications_offboarding.md:330 names `useBottomTabBarHeight()` from `@react-navigation/bottom-tabs`, the package this card removes. No code uses it. A note on Spec 97 is a follow-up.
- React Testing Library 14, new router features, Expo UI, SwiftPM: not named, not done.

## 9. Risks and size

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

## OPERATOR QUESTIONS

None. Target, added package and Android are ruled by RR-0544. The row choice above is for the grounder or orchestrator, not the operator.

## UNVERIFIED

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

### Critical Files for Implementation
- /Users/brettpreston_macmini/Buildo-wt-board/mobile/package.json
- /Users/brettpreston_macmini/Buildo-wt-board/mobile/app.json
- /Users/brettpreston_macmini/Buildo-wt-board/mobile/app/(app)/_layout.tsx
- /Users/brettpreston_macmini/Buildo-wt-board/mobile/src/components/feed/FlightCard.tsx
- /Users/brettpreston_macmini/Buildo-wt-board/.github/workflows/mobile-ci.yml

STATUS: ready
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
2026-11-25 (RR-0501, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2608): McApp card 4 of 4 (Expo upgrade).

Dated note 2026-11-28 (M-246, prior text kept; RR-0544 · task-467 · Backlog; operator, verbatim: "1a 2 a - sotre on first open - just ensure this hasnt bee n built already Card 4 1a 2 yes 3 a Card 8 1A 2. a 3.b we also creating larger cards/tasks. This works better with out process so keep that in mind. 4a what are the major tasks remaining in McApp and McWeb? Let's me see the line-up per lane and the dependencies")
<!-- SECTION:NOTES:END -->
