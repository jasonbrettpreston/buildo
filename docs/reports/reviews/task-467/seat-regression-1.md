# Seat: regression: task-467 plan (PLAN-467-v2)
Saved by: the orchestrator, from the seat's hand-back message, verbatim. The seat ran as a read-only agent and wrote no file in the repo; no word of the findings below is the orchestrator's.


Basis: I read the task-467 plan and then went through the history of each phone tooling file with `git log -S` and `git show`. The files were mobile/package.json, babel.config.js, metro.config.js, app.json, tsconfig.json, `__mocks__`, mobile-ci.yml and the surface emit script. I checked the live CI run list with `gh run list`. I ran no tests, builds or installs. The phone has no patch-package patches, no postinstall script and no .npmrc. The deliberate behaviour that an upgrade can move sits in four places. They are the exact dependency pins, the test/babel/jest workarounds, the notification handler's silent-foreground intent, and the sign-in and local-storage layer. The plan knows the config and handler risks by their file lines. It does not know why most of them were added. It also has gaps in the baseline, the hop and rollback strategy, and the phone's stored data.

## Checked and clean
- No patch-package, no postinstall and no overrides or resolutions. `ls mobile/patches` and `ls mobile/.npmrc .npmrc` both report "No such file or directory". mobile/package.json has no "overrides" or "resolutions" key. The plan has nothing to move or drop here.
- The exact pins have known origins and the plan names the ones it holds back.
  - Phase 0 pins (96e3d8cf5, 2026-04-22): netinfo 11.4.1, react-native-svg 15.12.1, react-native-maps 1.20.1.
  - Slider 5.0.1: d35ef5b60, the Maestro catch-up.
  - react-native-nitro-modules: 248866d23.
  - google-signin 13.3.1: f1473bc95, the Supabase swap.
  - Four pins from MF-35 (508786500): class-variance-authority, clsx, tailwind-merge, @rn-primitives/slot. The same commit pinned RNTL 13.3.3 and react-test-renderer 19.1.0.
  - Plan section 3 already lists these as "Must NOT move", and moves react-test-renderer in step with react (test T1).
- The jest `expo/src/winter` mapping and the `reanimated: !isTest` babel switch both come from 3d5dfadd1 (2026-04-22). Its message says the mapping "prevents import.meta crash in Node env, reanimated:false in test babel config". The plan lists the winter mapping as a risk (section 9).
- Session storage is AsyncStorage, not SecureStore. mobile/src/lib/supabase.ts:20 uses `storage: AsyncStorage` with `flowType: 'pkce'` and `detectSessionInUrl: false`. `@react-native-async-storage/async-storage` is "must not move" in plan section 3, so the sign-in session key is unchanged by the plan.
- The plan's cut-off for Mobile CI and the push gate is sound. `.husky/pre-push-checks.sh` runs `mobile-typecheck` and `mobile-tests`, per Spec 98 line 124 and the plan. Mobile CI has `workflow_dispatch`, so a CI run on a branch is possible before any push to main.
- The Files line includes `.github/workflows/mobile-ci.yml`, `mobile/__mocks__/` and `mobile/scripts/safe-start.mjs`. The CI Node '20' sits on mobile-ci.yml lines 26, 45 and 75. The plan changes all three to '22'. db-tests.yml:60 already uses '22' with a comment, so there is precedent.
- Goldens. `emit-mobile-surfaces.mjs` copies descriptor slices and goldens as JSON, and `--check` is "Pure over committed files; no DB, no network" (header). It does not depend on RN class output. The plan's "goldens move only if a binding is edited" is right. T-gate stop "a golden test moves" is present in section 5.

## Findings
rg#1 HIGH. The plan has no green baseline before hop 1, so a red after the upgrade cannot be pinned on the upgrade.
- `gh run list --workflow=mobile-ci.yml --limit 2` shows the newest runs are 45878120649 and 45861940519, both on wf1/mb-rulings, 2026-11-26, both success. No run exists on the card 3 tip 2c0d6d3c0 or on wf2/board. That is the "owed after the last push" state.
- History of why this matters is 247026905 (MOBILE.CI-1). 18 of 786 tests were red on 3a36e8b26 because no hook ran phone jest. The lane base is not known green on CI, and the plan's "70 suites / 1121 tests" is the orchestrator's figure, not a run (plan UNVERIFIED).
- Smallest fix, in the plan's words. Add to Step 0: "after the lane is cut and before commit 1, run phone typecheck, the phone tests by file, and `gh workflow run mobile-ci.yml --ref <lane base>`. Record the suite count and run id in the red-evidence folder. No hop starts until it is green. If it is red, the red tests are listed as pre-existing and are not this card's."

rg#2 HIGH. The plan allows a partial landing nowhere and says "land whole" nowhere; the rollback also breaks the repo's own rules.
- Section 5 says "A failed hop is dropped with a revert of that commit in the lane". Section 3 says commits 3 to 5 each get typecheck and tests "before the next hop". That is bisectable, good.
- But RR-0544 reads "Card 4 1a ... SDK 58", and the plan never says whether a lane that stops at SDK 56 or 57 may land. Section 5 only says "Nothing reaches the board until hop 58 is green".
- A revert of a hop is a new commit and is allowed. Rollback to N-1 leaves the lane at SDK N-1, which does not fix Xcode 27. (The plan's own facts: only SDK 58 has the scene fix by default. SDK 57 has it as an opt-in through `expo-build-properties`, which the plan excludes.)
- Smallest fix, in the plan's words. Add to section 5: "A partial landing is not accepted. The card lands at SDK 58 or does not land. If hop N fails and no forward fix is found, stop at the last good commit, push nothing, and report to the orchestrator. The old SDK 54 board stays in place. Reverts are new commits, never reset or amend."
- Also name that hops 55 to 57 are intermediate, not shippable, and that mobile-ci.yml Node moves to 22 in commit 6, not at hop 55, so per-hop CI is not required on Node 20 for SDK 55 to 57. Say which Node the per-hop local runs use.

rg#3 HIGH. The notification handler's intent is locked by no test, and the plan treats it as only a type-fix risk.
- History: cf5524cd4 added it. 11eb10ac6 (2026-05-05, "restore silent-foreground NotificationBehavior fields hidden by skipLibCheck") found a runtime regression the compiler did not catch. The comment at mobile/app/_layout.tsx:60-66 says `expo/tsconfig.base.json` has `skipLibCheck` so tsc will NOT flag missing fields. mobile/tsconfig.json extends that base.
- Evidence of no lock: `grep -rln "setNotificationHandler\|shouldShowAlert" mobile/__tests__` returns only maxbldAppGate.behaviour.test.tsx (a mock) and similar files that mock the module; none asserts the five-false object.
- Plan section 3 says "Remove `shouldShowAlert` if the type no longer has it". Removing a key is safe only if `shouldShowBanner` and `shouldShowList` both remain false. If expo-notifications 58 renames the fields, a passing typecheck proves nothing (the same trap as 11eb10ac6).
- Smallest fix. Add a third test line to T2 or a new phone test: "mobile/app/_layout.tsx's handleNotification returns false for banner, list, sound and badge (read through the mocked setNotificationHandler argument)". Add to the walk (section 7): "with the app open in the foreground, send one push and see no OS banner and one in-app toast."

rg#4 MED. The plan keeps the reanimated shim and the explicit babel plugin without the history that says why they differ in test and app.
- babel.config.js: the `reanimated: !isTest` flag and `plugins: isTest ? [] : [...]` come from 3d5dfadd1. The comment says the plugin needs react-native-worklets, not available in the Node test env. `reanimated: false` suppresses both injections.
- metro.config.js maps `react-native-reanimated` to src/mocks/reanimated-shim.js for Expo Go/Maestro (added 18e699ff6; shim 19bc657bf). The comment says to remove it "once a proper dev build is available". The operator has a dev build, so the shim is live in any Metro bundle.
- Risk the plan does not name: with SDK 58, reanimated 4.7.1 and worklets 0.13.0 move together. The shim means a dev-client build resolves reanimated to the JS shim, not the native module, in every Metro run. A walk on the phone would therefore not exercise real reanimated 4.7. The plan only says "The reanimated shim stays".
- Smallest fix. Add to section 7 step 3: "state whether the walk bundle used the shim; the walk does not prove reanimated 4.7 or worklets 0.13 on device. Add one line to the Not done list: real reanimated is untested on device until the shim is removed." Also: if the plan drops the explicit plugin from babel.config.js, keep `reanimated: !isTest` in the preset options.

rg#5 MED. Adding @react-native/jest-preset beside jest-expo can silently change the phone tests, and the plan names no proof that it did not.
- The jest block in mobile/package.json is `preset: jest-expo` plus a moduleNameMapper (winter mock), and a long transformIgnorePatterns (nativewind, mmkv, reanimated, gesture-handler, screens, safe-area, svg, posthog, sentry, input-otp-native, lucide, @rn-primitives). The @rn-primitives entry was added by 508786500 for MF-35; the list was grown one library at a time since f8298acb8.
- jest-expo 58 requires `@react-native/jest-preset` as a peer; with it, jest-expo may set its own setup files, haste config or transform. The plan's test T1 only checks the package is present, not that the 70 suites run the same checks.
- Smallest fix. In hop 58, "run the full phone suite once with `--listTests` before and after and assert 70 suites are found and none skipped; keep transformIgnorePatterns and the winter mapping unchanged unless a named test fails; if a pattern must change, name the library and the failing file in the commit message."

rg#6 MED. Local data on the phone: the plan's walk does not check what a reinstall loses.
- Storage in the app: AsyncStorage holds the Supabase session (supabase.ts:20). MMKV holds five stores: ids `tq-persist` (24h query cache), `push-tokens`, `flight-board-last-seen`, `filter-store`, and the user-profile store (mobile/src/lib/mmkvPersister.ts:11, pushTokens.ts:13, flightBoardSeenStore.ts:19, filterStore.ts:13). `recentSearchesStore` and the tracked-lots hooks may add more.
- The plan's one-line "Must NOT move" keeps AsyncStorage at 2.2.0 and mmkv at ^4.3.1 with nitro 0.35.6. But expo 58's react-native 0.88 and the new scene lifecycle change the native layer. Deleting the app at the "reinstall" step of section 7 (build for the device and install) removes AsyncStorage, MMKV and the Keychain-less session, so the operator is signed out and his recent searches, filters and push token are gone.
- That is expected for a clean install, but the walk (step 4) starts with sign-in, so it cannot detect a storage-key change that would hurt an in-place update. TestFlight users update in place.
- Smallest fix. Add to section 7: "First install the new build over the old one without deleting the app, and check he is still signed in and his recent searches and filter survive. Then, optionally, a clean install for the fresh-build proof." State that the old install is SDK 54 and the new one is 58, and that the check is only valid for a build with the same bundle id `ca.maxbld.app`.

rg#7 MED. The plan's Files line and the EAS auto-publish step could ship an SDK 58 JS bundle to a binary that does not match it.
- mobile-ci.yml `eas-update` runs `eas update --branch production` on every push to main touching `mobile/**`. app.json has no `runtimeVersion` (read in full; none). Landing SDK 58 JS on main publishes it to the production branch with nothing in the project that stops it reaching an older native build.
- Whether any production build exists is not known to me; the plan says store builds are not done (cards 287, 16, 15). If one does exist, an SDK 58 bundle sent to an SDK 54 binary would crash it at launch.
- Smallest fix. Add a plan line: "Before the fold, confirm no installed or TestFlight build is subscribed to the production branch; or note that eas-update will publish the SDK 58 bundle on the first main push and the operator accepts it." Add a "Not done" item for runtimeVersion if confirmed.

rg#8 LOW. The plan's Files line and tests do not name the iOS `UIApplicationSceneManifest` source, and mobile/ios is ignored; the pin test T1 reads the installed expo, not a clean install.
- T1 reads `expo/bundledNativeModules.json` from whichever install runs it (the lane's). If the lane's install and the lockfile disagree, T1 checks the install, not what CI gets from `npm ci --legacy-peer-deps`.
- Smallest fix. Make T1 compare mobile/package.json to the lockfile's resolved versions as well (plan already has "package-lock.json's expo version matches"; extend to the react-native and react versions).

rg#9 LOW. The plan's per-hop test lines say "by file", not the full phone suite.
- Section 4 says "Run phone tests by file through the phone package script at each hop. The full suite runs only through the push station." A hop that breaks one unrun file is found only at the push, after four commits, so bisecting is slower. The package script is `jest --watchAll` (mobile/package.json "test"), which never exits; the CI script is `test:ci`.
- Smallest fix. State the per-hop command as `npm run test:ci` (or `npx jest --ci`), run once per hop for the whole phone suite (about 1 minute on CI, run 45878120649 took 1m28s including install).

## Not checked
- No jest, tsc, build or prebuild was run, so the claim that the 70 suites pass at the base is the orchestrator's number only.
- Whether expo-notifications 58, gesture-handler 3, expo-router 58 or Sentry 8 changed the APIs the plan names. I read no changelog and fetched nothing.
- The contents of the Maestro flows (mobile/maestro/*.yaml, 12 files) and whether they depend on the old tab bar or navigation behaviour. The Maestro job runs only on pull requests and macos-15 with iPhone 16.
- The history behind safe-start.mjs beyond its creation commit 6871dda0d, and whether any phone test reads the "Expo SDK 54" string.
- Past phone fixes for keyboard, safe area, fonts, splash, status bar, report-page WebView/image and notification-open handling: my commit-message grep (`keyboard|safe.area|deep.link|SecureStore|splash|status bar|webview|font`) returned only the deep-link fix 3d5b4e23b (parseConfirmDeepLink malformed-percent crash, test-locked per its message) and 30a143d9a (map Clear button goes back only with history, so a cold deep link is not stranded). I did not locate the tests that lock them or check whether the upgrade puts them at risk. The app has no SecureStore use.
- Per-test history of the reanimated/gesture-handler/safe-area mocks inside individual tests; I only confirmed that seven tests mock reanimated or use fake timers.

STATUS: ready
