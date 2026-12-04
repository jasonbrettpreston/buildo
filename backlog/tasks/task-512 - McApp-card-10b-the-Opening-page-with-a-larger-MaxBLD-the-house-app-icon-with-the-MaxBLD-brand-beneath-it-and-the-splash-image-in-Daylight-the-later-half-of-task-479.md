---
id: TASK-512
title: >-
  McApp card 10b: the Opening page with a larger MaxBLD, the house app icon with
  the MaxBLD brand beneath it, and the splash image, in Daylight (the later half
  of task-479)
status: LATER
assignee: []
created_date: '2026-12-04T20:08:00Z'
updated_date: '2026-12-04T20:57:00Z'
labels:
  - LANE-PHONE
  - McApp
milestone: m-9
dependencies:
  - TASK-479
  - TASK-499
priority: high
type: build
ordinal: 199210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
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
<!-- SECTION:DESCRIPTION:END -->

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
PLAN-512-v1

Board HEAD read: e30faaca30952abd643917bf6891851dcbc0fc9b (wf2/board). Every cite below was read at this head this session, except cites into ~/Buildo-scratch, which are outside the repo.

## 0. Blocker and the traps line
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

## 1. Premises (file:line)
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

## 2. The measured dark list (scope 5)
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

## 3. Commits in order (tests red first, real hooks; trailer Task: task-512)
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

## 4. Regenerations per commit
- C1:
- `node_modules/.bin/tsx --tsconfig mobile/tsconfig.json scripts/surfaces/opening-golden-capture.ts --write` writes the 6 src goldens (writer at :45-55).
- Then `node scripts/surfaces/emit-mobile-surfaces.mjs --write` writes the mobile copy (opening-golden-capture.ts:10).
- Both are re-run with --check. The slice mobile/src/generated/surfaces/mobile_parcel_opening.json does not move: its inputs (rows, content, config) are unchanged (emit-mobile-surfaces.mjs:110-111 stamps by those inputs; task-479 card:105).
- C3: brand-images.ts --write writes the three PNGs.
- C4: generate-surface-registry.mjs writes the descriptor and both 127 pages, then --check (also in pre-commit, .husky/pre-commit:38).
- Spec 117 is not a rule-list source (rule-lists.json has no 117 row), so rule-lists-by-kind.md does not move.

## 5. Readers and pins (trap 7)
- **Changed by this card:** appIcon.test.ts :51-57; openingScreens.golden.test.ts (new cases; :113-114 and :155-157 are kept); pageTable.logic.test.ts; the 7 golden files.
- **Must stay green unedited:**
- daylightApp.test.ts:75-79 (reads the splash backgroundColor only) and its dark scan of authPage.ts (the new keys hold no dark token);
- nativeProjectConfig.test.ts:20-24;
- surface-conformance.logic.test.ts:430 (no module) and :870-874;
- page-arm.logic.test.ts:125; static-page.logic.test.ts:110-111, :140;
- surface-validate.logic.test.ts:111;
- accountScreens, wallScreens and semi-question goldens (the optional fields are absent there);
- system-map.infra.test.ts (pre-commit :47).

## 6. Shared with task-499 (folds first)
task-499's diff at 88b8b03d4, against base ca223b15d: BuildAnimation.tsx, buildAnimation.ts, reportPage.ts, buildFrame.ts, buildScene.ts, three mobile tests, buildFrame.property test, prereg-MF-114-1, panel MF-114, lane reports and its card.
- Overlap with this Files line: none. No generated registry, census, surface-conformance pin or spec is touched by either side.
- task-499's fold regenerates the board's generated set (137:218). The lane is cut after that, so it starts from that tree.

## 7. Switch points (built arm named)
- **P1, Opening wordmark:** plain (RR-0503 3 A), with the splash image also plain so there is no colour jump at hand-off. This is BUILT unless QUESTIONS 1 is answered B before launch.
- **P2, render face:**
- Arm A, BUILT: the system face through sharp's librsvg.
- Arm B: the operator supplies the PNGs and they replace the files, nothing else changing (task-313 card:152).
- **P3, conformance:** if a check refuses OpeningBinding importing authPage.ts, the four keys go in lotMap.ts, which is already imported (OpeningBinding.tsx:13). Arm A, BUILT: authPage.ts.
- **P4, wordmark size:** the mock's 44/50 is BUILT unless QUESTIONS 2 rules bigger.

## 8. What a phone shows, and what tests prove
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

## 9. Size (one part)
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

## 10. Risks
- **Text legibility in the icon** (computed from the C2 geometry, not measured):
- The M of the wordmark is about 122 px tall in 1024. That is about 7 pt at the 60 pt iPhone home-screen size, legible and close to the label beneath.
- About 5 pt at Spotlight (40 pt), about 3.5 pt in Settings (29 pt) and about 2.4 pt at 20 pt notifications: not readable there; the house carries those sizes.
- Android's adaptive copy is about 0.71 of that.
- This is a risk for the operator to judge on the still (QUESTIONS 3).
- **The face sharp's librsvg finds on the Mac is UNVERIFIED.** S1 shows it.
- **Android 12+ masks the splash image to a circle** (UNVERIFIED, platform docs, not in repo). The 600 px lockup on its 288 canvas is checked on the still.
- **The hand-off** from the native splash (screen-centred) to the Opening (centred in the ScrollView below the safe area) may shift a few points. It is checked on the device.
- **sharp is undeclared** (optional dependency of next). The script fails loudly if it is absent; the test never loads it.

## 11. UNVERIFIED
- The rule lists were not read whole.
- The write-mode invocation of generate-surface-registry.mjs (no-argument write, as used in task-479 card:319).
- Root tsc resolving sharp's types from scripts/surfaces.
- The exact McFrontend trailer form.
- That no conformance rule restricts binding imports (P3).
- iOS icon and launch caching.
- No test was run.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
2026-12-04 RR-0785 and RR-0786 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4116, :4122): the operator approved the icon preview (~/Buildo-scratch/mcfrontend/task-512-preview/icon-preview.html: house above the two-tone MaxBLD on paper, no border) and the four plan questions as recommended: 1 the Opening wordmark and the launch picture are TWO-TONE (BLD in the brand colour), so the shared renderer change and the mobile_parcel_opening descriptor line are in scope; 2 the mock's large size 44/50; 3 the three ownerless phone pages (update-app, ask-for-a-link, set-password) go as one line on task-510; 4 the image script under scripts/surfaces is allowed on this card. These settle the six CONFLICT verdicts of GROUNDER-PLAN.md round 1. Plan v2 owed: fold the 54 kept findings and these answers. The card's own still of the rendered image files is still shown to the operator once before assets are replaced (my reading).

Dated note 2026-12-04 (M-246, prior text kept; RR-0786 · task-512 · Backlog; operator, verbatim: "This is approved as well.")
<!-- SECTION:NOTES:END -->
