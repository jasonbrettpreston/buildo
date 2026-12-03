---
id: TASK-467
title: 'McApp: Expo upgrade so the phone app builds on current Xcode with no hand fix'
status: BUILT
assignee:
  - '@lane-BL-MCAPP467'
created_date: '2026-11-25T19:41:00Z'
updated_date: '2026-12-03T21:19:00Z'
labels:
  - McApp
  - LANE-PHONE
milestone: m-2
dependencies: []
references:
  - docs/reports/reviews/task-467/GROUNDER-PLAN.md
  - docs/reports/reviews/task-467/TRIAGE-PLAN.md
  - docs/reports/reviews/task-467/seat-integration-1.md
  - docs/reports/reviews/task-467/seat-reality-check-1.md
  - docs/reports/reviews/task-467/seat-regression-1.md
  - compliance:mobile-90 docs/specs/03-mobile/90_mobile_engineering_protocol.md
  - compliance:mobile-98 docs/specs/03-mobile/98_mobile_testing_protocol.md
  - compliance:mobile-99 docs/specs/03-mobile/99_mobile_state_architecture.md
  - compliance:surface-136 docs/specs/02-web-admin/136_mcfrontend_handbook.md
  - compliance:eng-all docs/specs/00_engineering_standards.md
  - compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
  - >-
    compliance:inc-1-2 backlog/docs/increments/doc-3 -
    Increment-1-2-requirements.md
  - >-
    compliance:ms-1-2 backlog/milestones/m-2 -
    increment-1·c-launch-shared-parts-[1-2].md
  - docs/reports/lanes/2026-11-29/BL-MCAPP467/REPORT.md
  - docs/reports/lanes/2026-11-29/BL-MCAPP467/GROUNDER.md
  - docs/reports/lanes/2026-11-29/BL-MCAPP467/TRIAGE.md
type: build
ordinal: 161210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Opened by the operator's ruling RR-0499 item 10 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2598, verbatim '10. upgrade'). Phone-walk finding 10 (2026-11-25): on Xcode 27 the app needed a local hand patch (the scene set-up) to run on the operator's phone; the patch is on one Mac only and not in the project. Any TestFlight or store build would hit the same failure. Upgrade Expo to the version that builds on current Xcode and remove the need for the hand patch. Timing not ruled: needed before the first TestFlight or store build. Planned: PLAN-467-v2 (the Implementation Plan below), grounded in round 1. The Files line is the last line of this description and the same line stands in the plan.
Files: scripts/analysis/bylaw-validation/coa-expected/prereg-MF-101-1.json, docs/reports/panels/MF-101.json, .cursor/MCFRONTEND-QUEUE.md, mobile/package.json, mobile/package-lock.json, mobile/app.json, mobile/babel.config.js, mobile/metro.config.js, mobile/tsconfig.json, mobile/nativewind-env.d.ts, mobile/App.tsx, mobile/index.ts, mobile/scripts/safe-start.mjs, mobile/app/, mobile/src/, mobile/__tests__/, mobile/__mocks__/, .github/workflows/mobile-ci.yml, docs/specs/03-mobile/90_mobile_engineering_protocol.md, docs/specs/03-mobile/98_mobile_testing_protocol.md, docs/specs/00-architecture/00_system_map.md, docs/reports/generated/rule-lists-by-kind.md, src/tests/surfaces/nav-tab-switch.logic.test.ts
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 The phone app builds and runs on the operator's phone from the project with no local patch
- [x] #2 Phone typecheck, phone tests and Mobile CI pass on the upgraded version
- [x] #3 The phone typecheck passes with and without the generated route types (RR-0561)
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [x] #1 The rule the task rests on is quoted with file:line in the task, or the task is a card for the missing rule — "Quote the rule first" (.cursor/MCBYLAWS-QUEUE.md:107)
- [x] #2 The tests were written first and proven red, then green — "Every lock is proven in BOTH directions" (docs/specs/00-architecture/08_agents.md:462)
- [x] #3 The work is committed through the real hooks, none bypassed — "Red tests first, then the code, through the real hooks." (docs/specs/00-architecture/08_agents.md:490)
- [x] #4 The named test is green before the task is called done — "Never declare a task done until" (CLAUDE.md:32)
- [x] #5 Any operator ruling the task needed is recorded verbatim as a dated note or a decision-log row — "A ruling enters a row as a verbatim dated note." (docs/specs/00-architecture/137_mcqueue.md:109)
- [ ] #6 The task file and its queue row are updated in the same commit as the work — "The status line changes in the same commit as the work." (docs/specs/00-architecture/137_mcqueue.md:84)
- [x] #7 DONE carries its evidence (commit sha, test, hook result) — "The work landed and the evidence exists" (docs/specs/00-architecture/137_mcqueue.md:63)
- [x] #8 Nothing was added that the card or ruling did not name — "no change adds a tool, field or rule its card or ruling did not name" (docs/specs/01-pipeline/124a_step_standard_policy_appendix.md:988)
- [x] #9 The principles the task serves are named — "Each task names the ones it serves." (.cursor/MCBYLAWS-QUEUE.md:104)
- [x] #10 The close-out reply ends with one STATUS line and at most one question — "Every reply ends with one line" (docs/specs/00-architecture/08_agents.md:505)
<!-- DOD:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
PLAN-467-v2 (planner Cairn-Plan-467b, 2026-11-28)

Task-467, McApp card 4 of 4: Expo upgrade to SDK 58. Revision of PLAN-467-v1. Read-only. Nothing written, built, installed or run. Replaces v1 on the card word for word.

## Changed from v1

- The three operator answers are folded in (RR-0544, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2809, verbatim "Card 4 1a 2 yes 3 a"). No options are left open for target, added package or Android.
- The Files line now carries the two first-commit paths and passes the shape the checker reads. I could not run the checker on the new line, because it reads the card and I write no files. The stops come from two regular expressions; both new paths match them.
- **Queue row: ruled in round 1 by the grounder: a row of its own, MF-101 (not MF-49).** The planner's pick of MF-49 was a choice and not a found fact; the rule and the id steps are under "MF row".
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

Round 1 (separate grounder Cairn-Ground-P467, 2026-11-28): the design stands; the confirmed findings are folded below as text and one new Files line (22 entries). Headline: aligning packages on SDK 54 cannot fix this. Only SDK 58 has the fix by default, and it is a four-version jump with code changes. There were two hand fixes on 2026-11-25, not one. Target, as ruled: SDK 58, iPhone proof only, one added dev package.

## 1. Rules quoted

- Ruling: "10. upgrade" (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2598, RR-0499).
- Ruling: "Card 4 1a 2 yes 3 a" (same file :2809, RR-0544). Read there as: "1 a: SDK 58. 2 yes: add @react-native/jest-preset. 3 a: iPhone proof only." The same ruling's "Put to him" line records the options as put (MORNING-DECISIONS.md:2813): "Card 4 (task-467) 1 a: SDK 58. 2 yes: add @react-native/jest-preset. 3 a: iPhone proof only." Android is out by "3 a": the Android emulator boot of Spec 98 section 2.2 is not part of this card's proof.
- Finding: "10. App on Expo SDK 54 does not launch when built with Xcode 27 (scene lifecycle); local patch only." (~/Buildo-scratch/lanes-20261125/PHONE-WALK-FINDINGS-20261125.md:15).
- Stack: "**Framework:** Expo SDK (React Native) utilizing Expo Router." and "**Core Native UI:** `react-native-reanimated` v3 and `react-native-gesture-handler`" (docs/specs/03-mobile/90_mobile_engineering_protocol.md:36-37). No spec names an SDK number.
- Minimum OS: "Minimum OS requirements: iOS 16+ / Android 10+" (90_mobile_engineering_protocol.md:12). SDK 58 needs iOS 16.4.
- Dev build: "Native dev build required (Spec 98); Expo Go is not supported." (90_mobile_engineering_protocol.md:46).
- Vendored code: "The CLI output is generated and never edited" (90_mobile_engineering_protocol.md, dated note 2026-11-09 under section 6).
- New library: "a new library, component kind or binding is an operator ruling first" (docs/specs/02-web-admin/136_mcfrontend_handbook.md:124, fe.31). Met for the one added package by RR-0544 "2 yes".
- Queue row: "No McFrontend work starts without its row in `.cursor/MCFRONTEND-QUEUE.md`" and "Wider scope than the row is a new row, not a longer brief" (docs/specs/02-web-admin/126_maxbld_surface_standard.md:72). And "One task, one row, in one home." (docs/specs/00-architecture/137_mcqueue.md:95). The Expo upgrade is wider than MF-49's row (McApp card 1, the front door), and cards 2 and 3 each have their own row (MF-52, MF-51), so this card takes a row of its own, MF-101 (section "MF row").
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
- Re-fetched 2026-11-28 (curl, HTTP 200, raw page text read; the SDK 55, 56, 57 and 58 posts are dated FEB 25, MAY 21, JUN 30 and OCT 15, 2026). https://expo.dev/changelog/sdk-58: "iOS 27 requires the UIKit scene-based life cycle and makes iPhone apps resizable, and apps built with the iOS 27 SDK get both automatically. Expo apps use the scene-based life cycle so they launch correctly on iOS 27"; "the iOS 27 SDK requires the UIScene life cycle, so npx expo prebuild now generates SceneDelegate.swift and a UIApplicationSceneManifest entry in Info.plist"; "If you use Continuous Native Generation: Delete the android and ios directories if you generated them for a previous SDK version". https://expo.dev/changelog/sdk-57: "SDK 58 uses the scene-based life cycle by default. On SDK 57, expo@57.0.23 adds opt-in scene support, enabled with the ios.enableSceneSupport property of expo-build-properties." SDK 54 has no fix. The "no local patch" result stays unproven until the fresh simulator launch and the device install. Measured the same day: the registry copy of expo@58.1.0 ships template.tgz with package/ios/HelloWorld/SceneDelegate.swift and an Info.plist that holds UIApplicationSceneManifest; the installed expo 54.0.34 template.tgz holds AppDelegate.swift and no SceneDelegate.swift.
- The claim that expo-modules-autolinking 57.0.5 fixes the nine deployment-target errors is on none of the four changelog pages (searched 2026-11-28); it stays UNVERIFIED as a reason and no test rests on it. expo@58.1.0 depends on expo-modules-autolinking ~58.1.0 (registry), so a version assertion on it would be true by construction. The installed version is 3.0.25 (re-measured). The proof is the fresh build in section 7.
- Re-fetched today (registry.npmjs.org): expo `latest` 58.1.0, `sdk-57` 57.0.34, `sdk-54` 54.0.38.
- SDK 58 = React Native 0.88, React 19.3.0 (registry). Node, re-fetched 2026-11-28: the SDK 58 changelog says "Expo tooling now requires Node.js 22.13 or newer on the 22 line, 24.3 or newer on the 24 line, or Node.js 26 and later. Odd-numbered releases such as 23 and 25 are not supported"; the registry agrees (expo@58.1.0 engines ^22.13.0 || ^24.3.0 || ^26.0.0 || >=27.0.0; react-native@0.88.1 engines ^22.13.0 || ^24.3.0 || >=26.0.0), while react-native 0.83.10, 0.85.3 and 0.86.3 (the hops 55 to 57) still accept Node 20.19.4 or newer. Xcode 26.4 and iOS 16.4 are the SDK 56 changelog's: "Minimum Xcode bumped to 26.4. Minimum iOS / tvOS bumped to 16.4"; the same post lists the dropped devices (iPhone 7/7+, iPhone 6s/6s+, iPhone SE 1st gen, iPad mini 4, iPad Air 2). Node on this Mac is v24.22.0, inside every range, so every local per-hop run uses it. Mobile CI stays on Node 20 until commit 6 and moves to '22' there (it resolves to a 22.13 or newer release).
- Carried from v1: Expo recommends upgrading one SDK at a time.
- Hop pins (bundledNativeModules.json of expo 55.0.32, 56.0.24, 57.0.34 and 58.1.0, read 2026-11-28; the hop commits are expected to carry these values and a reviewer must not read them as errors). react-native 0.83.10, 0.85.3, 0.86.3, 0.88.1; react 19.2.0, 19.2.3, 19.2.3, 19.3.0; react-native-reanimated 4.2.1, 4.3.1, 4.5.1, 4.7.1; react-native-worklets 0.7.4 (a step down from 0.8.1), 0.8.3, 0.10.1, 0.13.0; react-native-gesture-handler ~2.30.0, ~2.31.1, ~2.32.0, ~3.3.0; expo-router ~55.0.18, ~56.2.22, ~57.0.32, ~58.0.33; @sentry/react-native ~7.11.0 at hops 55 to 57 and ~8.28.1 only at hop 58; @react-native-community/netinfo 11.5.2, then 12.0.1 from hop 56; @shopify/flash-list 2.0.2 at hops 55 to 57 (below today's ^2.3.1), ~2.3.2 at hop 58. The SDK 56 changelog, known regressions: "importing react-native-worklets or react-native-reanimated can increase your app's memory usage drastically, due to a known bug in Hermes v1 that shipped with React Native 0.85"; it is resolved in SDK 57. So no native build is made at hop 56: only typecheck and tests run between hops.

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
- mobile/babel.config.js adds `react-native-reanimated/plugin` by hand outside tests, and also passes `reanimated: !isTest` to babel-preset-expo, so outside tests the plugin is already registered twice; that works on SDK 54 (reanimated 4.1.7 and worklets 0.8.1 installed). Its history (3d5dfadd1, 2026-04-22): `reanimated: false` in tests because react-native-worklets is not available in the Node test environment. No changelog line says either way for SDK 58. mobile/metro.config.js:13-16 sets `resolver.extraNodeModules['react-native-reanimated']` to the JS shim. Measured: in the installed metro-resolver 0.83.3, resolve.js:159-181 tries the folders under node_modules first and appends the extraNodeModules path after them (`.concat(extraPaths)`), so it is a fallback: while react-native-reanimated is installed the shim is never reached, the device bundle uses the real reanimated, and the walk exercises real reanimated 4.7.1. The seats' claim that the shim is unconditional was wrong.
- The installed expo package carries `bundledNativeModules.json` and `template.tgz` (measured on 54.0.34).
- Simulator runtime iOS 27.2 is installed on this Mac (carried from v1).

Breaking changes that touch this app (SDK 55 to 58; changelog text carried from v1)
- SDK 55: `newArchEnabled` and `edgeToEdgeEnabled` leave app.json; expo-blur needs a `BlurTargetView` wrapper. `BlurView` is used at mobile/src/components/paywall/BlurredFeedPlaceholder.tsx:14 and :46.
- SDK 56: expo-router no longer depends on react-navigation. Hits mobile/app/(app)/_layout.tsx:27 (`BottomTabBar` and `BottomTabBarProps` from `@react-navigation/bottom-tabs`, used at :66, :88, :234) and the mock at mobile/__tests__/maxbldAppGate.behaviour.test.tsx:50. That test mounts the layout at :66. It is the only test that mounts a module this card edits.
- SDK 56 also makes `expo/fetch` the global fetch and ships TypeScript 6.0.3.
- SDK 58: strict TypeScript API; `InteractionManager` and the `Touchable` root export removed. The app uses `TouchableOpacity` (mobile/app/_layout.tsx:8, :291-333), not `Touchable`. No `InteractionManager` and no `react-native/Libraries` import in app code (grep on the card 3 branch).
- Notifications: the handler returns false for every field (mobile/app/_layout.tsx:59-72; the old `shouldShowAlert` key is at :68 on the card 3 tip). Measured 2026-11-28 on expo-notifications@58.1.10: build/Notifications.types.d.ts:663-667 still declares `shouldShowAlert?: boolean` (deprecated: "instead, specify `shouldShowBanner` and / or `shouldShowList`") and requires `shouldShowBanner` and `shouldShowList`, so the handler still typechecks and removing the old key is not forced. The plugin option `iosDisplayInForeground` is read by no file under plugin/build in 0.32.17 (installed) or in 58.1.10: it is already inert. The behaviour change to watch: the SDK 58 changelog says "foreground notifications are now shown by default unless your setNotificationHandler says otherwise". This handler says otherwise (all five fields false); that is the intent written at mobile/app/_layout.tsx:60-66 and restored by commit 11eb10ac6 after skipLibCheck hid a missing field. No test file names setNotificationHandler today. T3 (section 4) locks it and walk step 5 checks it on the phone.
- react-native-gesture-handler 3.3.0 has no root `Swipeable` export (re-checked 2026-11-28: no "swipe" in lib/typescript/index.d.ts of the published package). It ships a `ReanimatedSwipeable` folder (lib/typescript/components/ReanimatedSwipeable/ReanimatedSwipeable.d.ts and its props file), so FlightCard moves to `ReanimatedSwipeable`; its props are not yet read. Used at mobile/src/components/feed/FlightCard.tsx:10, :52, :119-210. FlightCard belongs to the lead app and no test mounts it today (grep of mobile/__tests__ finds one name mention, in flightBoardSeenStore.test.ts), so T4 (section 4) is added.
- jest-expo 58.0.16 has a required peer `@react-native/jest-preset` "^0.88.1" (re-fetched today). It is not installed now.

## 3. The change, in build order

Step 0, lane set-up (before any commit). Cut the lane only after card 3 is on the board: `git merge-base --is-ancestor wf2/mcapp269 wf2/board` must succeed (today it does not). Remove the lane's `mobile/node_modules` link (the link only), check `test ! -L mobile/node_modules` and `test ! -e mobile/node_modules`, and install into a real folder in the lane; never install through the link (a surviving link would write into the shared ~/Buildo/mobile/node_modules). Claim the ids before the cut, because the Files line holds the row number: `mkdir ~/Buildo-scratch/ids/MF-101` (the next free id after MF-100, which task-474 owns; if MF-101 is taken by then, the two paths on the Files line change and the plan is grounded again) and the prereg round at build.
Green baseline before commit 1, and no hop starts on a red base. (a) In the lane: `npm ci --legacy-peer-deps`, then `npm run typecheck` and `npm run test:ci` in mobile; record the suite and test counts (70 suites / 1121 tests is the orchestrator's figure and was never run) and the coverage figure under docs/reports/reviews/task-467/. (b) A Mobile CI run on the lane base. `gh workflow run mobile-ci.yml --ref <branch>` needs the ref to exist on the remote (gh help: "-r, --ref string  Branch or tag name which contains the version of the workflow file you'd like to run"), so it cannot run on an unpushed lane. The last green run is 45878120649 (2026-11-26, workflow_dispatch, wf1/mb-rulings, af9924543): that commit is an ancestor of the board and of card 3, but it is older than card 2's phone commits (6fce4c969, db386cf44) and than card 3, so it covers neither. The remote holds origin/wf1/mb-rulings at 67089ff4b (card 2 yes, card 3 no). So the orchestrator can dispatch `gh workflow run mobile-ci.yml --ref wf1/mb-rulings` now for the card 2 tip; for the lane base (the board with card 3 folded in) the operator pushes it (the push runs the station) and the orchestrator then dispatches on that pushed ref. The run id of each is recorded. If a base run is red, its red tests are listed as pre-existing and are not this card's. The workflow's push trigger is main only, so a push of a lane or board ref starts no run by itself.

Commit 1, alone and first: scripts/analysis/bylaw-validation/coa-expected/prereg-MF-101-1.json, docs/reports/panels/MF-101.json (a new file; MF-49's record is not touched, so card 1's evidence is kept) and the new row MF-101 in .cursor/MCFRONTEND-QUEUE.md (a heading in the form of MF-49 and MF-52, "McApp card 4, the Expo upgrade to SDK 58 so the phone app builds on current Xcode with no hand fix", a status line with an expiry, a dated note per Spec 137 rule 10 holding RR-0499 item 10, RR-0501 and RR-0544 verbatim, and the "Next free id" line moved to the id the ledger then gives). The prereg carries RULED register rows only and the totals of the newest prereg at build, as prereg-MF-49-1.json does ("committed alone and first"); it is the only bylaw-validation path in that commit (panel.mjs: a bootstrap commit has one such path, a prereg). No by-law move.

Commit 2 (red): the four tests in section 4 (T1 to T4), with red evidence under docs/reports/reviews/task-467/ (T1 and T2 red on the lane base; T3 and T4 green on it and red under their plants), and the output of the phone typecheck run with the generated route types present, red with the typed-route errors that commit 2a fixes (RR-0561). Same commit:
- A dated note in Spec 90 section 4, quoting RR-0544 verbatim: SDK 58, React Native 0.88, react-native-reanimated 4.7.1 with react-native-worklets 0.13.0 (the stack line at :37 says "v3", and the phone has run reanimated 4 since the Phase 0 commit 96e3d8cf5, 2026-04-22; the note records the measured version and leaves :37 as it is), the minimum OS iOS 16.4 (the SDK 56 changelog; the line at :12 says "iOS 16+" and the note says it is amended by this one), and "the app builds from the project with no edit under mobile/ios". The note also says which hand state remains: only the ignored credentials (GoogleService-Info.plist and the phone's public env values), copied from the main tree's mobile folder for the proof.
- A dated note in Spec 98: the fresh-build proof and the Node floor in section 5, worded as the SDK 58 changelog words it ("22.13 or newer on the 22 line, 24.3 or newer on the 24 line, or Node.js 26 and later"; odd majors are not supported). The note must not contain the words `npm run lint` (src/tests/hooks-composition.infra.test.ts:613 pins that section).
- Regenerate docs/reports/generated/rule-lists-by-kind.md. It records the byte size of Specs 90 and 98 (lines 41-42 there) and the pre-commit hook checks it.
- Regenerate docs/specs/00-architecture/00_system_map.md only if the hook's map test fails. Write the notes without `src/` paths so it should not.

Commit 2a (typed routes, ruled by the operator as RR-0561: "typed-royte fix approved"; the phone typecheck errors of the typed routes are fixed inside this card). Cause: mobile/app.json has experiments.typedRoutes true and mobile/tsconfig.json includes .expo/types and expo-env.d.ts, which Expo writes when the dev server starts (node_modules/@expo/cli/build/src/start/server/type-generation/startTypescriptTypeGeneration.js) and git ignores (mobile/.gitignore:7 and :10). A fresh worktree has neither file, so its typecheck passes; a worktree where the dev server ran fails with TS2345 ("Argument of type 'string' is not assignable to parameter of type 'RelativePathString | ExternalPathString | ...'") on every router call given a plain string. The push run a99a48fa6 logged 10 (~/Buildo-scratch/push-station/runs/a99a48fa6-20261128-211111/mobile-typecheck.log). Read again on the board head 92fab6e9d with the generated types present (tsc --noEmit, 2026-11-29) there are 8: card 3 rewrote mobile/app/(app)/parcel-tool/tracked.tsx, so its two logged sites (:61 and :99) are gone. The 8 call sites, all under mobile/app/ and mobile/src/ (already on the Files line, so the Files line does not change): mobile/app/(app)/parcel-tool/_layout.tsx:48, mobile/app/(app)/parcel-tool/disambiguate.tsx:38, mobile/app/(app)/parcel-tool/index.tsx:93, mobile/app/(app)/parcel-tool/semi-question.tsx:82, mobile/app/_layout.tsx:199, mobile/src/hooks/useParcelPageHooks.ts:22, mobile/src/hooks/useParcelPageHooks.ts:30 and mobile/src/hooks/useWallState.ts:28. Fix form, the one the repo already uses: the route string is cast with `as never` at the call, as mobile/app/(app)/parcel-tool/account.tsx:36 (`router.push(route as never)`), mobile/src/components/parcel/MaxbldAppGate.tsx:116, mobile/app/(app)/parcel-tool/tracked.tsx:39 and mobile/app/(app)/parcel-tool/delete-account.tsx:47 do. The repo has no Href import and no typed-route helper (grep of mobile/app and mobile/src, 2026-11-29), so no helper, type or component is added. A site the lane's own run finds beyond these 8 takes the same cast and is named in the commit message. Red first: in the lane, start the Expo dev server once in mobile (`npx expo start`, the start section 9 already uses; it writes mobile/.expo/types/router.d.ts and mobile/expo-env.d.ts) and stop it, then `npm run typecheck` must fail with the 8 TS2345 errors; the output is saved with the red evidence of commit 2. The generated files stay ignored and are never committed. After the casts the same typecheck is green with the generated files present, and green again after `rm -rf mobile/.expo/types mobile/expo-env.d.ts` (ignored files only), so it passes with and without the generated route types. UNVERIFIED: whether a command other than the dev server start (for example `npx expo prebuild`) also writes those two files; the lane uses the dev server start. The upgrade does not remove the cause: expo-router@58.0.33 build/typed-routes/types.d.ts:51-53 keeps the rule (Href is the generated union when the generated file declares `href`, and `string | HrefObject` otherwise) and @expo/cli@58.0.0 still ships build/src/start/server/type-generation/routes.js. UNVERIFIED: whether the SDK 58 generated file is as strict for a plain string as the SDK 54 one; so at each hop (commits 3 to 6) the typecheck is run with the generated types present, and a site it flags takes the same cast.

Commits 3 to 5, one per SDK hop, 55 then 56 then 57: `npx expo install expo@^NN.0.0 --fix` in mobile, lockfile regenerated with legacy peer deps, then `npm run typecheck` and `npm run test:ci` (the whole phone suite, section 4) on Node v24.22.0 before the next hop; the hop values are the hop pins of section 2. After commit 3 `node scripts/surfaces/emit-mobile-surfaces.mjs --check` is run again (card 3 changed the phone goldens' sources). If a hop fails before its commit (`expo install`, the lockfile, typecheck) nothing is committed: restore the touched files with `git restore --source=HEAD --staged --worktree -- mobile/package.json mobile/package-lock.json mobile/app.json` plus the code files the hop edited, check that `git status --porcelain` is empty, and reinstall from the last good lockfile (`npm ci --legacy-peer-deps`) before the next try. Code fixes ride with their hop:
- Hop 55: app.json drops `newArchEnabled` and `android.edgeToEdgeEnabled`. BlurredFeedPlaceholder gets `BlurTargetView` if typecheck or the docs demand it. The SDK 55 changelog calls that change non-breaking for the platforms already supported ("you can keep your current implementation as the introduced changes are non-breaking"), so on the iPhone the edit stays conditional.
- Hop 56: run the router codemod. The `BottomTabBar` import moves off `@react-navigation/bottom-tabs`; that package is removed. The mock at maxbldAppGate.behaviour.test.tsx:50 moves to the new import path in the same commit. Measured 2026-11-28: expo-router@58.0.33 ships build/react-navigation/bottom-tabs/views/BottomTabBar.d.ts, but its exports map has only ./react-navigation (which re-exports native and elements), so no public import path for BottomTabBar is proven; the codemod (npx expo-codemod sdk-56-expo-router-react-navigation-replace, SDK 56 changelog) decides at hop 56. If it leaves no public path the lane stops and reports: it does not hand-build a tab bar (fe.46) and does not keep the package. The Spec 126 section 11b.3 row of the tab shell and section 11b.7 are read first (fe.53); the edit moves an import. This is a two-product edit (fe.49, 126:147): the shell and FlightCard serve the lead app too, so the review panel is sized for both and walk step 5 covers the lead app.
- Hop 57: no code change expected.

Commit 6, hop 58:
- Packages to the table below; add `@react-native/jest-preset` (the one added package, RR-0544 "2 yes"); babel-preset-expo from ^55.0.18 (already a caret 55 preset on the SDK 54 tip) to ~58.0.27, reported as a move; the four direct dependencies the plan had not listed stay where they are (section 3, must not move). Then `npm ci --legacy-peer-deps` on a clean mobile install must exit zero on the lockfile `expo install --fix` wrote, as the CI job runs exactly that; if it is rejected the lane stops and reports. The test config is not touched unless a named test fails: `npx jest --listTests` before and after hop 58 must list the same files plus T1 to T4, and `transformIgnorePatterns` and the `^expo/src/winter(.*)$` mapping stay unchanged; if one must change, the library and the failing file are named in the commit message. Then the root-side tools that read mobile/tsconfig.json (which extends expo/tsconfig.base) are run with the upgraded mobile/node_modules: the three golden captures of scripts/analysis/proof-slices.json:5-7 (`node_modules/.bin/tsx --tsconfig mobile/tsconfig.json scripts/surfaces/search-golden-capture.ts --check`, and the lotmap and semi-question ones) and src/tests/admin-lead-schemas.contract.test.ts; the lane stops if one needs a file outside the Files line (proof-slices.json is read, not edited). They run on the root's react (^19.2.0 in the root package.json) while the phone suite runs 19.3.0; both results are recorded. At this hop the lane also re-reads the installed metro-resolver's lookup order (section 2) and settles the babel plugin question (section 9).
- `Swipeable` in FlightCard moves to `ReanimatedSwipeable` (section 2); T4 goes green.
- Strict TypeScript fixes. `shouldShowAlert` stays unless typecheck refuses it (section 2: the 58.1.10 type still declares it), and T3 stays green. The explicit reanimated plugin stays unless the build reports a duplicate; if it is dropped, `reanimated: !isTest` stays in the preset options. A fix that touches app.json keeps the T2 keys (the location permission text and the Sentry plugin entry).
- mobile-ci.yml Node '20' to '22' in all three jobs (in commit 6 only: hops 55 to 57 accept Node 20, section 2).
- safe-start.mjs Node floor to 22 with SDK 58 in its message.
- The tests from commit 2 go green.

Commit 7, close, made only after (a) the Mobile CI run on the pushed lane ref is green and (b) the simulator launch of the fresh build works and walk step 3 has passed: the MF-101 row's status line changes (Spec 137 rule 3) and the row gets a dated note (task-467, the evidence) in the same commit as the task file; acceptance 1 is ticked only after the operator's device walk. The panel record gets its output. Before Green Light the lane writes and reports the 5 to 10 item self-skeptical checklist with PASS or FAIL per item (docs/specs/00_engineering_standards.md, Pre-Review Self-Checklist). The close note says three things plainly: Android is unverified (RR-0544 "3 a"; the app.json drops are the SDK 55 template's), the TestFlight and store build is unproven here (going-live cards 287, 16, 15), and the credentials copied for the proof are the only hand step left.

Then the native proof (sections 5 and 7), the reviews, the push of the lane ref through the station (the operator's push), and the Mobile CI run started by the orchestrator on that pushed ref: `gh workflow run mobile-ci.yml --ref <pushed lane ref>`. The ref must exist on the remote, so the run follows the push and precedes the fold into the board. One dispatch per tip: `gh run list --workflow mobile-ci.yml --commit <sha>` must show one run and its id is recorded (two runs on one tip make the pass ambiguous). The workflow's push trigger is main only, so the push itself starts no run.

Package moves, final values (expo@58.1.0 bundledNativeModules.json, re-fetched today, unless said)
- expo ~54.0.33 to ~58.1.0
- react 19.1.0 to 19.3.0; react-native 0.81.5 to 0.88.1
- expo-apple-authentication to ~58.0.3; expo-blur to ~58.0.6; expo-crypto to ~58.0.9; expo-font to ~58.0.12; expo-haptics to ~58.0.8; expo-image to ~58.0.19; expo-linking to ~58.0.17; expo-location to ~58.0.23; expo-notifications to ~58.1.10; expo-router to ~58.0.33; expo-sharing to ~58.0.24; expo-status-bar to ~58.0.5; expo-web-browser to ~58.1.0
- react-native-gesture-handler ~2.28.0 to ~3.3.0; react-native-reanimated ~4.1.1 to 4.7.1; react-native-worklets ~0.8.1 to 0.13.0; react-native-screens to ~4.30.1; react-native-safe-area-context to ~5.11.1; react-native-svg to 15.16.0; react-native-maps 1.20.1 to 1.29.11; @react-native-community/slider to 5.2.1; @react-native-community/netinfo 11.4.1 to 12.0.1; @shopify/flash-list to ~2.3.2; @sentry/react-native ~7.2.0 to ~8.28.1
- dev: jest-expo ~54.0.0 to ~58.0.16; react-test-renderer 19.1.0 to 19.3.0 (must equal react). babel-preset-expo is ^55.0.18 on the SDK 54 tip and moves to ~58.0.27 (expo@58.1.0 depends on it; a caret does not move by itself at hops 55 and 56 unless expo install --fix rewrites it); @types/react ~19.3.0 and typescript ~6.0.3 are real registry versions (npm view, 2026-11-28).
- ADDED (dev): @react-native/jest-preset ^0.88.1. Ruled yes (RR-0544).
- REMOVED: @react-navigation/bottom-tabs ^7.15.11.
- Must NOT move (not in Expo's table; move only if the build proves it must, and report it): @react-native-async-storage/async-storage (table says 2.2.0, already met), @gorhom/bottom-sheet, nativewind, tailwindcss, react-native-mmkv, react-native-nitro-modules, @react-native-google-signin/google-signin 13.3.1, lucide-react-native, posthog-react-native, input-otp-native, @rn-primitives/slot, @testing-library/react-native 13.3.3, jest ^30.3.0, @types/jest, supabase, tanstack (the query packages and @tanstack/query-sync-storage-persister), zustand, zod, react-hook-form, @hookform/resolvers, fast-deep-equal, react-native-url-polyfill, cva, clsx, tailwind-merge. Four of these (@hookform/resolvers, fast-deep-equal, react-native-url-polyfill and @tanstack/query-sync-storage-persister) were on no list of the plan; they are direct dependencies on the card 3 tip (git show wf2/mcapp269:mobile/package.json), and T1 now fails on any direct dependency that is in neither the table nor this list.
- Also untouched: root package.json and root lockfile; files under mobile/src/vendor and mobile/src/generated (never hand edited; mobile/src/vendor/rnr is a protected path).
- `expo-build-properties` is not added on the SDK 58 path.

## 4. Tests first

Red on the lane base, green after hop 58. Both are node-only phone tests with a SPEC LINK to Spec 90 section 4.
- T1 mobile/__tests__/expoSdkPins.test.ts: reads mobile/package.json and the installed `expo/bundledNativeModules.json`. Asserts expo major is 58; every direct dependency the table lists satisfies the table's range; react-test-renderer equals react; `@react-navigation/bottom-tabs` is absent; `@react-native/jest-preset` is present; mobile/package-lock.json's resolved versions of expo, react-native and react equal package.json's, not only expo's. Round 1 adds: every direct dependency and dev dependency of mobile/package.json is either in the table or in the test's own must-not-move list (section 3), so T1 now fails on any direct dependency in neither the table nor this list, by name (it would have found the four the plan missed); babel-preset-expo equals expo's own dependency range (~58.0.27); expo.install.exclude, if present, names only typescript (the one package the card may hold back, section 9; typescript is not in the table). The test reads the installed expo, so at a hop and at the fold it needs a real install (section 5). Red today. A plant (one wrong pin, made in memory on a copy of the package.json text) must turn it red again.
- T2 mobile/__tests__/nativeProjectConfig.test.ts: asserts app.json has no `newArchEnabled` and no `edgeToEdgeEnabled`; mobile-ci.yml (read with path.resolve(__dirname, '../../.github/workflows/mobile-ci.yml'), because jest's rootDir is mobile/) sets a node-version of 22 (22.13 or newer on the 22 line) or an even major of 24 or more in every job, so '23' and '25' fail as the SDK 58 engines refuse odd majors; and, unconditionally, the installed expo/template.tgz lists a `SceneDelegate.swift` entry (read in memory with zlib and a scan of the 512-byte tar headers; no package is added; the test fails, never skips, if the archive is absent). Measured 2026-11-28: expo@58.1.0 ships template.tgz with package/ios/HelloWorld/SceneDelegate.swift and the installed 54.0.34 archive has none, so it is red today for a real reason. The old assertion on the installed expo-modules-autolinking version is dropped (true by construction on 58). It also keeps what the app.json edits could drop: the `expo.ios.infoPlist.NSLocationWhenInUseUsageDescription` key (Spec 90:77) and the @sentry/react-native plugin entry (Spec 90:92; the entry resolves through the package's app.plugin.js in 7.x and in 8.28.1). It writes nothing. Red today. A plant (one `newArchEnabled` put back into an in-memory copy of app.json) must turn it red again.
- The existing 70 phone test files are the regression lock: 70 suites / 1121 tests on the card 3 branch. Round 1 adds two more tests to the red-tests commit. T3 mobile/__tests__/notificationHandler.behaviour.test.tsx: imports mobile/app/_layout.tsx with expo-notifications mocked so that the argument of setNotificationHandler is captured, calls its handleNotification and asserts shouldShowBanner, shouldShowList, shouldPlaySound and shouldSetBadge are all false (the intent of mobile/app/_layout.tsx:60-66); the mocks it needs live in the test file, and if the root layout cannot be imported without editing a source file outside the Files line the lane stops and reports (the existing tests only read this file as text: offline.test.ts:273-287). Green on the lane base, red under a plant (one key true). T4 mobile/__tests__/flightCardSwipe.ui.test.tsx (the repo's ui layer, SPEC LINK Spec 90 section 4): renders FlightCard at a 375 px width with its swipe wrapper and asserts its content renders and its swipe action's onPress fires; green on the lane base with Swipeable, red at hop 58 until FlightCard moves to ReanimatedSwipeable, green after. With T1 to T4 the green target is 74 suites, with no existing test removed or skipped; the lane records the real count. offline.test.ts:273-287 (the persister filter that keeps the user profile out of storage) and apiClient.test.ts:253 (the 401 refresh and retry, Spec 99 B6) are in the 70 and are the locks for the two things the fetch and Sentry moves could touch.
- At each hop run `npm run typecheck` and `npm run test:ci` in mobile: the whole phone suite (it is `jest --coverage --ci`; the push station runs the same script as its mobile-tests step, .husky/pre-push-checks.sh:13; `npm test` is `jest --watchAll` and never exits, so it is not used), on this Mac's Node v24.22.0. The coverage figure it prints is recorded at the base and after hop 58; no threshold is added (the jest block has none, so Spec 90's 80% line is not enforced today and is not this card's). Mobile CI runs on the pushed lane ref as in section 3, once per tip.
- The 9 golden tests are locks. They compare binding props trees, so a package move alone should not shift them.
- A dependency upgrade has no deeper unit red. The real proof is the native build in section 7.

## 5. Failure paths and back-out

- Each hop is one commit. A failed hop that was committed is undone by a new revert commit in the lane (reverts are new commits; no reset, no amend); a failed hop that was not committed is restored as in section 3; in both cases the lane's real node_modules is reinstalled from the last good lockfile and the exit code of `npm ci --legacy-peer-deps` is recorded.
- Land whole or not at all. Hops 55 to 57 are intermediate and are never shipped: SDK 57 has the scene fix only as an opt-in through expo-build-properties, which the card does not add, and SDK 54 has none, so a lane that stops at 55, 56 or 57 does not fix Xcode 27. A partial landing is not accepted. If a hop fails and no forward fix is found, the lane stops at the last good commit, pushes nothing and reports to the orchestrator, and the SDK 54 board stays as it is.
- Stop and report, do not push on, if any of these happens:
  - a golden test moves (regenerating goldens is not on this card);
  - a file under mobile/src/vendor or mobile/src/generated would need an edit;
  - a must-not-move package has to move;
  - a second added package is needed;
  - typecheck needs a blanket opt-out of the strict TypeScript API;
  - a file outside the Files line is needed (the foreseeable ones are named, not added: mobile/tailwind.config.js, mobile/global.css, mobile/components.json, mobile/eas.json, mobile/maestro/, mobile/theme.rnr.generated.js and mobile/scripts/check-spec99-matrix.mjs are read-only here, and mobile/nativewind-env.d.ts is on the line);
  - a package is removed other than @react-navigation/bottom-tabs;
  - `npm ci --legacy-peer-deps` rejects the lockfile;
  - expo-router 58 leaves no public path for BottomTabBar.
- A type fix inside mobile/src/components/surfaces/ is allowed by the line, but it is a `frontend` path. The gate then reads the MF-49 panel record and prereg from commit 1. Keep such a fix to types only and re-run that surface's golden test.
- Nothing reaches the board until hop 58 is green and the simulator launch works. Before that, back-out is deleting the lane.
- After landing, back-out is reverting the lane's commits and reinstalling both phone installs from the old lockfile.
- Landing hazard. Lanes link to ~/Buildo/mobile/node_modules, and the board worktree has its own real install. At the fold the orchestrator reinstalls both (`npm ci --legacy-peer-deps` in each `mobile`) before the station runs on the board tip. Until then phone typecheck and T1 fail there. The orchestrator owns this step: both `npm ci` exits are recorded and must be zero (one install hiding behind the other would show later as an unexplained phone-typecheck failure), and the expo version in each mobile/node_modules prints 58.1.0, before the push station runs. Any open lane based before the upgrade then fails phone typecheck at push until it takes the upgrade. Land when no other phone lane is open.
- The board worktree's hand-patched `mobile/ios` is an SDK 54 project and the only build recipe that has run on the operator's phone under Xcode 27. After landing it is stale. Before removing it the orchestrator copies AppDelegate.swift, Info.plist and project.pbxproj (not Pods or build) to ~/Buildo-scratch/lanes-20261128/ios-hand-patch-sdk54/, and the back-out after landing names that copy: reverting the lane's commits restores the packages but not the scene patch, so a revert alone leaves the SDK 54 app crashing at launch exactly as on 2026-11-25. The orchestrator then removes the folder before any build from the board; it is untracked, so no commit.

## 6. DB impact

None. No migration, no API route, no schema file is touched. The root install is untouched. One runtime note: SDK 56 makes `expo/fetch` the global fetch, so every phone request goes through new code. The walk covers sign-in and a search for that reason.

## 7. Operator steps and walk

Without the phone (lane or orchestrator, this Mac):
- Phone typecheck, phone tests, then Mobile CI by hand after the push.
- Fresh-build proof: a new worktree cut from the lane tip (it never held the old mobile/ios; `ls mobile/ios` must fail first), real install, copy in GoogleService-Info.plist (from the main tree's mobile folder) and the phone's public env values, `npx expo prebuild --platform ios --clean`, pod install, build for the iOS 27.2 simulator, launch, confirm it stays up. `git status` cannot prove "no local patch", because mobile/ios is ignored (mobile/.gitignore:45 `/ios`; `git check-ignore -v` names that rule). The proof is these commands, run in the fresh worktree, with their output saved under ~/Buildo-scratch/lanes-20261128/:
  1. right after prebuild: `ls mobile/ios/MaxBLD/SceneDelegate.swift` succeeds; `grep -c UIApplicationSceneManifest mobile/ios/MaxBLD/Info.plist` prints 1 or more; `grep -rn "LOCAL TEST PATCH" mobile/ios` prints nothing;
  2. `find mobile/ios -type f -not -path "*/Pods/*" -not -path "*/build/*" | sort | xargs shasum -a 256` saved as before.sha;
  3. pod install, the simulator build and the launch;
  4. the same command saved as after.sha, and `diff before.sha after.sha` prints nothing (a file Xcode rewrites by itself is named in the evidence, not hidden);
  5. `git status --porcelain` shows no tracked change (that line proves only that no tracked file moved).
- The prebuild, pod install and Xcode build are orchestrator steps, not lane commits (mobile/ios is ignored). The lane may run them for evidence.

With the phone (acceptance 1), operator, about 15 minutes of build then 10 minutes of walk. iPhone only, as ruled.
1. Phone plugged in and unlocked, with the current MaxBLD still installed on it.
2. Orchestrator builds the same fresh worktree for the device and installs it over the existing app, without deleting the app (same bundle id ca.maxbld.app). The fresh project carries no signing team (the board's project has one at mobile/ios/MaxBLD.xcodeproj/project.pbxproj:400, set by hand or by Xcode), so the orchestrator passes the operator's personal team as a build setting on the xcodebuild line (DEVELOPMENT_TEAM=<that id>, no file edited) and records it with the build log. Expect 10 to 15 minutes: that is the SDK 54 build time and the SDK 58 time is not measured, so a longer first build is normal.
3. He opens MaxBLD. It must start with no crash. This is the in-place update check, and in plain words what he does: the new build sits on top of his existing app, nothing was deleted; he opens it and looks at three things, whether he is still signed in, whether his recent searches are still listed and whether his filter choices are still set, and he tells the orchestrator what he saw. This is the only check of the stored data (the sign-in session in AsyncStorage and the MMKV stores), because TestFlight users update in place and the clean install below signs him out. If anything was lost it is reported before the walk goes on. Then he deletes the app, the orchestrator installs the same build clean, and he opens it again: it must start with no crash. The steps below run on that clean install.
4. He signs in (email, then Google, then Apple if he uses it), searches one address, opens a report, opens Tracked Lots (card 3), opens Account, signs out. Before signing out he also tries the states a happy path hides, because every request now goes through expo/fetch: a wrong password shows its message and the button works again; Google sign-in with the sheet cancelled leaves the sign-in screen, with no spinner and no sign-out loop; an empty search does nothing wrong; one double tap on search makes one request; Tracked Lots with nothing tracked shows its empty state; with airplane mode on, opening the app and searching shows the offline or empty state without a crash, and with it off again a refresh works (Spec 90:89 asks the same of the Maestro flows, which run in the phone test cards 286 and 73).
5. Lead app check, since it shares the project: sign in as a lead user, scroll the feed, swipe a flight card, open the map, see the tab bar hide and return. Then, with the app in the foreground, the orchestrator sends one test push: no OS banner appears (the SDK 58 default flipped to shown; the handler says otherwise), only the in-app toast. T3 locks the handler in code and this checks it on the phone. The swipe, the feed and the tab bar run on the real react-native-reanimated, not the shim (section 2).

## 8. Not done here, and where it goes

- Android build proof: ruled out of this card (RR-0544 "3 a"). Note for the going-live cards.
- The EAS Update job of Mobile CI is a recorded risk for the going-live cards 287, 16 and 15, not an operator question. It runs `eas update --branch production` only when `github.ref == 'refs/heads/main' && github.event_name == 'push'` (.github/workflows/mobile-ci.yml:67), so a push of wf1/mb-rulings, of a lane ref or of the board never starts it, and a dispatch never does (the file says so at :4-5). origin/main is at 31ab81f87 (2026-10-16), 2790 commits behind the board. app.json holds no runtimeVersion, no updates url and no EAS project id; the repository holds 9 Actions secrets and none is EXPO_TOKEN (gh api, 2026-11-28); eas.json's production channel and its placeholder values belong to a build that has never been made; runs 30159803476 (2026-07-25) and 35141642198 (2026-09-16) show the EAS Update job failed. So no installed or TestFlight build can receive an SDK 58 bundle from this card. Before the first push to main that touches mobile/**, the going-live card must set a runtimeVersion or switch the job off, because after that push the job would publish the SDK 58 bundle to the production branch.
- TestFlight and store builds, EAS credentials, the placeholder values in mobile/eas.json: going-live cards 287, 16, 15. mobile/eas.json is off the Files line for that reason.
- Maestro job in Mobile CI (never runs on dispatch): phone test runs cards 286, 73.
- The reanimated shim in metro.config.js stays. It is a fallback only (metro-resolver, section 2), so it is inert while reanimated is installed; its comments that name SDK 54 (mobile/metro.config.js:11, mobile/src/mocks/reanimated-shim.js:6) are left; removing the shim is its own card.
- Spec 90:37 and mobile/.cursorrules:28 say reanimated "v3". The dated note records the measured version; rewriting those lines is not this card.
- docs/specs/03-mobile/97_mobile_settings_notifications_offboarding.md:330 names `useBottomTabBarHeight()` from `@react-navigation/bottom-tabs`, the package this card removes. No code uses it. A note on Spec 97 is a follow-up.
- React Testing Library 14, new router features, Expo UI, SwiftPM: not named, not done. Measured 2026-11-28 on wf2/mcapp269 (git grep over mobile): no mobile file imports expo-router/testing-library or expo-router/react-navigation or uses renderRouter or withLayoutContext, so RNTL 13.3.3 stays and the SDK 58 router deprecations do not touch the app.

## 9. Risks and size

Size: large. Four SDK hops, about 30 package moves, one added, one removed, code edits in at least four files, the CI file, two tests, two spec notes, one queue note. Expect two to three lane days plus the walk (a GUESS: no measured source; the 10 to 15 minute build is from the SDK 54 logs).
- Highest risk: packages outside Expo's table on React Native 0.88 (nativewind 4.2, mmkv 4.3 with nitro 0.35, bottom-sheet 5.2 on gesture-handler 3, google-signin 13.3.1 under the scene life cycle). Only a native build tells.
- Sentry 7 to 8 is a major move. `Sentry.init` options at mobile/app/_layout.tsx:53 may need a rename. Seventeen test files mock `@sentry/react-native` by name; the mocks hold if the function names do. The persister filter that keeps the user profile out of storage is in the same file and is locked by offline.test.ts:273-287; if the Sentry edit touches that wiring the test turns red. An init that throws at start-up would stop the app rendering; the simulator launch and walk step 3 catch it, and no wrapper is added (nothing in the card names one, 124a:988).
- TypeScript 6 plus the strict API may surface many type errors. Fallback inside the card: hold typescript at ~5.9.2 with `expo.install.exclude`, and say so.
- Measured (section 2): `shouldShowAlert` is still in the 58.1.10 type (deprecated) and `iosDisplayInForeground` was already unread in 0.32.17; both stay unless typecheck or prebuild complains. The real risk is the SDK 58 default for foreground notifications, locked by T3 and checked at walk step 5.
- Unverified: whether babel-preset-expo 58 plus the explicit plugin registers twice (it already does on SDK 54 and works, section 2); settled by `npx expo start --clear` and the simulator launch.
- `ios.supportsTablet: true` with the scene life cycle: iPad windows behave differently. iPhone only is ruled, so it is a note.
- Google sign-in and deep links under the scene life cycle: URL callbacks arrive on the scene now. Walk step 4 covers it.
- The jest module mapping `^expo/src/winter(.*)$` (mobile/package.json jest block) may no longer match the SDK 58 path. If tests fail on import.meta, the mapping moves; mobile/__mocks__/ is on the line.

Files: scripts/analysis/bylaw-validation/coa-expected/prereg-MF-101-1.json, docs/reports/panels/MF-101.json, .cursor/MCFRONTEND-QUEUE.md, mobile/package.json, mobile/package-lock.json, mobile/app.json, mobile/babel.config.js, mobile/metro.config.js, mobile/tsconfig.json, mobile/nativewind-env.d.ts, mobile/App.tsx, mobile/index.ts, mobile/scripts/safe-start.mjs, mobile/app/, mobile/src/, mobile/__tests__/, mobile/__mocks__/, .github/workflows/mobile-ci.yml, docs/specs/03-mobile/90_mobile_engineering_protocol.md, docs/specs/03-mobile/98_mobile_testing_protocol.md, docs/specs/00-architecture/00_system_map.md, docs/reports/generated/rule-lists-by-kind.md, src/tests/surfaces/nav-tab-switch.logic.test.ts

Line check (round 1): 22 entries, all plain comma-separated paths, no glob, no bracket outside a route folder. Entry 1 (prereg-MF-101-1.json) matches the prereg pattern PREREG_RE (scripts/analysis/mcbylaws/cite-arms.mjs:28) and entry 2 is the new panel record; mobile/nativewind-env.d.ts is added (the likeliest tracked phone file a TypeScript 6 and strict-API move touches); the two MF-49 paths are gone. The same line is the last line of the description and of the plan, and the first line that starts with that word wins, so no other such line may be on the card. Resolver run 2026-11-28 on the 22 entries: the same 8 lists as before, exempt and unmatched empty.

Rule lists that attach (`node scripts/analysis/rule-lists.mjs resolve --files "<the line above>" --type build --letter 1-2`, run today): mobile-90, mobile-98, mobile-99, surface-136 (section "2. Rules"), eng-all, plan-protocol, inc-1-2, ms-1-2 (Project objectives; Increment objectives). `exempt` and `unmatched` are both empty. Same set as v1.

MF row: ruled in round 1 by the grounder: a row of its own, MF-101. Why: Spec 126:72 says "Wider scope than the row is a new row, not a longer brief" and Spec 137 rule 2 says "One task, one row, in one home" (137_mcqueue.md:95); MF-49's heading is "McApp card 1, the front door", and each other McApp card has its own row (card 2 MF-52, card 3 MF-51); no row names the Expo upgrade, task-467 or RR-0499 item 10 (grep of .cursor/MCFRONTEND-QUEUE.md). The row sits in Phase 2 beside MF-49 to MF-53. The id is claimed with mkdir in ~/Buildo-scratch/ids before the cut (section 3, step 0): the next free id after MF-100 (claimed by task-474; MF-101 was free on 2026-11-28). Commit 1 carries the row, the prereg and the panel record (section 3); MF-49's panel record is not rewritten, so card 1's evidence is kept. What the planner found:
- No row in .cursor/MCFRONTEND-QUEUE.md names the Expo upgrade, task-467 or RR-0499 item 10.
- Cards 1 to 3 run under MF-49, MF-52 and MF-51. MF-49 is the app's own row; its done-condition speaks of store submission. Its prereg 1 and panel record exist, so this card takes prereg 2 and rewrites the record, as card 8 does with MF-52.
- The other reading is a new row, by Spec 126:72 "Wider scope than the row is a new row". The next free id is MF-100 (queue line 5), and PLAN-474 (McWeb card 9) already names MF-100. A new row here would take whichever id is free at build, so its id cannot be fixed on the line today.
- Ruled: the two first-commit paths are prereg-MF-101-1.json and docs/reports/panels/MF-101.json (the Files line carries them) and the row note moves to commit 1.
- The gate asks for the panel record only when a commit touches a `frontend` path (mcbylaws/protected-paths.json; scripts/analysis/mcbylaws/panel.mjs header). For this card that means a file under mobile/src/components/surfaces/.

## OPERATOR QUESTIONS

None. Target, added package and Android are ruled by RR-0544. The row is ruled by the grounder (section "MF row"). The Mobile CI EAS Update job is a recorded risk for the going-live cards (section 8). The in-place update check is a walk step the operator performs (section 7, steps 2 and 3), not a question.

## UNVERIFIED

- Settled in round 1: not MF-49; a new row, MF-101 (section "MF row"). Still open: that the id is still free at the cut.
- Settled in round 1: the prereg is committed alone and first, with the panel record and the row in the same commit (as task-474's commit 0 does); it is the only bylaw-validation path in that commit.
- The revised line was not run through files-line-check.mjs, because the checker reads the card. It was checked against the checker's two patterns by reading its source.
- 70 suites / 1121 tests: the orchestrator's figure. I counted 70 test files on wf2/mcapp269 and ran nothing (re-counted by git ls-tree in round 1: 70 there, 67 on the board). The lane runs the suite at the base (section 3, step 0) and records the real counts.
- That nativewind, mmkv, nitro modules, bottom-sheet, google-signin 13.3.1, lucide, posthog and input-otp-native build and run on React Native 0.88. No build was run.
- The public import path for `BottomTabBar` in expo-router 58 (not proven: only build/react-navigation/bottom-tabs/views/BottomTabBar.d.ts ships; the codemod decides, section 3 hop 56).
- The props of `ReanimatedSwipeable` in gesture-handler 3.3.0 (the folder is confirmed, section 2).
- That hand fix 2 was a manual edit.
- Settled: expo@58.1.0 ships template.tgz with SceneDelegate.swift (section 2), so T2's assertion is unconditional.
- Whether the explicit reanimated babel plugin double-registers under SDK 58 (the other two are measured, section 2).
- Whether the system map moves from the two spec notes. It is on the line in case.
- Whether `expo install --fix` writes a lockfile that `npm ci --legacy-peer-deps` accepts with no extra step.
- The SDK 55 to 58 changelog quotes in section 2 were re-fetched on 2026-11-28 as raw pages; the autolinking fix is on none of them and stays unverified.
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

Plan review round 1: 58 folded, 0 task, 0 ruling, 0 wontfix, 2 pile; grounder docs/reports/reviews/task-467/GROUNDER-PLAN.md; triage docs/reports/reviews/task-467/TRIAGE-PLAN.md
plan-compliance-inc-1-2#1 HIGH folded cannot prove "no loc
plan-compliance-inc-1-2#2 MED folded so the run follows t
plan-compliance-mobile-90#1 MED folded the phone has run re
plan-compliance-mobile-90#2 MED folded the @sentry/react-na
plan-compliance-mobile-90#4 MED folded with airplane mode o
plan-compliance-mobile-90#5 MED folded key (Spec 90:77) and
plan-compliance-ms-1-2#1 HIGH folded ruled in round 1 by
plan-compliance-ms-1-2#3 MED folded exits are recorded a
plan-compliance-ms-1-2#4 MED folded the TestFlight and s
plan-compliance-plan-protocol#1 HIGH folded made only after (a)
plan-compliance-plan-protocol#2 MED folded ruled in round 1 by
plan-compliance-plan-protocol#3 MED folded a GUESS: no measured
plan-compliance-plan-protocol#4 MED folded are the only hand st
plan-engineering-eng-all#1 MED folded T4 mobile/__tests__/
plan-engineering-eng-all#3 MED folded the 5 to 10 item sel
plan-error-paths#1 MED folded one double tap on se
plan-error-paths#2 MED folded nothing is committed
plan-error-paths#3 MED folded the test fails, neve
plan-error-paths#4 MED folded a surviving link wou
plan-error-paths#5 MED folded exits are recorded a
plan-error-paths#6 MED folded Google sign-in with
plan-error-paths#8 MED folded One dispatch per tip
plan-ux#1 HIGH folded cannot prove "no loc
plan-ux#2 MED folded reverting the lane's
plan-ux#4 MED folded a wrong password sho
plan-ux#5 MED folded the orchestrator pas
in#1 MED folded T1 now fails on any
in#2 MED folded cannot prove "no loc
in#3 MED folded the root-side tools
in#4 MED folded mobile/nativewind-en
in#5 MED folded must succeed (today
rc#1 MED folded in 58.1.10: it is al
rc#2 MED folded The old assertion on
rc#3 MED folded Mobile CI stays on N
rc#4 MED folded So no native build i
rc#5 MED folded the shim is never re
rg#1 HIGH folded no hop starts on a r
rg#2 HIGH folded A partial landing is
rg#3 HIGH folded T3 mobile/__tests__/
rg#4 MED folded The explicit reanima
rg#5 MED folded must list the same f
rg#6 MED folded This is the only che
rg#7 MED folded no installed or Test
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
2026-11-25 (RR-0501, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2608): McApp card 4 of 4 (Expo upgrade).

Dated note 2026-11-28 (M-246, prior text kept; RR-0544 · task-467 · Backlog; operator, verbatim: "1a 2 a - sotre on first open - just ensure this hasnt bee n built already Card 4 1a 2 yes 3 a Card 8 1A 2. a 3.b we also creating larger cards/tasks. This works better with out process so keep that in mind. 4a what are the major tasks remaining in McApp and McWeb? Let's me see the line-up per lane and the dependencies")

2026-11-29 taken on the board at lane launch (lane BL-MCAPP467, worktree /Users/brettpreston_macmini/Buildo-wt-mcapp467, branch wf2/mcapp467), RR-0240

2026-11-29 commit 1 (lane BL-MCAPP467): the MF-101 row in .cursor/MCFRONTEND-QUEUE.md (Next free id MF-102 by dated note), prereg-MF-101-1.json (round 214, claimed in ~/Buildo-scratch/ids/round-214; no by-law path; rules[] FE-05, FE-18, FE-31, FE-36; totals copied from prereg-MF-52-2.json, the newest prereg on the branch) and the panel record docs/reports/panels/MF-101.json. Base measured: 70 phone suites / 1121 tests pass, statements 82.09%; card 3 is on the base as fold 92fab6e9d.

2026-11-29 commit 2 (red): T1 mobile/__tests__/expoSdkPins.test.ts and T2 mobile/__tests__/nativeProjectConfig.test.ts red on the SDK 54 base; T3 mobile/__tests__/notificationHandler.behaviour.test.tsx and T4 mobile/__tests__/flightCardSwipe.ui.test.tsx green on the base and red under their plants (T3: shouldShowBanner true in app/_layout.tsx; T4: the Remove action not calling onRemove; both restored). Red evidence under docs/reports/reviews/task-467/ (red-base-T1-T4.out, red-plant-T3.out, red-plant-T4.out); the phone typecheck with the generated route types present is red with 8 TS2345 (red-typecheck-routetypes.out, RR-0561). Dated notes in Spec 90 section 4 and Spec 98 section 5 (RR-0544); docs/reports/generated/rule-lists-by-kind.md regenerated (the two spec sizes).

2026-11-29 commit 2a (RR-0561): the 8 router calls the generated route types refuse take the cast the repo already uses (as never, as at mobile/app/(app)/parcel-tool/account.tsx:36): app/(app)/parcel-tool/_layout.tsx:48, disambiguate.tsx:38, index.tsx:93, semi-question.tsx:82, app/_layout.tsx:199, src/hooks/useParcelPageHooks.ts:22 and :30, src/hooks/useWallState.ts:28 (under mobile/). The lane's own run listed exactly these 8, none beyond. Phone typecheck exit 0 with the generated types present and exit 0 with them moved away (green-2a-typecheck-with-routetypes.out, green-2a-typecheck-without-routetypes.out). Phone suite after the casts: 74 suites, 72 pass; the 2 red are T1 and T2 (red until hop 58).

2026-11-29 commit 3 (hop 55): npx expo install expo@^55.0.0 then --fix (npm --legacy-peer-deps), expo 55.0.32 installed; values the hop pins of plan section 2 (react-native 0.83.10, react 19.2.0, reanimated 4.2.1, worklets 0.7.4, gesture-handler ~2.30.0, expo-router ~55.0.18, sentry ~7.11.0, netinfo 11.5.2, flash-list 2.0.2). expo install --fix also rewrote jest ^30.3.0 to ~29.7.0, @types/jest ^30.0.0 to 29.5.14 and @react-navigation/bottom-tabs to ^7.4.0: all three restored (must not move; bottom-tabs leaves at hop 56); react-test-renderer set equal to react (19.2.0). app.json drops newArchEnabled and android.edgeToEdgeEnabled; the three config plugins expo install added (expo-image, expo-sharing, expo-web-browser) and its reformat of UIBackgroundModes were not taken (not named by the card). BlurTargetView not added (typecheck did not ask). New mobile/__mocks__/react-native-maps.js: react-native-maps 1.27.2 looks up its native module at import and 13 suites failed to load under jest without it. Typecheck exit 0 with and without the generated route types; suite 74 suites, 72 pass, 1128 of 1131 tests (T1, T2 red until hop 58); statements 77.71%; emit-mobile-surfaces --check ok (8 surfaces, 55 goldens).

2026-11-29 commit 4 (hop 56): expo 56.0.24; @react-navigation/bottom-tabs removed, the BottomTabBar import and its test mock move to expo-router/js-tabs (the codemod's own mapping, read from expo-codemod 58.0.2; running the codemod was refused by the session permission check); @react-native/jest-preset added here (^0.85.3), because jest-expo 56 refuses to load without it (RR-0544 '2 yes'); TypeScript 6 fixes: tsconfig types jest and node, nativewind-env.d.ts declares *.css, LeadMapPane.tsx absoluteFill; npm dedupe hoisted @expo/config-plugins for the google-signin plugin. Typecheck 0 with and 0 without the route types; suite 74 suites, 72 pass (T1, T2 red); statements 77.71%; emit-mobile-surfaces --check ok.

2026-11-29 commit 5 (hop 57): expo 57.0.34; the SDK 57 table values (react-native 0.86.3, reanimated 4.5.1, worklets 0.10.1, gesture-handler ~2.32.0, expo-router ~57.0.32); jest and @types/jest restored after expo install --fix; @react-native/jest-preset ^0.86.3; no code change. Typecheck 0 with and 0 without the route types; suite 74 suites, 72 pass (T1, T2 red); emit-mobile-surfaces --check ok.

2026-11-29 commit 6 (hop 58): expo 58.1.0 and the plan's final table (react 19.3.0, react-native 0.88.1, gesture-handler ~3.3.0, reanimated 4.7.1, worklets 0.13.0, sentry ~8.28.1, typescript ~6.0.3, babel-preset-expo ~58.0.27, @react-native/jest-preset ^0.88.1); FlightCard on ReanimatedSwipeable (T4 red at hop 58 with the old import, red-hop58-T4-before-move.out; green after, with a ReanimatedSwipeable stand-in in the test); three strict-type fixes (app/_layout.tsx handleUrl, SearchPermitsSheet ListEmptyComponent, maxbldHelp.test.ts); Mobile CI Node 22 in three jobs; safe-start floor 22. Clean npm ci --legacy-peer-deps exit 0; typecheck 0 with and 0 without the route types; 74 suites / 1131 tests pass (T1-T4 green); listTests unchanged (74); root golden captures ok; emit-mobile-surfaces --check ok; expo export --platform ios exit 0 (green-hop58-checks.out).

2026-11-29 output review round 1: merged wf2/board (8d711d68c; the task-477 exempt glob for mobile/package-lock.json, RR-0564); diff from launch commit 3548e142f with the lockfile excluded (30 files, 86,339 bytes), one lens input in-out-code-review-p1.txt against context-r4.md; DeepSeek code-review lens out-code-review-p1.txt: 6 findings (2 MED, 2 LOW, 2 NIT) and 2 REJECT lines, VERDICT PASS on code correctness; FINDINGS.md filed untriaged. Grounder owed; the task stays RUNNING.

2026-11-29 output review round 1 ruled by the separate grounder Cairn-Ground-O467 (GROUNDER.md sha256 3d37b8b860c8, TRIAGE.md sha256 cb02e3d937d4, copied unchanged into docs/reports/lanes/2026-11-29/BL-MCAPP467/): 6 lens ids (4 CONFIRMED: #1, #3, #4 LOW, #5 NIT; #2, #6 REJECTED) and g467#1 to g467#4 (LOW); no CRITICAL, HIGH or MED, no fix, no round 2. check-lane-close.mjs --outcomes: checked 8 ids, no refusal. The close waits for the fresh-build proof, Mobile CI on the pushed lane ref and the operator's device walk (with g467#4: one email-confirm link cold and warm, one background notification tap).

2026-11-29 fresh-build proof failed at launch (orchestrator, ~/Buildo-scratch/lanes-20261129/BL-MCAPP467/fresh-build/expo-start.log:21, 'Failed to install Nitro: installJSIBindingsWithRuntime: was not called'). Red test mobile/__tests__/nitroJsiHook.test.ts: 2 of 4 red at react-native-nitro-modules ~0.35.6 (docs/reports/reviews/task-467/red-nitro-hook.out).

2026-11-29 fix: react-native-nitro-modules ~0.35.6 to ~0.36.5 (React Native 0.88 calls only installJSIBindingsWithRuntime:callInvoker:, RCTTurboModuleManager.mm:351-352; Nitro 0.35.6 implements only the one-argument form, NativeNitroModules+NewArch.mm:37; 0.36.2+ implements both). A must-not-move package moved because the build proved it must. Clean npm ci exit 0; typecheck 0 with and 0 without the route types; 75 suites / 1135 tests pass; current-checks ok (green-nitro-fix.out).

2026-11-29 output review round 2 (whole range after the non-test Nitro fix): context-r5.md; diff from 3548e142f with the lockfile excluded (31 files, 89,984 bytes), one input; code-review lens out-code-review-p1.txt (sha256 2e9de0657bfb): 6 findings (2 MED, 2 LOW, 2 NIT) and 1 REJECT, VERDICT PASS on code correctness; FINDINGS.md untriaged. Round-2 grounder owed; task RUNNING.

2026-11-29 second fresh-build proof PASSES on the simulator at 3110c8f92 (orchestrator, ~/Buildo-scratch/lanes-20261129/BL-MCAPP467/fresh-build2/): npm ci rc 0 (expo 58.1.0, react-native 0.88.1, react-native-nitro-modules 0.36.5, react-native-mmkv 4.3.1); prebuild rc 0; SceneDelegate present, scene manifest 1, no hand-patch marks; pod install rc 0; xcodebuild BUILD SUCCEEDED; expo start --clear bundled 5023 modules; the app stays up at 30, 60 and 120 s with no 'Failed to install Nitro' and no ERROR line; the sign-in page is drawn; before.sha equals after.sha (24 files). Not proven: past the sign-in page, a device, Mobile CI. The Nitro move (react-native-nitro-modules ~0.35.6 to ~0.36.5, a must-not-move package moved because the build proved it must, task plan line 188) is ruled forced by the build and within the plan by grounder Cairn-Ground-O467. Round 2 ruled (GROUNDER.md sha256 a39851a05e63, TRIAGE.md sha256 782e9f4e7a96, replacing the round-1 files in the lane folder): 6 CONFIRMED (4 LOW, 2 NIT, all pile), 1 REJECTED; no fix; no third round; --outcomes: checked 6 ids. Open observation, not fixed: 19 dev-only warnings '[Reanimated] Dependencies should only be used on the web and are always ignored on native' (react-native-reanimated useDerivedValue.native.ts:35 and useAnimatedStyle.native.ts:52 warn when a dependency array is passed; @gorhom/bottom-sheet passes them, e.g. src/components/bottomSheet/BottomSheet.tsx:205-214; no app call site found by grep); also 3 expo-router invalid package.json warnings (inside expo-router) and 1 ImageBackground deprecation.

2026-11-30 station fail on the folded board cd4a41c5e (2 of 29,917, src/tests/surfaces/nav-tab-switch.logic.test.ts A and B): the RR-0561 cast made the #1 audited tab push read router.push(PARCEL_TAB_ROUTE[tab] as never) (mobile/app/(app)/parcel-tool/_layout.tsx:48, commit 564f51fa6); the scan's isTab saw an AsExpression and found 0 tab pushes, so the #1 allow entry matched 0 (A) and the planted stale case returned two miscounts (B). Not an fe.51 breach: the same audited push, owner MF-49/MF-50. Test-only fix under pre-approved decision D-100: the scan looks through as, satisfies, ! and parentheses, the #1 entry carries the cast text, plant B gains the cast form; src/tests/surfaces/nav-tab-switch.logic.test.ts joins both Files lines by the CLI. Re-derived by a node scan over every tracked mobile/app and mobile/src file: old scan 0 findings, new scan exactly 1 (the #1 push).

2026-11-30 output review round 3 (whole range after the D-100 test-only fix cf21531f4; D-100 addition allows it): context-r6.md; diff from 3548e142f with the Files line (now with src/tests/surfaces/nav-tab-switch.logic.test.ts) and the exempt paths out (32 files, 93,866 bytes), one input; code-review lens out-code-review-p1.txt: 5 findings (1 MED, 2 LOW, 2 NIT), 2 REJECT, VERDICT PASS on code correctness; none touches cf21531f4. FINDINGS.md untriaged; round-3 grounder owed; task RUNNING.

2026-11-30 output review round 3 ruled by the separate grounder (GROUNDER.md sha256 e7929927c4d3, TRIAGE.md sha256 970864a3968e, copied unchanged into docs/reports/lanes/2026-11-29/BL-MCAPP467/, replacing round 2's): 4 CONFIRMED (3 LOW, 1 NIT, all pile), 1 REJECTED, none MED or above; cf21531f4 reviewed as right and minimal. check-lane-close.mjs --outcomes: checked 4 ids.

2026-11-30 close (lane BL-MCAPP467). Evidence: board push 70fd0870f -> wf1/mb-rulings rc=0 through the station (2026-11-30T16:05:33Z; pass file 70fd0870f98d57d5126ab21796a998c42fdbade5.pass, RESULT PASS, copied to docs/reports/lanes/2026-11-29/BL-MCAPP467/STATION.pass); lane tip bfdeac123 is in that push. Mobile CI run 46457949621 (workflow_dispatch, wf1/mb-rulings, headSha 70fd0870f98d57d5126ab21796a998c42fdbade5): conclusion success; jobs Jest + TypeCheck success, EAS Update (OTA) skipped, Maestro E2E (iOS Simulator) skipped. Simulator: fresh-build2 at 3110c8f92 passes (no hand patch, before.sha = after.sha). Device walk (~/Buildo-scratch/lanes-20261129/BL-MCAPP467/device-walk/steps.txt): build 6, the SDK 58 Release installed over the SDK 54 app, signed in with no typing (the stored session renewed in place) and reached search. Dated note 2026-11-29 (M-246, prior text kept; RR-0573, operator, verbatim: "accept without thos 2" (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2959)): the walk is accepted without Apple sign-in on the device and the test push (and the background notification tap), owed to a going-live card not yet named. Dated note 2026-11-29 (M-246, prior text kept; RR-0574, operator, verbatim: "1. yes  - The push A" (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2964)): the card lands by fold and board push, then Mobile CI at that tip, then the close; this departs from plan line 176. Principles served: standardization (Expo's own SDK table, one hop per SDK), accuracy (tests red then green, the fresh-build proof), observability (every hop's logs and the station pass), understandability (one card, dated spec notes), scalability (the app builds on current Xcode for store builds). Not done here and owed to the orchestrator: the MF-101 queue status line and the MF-101 panel record output (covered paths, refused in a records-only closing commit by check-lane-close.mjs), so Definition of Done #6 stays open; status DONE after the push is the board's move.

2026-12-03 label added in the records pass the operator ordered (RR-0731: "all tasks should have lane labels"; RR-0732: "yes yes (RR-0693)"); no scope change.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Review round 1: 0 fixed, 0 task, 0 ruling, 0 wontfix, 8 pile; grounder ~/Buildo-scratch/lanes-20261129/BL-MCAPP467/grounder-r1/GROUNDER.md; triage ~/Buildo-scratch/lanes-20261129/BL-MCAPP467/grounder-r1/TRIAGE.md

Review round 2: 0 fixed, 0 task, 0 ruling, 0 wontfix, 6 pile; grounder ~/Buildo-scratch/lanes-20261129/BL-MCAPP467/grounder-r2/GROUNDER.md; triage ~/Buildo-scratch/lanes-20261129/BL-MCAPP467/grounder-r2/TRIAGE.md

Landed (lane BL-MCAPP467, folded in board push 70fd0870f): the phone app moves from Expo SDK 54 to SDK 58 in four hops (expo 58.1.0, React Native 0.88.1, React 19.3.0, reanimated 4.7.1, worklets 0.13.0, gesture-handler 3.3.0, TypeScript 6.0.3); SDK 58 generates the UIKit scene life cycle Xcode 27 needs, so the app builds from the project with no hand patch (fresh simulator proof, before.sha = after.sha). One added package, @react-native/jest-preset (RR-0544 '2 yes'); one removed, @react-navigation/bottom-tabs (BottomTabBar from expo-router/js-tabs). react-native-nitro-modules moved ~0.35.6 to ~0.36.5, a must-not-move package moved because the build proved it must (React Native 0.88 calls only the two-argument JSI hook; the first simulator launch threw 'Failed to install Nitro'); ruled within the plan by the grounder. RR-0561: 8 typed-route casts (as never). D-100: test-only fix of src/tests/surfaces/nav-tab-switch.logic.test.ts (the fe.51 scan looks through the cast; the #1 pin carries the cast text). Departure: landing by RR-0574 option A (fold, board push, Mobile CI on wf1/mb-rulings at 70fd0870f, then the close) instead of plan line 176 (CI on the pushed lane ref before the close). Evidence: station PASS on 70fd0870f; Mobile CI run 46457949621 success; device walk build 6 (session renewed in place, search reached). Owed to a going-live card not yet named (RR-0573): Apple sign-in on the device, the test push and the background notification tap. Also owed: the MF-101 queue status line and panel record output (orchestrator, at the board); Android unverified (RR-0544 '3 a'); TestFlight and store builds unproven here; the copied credentials are the only hand step left. Phone tests 70 suites / 1121 tests before, 75 / 1135 after.

Review round 3: 0 fixed, 0 task, 0 ruling, 0 wontfix, 4 pile; grounder docs/reports/lanes/2026-11-29/BL-MCAPP467/GROUNDER.md; triage docs/reports/lanes/2026-11-29/BL-MCAPP467/TRIAGE.md
<!-- SECTION:FINAL_SUMMARY:END -->
