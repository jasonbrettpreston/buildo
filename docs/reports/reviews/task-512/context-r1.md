# Review context for task-512 (no plan id) written 2026-12-04 by backlog-brief.mjs (round 1)

## Task
task-512 McApp card 10b: the Opening page with a larger MaxBLD, the house app icon with the MaxBLD brand beneath it, and the splash image, in Daylight (the later half of task-479)
status: LATER · milestone: m-9 · assignee: none · labels: LANE-PHONE, McApp

## Description
What it brings: when someone opens the MaxBLD app, the launch screen shows the MaxBLD lockup on the paper colour instead of plain white. While the first plan read runs, the Opening page draws the larger MaxBLD close to "Lot Intelligence", centred, as the approved splash frame does. Every other Opening state draws the same small lockup as Log in. The home screen shows the new simple house icon with the MaxBLD brand beneath it inside the image, with no border, and the app name still sits under the icon. This is the later half of task-479 (RR-0782 item 4).

Type: build (the card's front matter has no type yet; see the blocker in PLAN section 0).

Scope:
1. Opening page, built from Small Pages v8 opening.html.
 - Splash state (the built loading state): the larger lockup, centred, 44/50 800 with "Lot Intelligence" at 14/20 600, 0.16em, capitals, 12 apart (opening.html:87, :264, :64). Connecting… sits 16 below (opening.html:65, :273).
 - Offline, error, no plan and deleted: the small left lockup, 24/28 and 12/16 with 4 apart (opening.html:84-86, :299; no-plan.html:263; delete-account.html:310). These are the same classes as Log in (AUTH_PAGE.wordmark and AUTH_PAGE.tagline, mobile/src/constants/authPage.ts:54-58; RR-0583).
 - The change goes only through the binding's class table and two optional style fields of the shared page-table builder. Rows and content are unchanged. Goldens are regenerated and listed.
2. App icon: the landing-v11 house (src.html:417, path only, with no rect) above the two-tone MaxBLD (src.html:89-90, --wm #b45309 at :67), on full-bleed paper #f4f1eb, no border.
 - icon.png: 1024, opaque.
 - adaptive-icon.png: 1024, transparent, content inside the 626 px safe circle (Spec 117:194).
 - The files come from a repo script (SVG to PNG with the sharp that next already carries, as task-313 did).
 - The operator approves one still before any asset is replaced.
3. Splash image: an expo-splash-screen entry with image ./assets/splash-lockup.png and imageWidth 200. The lockup picture matches the Opening's splash state (opening.html:305 "Platform splash (expo-splash-screen) holds the same picture so there is no jump"). It has a test lock.
4. The stale account-linking sheet descriptor: the why texts and the sign-in.tsx evidence pointers that moved to useProviderSignIn.ts. Its census row is fixed and the two 127 registry pages are regenerated (task-479 note, card line 309).
5. A measured list of phone files still dark, each with an owner (PLAN section 2). No MaxBLD page is dark at e30faaca3, so nothing is built for this item.

Not in scope:
- The landing details and the red Delete account link (task-474, RR-0581).
- The update-app, ask-for-a-link and set-password phone pages (no owner; a gap for the operator).
- Web parts. The loading animation (task-499). Log in and Create account (task-479).
- favicon.png (Expo web is not used).
- Android monochrome and iOS dark or tinted icons.
- A two-tone wordmark on the Opening (QUESTIONS 1).
- The other 38 rows of the task-479 integration#7 census family and its three other descriptors.
- The dark tables left in parcelSearch.ts, which have no reader.

Dependencies: task-479 (BUILT; it supplied expo-splash-screen 58.0.15, the paper colour and the auth lockup classes). task-499 (the running phone lane; this card launches from the board after task-499 folds). No file of task-499's diff is on this Files line.

Files: scripts/analysis/bylaw-validation/coa-expected/prereg-MF-103-2.json, docs/reports/panels/MF-103.json, backlog/tasks/task-512 - McApp-card-10b-the-Opening-page-with-a-larger-MaxBLD-the-house-app-icon-with-the-MaxBLD-brand-beneath-it-and-the-splash-image-in-Daylight-the-later-half-of-task-479.md, docs/specs/00-architecture/117_maxbld_brand.md, mobile/src/components/surfaces/PageTableBinding.tsx, mobile/src/components/surfaces/OpeningBinding.tsx, mobile/src/constants/authPage.ts, mobile/__tests__/pageTable.logic.test.ts, mobile/__tests__/openingScreens.golden.test.ts, src/tests/fixtures/surfaces/mobile_parcel_opening/loading.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_opening/offline.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_opening/error.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_opening/empty.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_opening/miss.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_opening/unauthorized.mobile.json, mobile/__tests__/fixtures/surfaces/mobile_parcel_opening.goldens.json, scripts/surfaces/brand-images.ts, src/tests/surfaces/brand-images.logic.test.ts, mobile/assets/icon.png, mobile/assets/adaptive-icon.png, mobile/assets/splash-lockup.png, mobile/app.json, mobile/__tests__/appIcon.test.ts, scripts/surfaces/_schema/census/mobile-product.json, scripts/surfaces/platform_shared/F10/surfaces/overlay_account_linking_sheet.descriptor.json, docs/reports/generated/127-surface-registry.md, docs/reports/generated/127-surface-review-queue.md

Rulings, verbatim (MD = ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md):
- RR-0782 (MD:4098): "4. 479 as a new card or this card - this is important and needs the next phone slot (you said they were all finished the phone tasks) either close and open a new one or complete this one - use the right labels on this one - high priority optimized since its lamost finished.  It's next in line ont he phone front - correct?"
- RR-0783 (MD:4104): "The MaxBLD logo goes beneath it - this is the apple icon - the brand MAxBld will appear beneath the icon as part of it. As well as the name beneath the app itself."
- RR-0575 (MD:2971): "(1) APP SLpash page in Daylight on MaxBLD Small Pages with one addition make the MaxBLD bigger and tighten the spacing with LOT Intelligence ... (c) For the app logo for the app screen - I want to use a new icon - the one located beside Lot Intelligence on MaxBLD Lot Inteeligence artifact and landing page with the "MaxBLD" logo beneath the 2 dimensional house - we needed a simplier icon here."
- RR-0503 (MD:2618): "1 a ... 3. a". Item 3 A accepted "Connecting on the first failed try, plain-text name, no Help and Support link" (MD:2619).
- RR-0509 (MD:2646): "Let's go back to just the icon with out the name." Superseded on the name by RR-0783 (MD:4106).
- RR-0508 (MD:2642): "Also \" BLD\" of MaxBLD - should not be black but our agreed colour."
- RR-0545 (MD:2819): "ensure that we are using the MaxBLD Lot Intelligence aritfact in teh Daylight mode - this is the key approved landing page"
- RR-0546 (MD:2824): "All web is done in Daylight.  Every web or app page is in Dayligtht - no confusion"
- RR-0499 (MD:2598): "1a" (the lead-app screens stay in the code, unreachable).
- RR-0533 (MD:2752): "McApp - What happened to the old arifact with the saved lots - this new version is missing most of the key items" (build from the approved artifact).
- RR-0605 item 4 (MD:3109): "4. keep system font"

## Acceptance criteria

## Implementation Plan
PLAN-512-v1

Board HEAD read: e30faaca30952abd643917bf6891851dcbc0fc9b (wf2/board). Every cite below was read at this head this session, except cites into ~/Buildo-scratch, which are outside the repo.

#### 0. Blocker and the traps line
The planner brief refused, exact text: "backlog-brief: task-512 has no type: set it first with backlog task edit task-512 --type build (or fix); a card with no type gets no plan review and no launch gate".
- The card says "type: build" in its body (card:25) but not in its front matter (card:1-18). The brief checks the front matter (scripts/analysis/backlog-brief.mjs:42-43).
- I could not set the type (read-only). The orchestrator runs that edit, then re-runs the brief to confirm the line below.
- I computed the line with the brief's own function, knownTraps in scripts/analysis/rule-lists.mjs:73-86, at e30faaca3. It reports 14 traps.

Known traps: Spec 137 §7.6 sha256:dd765dcdab10
1: not applicable, no count pin moves: no binding module or mount is added (surface-conformance.logic.test.ts:430), and no state or golden is added (surface-validate.logic.test.ts:111)
2: applies, section 4 (Regenerations): every generated output is on the Files line with its generator
3: applies, section 3: commit messages name rows in words; MF-103 only in its own trailer
4: applies, the HEAD above; no line cite into task-499's diff (section 6)
5: not applicable, no page-table key is added or removed: static-page.json and the Opening content file are unchanged; only class tables move
6: not applicable, no new file under a chk3 glob (docs/reports/policy/policy-config.json:3-8); the new files are under scripts/surfaces, src/tests and mobile/assets
7: applies, section 5 (Readers and pins)
8: applies, section 1 C1: the loading flag comes from decideMaxbldGate through MaxbldAppGate.tsx:125
9: applies, section 4: the goldens' writer is opening-golden-capture.ts, and emit-mobile-surfaces.mjs writes the mobile copy
10: applies, the DESC Files line; this plan does not repeat it
11: applies, section 3 C0 and the close: prereg-MF-103-2 and every saved report are written once by their tools (rule-lists.mjs save-report)
12: applies, section 1 C1 and C3: 375 px and tablet are stated
13: not applicable, no no-value or placeholder copy is added: the images carry the ruled name MaxBLD and the content file's Lot Intelligence only
14: applies, section 2: the task-479 carried items (stale descriptor, interim splash note, D1 font) are built or listed

Rule lists, from `node scripts/analysis/rule-lists.mjs resolve --type build --letter 1-2` on the Files line, run at this head: eng-all, mobile-90, mobile-98, mobile-99, surface-136, step-132, plan-protocol, inc-1-2, ms-1-2. Exempt: none. Unmatched: none. I did not read these lists whole (UNVERIFIED); the lane reads them whole before C1.

#### 1. Premises (file:line)
- **Opening is drawn by the shared page-table builder.** OpeningBinding.tsx:41-54 passes one class table. Wordmark and tagline are both `text` rows with role header (static-page.json:4200-4211). Both are drawn with `styles.heading` (PageTableBinding.tsx:109-110), which is L.semiHeading, "mt-6 w-full text-lg font-bold leading-6 text-report-ink" (lotMap.ts:50): 18/24 bold, left aligned, in a column with gap-6 (parcelSearch.ts:93). So the two lines sit about 48 apart today.
- **The mock:** the splash state is .wm.big (opening.html:87), centred (opening.html:64, :263-264). The other states use the small lockup (opening.html:84-86, :281, :299).
- **The page-table builder accepts optional style fields** (barTitle at PageTableBinding.tsx:38-39; notice title and small at :41-42). The ScrollView's contentContainerStyle is fixed at :159.
- **The loading flag:** openingProps(s) sets loading when s.kind === 'loading' (OpeningBinding.tsx:61-64). MaxbldAppGate.tsx:125 calls openingProps({ kind: gate }).
- **Icon rules today:**
- appIcon.test.ts:32 pins icon.png at 1024 with colour type 2 (opaque); :34 pins the adaptive foreground at 1024; :51-57 pins the splash entry as exactly backgroundColor plus resizeMode; :74-78 plants splash-icon.png.
- app.json: icon :8, adaptiveIcon :21-23 (background #f4f1eb), favicon :36, splash entry :42-45, supportsTablet :11, name MaxBLD :3.
- **Expo SDK 58 plugin code** (mobile/node_modules):
- iOS icons: one 1024 image, removeTransparency with a white fill (@expo/prebuild-config/build/plugins/icons/withIosIcons.js:202, :217-222). So the source must be opaque paper, or the corners turn white.
- Android: the adaptive layer baseline is 108 (withAndroidIcons.js:109). Spec 117:194 records the safe circle as 66 of 108, which is 626 px of 1024.
- Splash: imageWidth defaults to 100 (getIosSplashConfig.js:24, getAndroidSplashConfig.js:24). iOS draws the image at imageWidth by imageWidth, scaled to fit (InterfaceBuilder.js:166-167; withIosSplashScreenStoryboardImage.js:36-45). The colour applies on iOS only with an image (task-479 card:303). Android draws imageWidth times the density multiplier on a 288 canvas (withAndroidSplashImages.js:163-164).
- **Render route:** root node_modules/sharp 0.34.5 is an optional dependency of next (package-lock.json:18802, :21144-21150), not declared. task-313 M9 used it the same way (task-313 card:152; RR-0392 "no new dependency").
- **Clear space:** padding at least the height of the "M" (Spec 117:202). No border (task-479 card:246, "There should be no border").
- **The stale descriptor** (overlay_account_linking_sheet.descriptor.json):
- The why texts at :75, :149, :181 and the evidence at :20, :26, :78, :104, :176, :183-185 point into sign-in.tsx.
- That code is now in useProviderSignIn.ts (linkingExpectedEmail :68; the link path :99-140). sign-in.tsx calls the hook at :116 and mounts the sheet at :587.
- The census copy must equal the descriptor (surface-registry.infra.test.ts:277-282 via generate-surface-registry --check).

#### 2. The measured dark list (scope 5)
Measured at e30faaca3 with task-479's scan (task-479 card:256) over mobile/app and mobile/src.
- **No MaxBLD page is dark.** The hits in authPage.ts, lotMap.ts, reportPage.ts, shelf.ts and OtpInputField.tsx are the Daylight ink #1d1b18 and ok #1a7340 caught by the #1 pattern.
- **Owners of what is still dark:**
- mobile/app/_layout.tsx :285-326 (reactivation modal, profile retry): lead app only (RR-0499; decideAuthGateRoute.ts:77-79 skips those arms for parcel_tool).
- SubscriptionLoadingGuard.tsx:15 and OfflineBanner.tsx:71: mounted only in the lead app's (app) layout and screens. (app)/_layout.tsx:303 sends MaxBLD to MaxbldAppGate.
- The lead screens (app)/[lead], [flight-job], flight-board, index, map, settings, all of (onboarding), and src/components/feed, paywall and settings: lead app (RR-0499).
- NotificationToast.tsx: task-270.
- parcelSearch.ts PARCEL_SEARCH_TOKENS (:37-63) and PARCEL_SHELF_HEX (:217-226): no reader. The only mentions are comments at SearchBinding.tsx:52, daylightSearchPages.golden.test.ts:8 and daylightApp.test.ts:8, plus the not-read lock at daylightApp.test.ts:41-42. Owner: a dead-code line for an existing card (RR-0694); not built here.
- buildFrame.ts: task-499's file, named only.
- **Gaps with no owner** (no phone frame built): update-app, ask-for-a-link, set-password.
- task-479 items carried: D1 system font stands (RR-0605 item 4). The interim bare-paper splash note (Spec 117:326) is closed by C3. The stale descriptor is built in C4.

#### 3. Commits in order (tests red first, real hooks; trailer Task: task-512)
Phone tests are not run by pre-commit; its related run reads src/ and scripts/ only (.husky/pre-commit:56). So mobile red and green are captured with `npm run test:ci -- --coverage=false <files>` in mobile and saved under docs/reports/lanes/<date>/mcapp512/, as in task-479 (card:275). Root tests are proven by the hook's own related run.

**C0. Records.**
- prereg-MF-103-2.json on the pattern of prereg-MF-103-1.json, and docs/reports/panels/MF-103.json gains the -2 entry.
- A dated card note: the rulings verbatim, the section 2 list, and this plan's switch points.
- Committed alone with the card. 137:218 folds such a leading commit first.
- The queue row is the orchestrator's on the board (137:209), so it is not on this Files line.

**C1. Opening.**
- Red, in mobile:
- pageTable.logic.test.ts: two cases for the new optional fields.
  - `headings` (by section id): a text row takes `headings[id]` and falls back to `heading`.
  - `centre`: contentContainerStyle gains flexGrow 1 and justifyContent center only when set. When the fields are absent, an existing golden tree is unchanged.
- openingScreens.golden.test.ts: loading draws the wordmark at the big classes and is centred. Offline, error, no_plan, none and deleted draw AUTH_PAGE.wordmark and AUTH_PAGE.tagline, with no semiHeading on those two lines. The heads order pins at :113-114 and :155-157 stay as they are.
- Then:
- PageTableBinding.tsx: two optional fields (about 10 lines).
- authPage.ts: wordmarkBig 'text-[44px] leading-[50px] font-extrabold tracking-[-1.32px] text-report-ink text-center' and taglineBig 'text-[14px] leading-[20px] font-semibold tracking-[2.24px] uppercase text-report-muted text-center'. The gap is a negative top margin on the tagline: -mt-3 (24 to 12) for loading and -mt-5 (24 to 4) for the small lockup. The status takes -mt-2 (24 to 16, opening.html:65).
- OpeningBinding.tsx: loading takes the centred styles; every other state takes the small lockup.
- Spec 117 section 6 dated note: RR-0575 (a) and RR-0583, quoting opening.html:64, :84-87.
- 375 px: "MaxBLD" at 44 is about 150 pt wide inside the 16 px side padding. Tablet: the same column, capped at SEARCH_MAX_WIDTH and centred.
- Regenerations: section 4.

**C2. Image script.**
- Red, root test src/tests/surfaces/brand-images.logic.test.ts (SPEC LINK Spec 117 section 5), refused by the hook's related run until the module exists. It imports pure builders from scripts/surfaces/brand-images.ts: iconSvg(), adaptiveSvg(), splashSvg() and GEOMETRY. It asserts:
- the house path is exactly "M7 20V12l7-5 7 5v8" with stroke #b45309 and round joins, and no `rect` (no border);
- the ground is #f4f1eb, full bleed, in the icon; the adaptive and splash images are transparent;
- Max is #1d1b18 and BLD is #b45309, weight 800;
- the icon content box keeps at least the clear space of the M height (Spec 117:202);
- the adaptive content's bounding diagonal is 626 or less;
- the splash canvas is square at 600 px (3 times imageWidth 200).
- Then the module:
- pure builders, plus a main that runs only when executed (`node_modules/.bin/tsx scripts/surfaces/brand-images.ts --preview <dir> | --write`, the opening-golden-capture.ts form).
- sharp is imported dynamically inside main only, so the test never loads it.
- It flattens icon.png to RGB on #f4f1eb and prints each file's sha256.
- Geometry proposed for the still: house scale 30 (420 wide, stroke 60); wordmark 170 px; total stack about 595 by 640 in the icon; the adaptive stack scaled by 0.71 into the 626 circle.

**STOP S1 (operator still).**
- The lane runs --preview into ~/Buildo-scratch/lanes-<date>/mcapp512/still/. That writes:
- the three images;
- the icon at 180, 120 and 87 px (60, 40 and 29 pt at 3x) under a rounded-square mask, and the adaptive image under a 72/108 circle;
- the splash lockup on paper beside the Opening loading frame.
- The lane stops. Assets are replaced only after the operator's yes, which is recorded verbatim on the card.
- If the rendered face is a fallback (serif, or no 800 weight), the lane stops and reports (switch point P2).

**C3. Assets and splash.**
- Red, in mobile: appIcon.test.ts :51-57 is re-pinned to backgroundColor, resizeMode, image './assets/splash-lockup.png' and imageWidth 200; a case that splash-lockup.png exists, is a PNG and is 600 square.
- Red, root: brand-images.logic.test.ts gains the committed-file checks, decoded with node:zlib (no sharp):
- icon.png corner pixels equal #f4f1eb (no border);
- adaptive alpha is 0 outside the 626 circle;
- the icon sha256 differs from the task-313 file.
- Then `brand-images.ts --write` (the approved pixels), app.json, and a Spec 117 section 5 dated note (RR-0575 (c), RR-0783, RR-0508). The note closes the interim line at 117:326. It names the test in plain text, not in backticks, so the system map does not move (scripts/generate-system-map.mjs:102).

**C4. Descriptor.**
- Edit the census row of overlay_account_linking_sheet: the why texts and evidence point at useProviderSignIn.ts and sign-in.tsx :116 and :587, re-read at the lane head.
- Run scripts/violations/generate-surface-registry.mjs (write mode) for the descriptor and the two 127 pages. Red: the descriptor and census check (surface-registry.infra.test.ts:277) fails with only the census edit staged.
- C1 to C4 each update the card note. Then the station suite on the last work commit, the review inputs and the close (137:212).

#### 4. Regenerations per commit
- C1:
- `node_modules/.bin/tsx --tsconfig mobile/tsconfig.json scripts/surfaces/opening-golden-capture.ts --write` writes the 6 src goldens (writer at :45-55).
- Then `node scripts/surfaces/emit-mobile-surfaces.mjs --write` writes the mobile copy (opening-golden-capture.ts:10).
- Both are re-run with --check. The slice mobile/src/generated/surfaces/mobile_parcel_opening.json does not move: its inputs (rows, content, config) are unchanged (emit-mobile-surfaces.mjs:110-111 stamps by those inputs; task-479 card:105).
- C3: brand-images.ts --write writes the three PNGs.
- C4: generate-surface-registry.mjs writes the descriptor and both 127 pages, then --check (also in pre-commit, .husky/pre-commit:38).
- Spec 117 is not a rule-list source (rule-lists.json has no 117 row), so rule-lists-by-kind.md does not move.

#### 5. Readers and pins (trap 7)
- **Changed by this card:** appIcon.test.ts :51-57; openingScreens.golden.test.ts (new cases; :113-114 and :155-157 are kept); pageTable.logic.test.ts; the 7 golden files.
- **Must stay green unedited:**
- daylightApp.test.ts:75-79 (reads the splash backgroundColor only) and its dark scan of authPage.ts (the new keys hold no dark token);
- nativeProjectConfig.test.ts:20-24;
- surface-conformance.logic.test.ts:430 (no module) and :870-874;
- page-arm.logic.test.ts:125; static-page.logic.test.ts:110-111, :140;
- surface-validate.logic.test.ts:111;
- accountScreens, wallScreens and semi-question goldens (the optional fields are absent there);
- system-map.infra.test.ts (pre-commit :47).

#### 6. Shared with task-499 (folds first)
task-499's diff at 88b8b03d4, against base ca223b15d: BuildAnimation.tsx, buildAnimation.ts, reportPage.ts, buildFrame.ts, buildScene.ts, three mobile tests, buildFrame.property test, prereg-MF-114-1, panel MF-114, lane reports and its card.
- Overlap with this Files line: none. No generated registry, census, surface-conformance pin or spec is touched by either side.
- task-499's fold regenerates the board's generated set (137:218). The lane is cut after that, so it starts from that tree.

#### 7. Switch points (built arm named)
- **P1, Opening wordmark:** plain (RR-0503 3 A), with the splash image also plain so there is no colour jump at hand-off. This is BUILT unless QUESTIONS 1 is answered B before launch.
- **P2, render face:**
- Arm A, BUILT: the system face through sharp's librsvg.
- Arm B: the operator supplies the PNGs and they replace the files, nothing else changing (task-313 card:152).
- **P3, conformance:** if a check refuses OpeningBinding importing authPage.ts, the four keys go in lotMap.ts, which is already imported (OpeningBinding.tsx:13). Arm A, BUILT: authPage.ts.
- **P4, wordmark size:** the mock's 44/50 is BUILT unless QUESTIONS 2 rules bigger.

#### 8. What a phone shows, and what tests prove
- **Proven by tests alone:**
- the Opening props trees (classes, centring, order);
- the icon files' size, opacity, paper corners and absence of a border;
- adaptive content inside the safe circle;
- the splash entry and its file;
- the SVG geometry and colours.
- **Not proven by tests:** how iOS and Android mask and draw the icon, legibility, and the splash-to-Opening hand-off.
- **What the operator must do on a phone:** the Opening change shows in a running dev client after a reload (JavaScript only). The icon and splash are native: mobile/ios and mobile/android are gitignored (mobile/.gitignore:45-46) and are made by prebuild. So he needs a new native build:
1. `cd mobile && npx expo prebuild --platform ios --clean`
2. `npx expo run:ios --device`, or an EAS build (eas.json exists; profile UNVERIFIED).
3. Delete the old app first, since iOS caches the icon and the launch screen (UNVERIFIED in repo docs).
- Android needs google-services.json, which is not in a worktree (task-479 card:303).

#### 9. Size (one part)
GUESS, from the measured file sizes:
- goldens about 8k (loading.mobile.json is 2716 chars, 96 lines);
- brand-images.ts about 8k and its test about 7k;
- PageTableBinding, OpeningBinding and authPage about 5k;
- mobile tests about 9k;
- descriptor, census and the two pages about 8k;
- prereg about 4.7k (the -1 is 4678), panel about 1k;
- Spec 117 notes about 4k; card notes about 10k;
- the PNGs show as one binary line each.

Total about 60 to 70k, one part. Left out to stay in one part: two-tone on the Opening, the 38 other census rows and three descriptors, favicon, monochrome and dark icons, and the dead dark tables.

#### 10. Risks
- **Text legibility in the icon** (computed from the C2 geometry, not measured):
- The M of the wordmark is about 122 px tall in 1024. That is about 7 pt at the 60 pt iPhone home-screen size, legible and close to the label beneath.
- About 5 pt at Spotlight (40 pt), about 3.5 pt in Settings (29 pt) and about 2.4 pt at 20 pt notifications: not readable there; the house carries those sizes.
- Android's adaptive copy is about 0.71 of that.
- This is a risk for the operator to judge on the still (QUESTIONS 3).
- **The face sharp's librsvg finds on the Mac is UNVERIFIED.** S1 shows it.
- **Android 12+ masks the splash image to a circle** (UNVERIFIED, platform docs, not in repo). The 600 px lockup on its 288 canvas is checked on the still.
- **The hand-off** from the native splash (screen-centred) to the Opening (centred in the ScrollView below the safe area) may shift a few points. It is checked on the device.
- **sharp is undeclared** (optional dependency of next). The script fails loudly if it is absent; the test never loads it.

#### 11. UNVERIFIED
- The rule lists were not read whole.
- The write-mode invocation of generate-surface-registry.mjs (no-argument write, as used in task-479 card:319).
- Root tsc resolving sharp's types from scripts/surfaces.
- The exact McFrontend trailer form.
- That no conformance rule restricts binding imports (P3).
- iOS icon and launch caching.
- No test was run.

## Implementation Notes
(none)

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
- RR-0392 one push for all four; no other infrastructure beyond this — "Push for all 4. I  don't think we need any other infastrcuture beyond this.. we are good to go!" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:1975)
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
- RR-0501 Increment 1-C plan approved: McApp four cards first, then McWeb three with wiring; polish and later items to the last increment
- RR-0502 review skip list: add the generated phone picture copies (card 465 blocker)
- RR-0503 card 313 front door: no-plan user reaches search and sees the notice (1 A); start-up screen differences accepted (3 A) — "maybe its faster just to rebuild from scratch clen 3. a" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2618)
- RR-0504 stay with A: the MaxBLD app stays inside the one project
- RR-0505 card 313: a deleted account reaches search with the no-plan notice until card 2 (A)
- RR-0506 McApp: the phone icon logo joins card 313; card 469 order: build, station, review, grounder, fold, close
- RR-0507 the phone icon is the approved House Mark with the MaxBLD brand name added at the top
- RR-0157 Push 6 R-MD
- RR-0508 phone icon: MaxBLD inside the square just above the house; BLD in the agreed colour — "We want the MaxBLD within the icon - just above the top of the image of the house in the same square." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2642)
- RR-0509 phone icon: the mark alone, no name inside (replaces RR-0507 and RR-0508) — "go back to just the icon with out the name." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2646)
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
- RR-0533 Card 3: the earlier Tracked Lots mock is the design; the cut-down sketch is rejected — "this new version is missing most of the key items" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2752)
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
- RR-0544 answers on card 7, card 4, card 8, store on first open; larger cards
- RR-0545 the landing page is the MaxBLD Lot Intelligence artifact in Daylight — "Regarding the McWeb line-up ensure that we are using the MaxBLD Lot Intelligence aritfact in teh Daylight mode - this is the key approved landing page" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2819)
- RR-0546 McWeb card 9 with web account delete approved; card 8 form button approved; every web and app page is Daylight — "1 yes and add teh account delete 2. approved 3. when the push completed. All web is done in Daylight.  Every web or app page is in Dayligtht - no confusion" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2824)
- RR-0547 the form button on the web Account page approved; card 9 approved
- RR-0548 McWeb card 9 answers Q1 B Q2 B Q3 A
- RR-0163 Answer ONE-2
- RR-0549 McWeb card 9 five new parts approved
- RR-0550 generated 127 surface reports exempt from the output review
- RR-0551 cut McWeb card 8 lane now on card 7 unfolded branch
- RR-0552 task-475 also adds a review-table row for the step scorecard reports
- Card 8 wording on the plans pages approved: Go to Account; Cancel any time in Account > Manage plan.
- All of card 8's new Account-page wording approved
- RR-0555 store on first open: record-table choice A, task-265 creates the empty record table now
- RR-0586 extra report cost removed; five web page decisions
- RR-0662 heart follows Track pattern; terms page for now; storage-gate rule-list row
- RR-0663 Option 2 size sheet reads the fitted house rows
- RR-0164 Answer ONE-4
- RR-0664 footer date source row approved and local probes go
- RR-0666 loop check accepts prereg plus the card task file; rule-list row for loop records
- RR-0743 Migration 338: the measured seven-row write is enough for the storage-sizing line
- RR-0746 task-489 major street row shows the stored value; task-495 roof pairing stays in tests
- RR-0749 task-501 builds the measure first; the child process and its plan review findings go to task-505
- RR-0762 task-506 three review parts and Not yet available on Options 4 to 8; task-498 the cut, the wide push check and the fold rules; the count card cut from task-130
- RR-0763 task-498 four review parts; the houseplex floor and its migration cut from task-130 into its own card; one typed GO may cover migration 338 and the new migration
- RR-0758 task-130 the houseplex minimum of 2 units is a new stored setting with its migration; the count is dropped from the card
- RR-0768 answers list: houseplex garden suite hidden too; task-499 switch points 1 to 13 as recommended
- RR-0769 answers: semi animation card; houseplex garden suite hidden too; task-499 switch points
- RR-0165 Answer ONE-5
- RR-0771 task-499: screen reader, Reduce Motion, 30 frames a second, the server's off as the switch
- RR-0772 Option 6 name in the report
- RR-0770 animation check list is fixed content
- RR-0773 animation names route and lookup endings
- RR-0775 task-508 witness re-capture on the test stack
- RR-0779 overnight re-capture: ten items approved, tracking card
- RR-0777 task-503: Option 5 name, the All the numbers rows, landing names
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
m-9 Increment 7: semi-detached (renovation only) [7]

### Description

Increment 7: semi-detached (renovation only)

### Problems
- Display-text registry empty, so the renderer throws (~/Buildo-scratch/plan-gen/out/finalplan.json:21159) "Display-text registry empty, so the renderer throws"
- Cost lines exist for only 5 scenarios (~/Buildo-scratch/plan-gen/out/finalplan.json:21165) "Cost lines exist for only 5 scenarios"

### Project objectives
- Objective: finish a completed project, a database that works and is ready (operator 2026-11-17) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:652) "our objective is to finish a completed project ie a database that works and is ready"
- The database exists to service the designed report, details and search page (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:635) "the database is created to service the existing report and details as clairfied in the McFrontend. This includes the search page"
- A task that serves neither a designed element nor a supporting function is most likely not relevant (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:635) "If the ultimate numbers are not servicing this... or a supporting function the task most likely is not relevant or feeds old code"
- Five principles, keep it simple, no scope creep (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:3) "standardization, observability, scalability, accuracy, understandability; keep it simple; no scope creep"
- One plan only (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:652) "we need one plan - we can only execute one plan"

### Increment objectives
- Increment 7 is semi-detached (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:342) "7 is semit detached 8 is sixplex and 9 merger and 10 is McProof"
- Semi means renovation only in increment 7 (origin:.cursor/MCBYLAWS-QUEUE.md:866) "(semi = renovation only, increment 7)"
- What the customer sees: renovation cards on a semi half (~/Buildo-scratch/lanes-20261117/req-elements/elements-by-inc.json:3425) "Semi-detached: renovation only (uses the renovation cards of increment 6"
- Semi scope ruling (2026-11-15) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:342) "for semi"

### Deliverable
- Done means the scenario works for a customer on a real lot on the real page (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:11) "An increment is done only when, on a real lot on the real page"
- The nine parts: engine rows, storage as ruled, page section and binding, display text, public route, cost line, CoA per option, search hand-off, measured check (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:11) "(1) engine rows right (answer key); (2) stored as ruled"
- Measured population: the designed element is populated, counted on the admin/tester page (~/Buildo-scratch/lanes-20261117/replan/SCENARIO-SLICES.md:44) "P12 Measured population"
- Measurable check: 7.26: S6-CHECK: one measured check on a semi lot with an owner entry (card bound, served, populated) and t (~/Buildo-scratch/plan-gen/out/finalplan.json:21143) "S6-CHECK: one measured check on a semi lot with an owner entry (card bound, served, populated) and t"
- Problem closed at the end of this group: Display-text registry empty, so the renderer throws (~/Buildo-scratch/plan-gen/out/finalplan.json:21159) "Display-text registry empty, so the renderer throws"
- Problem closed at the end of this group: Cost lines exist for only 5 scenarios (~/Buildo-scratch/plan-gen/out/finalplan.json:21165) "Cost lines exist for only 5 scenarios"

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
- Spec 78 optimal lot configuration: origin:docs/specs/01-pipeline/78_optimal_lot_configuration.md (building-type rules and report fields)
- Spec 131 lot configuration policy (LC rules): origin:docs/specs/01-pipeline/131_lot_configuration_policy.md (CoA and renovation status rules)
- Spec 89 parcel cost model tool (search): origin:docs/specs/02-web-admin/89_parcel_cost_model_tool.md (search parser rules)
- Semi Lot Check: https://claude.ai/artifact/Qkv5RrKC9yCPHD2oWa1ZKV (semi question page)
- req-rulings/CHANGES.md (report element rulings after the brief): ~/Buildo-scratch/lanes-20261117/req-rulings/CHANGES.md (later rulings win over the brief)
- elements-by-inc.json (per-scenario report element list): ~/Buildo-scratch/lanes-20261117/req-elements/elements-by-inc.json (what the customer must see)
- inc-plan/7 (review, sitting, push contents): ~/Buildo-scratch/lanes-20261117/inc-plan/7/SITTING.md (the increment plan reviewed under the protocol)
- inc-semi BUILD-PLAN.md: ~/Buildo-scratch/mcbylaws/inc-semi/BUILD-PLAN.md (semi build plan)
- optimize-7 DECISIONS-7.md: ~/Buildo-scratch/lanes-20261117/optimize-7/DECISIONS-7.md (increment 7 sitting)

### Rulings
- Increment order is 7 semi, 8 sixplex, 9 merged measure, 10 McProof (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:342) "7 is semit detached 8 is sixplex and 9 merger and 10 is McProof"
- Launch means users on the live customer report, not tester preview (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:568) "LAUNCH = users on the live report"
- McStorage ST-1..ST-8 approved as ruled (headline record per lot and option; detail on demand) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:5) "ST- all y"
- Colour ruling D-1 (2026-11-14): the built report must look like the Daylight B mock; this is a colour ruling, not a whole-layout approval (~/Buildo-scratch/mcfrontend/MF-83/plan.md:219) "the built report must look like the Daylight B mock"
- Earlier approval: dark mock v21 (2026-11-10); superseded for colour, summary, gallery, lot views and See details sheets by the later theme and rulings (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:866) "2026-11-10 mock v21: APPROVED (operator, verbatim)"
- Theme ruled: Daylight B (light) with the summary at the top (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1094) "RULING: report theme = B Daylight model (with the options-at-a-glance summary)"
- Report base confirmed by the operator: the published Report Theme B · Daylight model + the later rulings (CHANGES.md); identity of the published page vs pub/B.html being checked (REPORT-DELTA) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:665) "I have the artifact Report Theme b - Daylight  model"
- Semi scope: renovation only; no houseplex and no garden suite on a semi (2026-11-15) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:350) "also for the semi - not sure the houseplex option is relevant, nor the garden suite"
- One disclosure line on a semi half in the sixplex overlay; no sixplex card (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:359) "We could include a disclose that it is possible from a bylaw perspective but not practical"
- The increment 7 ON word comes before the single Layer 3 recapture (2026-11-17) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:628) "the increment 7 ON word comes BEFORE the single Layer 3 recapture"
- J3 reach-settings migration is required (2026-11-17) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:634) "J3 MB-94(d) reach-settings migration is required"
- Open question 17 (ONE-SITTING.md): Gap Q8 + Q11 (1.5, and the permits.storeys chain 7.7, 7.8, 7.9, 7.23): serve null for storeys 0 (key kept, Spec 100 Tier (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:27) "Gap Q8 + Q11 (1.5, and the permits.storeys chain 7.7, 7.8, 7.9, 7.23): serve null for storeys 0 (key kept, Spec 100 Tier"
- Open question 2 (ONE-SITTING.md): J4 (MB-90 cost-rate refresh, staged migration 331 with the 106.2 index rebase): run it now, or move J4 and MB-90 later w (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:12) "J4 (MB-90 cost-rate refresh, staged migration 331 with the 106.2 index rebase): run it now, or move J4 and MB-90 later w"
- Open question 22 (ONE-SITTING.md): Renovation cost line (inc 6 R1, R6-COST; also the semi page 7.25): (a) priced inside the on-demand one-lot path; (b) pri (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:37) "Renovation cost line (inc 6 R1, R6-COST; also the semi page 7.25): (a) priced inside the on-demand one-lot path; (b) pri"

### Storage set-up
- McStorage policy v2: a lot's numbers (main page and See details) are computed on first open from the search page (behind the 35 s loading screen), on track, or on owner input; stored with the stamp (Layer 2 table_version, evaluator_version, settings sha); a stale record is never served and is recomputed; no record for unopened lots; no all-lot fill (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:704; ~/Buildo-scratch/lanes-20261117/storage-policy/McSTORAGE-POLICY-v2.md) "undefined"
- Semi renovation: same path as group 6 from the owner footprint and storeys; the one-lot semi time is measured in 7.26 (~/Buildo-scratch/plan-gen/sequence.json (task 7.26)) "undefined"
- ST-4 AMENDED (owner input is the third trigger, stored with stamp) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:105) "undefined"
- ST-5 AMENDED 2026-11-18 (store on first open; prior text kept, superseded where it conflicts) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:126) "undefined"

### Register rulings of this group (operator words)
- RR-0012 2026-11-15: Increment order is 7 semi, 8 sixplex, 9 merged measure, 10 McProof (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:342) "7 is semit detached 8 is sixplex and 9 merger and 10 is McProof"
- RR-0014 undated: McStorage ST-1..ST-8 approved as ruled (headline record per lot and option; detail on demand) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:5) "ST- all y"
- RR-0080 2026-11-15: Semi scope: renovation only; no houseplex and no garden suite on a semi (2026-11-15) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:350) "also for the semi - not sure the houseplex option is relevant, nor the garden suite"
- RR-0081 2026-11-15: One disclosure line on a semi half in the sixplex overlay; no sixplex card (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:359) "We could include a disclose that it is possible from a bylaw perspective but not practical"
- RR-0137 2026-11-18: For increments 1b-10: all tasks present to fulfil each increment's objectives and deliverables (rulings most relevant, McStorage policy, compliance, project objectives; ensure relevancy); tasks optimised holistically, then within each increment, updated in the plan (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:729) "ensure all tasks are present to fufill the increments objectives and deliverables"
- RR-0143 2026-11-18: Concept photo lot-size bands: six bands, under 1000 sq ft, 1000-2000, 2000-3000, 3000-4000, 4000-5000, 5000+ (operator answer IMG-1 b; replaces the three-band rule) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "IMG-1 b, note: "Under 1000 sq ft 1000-2000,2000-3000,3000-4000, 4000-5000, 5000+""
- RR-0144 2026-11-18: Stored lot records are purged after 90 days unopened (operator answer PRG-1 a); tracked lots are never purged while tracked (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "PRG-1 a (purge after 90 days unopened)"
- RR-0145 2026-11-18: Tracked lots are refreshed in the background when the stamp moves (operator answer TRK-1 a) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "TRK-1 a (background refresh of tracked lots when the stamp moves)"
- RR-0154 2026-11-18: When a task completes the next ready task starts at once; a task blocked on an operator question goes to the answer page and work moves to the next unblocked task; nothing waits idle. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:754) "it should pull the next task as something completes or move to the next task if a question remains"
- RR-0174 2026-11-18: Loading screen: the animation always runs its full set length (report_check_min_ms = 35,000 ms, default and maximum); the button to open the report shows when the lot's numbers are ready, at any time after the animation completes. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:779) "the animation still needs to be complete.. the button shows when its ready - anytime after the animation completes"
- RR-0176 2026-11-18: Loading screen: the animation keeps its own length (23 s today, may change later) and always runs to completion; the button to open the report shows only when the report AND See details are loaded, however long that takes (no 35 s cap); the 35,000 ms setting change (LOAD.3) is not needed now. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:785) "yes that is correct"
- RR-0182 2026-11-18: Increment 1·B builds A.6 (reports-left line, app search page) and C.12 (help link) as their own tasks; the search identifies two-or-more parcels, a mis-typed address, or a possible semi lot; the search portion and the semi question page are done now with the wiring (link) to the report; the semi calculation stays in Increment 7 (7.25). (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:796) "Maybe the search portion done now with the page."
- RR-0184 2026-11-18: The semi question page is designed like the other small pages (small-pages-v8 Daylight): a mock from the v8 template for operator approval, then built (SRCH.SEMI). (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:801) "also need a semi question page similar to a min page"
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
- RR-0217 2026-11-19: Concept photo gallery: three concept photos per scenario, each a different idea; options 1 and 2 add the 1,500 / 3,000 / 5,000 sq ft sizes. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:861) "we need three each"
- RR-0219 2026-11-19: Backlog-home plan v8 is authorized (PLAN LOCKED): loader + three gates + Backlog's browser; D1-D5, D7-D10 as recommended; every relevant spec note lands; every imported task carries all available information; the 1·A tasks are updated or removed against the plan through the panel. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:871) "approved. ensure that all the relevant specs are updated and all the increment tasks with all the new information that can be given to the tasks"

### Compliance codes in use
- PAN: Panel lenses on every plan item: compliance, grounding, reality, options, regression, integration, surrounding work, then final check (~/Buildo-scratch/panel-tools/PROTOCOL.md:9)
- FIVE: Five principles: standardization, observability, scalability, accuracy, understandability; keep it simple; no scope creep (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:3)
- SC: Simplicity guard: a task is added only if it fills one of the nine slice parts or one supporting function, with a source (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:25)
- STAT: One status line per row, replaced in the same commit as the work (Spec 137 rules 1 and 3) (origin:docs/specs/00-architecture/137_mcqueue.md:45)
- RH: Rehearse every DB job on the local test stack, with the real hooks, before the go (MCINC-7; Spec 137 rule 9) (origin:docs/specs/00-architecture/08_agents.md:495)
- GO: Operator-typed GO on dev, one DB job at a time (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:84)
- ID: Claim every MF, FE, MB, migration, prereg round, D and M number in the ID ledger before use (MCINC-8) (origin:docs/specs/00-architecture/08_agents.md:496)
- STO: McStorage rulings ST-1..ST-8: headline record per (parcel, option); detail on demand; long form for bounded cohorts only (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:130)
- AV3: McDonald's Airtight V3: the step standard (Spec 122/124/132 path); no exception paths; calcs as data, switches, tests first (origin:docs/specs/01-pipeline/124_step_standard_policy.md:250)
- HS: Hooks plus the full suite on the current origin tip before anything is called ready (MCINC-4) (origin:docs/specs/00-architecture/08_agents.md:490)
- BYL: McBylaws process: by-law step conversion; queue row first; no code names a zone, scenario or regulation id (M-61) (origin:.cursor/MCBYLAWS-QUEUE.md:100)
- BLD: Build on the tip: red tests first, then code, through the real hooks (MCINC-4) (origin:docs/specs/00-architecture/08_agents.md:490)
- DN: A ruling enters its row as a verbatim dated note, prior text kept (M-246; Spec 137 rule 10) (origin:docs/specs/00-architecture/137_mcqueue.md:109)
- REN: Relay check: a claim that nothing covers it is checked by a grep of the full record and the search is quoted (~/Buildo-scratch/panel-tools/PROTOCOL.md:48)
- RDG: Every reading we made ourselves carries a confidence and an evidence pointer (M-481) (origin:docs/specs/01-pipeline/69a_mcbylaw_register.md:624)
- MCP: McProof: scope and answer key first, hand-derived from the by-law text; disputed items walked one at a time (Spec 08 11.8 MCINC-1) (origin:docs/specs/00-architecture/08_agents.md:486)
- DDV: Data-driven validation: test readings against permits, CoA and past research before asking the operator (operator 2026-10-31) (~/.claude/projects/-Users-brettpreston-macmini/memory/data-driven-bylaw-validation.md:3)
- FIT: Design-fit gate: every stored or built value maps to a designed McFrontend element or a named supporting function; every designed number bound, served, populated (~/Buildo-scratch/panel-tools/PROTOCOL.md:25)
- MAP: McIncrement impact map measured on the current origin tip (MCINC-2) and one decision list (MCINC-3) (origin:docs/specs/00-architecture/08_agents.md:487)
- NIGHT: At most one Layer 2 night per increment; close only when green in the loop (MCINC-5, MCINC-6) (origin:docs/specs/00-architecture/08_agents.md:491)
- PUSH: Pushes are the operator only: own terminal y, one y and one suite per push; one push per landing set (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:83)

### Documents
- Requirements: backlog/docs/increments/doc-10 - Increment-7-requirements.md
- McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-10 - Increment-7-requirements.md#L21) and docs/reports/plan-import/raw/2026-11-19/elements-by-inc.json#7
- McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md#L114-L114 and docs/reports/plan-import/raw/2026-11-19/storage-by-group.json#7

## Document sections
Cap: 120 KB in total, 12 KB per block (document blocks below; an omitted block costs its notice against the total); a block that would pass the total is listed as omitted. Sections named in a link (#L<n>-<m> or a section title) are read; with none named, the first 12 KB.

### Requirements: backlog/docs/increments/doc-10 - Increment-7-requirements.md (not readable: ENOENT; read it at Requirements: backlog/docs/increments/doc-10 - Increment-7-requirements.md)

### McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-10 - Increment-7-requirements.md (not readable: ENOENT; read it at McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-10 - Increment-7-requirements.md)

### McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md (not readable: ENOENT; read it at McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md)

## Decisions naming this task
- RR-0392 one push for all four; no other infrastructure beyond this (names RR-0392) — "Push for all 4. I  don't think we need any other infastrcuture beyond this.. we are good to go!" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:1975)
- RR-0499 the MaxBLD app lives inside the one project (A); search page not converted to table rows; Expo upgrade yes (names RR-0499) — "unlcear why we would convert it - maybe a stale task. 10. upgrade" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2598)
- RR-0503 card 313 front door: no-plan user reaches search and sees the notice (1 A); start-up screen differences accepted (3 A) (names RR-0503) — "maybe its faster just to rebuild from scratch clen 3. a" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2618)
- RR-0508 phone icon: MaxBLD inside the square just above the house; BLD in the agreed colour (names RR-0508) — "We want the MaxBLD within the icon - just above the top of the image of the house in the same square." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2642)
- RR-0509 phone icon: the mark alone, no name inside (replaces RR-0507 and RR-0508) (names RR-0509) — "go back to just the icon with out the name." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2646)
- RR-0533 Card 3: the earlier Tracked Lots mock is the design; the cut-down sketch is rejected (names RR-0533) — "this new version is missing most of the key items" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2752)
- RR-0545 the landing page is the MaxBLD Lot Intelligence artifact in Daylight (names RR-0545) — "Regarding the McWeb line-up ensure that we are using the MaxBLD Lot Intelligence aritfact in teh Daylight mode - this is the key approved landing page" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2819)
- RR-0546 McWeb card 9 with web account delete approved; card 8 form button approved; every web and app page is Daylight (names RR-0546) — "1 yes and add teh account delete 2. approved 3. when the push completed. All web is done in Daylight.  Every web or app page is in Dayligtht - no confusion" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2824)

## Prior reviews and lane reports
### task-512 (this task)
- (none)
### task-479 (dependency)
- docs/reports/reviews/task-479/FINDINGS-PLAN.md
- docs/reports/reviews/task-479/FOLD-CHECK.md
- docs/reports/reviews/task-479/GROUNDER-PLAN.md
- docs/reports/reviews/task-479/QUESTIONS-RULED.md
- docs/reports/reviews/task-479/TRIAGE-PLAN.md
- docs/reports/reviews/task-479/seat-integration-1.md
- docs/reports/reviews/task-479/seat-reality-check-1.md
- docs/reports/reviews/task-479/seat-regression-1.md
- docs/reports/lanes/2026-11-29/BL-MCWEB474/REPORT.md (lane report naming task-479)
- docs/reports/lanes/2026-11-30/BL-MCAPP479/REPORT.md (lane report naming task-479)
- docs/reports/lanes/2026-12-01/mcauth476/REPORT.md (lane report naming task-479)
### task-499 (dependency)
- docs/reports/reviews/task-499/FINDINGS-PLAN.md
- docs/reports/reviews/task-499/FOLD-CHECK.md
- docs/reports/reviews/task-499/GROUNDER-PLAN.md
- docs/reports/reviews/task-499/TRIAGE-PLAN.md
- docs/reports/reviews/task-499/seat-integration-1.md
- docs/reports/reviews/task-499/seat-reality-check-1.md
- docs/reports/reviews/task-499/seat-regression-1.md
- docs/reports/lanes/2026-12-03/mcapp492/REPORT.md (lane report naming task-499)

## Dependencies
- task-479 McWeb and McApp card 10: the landing's three owed details, the red Delete account link, and the remaining phone pages in Daylight · status: BUILT
  final summary: First half of card 10 (PLAN-479-phone-now): the phone Log in, Create account and Confirm pages, the shared auth parts, the shelf, the theme, ErrorBoundary and the native colours in Daylight, drawn to Small Pages v8 with the ruled departures of section 9B plus D10 (the G mark, RR-0605 item 3) and D11 (Google and Apple on Create account wait for the terms box, RR-0612 item 5); Google and Apple on Create account through one shared hook, useProviderSignIn; expo-splash-screen and expo-system-ui with the paper splash in the plugin entry (RR-0605 item 2). Not proven by a run: the phone tests of eba92cc28 and dacc1fa28 were not run by any hook (the pre-commit related run reads src/ and scripts/ only); the grounder read the new case and rules it fails on the old code and passes on the new, unverified by a run; they prove at the push station (pre-push mobile-tests). The iOS launch screen stays the system white until the splash image lands (expo-splash-screen 58.0.15 writes the colour only with an image; RR-0575 (a), the later half). Owed to the later half MF-103-2: the Opening page, the icon, the splash image, and the stale overlay_account_linking_sheet descriptor and census rows (notes). Owed to the operator: the pictures that need a finger and the shelf shot (lane REPORT.md).

Review round 1: 0 fixed, 0 task, 0 ruling, 0 wontfix, 9 pile; grounder /Users/brettpreston_macmini/Buildo-scratch/lanes-20261130/BL-MCAPP479/grounder/r1/GROUNDER.md (round 1 as ruled, outputs at efc75e012); triage /Users/brettpreston_macmini/Buildo-scratch/lanes-20261130/BL-MCAPP479/grounder/r1/TRIAGE.md

Review round 2: 0 fixed, 0 task, 0 ruling, 0 wontfix, 12 pile; grounder docs/reports/lanes/2026-11-30/BL-MCAPP479/GROUNDER.md; triage docs/reports/lanes/2026-11-30/BL-MCAPP479/TRIAGE.md

No third review round ran (two at most, RR-0385): the line below is the close check's label for the re-close after the test-only fix 428d54524 (the footer link test), which the push station passed (STATION.pass); the rulings are round 2's, unchanged.

Review round 3: 0 fixed, 0 task, 0 ruling, 0 wontfix, 12 pile; grounder docs/reports/lanes/2026-11-30/BL-MCAPP479/GROUNDER.md; triage docs/reports/lanes/2026-11-30/BL-MCAPP479/TRIAGE.md
- task-499 McApp card: the loading animation playing in the app, the story, the wiring and the cover, changed to answer the mock review (second half of task-492) · status: RUNNING
  final summary: (none yet)
