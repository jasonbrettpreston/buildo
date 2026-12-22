# TRIAL.md, task-559 (MF-147), plan PLAN-559-v2 section 6: can the app's report be drawn in a browser from a test page

Run 2026-12-22 11:30 to 12:10 EST in the lane worktree; scratch scripts and outputs outside the repo (no mock page, mock text, screenshot or trial data committed).

## Inputs and versions
- Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v32.html, sha256 c7bb82118f733c422bef7a1921844aa7f0c7780427289090407175c07d8b51b2 (re-hashed at the trial: matches).
- Packages added (mobile devDependencies): react-dom 19.3.0 and react-native-web ~0.21.4 (lock resolves 0.21.4), the Expo table values (mobile/node_modules/expo/bundledNativeModules.json:104, :106). npm wrote 0.21.4 with --save-exact; the spec was set to ~0.21.4 by hand and npm install --legacy-peer-deps re-run, as plan 6b says. Lockfile: 161 lines added, 0 removed. npm ci --legacy-peer-deps (the CI form) completes: added 1199 packages.
- Browser: the root runner core 1.59.1, chromium headless shell (browser version 147.0.7727.15), one headless launch OK; page.clock exists (typeof object).
- Expo CLI 58.1.22 (Metro from expo 58.1); Node v24.22.0 against Spec 98 Node 22 (98:128): a newer major, recorded, not a stop; npm 11.19.1.
- mobile/node_modules: met as a link to the board checkout; the lane removed its own link only and installed into its own real folder (npm ci), so the board checkout's packages were never rewritten.

## Point 1 (the stop condition): MET
- ReportPageHost with page_v21 at 390 by 844 through the harness route /report-compare: report-page testID present, 136 testIDs drawn, 18 report-o1 testIDs, the first non-zero report-o1 box 358 by 1735, no page error and no console error.
- Other test pages drawn with no page error: page_not_evaluated (135 testIDs), page_all_null (115), page_renovation (215), page_no_ad (135); the loading screens checking (report-checked-checking, 11 testIDs) and holding (16), error (report-error, report-retry) and miss (report-miss) draw their own screens inside report-host (no report-page testID, as the host draws them).

## Fixes against the bound (plan 6e: at most four, about 21,000 bytes)
- Fix 1, stand-in react-native-maps (mobile/src/mocks/web/react-native-maps.js): error without it: pageerror "(0 , _reactNativeWebDistIndex.codegenNativeComponent) is not a function" at react-native-maps/src/specs/NativeComponentGooglePolygon.ts:102 (imported by SurfaceRenderer.tsx:20).
- Not a code fix, recorded: the root layout's supabase client throws at load when EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY are unset (mobile/src/lib/supabase.ts:11-15). The measure server sets two placeholder values (a closed local port and a placeholder key) in its own process environment; no environment file is read and the drawn report makes no network call.
- Not needed: @gorhom/bottom-sheet, posthog-react-native and async-storage loaded on web with no error, so no stand-in was written for them (the sheet host report-sheet drew).
- Fix count 1 of 4. Bytes: git diff -U3 482fe9e6a over the route, metro.config.js, mobile/src/mocks/web and mobile/package.json = 4,990 bytes (bound about 21,000); the lockfile is exempt.

## Point 2: imitated 130% text
- Method: in the page, every element that holds a text node gets its computed font-size and line-height (when not normal) multiplied by the text factor, read for all first and then set inline (nested text multiplied once). This is what a phone's font scale does to Text and leaves padding and margins alone. react-native-web fixes the font scale at 1, so the real scale stays with the device look.
- Proven on one padding box (report-o1-size-tile): padding 24 16 12 12 px at 100 and at 130.
- o1 height ratio at 130 over 100: app 2088.7 / 1735 = 1.204; mock (article.opt of option-1, tsz 130 over 100) 1980.5 / 1751.1 = 1.131. Text switch status: imitated (the table headers list text values measured and imitated).

## Point 3: pair counts on the loaded mock (before any map was built)
- The mock applies its attributes through its own window.__v31k.apply(), as the mock lane's checks do; loaded as ?report&hint=0&ld=0&at=<option> (hd=1 for the renovation options).
- option-1 at 390 by 844, text 100: 381 data-el elements with own text, 323 keyed, 58 without a key (bypasses), 176 drawn, 15 data-el groups; option-2: 369, 316, 53, 172 drawn, 13 groups; option-r1: 146, 125, 21, 119 drawn, 12 groups. The page holds data-opt values lot, option-1 to option-8 and option-r1 to option-r6 (sheet parts carry data-opt; the drawn card's parts do not).
- The REPORT-v32 section F counts (319, 266, 53) are for the mock lane's own default view; each option records its own counts (plan 3f). The per-option shares paired by map, by text and unpaired are in each baseline table header (C6).

## Reanimated, resolver, export
- Reanimated on web: the real react-native-reanimated package resolves (its ReanimatedError text is in the exported bundle); the extraNodeModules redirect at metro.config.js:13-16 is Metro's fallback for a package that is not found, so it does not act while the package is installed. The redirect is kept unchanged.
- Resolver order: withNativeWind first; then the web branch wraps finalConfig.resolver.resolveRequest; a stand-in is returned only when platform is web AND REPORT_COMPARE_WEB is 1; every other request falls through to the wrapped function, or to context.resolveRequest when none existed (none existed at this head).
- Production export (plan section 5, R7): in mobile/, REPORT_COMPARE_WEB=1 npx expo export --platform web --output-dir <scratch folder outside the repo> exited 0 (about 10 s). The bundle holds no __REPORT_COMPARE__ (0 files); the route chunk report-compare-*.js is 284 bytes and returns only the Redirect to /(auth)/sign-in: the __DEV__ branch and its host require are gone. VERIFIED.

## Result
TRIAL: PASS. Point 1 met within the bound (1 fix, 4,990 bytes); point 2 imitated (app 1.204, mock 1.131); point 3 counted. The browser route stands; no simulator route is needed.
