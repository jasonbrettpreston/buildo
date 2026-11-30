# REPORT BL-MCAPP467 (task-467, Expo SDK 54 -> 58)

Brief sha256 verified: b00bb8e1b0b9b2a6190f587e8e2820f0ca52f4deab68f0805cf517f726e9d162 (match).
Claim: lanes.mjs claim rc=0. Snapshot: START.snapshot.json, 16894 files, rc=0.

## Step 0 (base facts, measured 2026-11-29)
- Base HEAD 3548e142f (wf2/mcapp467). Card 3 is on the base as squash fold 92fab6e9d (task-269);
  `git merge-base --is-ancestor wf2/mcapp269 HEAD` exits 1 because the fold is not a merge of that branch;
  card 3's files (trackedPage.behaviour.test.tsx, trackedScreens.golden.test.ts, useTrackedLots.test.ts) are present.
- Tracked phone test files on base: 70 (git ls-tree, *.test.ts|tsx|js under mobile).
- MF-101 id: already claimed in ~/Buildo-scratch/ids/MF-101/OWNER.txt for task-467 (orchestrator, 2026-11-28).
- Node v24.22.0, npm 11.19.1. Registry: expo latest 58.1.0, sdk-55 55.0.32, sdk-56 56.0.24, sdk-57 57.0.34.
- Lane node_modules: link removed (`test ! -L` and `test ! -e` both passed); `npm ci --legacy-peer-deps` in the lane's mobile exit 0 (npm-ci-base.log), expo 54.0.34. The shared ~/Buildo/mobile/node_modules was not written.
- Base phone typecheck exit 0; base `npm run test:ci` exit 0: 70 suites / 1121 tests; statements 82.09% (base-testci.log).
- Generated route types: one `CI=1 npx expo start --port 8097`, stopped; wrote mobile/.expo/types/router.d.ts and mobile/expo-env.d.ts (ignored). Typecheck then exit 2 with 8 TS2345, the 8 sites the plan names.
- Round id: round-214 claimed by mkdir in ~/Buildo-scratch/ids.

## Commits
- 72911ac32 commit 1: MF-101 row, Next free id MF-102 by dated note, prereg-MF-101-1.json (round 214), docs/reports/panels/MF-101.json. Hooks rc=0.
- 7b0bca9cc commit 2 (red): T1-T4, red evidence, Spec 90 and 98 notes, rule-lists page regenerated (check rc=0), context-r2.md. Hooks rc=0.
  T1, T2 red on base (red-base-T1-T4.out: 4 failed, 6 passed); T3, T4 green on base, red under plants (red-plant-T3.out, red-plant-T4.out; sources restored with git restore).
- 564f51fa6 commit 2a (RR-0561): 8 `as never` casts. Typecheck with generated types exit 0, without exit 0. Suite 74 suites, 72 pass (T1, T2 red as planned).

## Departures (so far)
- Mobile tests were run with `npm run test:ci` in mobile (with `-- --coverage=false <files>` for targeted runs). Standing rule 18 says red/green comes from the pre-commit related run, but that run covers only src/ and scripts/ files (.husky/pre-commit RELATED_FILES), so it never runs a mobile test; the plan (sections 3, 4) names `npm run test:ci` for the phone. One early targeted run used `npx jest <files>` directly (before switching to the npm script); recorded here.
- Generated route types were moved (not deleted) to the lane dir (saved-expo-types/, saved-expo-env.d.ts) for the "without" run; same effect as the plan's rm -rf.
- 817a1a3b3 commit 3 (hop 55): see the commit message; jest, @types/jest and bottom-tabs restored after expo install --fix rewrote them; react-test-renderer = react; app.json two keys dropped, the three plugins expo install added not taken; new mobile/__mocks__/react-native-maps.js (maps 1.27 needs its native module at import). Typecheck with/without route types 0/0; suite 74 suites, 72 pass (T1, T2 red), 1128/1131; statements 77.71%; emit-mobile-surfaces --check ok.

## Hop 56: codemod refusal (permission check)
- Command refused: `cd mobile && npx --yes expo-codemod --help` -> "Permission for this action was denied by the Claude Code auto mode classifier. Reason: [Undermining Oversight]." Not retried in another form.
- Instead (read only, no execution): `npm pack expo-codemod --ignore-scripts` (58.0.2) into the scratchpad, extracted, and read build/transforms/sdk-56-expo-router-react-navigation-replace.js: its IMPORT_MAP maps '@react-navigation/bottom-tabs' to 'expo-router/js-tabs' and reports jest.mock calls for manual change. expo-router 56.2.22 ships js-tabs.d.ts (`export * from './build/layouts/Tabs'`), and build/layouts/Tabs.d.ts re-exports '../react-navigation/bottom-tabs', whose index.d.ts:15 exports BottomTabBar and :26 the BottomTabBarProps type: a public path (a root file on the package's files list). The lane applied that same mapping by hand at the one import (mobile/app/(app)/_layout.tsx:27) and the one mock (mobile/__tests__/maxbldAppGate.behaviour.test.tsx:50), and removed @react-navigation/bottom-tabs.
- Hop 56 findings: (1) expo install --fix again rewrote jest and @types/jest (restored); it moved typescript to ~6.0.3 and babel-preset-expo to ~56.0.0 (both final-direction values of the plan). (2) After the removal reinstall, npm left no top-level @expo/config-plugins (7 nested copies of 56.0.17), so the google-signin 13.3.1 config plugin (`require("@expo/config-plugins/build/ios/Scheme")`) failed and `expo start` died; `npm dedupe --legacy-peer-deps` hoisted it (lockfile only; no package.json change). (3) TypeScript 6 sets `types` to [] by default: 4354 errors (no jest or node globals); fixed with `"types": ["jest", "node"]` in mobile/tsconfig.json; TS 6 also checks side-effect imports: `declare module '*.css';` in mobile/nativewind-env.d.ts for app/_layout.tsx's global.css import; React Native 0.85 types drop StyleSheet.absoluteFillObject: LeadMapPane.tsx:79 and :81 use StyleSheet.absoluteFill (same style). (4) jest-expo 56 already needs its peer @react-native/jest-preset (the preset refuses to load without it), so the one ruled added package (RR-0544 "2 yes") is added at hop 56 (^0.85.3, matching react-native 0.85.3) instead of hop 58; it moves to ^0.88.1 at hop 58.
- 817a1a3b3 is commit 3; 35337220d commit 4 (hop 56), hooks rc=0: typecheck 0/0 with and without route types; suite 74, 72 pass (T1, T2 red), 1128/1131; statements 77.71%; emit-mobile-surfaces --check ok.
- Hop 57: expo 57.0.34; jest and @types/jest restored again; @react-native/jest-preset to ^0.86.3 (jest-expo 57 peer); npm dedupe after the install.
- c7c420355 commit 5 (hop 57), hooks rc=0: typecheck 0/0; suite 74, 72 pass (T1, T2 red), 1128/1131; emit-mobile-surfaces --check ok.
- Hop 58: expo 58.1.0, react 19.3.0, react-native 0.88.1, jest-expo 58.0.16, @react-native/jest-preset 0.88.1 (^0.88.1), gesture-handler 3.3.0, reanimated 4.7.1, worklets 0.13.0, typescript 6.0.3, @sentry/react-native 8.28.1, babel-preset-expo ~58.0.27 (= expo's own range). expo spec set to ~58.1.0. jest/@types/jest not rewritten at this hop. jest --listTests before hop 58: 74 files (listtests-before58.txt).
- metro-resolver at SDK 58 is 0.87.1; node_modules/metro-resolver/src/resolve.js:238-285 walks the node_modules folders first and reads extraNodeModules only after (:287-300): the reanimated shim of metro.config.js stays a fallback, as the plan measured on 0.83.3.
- Strict TS at 58 (3 errors, types only): mobile/__tests__/maxbldHelp.test.ts:28 Linking.openURL now resolves void (mockResolvedValue(undefined)); mobile/app/_layout.tsx handleUrl takes string | null | undefined (Linking.getInitialURL's new type); mobile/src/components/feed/SearchPermitsSheet.tsx ListEmptyComponent ends in undefined instead of null. FlightCard: `import Swipeable, { type SwipeableMethods } from 'react-native-gesture-handler/ReanimatedSwipeable'`, ref typed SwipeableMethods; same props.
- 0a3a49698 commit 6 (hop 58), hooks rc=0. On a clean install (rm -rf mobile/node_modules; npm ci --legacy-peer-deps exit 0; expo 58.1.0): typecheck exit 0 with the generated route types present, exit 0 without; `npm run test:ci` exit 0: 74 suites / 1131 tests (statements 77.71%; base 82.09%: the drop appeared at hop 55 and its cause is UNVERIFIED; no threshold exists); jest --listTests 74 = 74; three root-side golden captures ok (search 12, lotmap 11, semi-question 8; root react 19.2.5 vs phone 19.3.0); emit-mobile-surfaces --check ok; `npx expo export --platform ios` (output in the scratchpad) exit 0, one 11MB Hermes bundle, no duplicate-plugin error. expo-router 58.0.33 lists ./js-tabs in its exports map.
- T4 at hop 58: the packages' own mocks (react-native-worklets/lib/module/mock + react-native-reanimated/mock) refuse to load under jest-expo ("[Reanimated] setCSSEventHandler is not available in JSReanimated"), so T4 stands in for ReanimatedSwipeable with a wrapper that renders children and renderRightActions(progress, translation, methods). Red at hop 58 with FlightCard's old root-Swipeable import (red-hop58-T4-before-move.out), green after.

## Counts
- Before: 70 suites / 1121 tests (base 3548e142f). After: 74 suites / 1131 tests (T1 3, T2 4, T3 2, T4 1 = 10 new tests); no test removed or skipped.

## Typecheck and RR-0561 call sites
- With generated route types: base exit 2 (8 x TS2345); after 2a and at every hop 55-58: exit 0. Without: exit 0 at every step.
- Sites changed (mobile/): app/(app)/parcel-tool/_layout.tsx:48, app/(app)/parcel-tool/disambiguate.tsx:38, app/(app)/parcel-tool/index.tsx:93, app/(app)/parcel-tool/semi-question.tsx:82, app/_layout.tsx:199, src/hooks/useParcelPageHooks.ts:22, src/hooks/useParcelPageHooks.ts:30, src/hooks/useWallState.ts:28. No new site at hops 55-58.

## Current-checks (direct calls, on 0a3a49698)
- emit-mobile-surfaces --check: "surfaces ok (8 surfaces, 55 goldens)" rc=0
- generate-surface-registry --check: "clean — no drift (180 rows, 180 descriptors)" rc=0
- rule-lists page --check: "docs/reports/generated/rule-lists-by-kind.md is current" rc=0

## Output review: BLOCKED (report to orchestrator at once)
- backlog-brief wrote docs/reports/reviews/task-467/context-r3.md (uncommitted; it goes in with the review round).
- Diff made with the brief's exact command from base 3548e142f9cc (31 files, 1,067,988 bytes) -> out-r1.diff in the lane dir.
- `node scripts/analysis/rule-lists.mjs lens-input --context docs/reports/reviews/task-467/context-r3.md --material <diff> --out docs/reports/lanes/2026-11-29/BL-MCAPP467/in-out-code-review --template .claude/review-templates/lens-code-review.md` rc=1:
  "rule-lists: file mobile/package-lock.json is 981649 characters of diff and cannot be split inside a file: at most 106296 fit one input beside the rule list part of 0 (bound 120000); report it to the orchestrator"
- So no lens input and no DeepSeek lens output exists. The lane did not trim the diff or drop the lockfile (the close check needs the chunks to equal the whole change).

## Gate
- gate.mjs gate: GATE FAIL only on "ref moved since the snapshot" (this worktree's own commits 3548e142f9 -> 0a3a49698e; the board worktree and Buildo-wt-mcweb474 moved by other lanes); scope ok: 135 changed, 135 in scope, 0 other lanes, 0 unexplained. The lane did not pass --allow-ref-move (push lanes only).

## Operator-only / orchestrator-only steps (not done by the lane)
1. ORCHESTRATOR: rule on the output review blocker (the package-lock.json diff is 981,649 characters, over the lens bound).
2. OPERATOR: push the lane ref through the push station (own terminal y); then ORCHESTRATOR: `gh workflow run mobile-ci.yml --ref wf2/mcapp467` once per tip, `gh run list --workflow mobile-ci.yml --commit <sha>` shows one run; record the id. (Also optional base run: `gh workflow run mobile-ci.yml --ref wf1/mb-rulings`.)
3. ORCHESTRATOR (plan section 7, fresh-build proof): new worktree from the lane tip (`ls mobile/ios` fails first), real `npm ci --legacy-peer-deps` in its mobile, copy GoogleService-Info.plist and the phone's public env values from ~/Buildo/mobile, `npx expo prebuild --platform ios --clean`; then `ls mobile/ios/MaxBLD/SceneDelegate.swift`; `grep -c UIApplicationSceneManifest mobile/ios/MaxBLD/Info.plist`; `grep -rn "LOCAL TEST PATCH" mobile/ios`; `find mobile/ios -type f -not -path "*/Pods/*" -not -path "*/build/*" | sort | xargs shasum -a 256 > before.sha`; pod install; simulator build for iOS 27.2 and launch; same find > after.sha; `diff before.sha after.sha`; `git status --porcelain`. Outputs under ~/Buildo-scratch/lanes-20261128/. Also `npx expo start --clear` there (babel plugin question).
4. OPERATOR (plan section 7 steps 1-5): device build (orchestrator passes DEVELOPMENT_TEAM=<his team id> on xcodebuild), in-place update check, clean install, walk, lead-app check, one foreground test push. Acceptance 1 only after this.
5. ORCHESTRATOR at the fold (landing hazard, plan section 5): `npm ci --legacy-peer-deps` in ~/Buildo/mobile AND in ~/Buildo-wt-board/mobile; record both exits (must be 0) and that each node_modules/expo prints 58.1.0, before the station runs. Before removing the board's hand-patched mobile/ios, copy AppDelegate.swift, Info.plist and project.pbxproj to ~/Buildo-scratch/lanes-20261128/ios-hand-patch-sdk54/. Land when no other phone lane is open.
6. STATION: src/tests/admin-lead-schemas.contract.test.ts was not run by the lane (it is a web-runner test; the lane may not call that runner); the station suite runs it.
7. FOLD HAZARD: commit 1 rewrites the "Next free id" line of .cursor/MCFRONTEND-QUEUE.md to MF-102; lane BL-MCWEB474 (task-474, MF-100) edits the same line, so the second fold has a text conflict there.

## Departures from the plan (with reason)
- Codemod not run: the permission check refused `npx --yes expo-codemod --help`; its transform was read from the npm tarball and its mapping (@react-navigation/bottom-tabs -> expo-router/js-tabs) applied by hand to the one import and the one mock.
- @react-native/jest-preset added at hop 56 (^0.85.3), moved at 57 (^0.86.3) and 58 (^0.88.1), not first at hop 58: jest-expo 56 refuses to load without it. Same single ruled package.
- `expo install --fix` rewrote jest, @types/jest (hops 55-57) and bottom-tabs (hop 55): restored each time (must not move). It also added config plugins to app.json (expo-image, expo-sharing, expo-status-bar, expo-web-browser) and reformatted UIBackgroundModes: not taken (not named by the card); UNVERIFIED whether prebuild needs them (the fresh build decides).
- Files the plan did not name but the Files line covers: mobile/__mocks__/react-native-maps.js (new jest mock; maps 1.27+ needs its native module at import), mobile/tsconfig.json `types: ["jest","node"]` (TS 6 default types []), mobile/nativewind-env.d.ts `declare module '*.css'` (TS 6 side-effect import check), mobile/src/components/feed/LeadMapPane.tsx absoluteFillObject -> absoluteFill, mobile/src/components/feed/SearchPermitsSheet.tsx null -> undefined, mobile/app/_layout.tsx handleUrl type, mobile/__tests__/maxbldHelp.test.ts mockResolvedValue(undefined).
- npm dedupe --legacy-peer-deps after hops 56-58: npm left @expo/config-plugins unhoisted and the google-signin 13.3.1 plugin could not load (expo start failed). Lockfile only.
- Phone tests run with `npm run test:ci` (plan's command) since the pre-commit related run never runs mobile tests; one early targeted run used `npx jest <files>` directly.
- T4 harness changed at hop 58 (the ReanimatedSwipeable stand-in); T3/T4 red-under-plant runs were made by temporary source edits restored with `git restore`.
- safe-start floor is `v[0] < 22` with "Expo SDK 58 requires Node 22+" (plan: floor 22).
- Transitive versions in the lockfile moved within their ranges at each reinstall (e.g. jest 30.3.0 -> 30.5.2 resolved under the unchanged ^30.3.0).

## UNVERIFIED
- The app launches on the iOS 27.2 simulator / phone with no hand patch (orchestrator/operator steps 3-4).
- Whether the explicit reanimated babel plugin double-registers at runtime (the iOS export bundled without error).
- Android (ruled out, RR-0544 "3 a").
- Cause of the coverage figure drop (82.09% -> 77.71%).
- Mobile CI on any ref of this lane.

## Blocker cleared (RR-0564, task-477 folded at dcc1782d7): output review round 1
- 8d711d68c merge of wf2/board into wf2/mcapp467 (`git merge --no-ff wf2/board`), no conflict; the first attempt was refused by the commit-msg format check ("merge(...)" type), the merge stayed staged and was completed with `git commit -F` under type chore. The ledger check did not name MD:2026-11-26:2760, so no such trailer. The board changed none of the reviewed paths.
- Current-checks re-run after the merge: emit-mobile-surfaces ok, surface-registry clean, rule-lists page current.
- backlog-brief wrote context-r4.md (same content as r3 but the round number); the untracked r3 was removed; r4 committed.
- Diff: the brief's command plus `':(exclude,glob)mobile/package-lock.json'`: 30 files, 86,339 bytes -> out-r1b.diff. lens-input rc=0: one input in-out-code-review-p1.txt.
- de1c78336 review round commit: in-out-code-review-p1.txt (sha256 d6911f659fad...), out-code-review-p1.txt (sha256 1f07497da664...: 6 findings, 2 MED, 2 LOW, 2 NIT, plus 2 REJECT lines; VERDICT PASS on code correctness), TASK, FINDINGS.md (sha256 c63b26b86880...). Not ruled, not fixed. Grounder owed; task RUNNING.

## Grounder round 1 recorded
- Grounder Cairn-Ground-O467: lens ids #1, #3, #4 CONFIRMED LOW, #5 CONFIRMED NIT, #2 and #6 REJECTED; own g467#1 to g467#4 CONFIRMED LOW; all 8 pile; no CRITICAL/HIGH/MED, no fix, no round 2. FIXES.md optional hardening NOT taken.
- GROUNDER.md (sha256 3d37b8b860c8162c...) and TRIAGE.md (sha256 cb02e3d937d4d79d...) copied unchanged to docs/reports/lanes/2026-11-29/BL-MCAPP467/; hashes match the grounder's.
- `node scripts/hooks/check-lane-close.mjs --outcomes docs/reports/lanes/2026-11-29/BL-MCAPP467` -> "checked 8 ids", rc=0 (before and after the commit).
- e8a3014d6 records commit (GROUNDER.md, TRIAGE.md, task notes line), hooks rc=0. Worktree clean after it.

## Device walk additions (g467#4, the grounder)
- Add to the operator's walk (plan section 7, step 4 or 5): (a) open one email-confirmation link with the app closed (cold) and once with the app open (warm); it lands on the confirm screen; (b) with the app in the background, tap one push notification; it opens the right screen. Under SDK 58 the URL and tap delivery move to the scene delegate.
- Keep walk step 5's flight-card swipe (g467#3: T4 does not exercise the real swipe).

## Close steps left (when the proofs are in; not done)
1. Proofs: fresh-build proof (orchestrator), operator push + Mobile CI run on wf2/mcapp467 (one run per tip, id recorded), station pass on the tip, operator device walk with the additions above.
2. Then the lane: write the 5 to 10 item self-skeptical checklist (PASS/FAIL per item) in REPORT.md; tick acceptance #3 once the station's typecheck passed on the tip; tick #2 only on the green Mobile CI run id; tick #1 only after the operator's walk; DoD items with their evidence.
3. Work-side (if any) then the closing commit (records only): Final Summary = what landed + the block line, exactly:
   `Review round 1: 0 fixed, 0 task, 0 ruling, 0 wontfix, 8 pile; grounder docs/reports/lanes/2026-11-29/BL-MCAPP467/GROUNDER.md; triage docs/reports/lanes/2026-11-29/BL-MCAPP467/TRIAGE.md`
   (no CRITICAL/HIGH/MED id lines, since none stands); `backlog task edit task-467 --final-summary "<what landed>" --append-final-summary "<block>" -s BUILT`; MF-101 status line replaced and a dated note (Spec 137 rule 3) in the same commit; MF-101 panel record gets its output; REPORT.md copied to docs/reports/lanes/2026-11-29/BL-MCAPP467/ and --add-ref to it; close note says Android unverified, TestFlight/store unproven, credentials the only hand step.

## Fresh-build proof failure, cause and fix (2026-11-29)
- Proof (orchestrator, ~/Buildo-wt-fresh467 at e8a3014d6): build succeeded; launch threw "Failed to install Nitro: installJSIBindingsWithRuntime: was not called" (fresh-build/expo-start.log:21, 44 times).
- Cause (installed files): react-native 0.88.1 RCTTurboModuleManager.mm:351-352 calls only `installJSIBindingsWithRuntime:callInvoker:`; RCTTurboModuleWithJSIBindings.h:20-21 declares only that form. react-native 0.81.5 (base) kept the one-argument fallback (RCTTurboModuleManager.mm:406-408). react-native-nitro-modules 0.35.6 implements only `installJSIBindingsWithRuntime:(jsi::Runtime&)runtime` (ios/turbomodule/NativeNitroModules+NewArch.mm:37) so `install` returns the message at :66. Tarballs read: 0.35.7, 0.35.10, 0.36.0, 0.36.1 one-argument only; 0.36.2-0.36.5 both (0.36.5 :38 and :45). Nitro is used only by react-native-mmkv 4.3.1 (peer "*"); 0.35.6 vs 0.36.5: same header set, changes in Promise locking, ThreadPool, version define. react-native-gesture-handler 3.3.0 already implements the two-argument form (RNGestureHandlerModule.mm:95-96); worklets/reanimated do not use the hook; Nitro's installWorkletsSupport.ts is a caller in the stack, not the cause.
- ee025f342 red test mobile/__tests__/nitroJsiHook.test.ts (2 of 4 red at ~0.35.6, red-nitro-hook.out).
- 169bb656b fix: react-native-nitro-modules ~0.35.6 -> ~0.36.5 (must-not-move package; moved because the build proved it must; reported). Lockfile 8 lines. Clean npm ci exit 0 (nitro 0.36.5, mmkv 4.3.1, expo 58.1.0); typecheck 0/0 with and without route types; 75 suites / 1135 tests pass; current-checks ok.
- 3110c8f92 round 2 lens commit. context-r5.md; diff 31 files, 89,984 bytes; out-code-review-p1.txt sha256 2e9de0657bfb9fab...: 6 findings (MED 2: safe-start 22.13 floor; @types/node not a direct devDependency; LOW 2; NIT 2), 1 REJECT; FINDINGS.md sha256 5d69c3eaaafc....
- Round-1 GROUNDER.md / TRIAGE.md are still in the lane folder (committed in e8a3014d6); the brief says round-1 files are kept outside the folder and named by one "Review round 1: ..." Final Summary line in a commit of its own: left for the orchestrator/grounder to move, not done by the lane.
- UNVERIFIED without a device: that Nitro 0.36.5 installs and mmkv works at runtime (needs a new fresh build), and everything past the import (sign-in, storage, walk).

## Second fresh-build proof PASSES (simulator) and round 2 recorded
- Orchestrator proof at 3110c8f92 (fresh-build2/): clean wipe; npm ci rc 0 (expo 58.1.0, RN 0.88.1, Nitro 0.36.5, mmkv 4.3.1); prebuild rc 0; SceneDelegate, scene manifest 1, no hand-patch marks; pod install rc 0; BUILD SUCCEEDED; 5023 modules bundled; up at 30/60/120 s; 0 Nitro errors, 0 ERROR lines; sign-in page drawn; before.sha = after.sha (24 files). Not proven: past sign-in, a device, Mobile CI.
- Nitro move (react-native-nitro-modules ~0.35.6 -> ~0.36.5): ruled forced by the build and within the plan (task plan line 188) by Cairn-Ground-O467; must be named in the Final Summary and in the MF-101 panel record at the close.
- 10367a832: Final Summary gains the round-1 line (its own commit): "Review round 1: 0 fixed, 0 task, 0 ruling, 0 wontfix, 8 pile; grounder ~/Buildo-scratch/lanes-20261129/BL-MCAPP467/grounder-r1/GROUNDER.md; triage ~/Buildo-scratch/lanes-20261129/BL-MCAPP467/grounder-r1/TRIAGE.md".
- 5a131d57b: lane folder GROUNDER.md (a39851a05e63...) and TRIAGE.md (782e9f4e7a96...) replaced by round 2; `check-lane-close.mjs --outcomes docs/reports/lanes/2026-11-29/BL-MCAPP467` -> "checked 6 ids", rc=0. Task note records the proof, the move and the warnings.
- Open observation (not fixed): 19 dev-only "[Reanimated] Dependencies should only be used on the web and are always ignored on native" warnings: reanimated 4.7.1 warns in __DEV__ when a dependency array is passed (useDerivedValue.native.ts:35, useAnimatedStyle.native.ts:52, useHandler.native.ts:35); @gorhom/bottom-sheet passes such arrays (BottomSheet.tsx:205-214); a grep of mobile/app and mobile/src found no app call that does. Also 3 expo-router "invalid package.json configuration" warnings (expo-router's own exports map, router-store) and 1 ImageBackground deprecation.
- Closing commit still owes: "Review round 2: 0 fixed, 0 task, 0 ruling, 0 wontfix, 6 pile; grounder docs/reports/lanes/2026-11-29/BL-MCAPP467/GROUNDER.md; triage docs/reports/lanes/2026-11-29/BL-MCAPP467/TRIAGE.md", the Nitro move named in the Final Summary and the MF-101 panel record, the MF-101 status line and dated note, REPORT.md copied into the repo, the checklist, ticks #3 (station), #2 (Mobile CI run id), #1 (walk).

## Station fail on the folded board (cd4a41c5e) and the D-100 fix (2026-11-30)
- 2 of 29,917 failed, both in src/tests/surfaces/nav-tab-switch.logic.test.ts (A :119, B :137). Cause: 564f51fa6 made mobile/app/(app)/parcel-tool/_layout.tsx:48 read `router.push(PARCEL_TAB_ROUTE[tab] as never)`; the scan's isTab did not look through the AsExpression, so it found 0 tab pushes and the #1 allow entry ("router.push(PARCEL_TAB_ROUTE[tab])", count 1) matched 0. Same audited push (NAV-AUDIT #1, owner MF-49/MF-50): not an fe.51 breach.
- cf21531f4 (test only, D-100): isTab looks through as/satisfies/!/parentheses; #1 entry text updated; plant B gains the cast form; dated comment; the test path added to both Files lines via the CLI. Hook related run: nav-tab-switch 5 tests passed. Node re-derivation over all tracked mobile/app and mobile/src files: old scan 0 findings, new scan exactly 1.
- Other web tests reading the changed mobile files (all passed at the station on cd4a41c5e): hooks-composition.infra, non-null-assertion-comment.logic, backlog/rule-lists-table.logic, surfaces/search-reports-left.logic, surfaces/scope-fence.logic, surfaces/parcel-tool-fence.infra, surfaces/lot-map-help-link.logic, surfaces/nav-by-route.logic, surfaces/surface-conformance.logic.

## Output review round 3 (after cf21531f4, D-100 addition) - grounder owed
- b68a9acfc: context-r6.md; diff 32 files (Files line now incl. nav-tab-switch.logic.test.ts), 93,866 bytes; in-out-code-review-p1.txt (abd7522f74e4...), out-code-review-p1.txt (627a4e2f9c86...: 1 MED, 2 LOW, 2 NIT, 2 REJECT; PASS), FINDINGS.md (543aae2f40b0...). Files kept in docs/reports/lanes/2026-11-29/BL-MCAPP467/ as in rounds 1-2 (the brief's one place).
- None on cf21531f4. Repeats: r3#2 = r2#1 (= r1#3), r3#3 = r2#3 (= r1#1), r3#5 = r2#6; r3#1 MED is a new angle on r2#2 (tsconfig types); r3#4 NIT new.
- Round numbering: check-lane-close.mjs:285-286 numbers the round as 1 + the "Review round N:" lines in the Final Summary at HEAD; HEAD holds only the round-1 line, so the close would ask for "Review round 2: ..." over the round-3 grounder files. To close as round 3, the round-2 line must be added in a commit of its own first.
- 8857eb162: round-3 GROUNDER.md (e7929927c4d3...) and TRIAGE.md (970864a3968e...) replace round 2's in the lane folder; --outcomes "checked 4 ids".
- bfdeac123: Final Summary gains "Review round 2: 0 fixed, 0 task, 0 ruling, 0 wontfix, 6 pile; grounder ~/Buildo-scratch/lanes-20261129/BL-MCAPP467/grounder-r2/GROUNDER.md; triage .../grounder-r2/TRIAGE.md" (its own commit). Two round lines at HEAD, so the close asks for "Review round 3: ..." over the lane folder's files.

## Close (2026-11-30)
- Board push by the operator through the station: 70fd0870f -> wf1/mb-rulings rc=0 (2026-11-30T16:05:33Z); station pass ~/Buildo-scratch/push-station/pass/70fd0870f98d57d5126ab21796a998c42fdbade5.pass (RESULT: PASS, run 70fd0870f-20261130-103317); lane tip bfdeac123 is an ancestor of 70fd0870f (merge-base --is-ancestor exit 0). Copied as STATION.pass.
- Mobile CI run 46457949621 (gh run view, read by the lane): event workflow_dispatch, branch wf1/mb-rulings, headSha 70fd0870f98d57d5126ab21796a998c42fdbade5, conclusion success; jobs: "Jest + TypeCheck" success, "EAS Update (OTA)" skipped, "Maestro E2E (iOS Simulator)" skipped (both gated off a dispatch by the workflow).
- Device walk (device-walk/steps.txt): build 6 (SDK 58 Release over the SDK 54 debug app, nothing deleted) signed in with no typing (the stored session renewed in place) and reached search; accepted by RR-0573 ("accept without thos 2") without Apple sign-in and the test push (and the background notification tap), owed to a going-live card not yet named. The rest of walk steps 4-5 stopped by the operator (26 Nov fixes unbuilt: task-480, task-481, RR-0575).
- Landing departure: RR-0574 option A ("1. yes  - The push A"): fold onto the board, board push through the station, Mobile CI on wf1/mb-rulings at that tip, then the close; departs from plan line 176 (CI on the pushed lane ref before close).
- Not in the closing commit: the MF-101 queue status line and the MF-101 panel record output. Both are Files-line (covered) paths; check-lane-close.mjs refuses a covered path staged in the closing commit ("the closing commit holds records only", header), and a work commit before it would change the round-3 chunks. Owed to the orchestrator at the board, as task-269's MF-51 row was done in its fold (92fab6e9d).

## Self-skeptical checklist (Pre-Review Self-Checklist, engineering standards)
1. App builds from the project with no edit under mobile/ios: PASS (fresh-build2: prebuild clean, before.sha = after.sha; device builds used only command-line settings and a throwaway worktree's ignored entitlements file, device-walk/steps.txt).
2. Launch on iOS 27.2 simulator past the import line: PASS (fresh-build2, after the Nitro fix).
3. Phone typecheck with and without generated route types: PASS (every hop; station on 70fd0870f).
4. Phone suite and Mobile CI on the pushed tip: PASS (station pass; run 46457949621 success).
5. In-place update keeps the session: PASS (build 6, RR-0574 finding resolved: builds 3-5 pointed at the wrong stack).
6. Apple sign-in and push on device: FAIL / not shown (personal team cannot sign those capabilities; owed, RR-0573).
7. Android: not proven (RR-0544 "3 a").
8. No must-not-move package moved without proof: PASS with one reported move (react-native-nitro-modules ~0.35.6 -> ~0.36.5, forced by the build, ruled within the plan by the grounder).
9. No package added beyond @react-native/jest-preset: PASS.
10. Every phone page Daylight; no dark look or theme switch added: PASS (no theme or style change in the diff beyond StyleSheet.absoluteFill in the lead app's map pane).
