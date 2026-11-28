---
id: TASK-467
title: 'McApp: Expo upgrade so the phone app builds on current Xcode with no hand fix'
status: LATER
assignee: []
created_date: '2026-11-25T19:41:00Z'
updated_date: '2026-11-28T16:07:00Z'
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
Operator answers (RR-0544, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2809, verbatim "Card 4 1a 2 yes 3 a"): Q1 a (Expo SDK 58), Q2 yes (add @react-native/jest-preset), Q3 a (iPhone only). Order: built after McApp card 3 (task-269) lands, because both move files under mobile/.

PLAN-467-v1 (Cairn-Plan-467). Task-467, McApp card 4 of 4: Expo upgrade. Read-only. Nothing written, built, installed or run.

Headline: aligning packages on SDK 54 cannot fix this. Only SDK 58 has the fix by default, and it is a four-version jump with code changes. There were two hand fixes on 2026-11-25, not one. Recommended target: SDK 58.

## 1. Rules quoted

- Ruling: "10. upgrade" (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2598). Read as "10 yes, upgrade (a card; timing not stated)" (same block, RR-0499).
- Finding: "10. App on Expo SDK 54 does not launch when built with Xcode 27 (scene lifecycle); local patch only." (~/Buildo-scratch/lanes-20261125/PHONE-WALK-FINDINGS-20261125.md:15).
- Stack: "**Framework:** Expo SDK (React Native) utilizing Expo Router." and "**Core Native UI:** `react-native-reanimated` v3 and `react-native-gesture-handler`" (docs/specs/03-mobile/90_mobile_engineering_protocol.md:36-37). No spec names an SDK number (grep of docs/specs found none).
- Dev build: "Native dev build required (Spec 98); Expo Go is not supported." (90_mobile_engineering_protocol.md:46).
- Vendored code: "The CLI output is generated and never edited" (90_mobile_engineering_protocol.md, dated note 2026-11-09 under section 6).
- New library: "a new library, component kind or binding is an operator ruling first" (docs/specs/02-web-admin/136_mcfrontend_handbook.md:124, fe.31).
- Lesson: "Audit `package.json` against Expo's deprecation list before any Expo SDK / Gradle bump." (tasks/lessons.md:55).
- Push gate: "pre-push also runs `mobile-typecheck` and `mobile-tests` ... a worktree without the `mobile/node_modules` link stops at `mobile-typecheck`" (CLAUDE.md:34; .husky/pre-push-checks.sh:12-13).
- Done: "Never declare a task done until `npm run test` passes." (CLAUDE.md:32). "Every test file MUST have a `SPEC LINK` header." (CLAUDE.md:31).
- Scope: "no change adds a tool, field or rule its card or ruling did not name" (card DoD 8, docs/specs/01-pipeline/124a_step_standard_policy_appendix.md:988).

## 2. Facts found

The failure and the hand fixes
- Xcode here is 27.2 (27B52). Phone is iPhone OS 27.2.1 (last.ips header).
- Crash: EXC_BREAKPOINT in `___UIApplicationEvaluateRuntimeIssueForNoSceneLifecycleAdoption_block_invoke` at launch (~/Buildo-scratch/lanes-20261125/phone-crash/last.ips, frame 0). The app has no scene set-up, so iOS 27 kills it.
- Generated file builds the window in `didFinishLaunchingWithOptions` (phone-crash/AppDelegate.swift.generated:24-29). Generated Info.plist has no `UIApplicationSceneManifest`.
- Hand fix 1 (known): mobile/ios/MaxBLD/AppDelegate.swift now has a `SceneDelegate` class and "LOCAL TEST PATCH" comments; mobile/ios/MaxBLD/Info.plist gained `UIApplicationSceneManifest`. Both changed 09:50:27.
- Hand fix 2 (not on the card): the first build failed with 9 errors of the form "The iOS deployment target ... is set to 9.0, but the range of supported deployment target versions is 15.0 to 27.2.x" for resource bundle targets (phone-xcodebuild-1.log:1225-1236, "BUILD FAILED" :1238). mobile/ios/Pods/Pods.xcodeproj/project.pbxproj was changed at 09:39:14, nine seconds after that log; it now holds 264 settings, all 15.1. The Podfile is unchanged since 09:16. Inferred: the Pods project was edited by hand or script. A fresh pod install would bring the error back.
- mobile/ios is ignored by git (mobile/.gitignore:45 `/ios`). No app.config file; config is mobile/app.json. So the fix must come from packages and app.json, not a tracked native file.
- mobile/GoogleService-Info.plist is also ignored (mobile/.gitignore) and app.json names it (`ios.googleServicesFile`). A fresh worktree needs it copied in. That is a secret file, not a patch.

Which SDK supports Xcode 27
- "Apps built with the iOS 27 SDK must use the UIKit scene-based life cycle, or they do not launch correctly on iOS 27." "SDK 58 uses the scene-based life cycle by default." "On SDK 57, `expo@57.0.23` adds opt-in scene support, enabled with the `ios.enableSceneSupport` property" of `expo-build-properties` (https://expo.dev/changelog/sdk-57).
- "SDK 58 is built for iOS 27 and includes React Native 0.88." Prebuild now generates SceneDelegate.swift (https://expo.dev/changelog/sdk-58). The SDK 58 template confirms it: AppDelegate has no window code, SceneDelegate.swift exists, Info.plist has the scene manifest (cdn.jsdelivr.net/npm/expo-template-bare-minimum@sdk-58/ios/HelloWorld/).
- SDK 54 has no fix. Its newest template (54.0.54, expo ~54.0.37) still builds the window in the AppDelegate (cdn.jsdelivr.net/npm/expo-template-bare-minimum@sdk-54/ios/HelloWorld/AppDelegate.swift:25). "Expo SDK 54 ... will receive critical fixes until the next SDK release (September or October 2026)" (sdk-57 notes). SDK 58.0.0 shipped 2026-09-29 (npm `expo` time). SDK 54 is out of support.
- Deployment target error: fixed in expo-modules-autolinking 57.0.5: "Raise resource bundle targets to their pod's effective deployment target, fixing builds failing on Xcode 27" (cdn.jsdelivr.net/npm/expo-modules-autolinking@57.0.18/CHANGELOG.md:98, PR expo/expo#47562). The SDK 54 line (autolinking 3.0.28) has no such entry. RevenueCat's page says the same: SDK 56 and earlier are affected (https://www.revenuecat.com/docs/known-store-issues/xcode-27/cocoapods-deployment-target-error).
- Version table: SDK 58 = React Native 0.88, React 19.3.0, Node 22.13+, iOS 16.4+, Xcode 26.4+ (https://docs.expo.dev/versions/latest/). npm: `latest` 58.1.0 (2026-11-26), sdk-57 57.0.34, sdk-54 54.0.38.
- "We recommend upgrading SDK versions incrementally, one at a time." Delete the ios and android folders made for an older SDK (https://docs.expo.dev/workflow/upgrading-expo-sdk-walkthrough/).

The project
- mobile/package.json: expo ~54.0.33, react-native 0.81.5, react 19.1.0, expo-router ~6.0.23. app.json: `newArchEnabled: true`, `edgeToEdgeEnabled: true`, bundle id ca.maxbld.app, seven plugins (router, font, notifications, location, apple-authentication, google-signin, sentry). No Firebase package.
- Two installs: root package.json + package-lock.json, and mobile/package.json + mobile/package-lock.json (lockfile v3 both). Root has no Expo or React Native. Root is not touched.
- Lanes link mobile/node_modules to the main tree's (scripts/analysis/backlog-lane.mjs:151). An install through that link would change every worktree.
- Mobile CI: Node '20', `npm ci --legacy-peer-deps`, typecheck, `test:ci` (.github/workflows/mobile-ci.yml). Last four runs: workflow_dispatch on wf1/mb-rulings, success; only "Jest + TypeCheck" ran, Maestro and EAS Update skipped (gh run 45878120649).
- Bundler mismatches (phone-metro.log:7-17). They date from the April 2026 bootstrap (commits 3d5dfadd1, 248866d23, 96e3d8cf5). No spec says they are intended. Under SDK 58 all vanish: jest-expo 58 accepts jest "^29.0.0 || ^30.0.0" (npm view jest-expo@58.0.16 peerDependencies), and babel-preset-expo, worklets and flash-list move to the SDK 58 values.
- Simulator runtime iOS 27.2 is installed on this Mac (`xcrun simctl list runtimes`). A simulator build and launch can show the crash is gone with no phone.
- Timing from the logs: prebuild to pods done about 1.5 min (09:16:53 to 09:18:25); full device build about 6.5 min (09:39 to 09:45:50).

Breaking changes that touch this app (SDK 55 to 58)
- SDK 55: `newArchEnabled` "has been removed from app.json"; "`edgeToEdgeEnabled` removed from app.json config"; expo-blur needs a `<BlurTargetView>` wrapper (https://expo.dev/changelog/sdk-55). Used in mobile/src/components/paywall/BlurredFeedPlaceholder.tsx:14.
- SDK 56: "`expo-router` no longer depends on `react-navigation`"; `@react-navigation/*` imports "will no longer work out of the box alongside `expo-router`"; codemod `npx expo-codemod sdk-56-expo-router-react-navigation-replace`; `expo/fetch` becomes the global fetch; TypeScript 6.0.3 with an opt-out via `expo.install.exclude`; Hermes v1 default; minimum iOS 16.4 (https://expo.dev/changelog/sdk-56). Hits mobile/app/(app)/_layout.tsx:27 (`BottomTabBar` from `@react-navigation/bottom-tabs`) and the mock at mobile/__tests__/maxbldAppGate.behaviour.test.tsx:50. expo-router 58 ships its own BottomTabBar (expo-router@58.0.33 build/react-navigation/bottom-tabs/index.d.ts:11).
- SDK 57: Hermes memory regression with reanimated or worklets fixed in 57.0.9 (sdk-57 notes).
- SDK 58: React Native 0.87 strict TypeScript API by default, deep imports become type errors; `InteractionManager`, the `Touchable` root export and some StatusBar props removed; foreground notifications shown by default unless the handler says otherwise; Node 22.13+ (sdk-58 notes). The app's handler already returns false for all (mobile/app/_layout.tsx:59-72). No `react-native/Libraries` import in app code (grep).
- react-native-gesture-handler 3.3.0 root index has no `Swipeable` export (cdn.jsdelivr.net/npm/react-native-gesture-handler@3.3.0/src/index.ts). Used at mobile/src/components/feed/FlightCard.tsx:10 (lead app).
- jest-expo 58.0.16 has a required peer `@react-native/jest-preset` "^0.88.1" (npm view). react-native 0.88.1 lists no jest packages. CI installs with legacy peer deps, so it must be listed by hand. That is one ADDED dev package.

## 3. The change, in build order

Recommendation: option B, SDK 58. Option A (stay on 54 and align) does not fix the fault and does not satisfy "upgrade". The only way to stay on 54 is to write our own plugin that injects the hand patch. That is the patch moved into the repo, on an unsupported SDK.

Step 0, lane set-up (before any commit): remove the lane's `mobile/node_modules` link (the link only) and delete the lane's untracked `mobile/ios`. Install into a real folder in the lane. Never install through the link.

Commit 1: plan review evidence, docs/reports/reviews/task-467/ (as task-471 did).
Commit 2 (red): the two tests in section 4, plus a dated note in Spec 90 section 4 (SDK 58, React Native 0.88, reanimated 4, "the app builds from the project with no edit under mobile/ios") and Spec 98 (the fresh-build proof, Node 22).
Commits 3 to 5, one per SDK hop, 55 then 56 then 57: `npx expo install expo@^NN.0.0 --fix` in mobile, lockfile regenerated with legacy peer deps, then phone typecheck and phone tests green before the next hop. Code fixes ride with their hop:
- hop 55: app.json drops `newArchEnabled` and `edgeToEdgeEnabled`; BlurredFeedPlaceholder gets `BlurTargetView` if typecheck or the docs demand it.
- hop 56: run the router codemod; `BottomTabBar` import moves off `@react-navigation/bottom-tabs`; that package is removed; the test mock follows.
- hop 57: no code change expected.
Commit 6, hop 58: packages to the table below; add `@react-native/jest-preset`; `Swipeable` in FlightCard moves to the gesture-handler 3 form; strict TypeScript fixes; mobile-ci.yml Node '20' to '22' in all three jobs; metro.config.js comment that names SDK 54. Tests from commit 2 go green.
Then the native proof (section 5 and 7), reviews, close.

Package moves, final values (source: cdn.jsdelivr.net/npm/expo@58.1.0/bundledNativeModules.json unless said)
- expo ~54.0.33 to ~58.1.0 (npm dist-tag latest)
- react 19.1.0 to 19.3.0; react-native 0.81.5 to 0.88.1
- expo-apple-authentication ~8.0.8 to ~58.0.3; expo-blur ~15.0.8 to ~58.0.6; expo-crypto ~15.0.9 to ~58.0.9; expo-font ~14.0.11 to ~58.0.12; expo-haptics ~15.0.8 to ~58.0.8; expo-image ~3.0.11 to ~58.0.19; expo-linking ~8.0.12 to ~58.0.17; expo-location ~19.0.8 to ~58.0.23; expo-notifications ~0.32.16 to ~58.1.10; expo-router ~6.0.23 to ~58.0.33; expo-sharing ~14.0.8 to ~58.0.24; expo-status-bar ~3.0.9 to ~58.0.5; expo-web-browser ~15.0.11 to ~58.1.0
- react-native-gesture-handler ~2.28.0 to ~3.3.0; react-native-reanimated ~4.1.1 to 4.7.1; react-native-worklets ~0.8.1 to 0.13.0 (reanimated 4.7.1 peer "0.13.x"); react-native-screens ~4.16.0 to ~4.30.1; react-native-safe-area-context ~5.6.0 to ~5.11.1; react-native-svg 15.12.1 to 15.16.0; react-native-maps 1.20.1 to 1.29.11; @react-native-community/slider 5.0.1 to 5.2.1; @react-native-community/netinfo 11.4.1 to 12.0.1; @shopify/flash-list ^2.3.1 to ~2.3.2; @sentry/react-native ~7.2.0 to ~8.28.1
- dev: jest-expo ~54.0.0 to ~58.0.16; babel-preset-expo ^55.0.18 to ~58.0.27 (expo@58.1.0 dependencies); @types/react ~19.1.0 to ~19.3.0 and typescript ~5.9.2 to ~6.0.3 (expo-template-default@sdk-58 package.json); react-test-renderer 19.1.0 to 19.3.0 (must equal react)
- ADDED (dev): @react-native/jest-preset ^0.88.1. Needs the operator's word (Q2).
- REMOVED: @react-navigation/bottom-tabs ^7.15.11.
- Must NOT move (not in Expo's table; move only if the build proves it must, and report it): @react-native-async-storage/async-storage (2.2.0 already matches), @gorhom/bottom-sheet, nativewind, tailwindcss, react-native-mmkv, react-native-nitro-modules, @react-native-google-signin/google-signin 13.3.1, lucide-react-native, posthog-react-native, input-otp-native, @rn-primitives/slot, @testing-library/react-native 13.3.3, jest ^30.3.0, @types/jest, supabase, tanstack, zustand, zod, react-hook-form, cva, clsx, tailwind-merge. Root package.json and root lockfile. Files under mobile/src/vendor and mobile/src/generated (never hand edited).
- No package named `expo-build-properties` is added on the SDK 58 path.

## 4. Tests first

Red on the lane base, green after hop 58. Both are node-only phone tests with SPEC LINK to Spec 90 section 4.
- T1 mobile/__tests__/expoSdkPins.test.ts: reads mobile/package.json and the installed `expo/bundledNativeModules.json`. Asserts expo major is 58; every direct dependency that the table lists satisfies the table's range; react-test-renderer equals react; `@react-navigation/bottom-tabs` is absent; mobile/package-lock.json's expo version matches. Red today (54, ten mismatches). A plant (one wrong pin) must turn it red again.
- T2 mobile/__tests__/nativeProjectConfig.test.ts: calls the installed prebuild template through `@expo/config-plugins` `getPrebuildConfigAsync`-style introspection if it runs in node without writing; otherwise reads the installed template files. Asserts the generated iOS project has the scene manifest and a SceneDelegate, the deployment target is 16.4 or higher, app.json has no `newArchEnabled` or `edgeToEdgeEnabled`, and mobile-ci.yml uses Node 22 or higher. Red today.
- Existing 67 phone test files are the regression lock. Run them by file through the phone package script at each hop. The full suite runs only through the push station. Mobile CI runs after the push (workflow_dispatch on the pushed branch).
- A dependency upgrade has no deeper unit red. The real proof is the native build in section 7.

## 5. Failure paths and back-out

- Each hop is one commit. A failed hop is dropped with a revert of that commit in the lane; the lane's real node_modules is reinstalled from the last good lockfile.
- Stop and report, do not push on, if: a golden test moves (the props pictures are locks; regenerating them is not on this card); a vendored or generated file would need an edit; a must-not-move package has to move; a second added package is needed; typecheck needs a blanket opt-out of the strict TypeScript API.
- Nothing reaches the board until hop 58 is green and the simulator launch works. Before that, back-out is deleting the lane.
- After landing, back-out is reverting the lane's commits and reinstalling the main tree's mobile/node_modules from the old lockfile.
- Landing hazard: every worktree shares the main tree's mobile/node_modules. The moment this lands, the orchestrator must reinstall it (`npm ci --legacy-peer-deps` in the main tree's mobile). Any open lane based before the upgrade will then fail phone typecheck at push until it takes the upgrade. Land when no other phone lane is open.

## 6. DB impact

None. No migration, no API route, no schema file is touched. Root install is untouched. One runtime note: SDK 56 makes `expo/fetch` the global fetch, so every phone request goes through new code. The walk covers sign-in and a search for that reason.

## 7. Operator steps and walk

Without the phone (lane or orchestrator, this Mac):
- phone typecheck, phone tests, Mobile CI.
- Fresh-build proof: new worktree at the lane tip, real install, copy in GoogleService-Info.plist and the phone env values, `npx expo prebuild --platform ios --clean`, pod install, build for the iOS 27.2 simulator, launch, confirm it stays up. Then `git status` shows no tracked change and no file under mobile/ios was edited after prebuild. That is the "no local patch" proof. Record the logs under ~/Buildo-scratch.
- The clean prebuild, pod install and Xcode build are orchestrator steps, not lane commits (mobile/ios is ignored). The lane may run them for evidence.

With the phone (acceptance 1), operator, about 15 minutes of build then 10 minutes of walk:
1. Phone plugged in and unlocked (launch 2 failed on a locked phone, phone-launch-2.log).
2. Orchestrator builds the same fresh worktree for the device and installs it. Expect 10 to 15 minutes; the first SDK 58 build may be longer.
3. He opens MaxBLD. It must start with no crash.
4. He signs in (email, then Google, then Apple if he uses it), searches one address, opens a report, opens Account, signs out.
5. Lead app check, since it shares the project: sign in as a lead user, scroll the feed, swipe a flight card, open the map, see the tab bar hide and return.

## 8. Not done here, and where it goes

- TestFlight and store builds, EAS credentials, the placeholder values in mobile/eas.json: going-live cards 287, 16, 15.
- Android build proof: not on this card (no Android device step was ruled). Note for the going-live cards.
- Maestro job in Mobile CI (macos-15, "iPhone 16", never runs on dispatch): phone test runs cards 286, 73.
- The reanimated shim in metro.config.js stays as is. Removing it is its own card.
- React Testing Library 14, new router features, Expo UI, SwiftPM: not named, not done.
- Spec 90:37 says reanimated "v3" while the code is on 4. The dated note records the measured version; rewriting the line is not this card.

## 9. Risks and size

Size: large. Four SDK hops, about 30 package moves, one added, one removed, code edits in at least four files, CI file, two tests, two spec notes. Expect two to three lane days plus the walk.
- Highest risk: packages outside Expo's table on React Native 0.88 (nativewind 4.2, mmkv 4.3 with nitro 0.35, bottom-sheet 5.2 on gesture-handler 3, google-signin 13.3.1 under the scene life cycle, maps 1.29). Only a native build tells.
- Golden tests may shift with React Native 0.88 host props. Stop rule above.
- Sentry 7 to 8 is a major move; `Sentry.init` options at mobile/app/_layout.tsx:54 may need a rename.
- TypeScript 6 plus the strict API may surface many type errors. Fallback inside the card: hold typescript at ~5.9.2 with `expo.install.exclude` (supported, sdk-56 notes) and say so.
- Google sign-in and deep links under the scene life cycle: URL callbacks arrive on the scene now. Walk step 4 covers it.
- .github/workflows may be a protected path at the commit gate.

Files: mobile/package.json, mobile/package-lock.json, mobile/app.json, mobile/eas.json, mobile/babel.config.js, mobile/metro.config.js, mobile/tsconfig.json, mobile/app/, mobile/src/, mobile/__tests__/, mobile/__mocks__/, .github/workflows/mobile-ci.yml, docs/specs/03-mobile/90_mobile_engineering_protocol.md, docs/specs/03-mobile/98_mobile_testing_protocol.md

Rule lists that attach (`resolve --files "<line>" --type build --letter 1-2`, run): mobile-90, mobile-98, mobile-99, surface-136 (section 2 Rules), eng-all, plan-protocol, inc-1-2, ms-1-2. `exempt` and `unmatched` are both empty.

MF row: none found for this card. As task-471 did: the first commit is plan review evidence under docs/reports/reviews/task-467/; the check (scripts/hooks/check-task-files.mjs header) always allows the task file, that folder and docs/reports/lanes/; the Files line above goes in the card Description with a "Planned: PLAN-467-v1" line.

## OPERATOR QUESTIONS

Q1. Upgrade target.
- A: SDK 58 (React Native 0.88). The fix is built in. Largest change: gesture-handler 3, Sentry 8, stricter types. Current and supported.
- B: SDK 57 (React Native 0.86) with the opt-in switch. Smaller: no gesture-handler or Sentry major move. Needs one added package (`expo-build-properties`) and is one version behind already.
- Recommend A.

Q2. SDK 58's test preset needs one added dev package, `@react-native/jest-preset`. It is test tooling only, required by the existing jest-expo. Approve adding it: A yes (recommended), B no (then the card cannot reach SDK 58 with tests).

Q3. Android: A iPhone proof only on this card (recommended, matches acceptance 1), B also an Android build proof now.

## UNVERIFIED

- That nativewind, mmkv, nitro modules, bottom-sheet, google-signin 13.3.1, lucide, posthog and input-otp-native build and run on React Native 0.88. Peer ranges allow it; no build was run.
- The exact public import path for `BottomTabBar` in expo-router 58 (the codemod decides). I saw the internal file, not the docs page.
- Where `Swipeable` lives in gesture-handler 3 (root index lacks it; replacement path not read).
- That hand fix 2 was a manual edit. Inferred from file times and contents; no note records it.
- Whether T2 can read the generated native config in node without writing files. If not, it reads the installed template files.
- Whether the goldens move under React Native 0.88.
- Whether `expo install --fix` writes a lockfile that `npm ci --legacy-peer-deps` accepts with no extra step.
- Expo's Xcode 27 scene guide page itself (linked from the SDK 57 notes) was not found by search; claims rest on the two changelogs and the templates.
- The web summaries quote short passages only; full changelog text was not reproduced by the fetch tool.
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
