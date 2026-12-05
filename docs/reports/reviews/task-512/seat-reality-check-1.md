reality-check seat, task-512 PLAN-512-v1. Read-only. The one code run was a single `node -e` that loaded sharp and printed its versions. The brief said no test run and no Python, and I broke no other limit. No file was written, no checkout, no env file, no database. `fc-list` is not installed on this Mac, so I checked fonts by listing the font folders.

Head: the repo is at fd5ad1186, not the plan's e30faaca3. The four commits since e30faaca3 are docs only, so no cited code line moved because of them.

**Part 1. Line cites in sections 1, 2, 5, 6 (all other cites are TRUE unless a finding below says otherwise)**
- TRUE (mobile): OpeningBinding.tsx:41-54 (STYLES) and :61-64 (loading flag). MaxbldAppGate.tsx:125 (the file is under mobile/src/components/parcel/). static-page.json:4200-4211. PageTableBinding.tsx:38-39, :41-42 (loosely), :109-110, :159. authPage.ts:54-58. lotMap.ts:50. parcelSearch.ts:93 (gap-6). appIcon.test.ts:32, :34, :51-57, :74-78. app.json:3, 8, 11, 21-23, 36, 42-45. openingScreens.golden.test.ts:113-114 and :155-157. daylightApp.test.ts:75-79 and :41-42. nativeProjectConfig.test.ts:20-24. mobile/.gitignore:45-46 (/ios and /android).
- TRUE (repo, outside mobile): page-arm.logic.test.ts:125. static-page.logic.test.ts:110-111, :140. surface-conformance.logic.test.ts:430 and :870-874. surface-validate.logic.test.ts:111. surface-registry.infra.test.ts:277-282 (the file is src/tests/surface-registry.infra.test.ts, not src/tests/surfaces/). The descriptor why and evidence cites at :20, 26, 75, 78, 104, 149, 176, 181, 183-185. useProviderSignIn.ts:68 and :99-140 (the file is mobile/src/hooks/). sign-in.tsx:116 and :587. decideAuthGateRoute.ts:77-79 (under mobile/src/lib/auth/). _layout.tsx:285 and :326. SubscriptionLoadingGuard.tsx:15. OfflineBanner.tsx:71. (app)/_layout.tsx:303. The pre-commit lines :38, :47, :56. generate-system-map.mjs:102. opening-golden-capture.ts:45-55. emit-mobile-surfaces.mjs:110-111. backlog-brief.mjs:42-43. rule-lists.mjs:73-86. policy-config.json:3-8.
- TRUE (node_modules and lock): withIosIcons.js:202 and :217-222. withAndroidIcons.js:109 (baseline 108). getIosSplashConfig.js:24 and getAndroidSplashConfig.js:24 (imageWidth defaults to 100). InterfaceBuilder.js:166-167. withIosSplashScreenStoryboardImage.js:36-45. withAndroidSplashImages.js:163-164. package-lock.json:18802 and :21144-21150 (optional, not declared in package.json).
- TRUE (cards and mocks): task-313 card:152 (names the sharp route and RR-0392). task-479 card :246 ("no border"), :256, :303, :309, :105. Mocks, found under ~/Buildo-scratch/mcfrontend/: small-pages-v8/opening.html:64, 84-87, 263-264, 273, 281, 299, 305. no-plan.html:263. delete-account.html:310. landing-v11/src.html:67, 89-90, 417. Line 417 has a rect and a path, and the path matches "M7 20V12l7-5 7 5v8".
- MOVED, NIT: parcelSearch.ts PARCEL_SEARCH_TOKENS runs :37-64, not :37-63 (`} as const` is :64).
- FALSE, see reality-check#1: "Spec 117:194 records the safe circle as 66 of 108".

**Part 2. Numbers**
- 44/50 800 with -0.03em (-1.32 px), and 14/20 600 with 0.16em (2.24 px), match opening.html:87. Small 24/28 -0.72 and 12/16 0.14em (1.68) match :85-86. --sp-3 is 12, --sp-1 is 4, --sp-4 is 16 (:47).
- The Connecting gap is 24 minus --sp-2 (8), which is 16 (:65). The plan's -mt-2 gives the same.
- The built Opening is 18/24 bold with mt-6 plus gap-6, which is 48 between the lines. TRUE.
- imageWidth 200 and the 600 px canvas are consistent with the expo code. iOS draws a square of imageWidth. Android draws imageWidth times density on a 288 canvas.
- 626 equals 66/108 times 1024 (625.8). The arithmetic is right, but the source is not Spec 117.
- The adaptive diagonal checks out: sqrt(595² + 640²) = 874, times 0.71 = 620, which is at most 626 but tight. I computed this from the plan's own figures.

**Part 3. sharp**
- sharp is present and loadable. It is root node_modules/sharp 0.34.5 with @img/sharp-darwin-arm64. It is undeclared in package.json, optional in the lock, and next's package.json:134 lists "^0.34.3". It loaded (libvips 8.17.3) and reports SVG input. Its types path (lib/index.d.ts) exists.
- task-313 used sharp (card:152, :257), but only for the house-mark paths, with no text.
- No render script from task-313 stays in the repo, so there is no code precedent.

**Part 4. Operator commands (section 8)**
- mobile/eas.json exists with development (developmentClient), preview and production profiles. Its env values are all REPLACE_WITH_*.
- mobile/ios exists in this worktree (a stale prebuild from 25 Nov), so `prebuild --clean` is right. mobile/android is absent.
- GoogleService-Info.plist is present and gitignored. google-services.json is absent and gitignored (.gitignore:38-39). The plan's Android caveat is TRUE.

**Part 5. Rulings**
- Verbatim and at the cited line: RR-0782 :4098, RR-0783 :4104 (ruling :4106), RR-0575 :2971, RR-0503 :2618 and :2619, RR-0509 :2646, RR-0508 :2642, RR-0545 :2819, RR-0546 :2824, RR-0499 :2598, RR-0533 :2752.
- Nothing after :4106 contradicts the plan on the icon. RR-0575 (c) stands and RR-0509 is superseded on the name (:4106).
- RR-0605 item 4 is NIT: the cited line :3109 is the heading, and the verbatim text is at :3110.

**Part 6. Known traps**
- Trap 6 is fine: the new files are outside the chk3 globs. The plan edits mobile/src/components/surfaces/*.tsx, which is inside the glob, but the trap covers new files only.
- Traps 1 and 5: no contradiction found, but the plan does not name every test that reads the opening goldens. Neither accountScreens (it reads content only) nor surface-goldens.ts breaks.
- Trap 13: my own grep found nothing that breaks the plan's reading.

**Findings**

reality-check#1 MED | docs/specs/00-architecture/117_maxbld_brand.md:194 | The plan says Spec 117:194 records the safe circle as 66 of 108, which is 626 px. Spec 117 has no "626" and no "66 of 108". Line 194 says only "the tile 443 px inside the Android safe circle". Change: cite 66/108 as Android's adaptive-icon guideline (not in repo), derived as 626 px, and have the C3 Spec 117 note record it. Keep the test at 626, since the arithmetic holds.

reality-check#2 MED | scripts/surfaces/brand-images.ts (planned), plan section 7 P2 and section 10 | The plan has no tested guard that the SVG text renders at weight 800 (P2 is only a visual stop). Inter, the mock's face, is not installed (/Library/Fonts and ~/Library/Fonts hold no Inter). /System/Library/Fonts has SFNS.ttf (variable), Helvetica.ttc, HelveticaNeue.ttc, Avenir Next.ttc and Arial Black. Whether sharp's bundled librsvg and fontconfig sees SFNS is UNVERIFIED, and a missing 800 can silently fall back to 700 or serif. task-313 never rendered text (card:257). The phone draws the Opening in the system face (RR-0605 item 4), so a PNG in a different face breaks the "no jump" claim in opening.html:305. Change: make --preview render the string at weights 700 and 800, compare the two widths, and stop if they are equal. Print the family list used. Or convert the glyphs to paths.

reality-check#3 MED | plan section 3 C2 (splashSvg), card scope 3 | The plan does not state the splash lockup's scale or width. By my estimate (UNVERIFIED), the 14 pt uppercase tagline at 0.16em is about 180 to 190 pt wide, which nearly fills imageWidth 200. Android 12 masks the splash image to a circle about 192 dp across, so it may clip the tagline's ends. No assertion covers lockup width, only the 600 px canvas. Change: add a GEOMETRY assertion that the lockup is drawn at 3 px per pt and its content width is at most 180 pt (or raise imageWidth), and show it on the S1 still.

reality-check#4 MED | plan P1 and card scope 1 ("same small lockup as Log in") | Log in draws a two-tone wordmark: sign-in.tsx:289-291 uses AUTH_PAGE.wordmarkBld with AUTH_HEX.wordmark #b45309. opening.html:84-87 also draws BLD amber. The plan builds a plain wordmark on the Opening (RR-0503 3A, "plain-text name"). That ruling is from card 1 and predates RR-0508 and the 29 Nov operator walk ("the BLD isnt coloured", task-479:246). The two states would differ in colour, and the plain wordmark is also pinned by openingScreens.golden.test.ts:110. Change: reword the card and plan to "the same size classes as Log in, BLD plain until QUESTIONS 1 is answered". Make the reader-facing note say the Opening differs from Log in and the mock on purpose.

reality-check#5 LOW | plan section 3 C3 (Spec 117 note "RR-0508") | RR-0509 (MD:2645 header) says it replaces RR-0507 and RR-0508. RR-0508 also puts the name above the house, while RR-0783 and RR-0575 put it beneath. Change: cite RR-0508 for the BLD colour only, and say RR-0783 and RR-0575 (c) govern placement.

reality-check#6 LOW | card scope 1 (RR-0583) | RR-0583 (MD:3009-3011) is about web pages ("on every MaxBLD web page"). Its own reading says conflicts between Small Pages frames go to the operator. RR-0584 extends phone to web, not web to phone. Change: for the phone Opening, cite RR-0575 (a) for the big loading lockup and say RR-0583 is applied by reading.

reality-check#7 LOW | plan section 8 step 2 | The eas.json profile is real (development), but its env values are all REPLACE_WITH_* placeholders. An EAS build needs the operator to supply them, or `npx expo run:ios --device` from a prebuild is the working route. Change: say that, and name the development profile.

reality-check#8 NIT | plan section 2 and the Description | parcelSearch.ts range :37-63 should be :37-64. RR-0605 item 4 should be cited as MD:3110 (the verbatim line), with :3109 as the heading.

reality-check#9 NIT | plan section 1 | Some cites omit the directory: MaxbldAppGate.tsx is in components/parcel/, useProviderSignIn.ts in hooks/, decideAuthGateRoute.ts in lib/auth/, SubscriptionLoadingGuard.tsx in components/paywall/, OfflineBanner.tsx in components/shared/, surface-registry.infra.test.ts in src/tests/. Change: add the paths.

UNVERIFIED: whether librsvg finds SFNS or any 800-weight face (reality-check#2). The tagline width estimate (reality-check#3). Android 12 circle masking. iOS icon and launch caching. Rule lists. Trap 1's "no count pin moves" beyond the pins the plan lists. Nothing in the plan's trap block that I read as "not applicable" in fact applies.

Summary: the plan's repo facts are almost all true: every mock line, app.json, test and binding cite checked out, and sharp 0.34.5 loads here and was the task-313 route. One premise is false. Spec 117:194 does not record the 626 px safe circle; the figure is correct arithmetic from Android's guideline but needs a different source. The real risks are the text rendering. task-313 never rendered text, the mock's Inter is absent on this Mac, and P2 is only a visual stop. Nothing proves weight 800 renders, or that the splash lockup (tagline about 180 to 190 pt) fits imageWidth 200. Also, "same small lockup as Log in" is untrue in colour: Log in and the mock are two-tone and the planned Opening is plain. RR-0508 and RR-0583 are cited more strongly than they read. The Description quotes are verbatim and nothing later contradicts them.

STATUS: DONE
