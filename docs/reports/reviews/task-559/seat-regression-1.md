Seat: regression
Head: 66f8fc550fc8830d9ea966678e7c1ca162303ce0
Plan: task-559 at 66f8fc550fc8830d9ea966678e7c1ca162303ce0 (PLAN-559-v1)

Method. I read the plan text in full and the card Files line at this head. The plan cites 8642414b3, which is this head's parent, and the commit between them is records only. I read each file the plan edits or leans on: metro.config.js, package.json, expoSdkPins, appShell, routerHygiene, spec99.mandates, nav-by-route, surface-conformance, Spec 98, the standard, tsconfig and the root playwright config. I used git log for why they exist and grep for their readers. Everything was read-only: no tests, no Expo and no bundle were run. Anything that depends on Metro or Expo runtime behaviour is under UNVERIFIED.

### regression#1 MED: The plan's web resolveRequest can bypass NativeWind's resolver.
- mobile/metro.config.js:5 calls withNativeWind, which installs its own resolver.resolveRequest.
- That function wraps whatever resolveRequest existed when it ran, or else context.resolveRequest, and it handles the global.css input (mobile/node_modules/react-native-css-interop/dist/metro/index.js:32 and :119-123).
Change asked: State in C2 and TRIAL.md that the web branch is assigned after withNativeWind, wraps finalConfig.resolver.resolveRequest, and falls through to that function (not context.resolveRequest) for every request that is not a stand-in.

### regression#2 MED: The guard form is weaker than the plan's own precedents.
- Section 5 uses an early return, if (!__DEV__) return a Redirect, and then reads the dev body.
- The cited precedents, mobile/app/_layout.tsx:191 and mobile/app/(app)/flight-board.tsx:124, are positive if (__DEV__) { ... } blocks around a call. They are not render guards. mobile/__tests__/routerTelemetry.test.ts:66 also matches only that positive form.
- My judgement, unverified: Metro's constant folding drops the dead branch of an if, but code after an unconditional return, including the require of ReportPageHost, stays in the dependency graph. The harness body and its window.__REPORT_COMPARE__ reader would then ship in production.
- This is not a way past sign-in. The body never runs when __DEV__ is false. A signed-in person is moved on by mobile/src/lib/auth/decideAuthGateRoute.ts:78-83 and :94.
- The plan's assertion 1 (guard is the first statement) locks the weaker form in.
Change asked: Wrap the body and the require in if (__DEV__) { ... }, with the redirect on the else path, or use a thin route file that requires a dev component inside that block. Restate assertion 1 to match. Add a production-export grep for window.__REPORT_COMPARE__ to M2, or keep the UNVERIFIED line and add a dated owed check.

### regression#3 MED: The metro.config.js edit falls inside surface-conformance C-2.
- src/tests/surfaces/surface-conformance.logic.test.ts:109-120 walks the whole mobile/ folder for .js, .ts and .tsx, which includes mobile/metro.config.js and mobile/src/mocks/web/*.
- :158-185 flags any non-literal require( or import( specifier unless the file is under test_globs. scripts/surfaces/_schema/bindings.json:98 sets test_globs to src/tests/**, mobile/__tests__/** and mobile/__mocks__/**.
- Section 5 states the literal-specifier rule for the route, and section 6c states it only for the stand-ins. metro.config.js is not named.
Change asked: Extend the literal-specifier rule to metro.config.js. Have the web branch return a filePath built with path.resolve (as lines 13-16 already do) and not use require. Add the test to the section 12 related run.

### regression#4 MED: The stand-ins in mobile/src/mocks/web are walked by the phone source lints.
- mobile/__tests__/spec99.mandates.lint.test.ts:52-75 walks every .ts and .tsx under mobile/src and mobile/app, comment-stripped.
- mobile/__tests__/routerHygiene.lint.test.ts:182 runs a whole-store-read check as a per-file test on every .tsx under app and src/components.
- mobile/__tests__/surfaceRenderer.smoke.test.tsx:214-217 scans for Image imports from react-native.
- Section 5 lists these for the route. Section 6c lists only the Image and vendor limits for the stand-ins.
Change asked: State that the stand-ins keep clear of Image, console calls and store hooks, and name their file extensions. The existing mobile/src/mocks/reanimated-shim.js is .js, which the .tsx-only walkers skip.

### regression#5 LOW: The reanimated redirect behaves unknown-ly on web.
- mobile/metro.config.js:13-16 (from commits 96e3d8cf5 and 18e699ff6, Expo Go and Maestro) sets extraNodeModules.
- As I recall, Metro uses extraNodeModules as a fallback, so on web it either does nothing (the real reanimated resolves first) or substitutes the shim.
Change asked: Have the trial record which one happens on web, and say so if it is the shim, because that changes what a layout measures.

### regression#6 LOW: The dependency install needs a lockfile check.
- mobile/package.json has neither react-dom nor react-native-web today. react-dom appears in mobile/package-lock.json only as optional peers (:1967, :2191, :4637, :4724).
- Both planned versions match the Expo table (mobile/node_modules/expo/bundledNativeModules.json:104 and :106). mobile/__tests__/expoSdkPins.test.ts:53-70 passes with react-dom exact and react-native-web exact or tilde.
- The lockfile is exempt from review size and check-task-files, so churn beyond the two packages would not be seen.
- .github/workflows/mobile-ci.yml runs npm ci --legacy-peer-deps and fails on a lock that is out of sync.
Change asked: After the second install, record the changed-line count of mobile/package-lock.json in NEXT.md and confirm npm ci --legacy-peer-deps completes, before C2 merges.

### regression#7 LOW: One citation is wrong.
- Section 14 says tsconfig.json:26-27 includes tests/e2e/*.ts. Line 26 is include with **/*.ts and **/*.tsx, and line 27 is exclude (node_modules, scripts, mobile).
- The result is the same: root tsc type-checks the new config and measure file, and pulls scripts in through the allowJs import.
Change asked: Correct the cite, and state that root tsc must pass with the Playwright import in the measure file.

### regression#8 LOW: A signed-in developer cannot reach the harness.
- mobile/src/lib/auth/decideAuthGateRoute.ts:78-83 sends a signed-in user in (auth) to the Lookup. Confirm is the only exception.
- The harness works only with no user.
Change asked: Say so in TRIAL.md or NEXT.md, and say the measure run must not seed a session.

### regression#9 NIT: Checks that came back clean.
- Jest is unaffected. mobile/package.json:83-93 is the only jest config (preset jest-expo, no resolver key), and metro.config.js is named only in a comment in mobile/__tests__/accountScreens.golden.test.ts. A web-only branch gated on platform === web leaves native resolution as it is (unverified without a bundle).
- Version-pin tests are unaffected. expoSdkPins, nitroJsiHook.test.ts:27-39 and appIcon.test.ts:62-69 read other entries only. src/tests/hooks-composition.infra.test.ts:628 splits Spec 98 on the section 5 and 6 headings, and the note sits before the section 5 heading. src/tests/backlog/rule-lists-table.logic.test.ts:152 and :211-218 pin the exempt list and npm ci in Mobile CI, and both stay unchanged.
- Web config exists. mobile/app.json:34-35 sets web.bundler to metro (Phase 0 commit 96e3d8cf5), and @expo/metro-runtime 58.0.17 is installed.
- Route tests are unaffected. mobile/__tests__/appShell.test.ts:29-31 and :56-59 read only mobile/app/(app). daylightApp, phoneGate.coverage and the spec99 mandates read named (auth) files and do not list the folder. src/tests/surfaces/nav-by-route.logic.test.ts:46-50 walks mobile/app/(auth), and its rules NAV-1 to NAV-6 do not treat a Redirect element as a violation. mobile/app/(auth)/_layout.tsx is a plain Stack. Nothing counts routes. typedRoutes is true, but .expo/types is gitignored and generated.
- Spec readers are clean. docs/specs/02-web-admin/mcadopt-standard.md has no reader under src/tests, mobile/__tests__, scripts or .husky. Line 33 is A1 at this head. Spec 98 :111 and :113 are as the plan says. Readers by content are only hooks-composition.infra.test.ts:628, a comment cite in pageTable.logic.test.ts, and the 122 split manifest by path. The Spec 137 7.6 hash is computed by scripts/analysis/rule-lists.mjs:71-88 from Spec 137, which this card does not edit. src/tests/spec-notes-1b.logic.test.ts:20 reads Spec 100 only.
- e2e is clean. playwright.config.ts:17 sets testMatch *.spec.ts, so the new .measure.ts and .config.ts are not matched. package.json:55 and scripts/mctest/nightly.mjs:59 call the root config. No workflow under .github runs tests/e2e, knip.json ignores src/tests only, and nothing globs tests/e2e besides tsc.
- src/tests/surfaces has 83 files today. The readers that list files read their own subfolders or fixtures. I found no count of the test files.
- Deletes and re-pins: the plan deletes nothing (section 11 M5, Deleted: none) and no existing pin moves (expected_repin is empty, re-pins budgeted at 0/1,000 bytes). The reads above confirm this.
Change asked: None.

UNVERIFIED
Whether Metro drops the harness body or the require in a production bundle (no export was run).
Whether withNativeWind's resolver and the new web branch compose on web.
Whether Expo web start edits tracked files (mobile/tsconfig.json, mobile/app.json).
Whether the web load of the root layout providers works.
Whether the Spec 137 section 7.6 hash still matches a3e9643dc17f (not recomputed).
The size of the npm lockfile churn.
How extraNodeModules behaves on web.