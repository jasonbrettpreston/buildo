# Seat: reality-check: task-467 plan (PLAN-467-v2)
Saved by: the orchestrator, from the seat's hand-back message, verbatim. The seat ran as a read-only agent and wrote no file in the repo; no word of the findings below is the orchestrator's.


Basis: I read PLAN-467-v2 on the card file. I read mobile/package.json, app.json, babel.config.js, metro.config.js and mobile-ci.yml, and the installed mobile/node_modules/<pkg>/package.json files. I read the registry through `npm view`, and the jsdelivr copies of the published npm files (bundledNativeModules.json for expo 55.0.32, 56.0.24, 57.0.34 and 58.1.0). I fetched the expo.dev changelog pages for SDK 55, 56, 57 and 58 with curl (HTTP 200) and read them as text. The counts come from git ls-tree on wf2/mcapp269 and from find on the board. The network was reachable throughout. The SDK 58 upgrade guide, the 0.87 and 0.88 React Native release notes, and nativewind, mmkv and bottom-sheet source were not read, so those are UNVERIFIED. Nothing was built or run. The plan's section 3 table matches the registry for every package, and the two packages it carries from v1 without a re-fetch also exist at the stated versions. I found no HIGH finding. The plan is factually sound, with a few items it should change or can now close.

## Checked and clean
- Current SDK and "today" pins match. mobile/package.json has expo ~54.0.33, react-native 0.81.5, react 19.1.0, expo-router ~6.0.23, jest-expo ~54.0.0 and typescript ~5.9.2. Installed are expo 54.0.34, expo-router 6.0.23, react-native 0.81.5, react 19.1.0, jest-expo 54.0.17, typescript 5.9.3. The plan's "both installs on expo 54.0.34" holds for the board worktree. I did not open ~/Buildo's copy beyond confirming its expo/package.json exists.
- The four SDKs exist. The registry dist-tags are sdk-55 55.0.32, sdk-56 56.0.24, sdk-57 57.0.34, latest 58.1.0 and next 58.0.11. `npm view expo@^58.0.0 version` also lists 58.1.0.
- SDK 58 pins match, with no mismatch for any package listed. I compared the plan's table to expo@58.1.0 bundledNativeModules.json entry by entry. Each of these matches: react 19.3.0, react-native 0.88.1, the 13 expo-* packages, gesture-handler ~3.3.0, reanimated 4.7.1, worklets 0.13.0, screens ~4.30.1, safe-area-context ~5.11.1, svg 15.16.0, maps 1.29.11, slider 5.2.1, netinfo 12.0.1, flash-list ~2.3.2 and sentry ~8.28.1. The table also lists async-storage 2.2.0, which is already met. The two "carried, not re-fetched" values exist: expo 58.1.0 depends on babel-preset-expo ~58.0.27 (version 58.0.27 exists), and typescript 6.0.3 exists. The @types/react ~19.3.0 value is also real: 19.3.1, 19.3.2 and 19.3.3 are published.
- @react-native/jest-preset exists. Latest is 0.88.1, and 0.86-stable is 0.86.3. Its peer is react ^19.2.3. Its dependencies are babel-jest ^29.7.0 and jest-environment-node ^29.7.0. Its engines are node >=22.13.0. jest-expo@58.0.16 (latest) has the peer "@react-native/jest-preset": "^0.88.1", and that peer is not marked optional. The plan's jest-expo claim and RR-0544 "2 yes" are consistent with the registry.
- The scene-life-cycle claim is sourced. See rc#2 for the quote, which also covers Node and Xcode.
- Node on this Mac is v24.22.0. SDK 58's tooling accepts 24.3 and later on the 24 line, so this Mac is fine. Xcode here is 27.2 (27B52).
- Card 3 test counts are confirmed. `git ls-tree` on wf2/mcapp269 finds 70 `*.test.ts(x)` files under mobile. The board has 67 (`find mobile/__tests__`). There are 9 golden test files on the card 3 branch, and `wf2/board..wf2/mcapp269` is 10 commits. The 1121 test figure was not re-run. wf2/mcapp269 is not an ancestor of wf2/board, as the plan says.
- Plan facts that hold:
  - app.json has `newArchEnabled` and `android.edgeToEdgeEnabled`. SDK 55 notes: "the newArchEnabled config option has been removed from app.json" and "edgeToEdgeEnabled removed from app.json config".
  - SDK 55 also confirms the `<BlurTargetView>` wrapper requirement, and `experimentalBlurMethod` was renamed `blurMethod`. The app has no use of `experimentalBlurMethod`.
  - SDK 56 says expo-router no longer depends on react-navigation. The codemod is `npx expo-codemod sdk-56-expo-router-react-navigation-replace`. It also says `expo/fetch` becomes `globalThis.fetch`.
  - SDK 58 removes `InteractionManager` and the `Touchable` root export. The app has no `InteractionManager`, `react-native/Libraries` or `StatusBar backgroundColor` use.
- Expo modules the app imports (grep of `from '...'` in mobile/app, mobile/src, App.tsx, index.ts):

| Package | Imports |
|---|---|
| react-native | 63 |
| expo-router | 31 |
| react-native-safe-area-context | 23 |
| react-native-reanimated | 17 |
| @sentry/react-native | 14 |
| react-native-mmkv | 10 |
| @gorhom/bottom-sheet | 8 |
| react-native-svg | 5 |
| expo-web-browser | 5 |
| expo-haptics | 4 |
| @shopify/flash-list | 4 |
| react-native-maps | 3 |
| react-native-gesture-handler | 3 |
| expo-notifications | 3 |
| expo-location | 2 |
| netinfo | 2 |
| one import each | nativewind, expo, expo-status-bar, expo-crypto, expo-constants, expo-blur, expo-apple-authentication, @react-navigation/bottom-tabs, google-signin, slider, async-storage |

- The only `@react-navigation` import is app/(app)/_layout.tsx:27. The only mock of it is __tests__/maxbldAppGate.behaviour.test.tsx:50. That matches the plan.
- Reanimated 4.7.1 peers are react-native "0.86 - 0.88" and worklets 0.13.x. Worklets 0.13.0 peers are react-native "0.86 - 0.88". These fit the SDK 58 pins. The table holds only if react-native-worklets moves in the same commit as reanimated, and the plan does that.
- `babel-preset-expo` is currently `^55.0.18` in devDependencies and 55.0.18 is installed, not 54. The plan's "to ~58.0.27, carried from v1" is the right target, but "today" for that package is a 55 preset sitting on SDK 54. Hop 55 still runs `expo install --fix`, so nothing breaks.

## Findings
rc#1 MED. Plan section 2/9 says the `shouldShowAlert` key and the `iosDisplayInForeground` plugin option "may be gone in expo-notifications 58", and lists both as unknown. Both can be settled now, and the answer is different for each.
- `shouldShowAlert`: expo-notifications@58.1.10 build/Notifications.types.d.ts:663-665 still declares it, as `@deprecated instead, specify shouldShowBanner and / or shouldShowList`, optional (`shouldShowAlert?: boolean`). `shouldShowBanner` and `shouldShowList` are required in the type (:666-667). The app handler at mobile/app/_layout.tsx:59-72 sets `shouldShowAlert: false` at :68, and the comment at :62 shows the other two keys are already set. The handler therefore typechecks on 58 and "remove `shouldShowAlert` if the type no longer has it" is a no-op.
- `iosDisplayInForeground`: grep finds no hit for "DisplayInForeground" in the installed expo-notifications 0.32.17 plugin folder, nor in 58.1.10's plugin/build/withNotifications.d.ts and withNotificationsIOS.js. The option in mobile/app.json (plugins, expo-notifications) is already not read on SDK 54. It is not a new 58 risk.
- A behaviour change the plan does not mention: SDK 58 changelog, "expo-notifications: foreground notifications are now shown by default unless your setNotificationHandler says otherwise, and a slow handler no longer drops the notification (#49072)". The handler returns false for everything, so it still suppresses the banner. The proof step should check that a foreground push is still suppressed.
- Smallest fix: in section 9 and UNVERIFIED, replace the `shouldShowAlert` and `iosDisplayInForeground` risks with "measured: `shouldShowAlert` is still in the 58.1.10 type (deprecated); `iosDisplayInForeground` was already unread in 0.32.17; leave both alone unless typecheck or prebuild complains". Add a line to walk step 5, "foreground push stays silent (SDK 58 default flipped to shown)".

rc#2 MED. The plan (section 2) states the evidence for "SDK 58 removes the need for the hand patch" as "carried from v1, not re-fetched", and also says "The changelog quotes were not re-fetched". I fetched them. The claim is sourced, but the card should carry these quotes. The no-patch result itself stays unproven until the fresh build runs, and the plan's proof step is the fresh worktree build with no edit under mobile/ios (section 7).
- https://expo.dev/changelog/sdk-58 (published Oct 15, 2026): "iOS 27 requires the UIKit scene-based life cycle and makes iPhone apps resizable, and apps built with the iOS 27 SDK get both automatically. Expo apps use the scene-based life cycle so they launch correctly on iOS 27 (#46733)."
- Same page: "the iOS 27 SDK requires the UIScene life cycle, so npx expo prebuild now generates SceneDelegate.swift and a UIApplicationSceneManifest entry in Info.plist, and the UIWindow is cr[eated ...]". This line supports the T2 test idea.
- Same page: "If you use Continuous Native Generation: Delete the android and ios directories if you generated them for a previous SDK version". This backs the plan's stale board-worktree mobile/ios note.
- https://expo.dev/changelog/sdk-57: "Apps built with the iOS 27 SDK must use the UIKit scene-based life cycle, or they do not launch correctly on iOS 27. SDK 58 uses the scene-based life cycle by default. On SDK 57, expo@57.0.23 adds opt-in scene support, enabled with the ios.enableSceneSupport property of expo-build-properties." The plan's SDK 57 claim matches, and the property is `ios.enableSceneSupport`.
- Not found: any statement that the "9 deployment-target errors for resource bundle targets" are fixed by expo-modules-autolinking 57.0.5. I did not search for that line, so it stays UNVERIFIED. The other claim carried from v1, T2's "installed expo-modules-autolinking is 57.0.5 or higher", is only a proxy. expo@58.1.0 depends on expo-modules-autolinking ~58.1.0, so the assertion is trivially true on 58 and cannot prove the fix.
- Smallest fix: quote the first and third lines above in section 2 as "re-fetched 2026-11-28", change the T2 autolinking assertion to ">= 58.1.0" (or drop it), and keep the "unproven until the fresh simulator launch and device install" wording.

rc#3 MED. Section 2 says "SDK 58 = React Native 0.88, React 19.3.0, Node 22.13+, iOS 16.4+, Xcode 26.4+" and "Node 22.13+" with CI moving to '22'. Measured from the sources:
- Node, SDK 58 changelog: "Expo tooling now requires Node.js 22.13 or newer on the 22 line, 24.3 or newer on the 24 line, or Node.js 26 and later. Odd-numbered releases such as 23 and 25 are not supported". The registry agrees: expo@58.1.0 engines `^22.13.0 || ^24.3.0 || ^26.0.0 || >=27.0.0`, and react-native@0.88.1 engines `^22.13.0 || ^24.3.0 || >= 26.0.0`.
- CI is Node '20' at mobile-ci.yml:26, :45 and :75. `node-version: '22'` resolves to the newest 22.x on the runner, which satisfies 22.13 or later. The plan's "Node 22 or higher" is correct, but T2's assertion should say "22.13 or higher" or an even-numbered 22/24/26 major, because '23' and '25' would pass "22 or higher" and fail the engines.
- Xcode and iOS minimums are in the SDK 56 changelog, not 58: "Minimum Xcode bumped to 26.4. Minimum iOS / tvOS bumped to 16.4, macOS to 13.4." Both are met by this Mac (Xcode 27.2). The plan's spec note says "iOS 16.4 minimum", while Spec 90:12 says "iOS 16+" (plan section 1), so the note must say 16.4.
- The Maestro job at mobile-ci.yml:35 uses `macos-15` and boots "iPhone 16", on pull requests only. I did not look up which Xcode the macos-15 image has; Xcode 26.4 is required to compile on SDK 56 or later, and the plan says Maestro never runs on dispatch, so this is not tested by the plan. UNVERIFIED.
- Smallest fix: write "22.13+ on 22, 24.3+ on 24, or 26+; odd majors unsupported" in the Spec 98 note and the T2 assertion. Name the SDK 56 changelog as the source for Xcode 26.4 and iOS 16.4.

rc#4 MED. The plan's ordering of hop checks ignores hop-level pins that move packages backwards or sideways, and it names only the final SDK 58 table. From the bundledNativeModules.json files:

| SDK | reanimated / worklets / gesture-handler | react-native | react |
|---|---|---|---|
| 54 (installed) | 4.1.7 / 0.8.1 / 2.28.0 | 0.81.5 | 19.1.0 |
| 55.0.32 | 4.2.1 / 0.7.4 / ~2.30.0 | 0.83.10 | 19.2.0 |
| 56.0.24 | 4.3.1 / 0.8.3 / ~2.31.1 | 0.85.3 | 19.2.3 |
| 57.0.34 | 4.5.1 / 0.10.1 / ~2.32.0 | 0.86.3 | 19.2.3 |
| 58.1.0 | 4.7.1 / 0.13.0 / ~3.3.0 | 0.88.1 | 19.3.0 |

- Hop 55 moves worklets down, from 0.8.1 to 0.7.4.
- Intermediate pins that matter to a hop's own typecheck and test run: expo-router ~55.0.18, ~56.2.22, ~57.0.32. @sentry/react-native stays at ~7.11.0 for hops 55 to 57, and only SDK 58 pins ~8.28.1, so the Sentry 7 to 8 major lands with commit 6 together with the gesture-handler 3 and strict TypeScript changes. Slider and netinfo also change at hop 56: slider 5.1.2 then 5.2.0, and netinfo 11.5.2 then 12.0.1, a major bump at hop 56 rather than 58.
- The plan's T1 test reads the installed expo's bundledNativeModules, so it handles each hop without edits, which is good. But section 3 should say the hop commits are expected to carry these intermediate values, so a reviewer does not read them as errors.
- The SDK 56 notes warn of a Hermes V1 memory regression "when importing react-native-worklets or react-native-reanimated" on 56, fixed on 57 ("expo@57.0.9 updates React Native to 0.86.2"). Hop 56 is a commit on which the app, if run on a device, would hit the regression. Since only typecheck and tests run between hops, this matters only if someone builds at hop 56.
- Smallest fix: add one line under "Package moves" listing the hop-by-hop pins for the packages that have a hop-specific value, and a line "do not build natively at hop 56 (Hermes V1 memory regression, fixed in 57)".

rc#5 MED. The plan's section 3 says the metro reanimated shim and the explicit `react-native-reanimated/plugin` stay or may be dropped "if the build reports a duplicate", and treats the plugin question as a code risk. Measured facts it leaves out:
- mobile/babel.config.js sets `reanimated: !isTest` inside `babel-preset-expo` options and also adds `'react-native-reanimated/plugin'` in `plugins` when not testing. So the plugin is already injected twice outside tests today. On SDK 54, with reanimated 4.1.7 and worklets 0.8.1 (the 4.x plugin entry re-exports the worklets plugin), the double entry works, so "drop it only on a reported duplicate" is a fair wait-and-see. Stating this as a new SDK 58 risk is slightly overstated, but there is no changelog line either way. I did not read the SDK 58 reanimated or worklets docs for plugin changes: UNVERIFIED.
- mobile/metro.config.js:11-16 sets `resolver.extraNodeModules['react-native-reanimated']` to src/mocks/reanimated-shim.js. Metro's `extraNodeModules` is only a fallback for modules not found in node_modules (my knowledge, not a fetched doc), so it is likely inert while reanimated is installed. The plan leaves it alone. The comment "Expo Go for SDK 54" will be stale after the upgrade; the plan already notes this and defers it.
- Smallest fix: move this item from "risk" to "UNVERIFIED: whether babel-preset-expo 58 plus the explicit plugin double-registers; settle by `expo start --clear` and a simulator launch".

rc#6 LOW. Plan section 2/9 says "react-native-gesture-handler 3.3.0 has no root `Swipeable` export (carried from v1)" and lists "Where `Swipeable` lives in gesture-handler 3" as UNVERIFIED. Settled partly:
- The published react-native-gesture-handler@3.3.0 lib/module/index.js has no line matching "swipe" (case-insensitive), and lib/typescript/index.d.ts has no `Swipeable` export. FlightCard.tsx:10 imports `Swipeable` from the root and uses it at :52 as a ref type and at :119 as a component.
- The package ships a `ReanimatedSwipeable/` directory (package.json files list line 45; jsdelivr lists lib/typescript/components/ReanimatedSwipeable/index.d.ts, ReanimatedSwipeable.d.ts and ReanimatedSwipeableProps.d.ts). So the replacement is a `ReanimatedSwipeable` component, by the folder name. I did not read its API, and I did not check whether it needs reanimated-style props. The plan's phrase "moves to the gesture-handler 3 form" should read "moves to ReanimatedSwipeable (folder confirmed in 3.3.0; API not read)".
- The legacy components are exported with a `Legacy` prefix from the root (LegacyBaseButton, LegacyScrollView, LegacyFlatList and others), so `Swipeable` is not among them. SDK 57 still uses gesture-handler ~2.32.0, so the break lands only at hop 58 as the plan says.
- Smallest fix: replace the UNVERIFIED line with "ReanimatedSwipeable ships in 3.3.0 (folder in package files); FlightCard must change to it; props not yet read".

rc#7 LOW. The plan's section 2 lists the router change as touching only the `BottomTabBar` import. The SDK 58 changelog says "some APIs have moved or been removed" for imports from `expo-router/react-navigation`, and deprecates `withLayoutContext` (replace with `integrateWithRouter`). expo-router 58.0.33 peers include `@testing-library/react-native >= 14.0.0` (optional, so no install failure) and `react-native-screens ^4.30.1 || ^5.0.0-beta.1`, `expo-linking ^58.0.17` and `expo-constants ^58.0.16`. The plan says RNTL 13.3.3 must not move. That is fine on the install side (peer optional per peerDependenciesMeta), but it means expo-router's test utilities (`renderRouter`) are not usable with RNTL 13; I did not check whether the app uses them. I also did not grep for `withLayoutContext` or `expo-router/testing-library`.
- Smallest fix: add a UNVERIFIED line "whether any mobile test imports `expo-router/testing-library` (RNTL 14 peer) or any source uses `withLayoutContext`". Settle by grep before the lane starts.

rc#8 LOW. Counts and sizes, re-counted. 70 test files on wf2/mcapp269 (matches), 67 on the board (matches), 9 golden test files (matches), 28 files changed under mobile/ between wf2/board and wf2/mcapp269 (`git diff --stat`: "28 files changed", matches). The "72 suites / 1121 tests" target depends on card 3's own suite count and was not re-run. The Files line has 21 entries; I did not re-count it. "Two to three lane days" and "10 to 15 minutes build" are estimates with no measurable source, as the plan itself says for the build time.
- Smallest fix: none needed. Mark "1121" as the orchestrator's figure, as the plan already does.

rc#9 LOW. Section 2 states the plan's stack lines for Spec 90 (`react-native-reanimated` v3 at 90:37). The installed reanimated is 4.1.7 and the app imports it 17 times; the plan already says the line is left alone. No change; noted only because the dated note must quote 4.7.1, not "4" in general.
- Smallest fix: in the Spec 90 dated note, write "react-native-reanimated 4.7.1 with react-native-worklets 0.13.0", and not just "reanimated 4".

## Not checked
- Whether nativewind 4.2.3 (peer: tailwindcss >3.3.0, plus react-native-css-interop's reanimated peer >=3.6.2), mmkv 4.3.1, nitro-modules 0.35.6, bottom-sheet 5.2.10 and google-signin 13.3.1 build and run on React Native 0.88. Their registry peers do not forbid it, and only a native build tells.
- The SDK 58 upgrade guide, the 0.87 and 0.88 React Native release notes, and expo-blur's `BlurTargetView` details on iOS.
- Whether `npm ci --legacy-peer-deps` accepts the lockfile that `expo install --fix` writes, and how many strict-TypeScript errors appear after TypeScript 6.0.3.
- The macos-15 runner's installed Xcode version, and the Apple store deadline for Xcode 27 builds. No run was done.
- The card 3 branch's `mobile/package.json` differences from the board (only 28 mobile files differ; I read the board's package.json, not the branch's).
- The Files line entry count and the `files-line-check.mjs` result.
- The jest mapping `^expo/src/winter(.*)$` against the SDK 58 path (I did not fetch the expo 58 file list).

STATUS: ready
