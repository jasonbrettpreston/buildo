# Review context for task-512 (no plan id) written 2026-12-06 by backlog-brief.mjs (round 20)

## Task
task-512 McApp card 10b: the Opening page with a larger MaxBLD, the house app icon with the MaxBLD brand beneath it, and the splash image, in Daylight (the later half of task-479)
status: RUNNING · milestone: m-9 · assignee: @lane-mcapp512 · labels: LANE-PHONE, McApp

## Description
What it brings:
- **Launch screen.** When someone opens the MaxBLD app, the launch screen shows the two-tone MaxBLD lockup on the paper colour instead of plain white. "Max" is ink, "BLD" is #b45309, and "Lot Intelligence" sits beneath.
- **Opening page, while the first plan read runs.** The Opening page draws the same two-tone lockup at the mock's large size (44/50), centred, 12 above "Lot Intelligence", so there is no jump from the launch screen.
- **Opening page, every other state.** The page draws the small two-tone lockup at Log in's size.
- **Home screen.** The new simple house icon carries the two-tone MaxBLD beneath it inside the image, with no border; the app name still sits under the icon. This is the approved preview (RR-0786).

This is the later half of task-479 (RR-0782 item 4).

Type: build (front matter: type build, priority high, milestone m-9).

Scope:
1. **Opening page**, drawn to Small Pages v8 opening.html.
 - Splash state (the built loading state): wordmark 44/50 800 at -0.03em; "Lot Intelligence" 14/20 600 at 0.16em in capitals, 12 below; centred (opening.html:64, :87, :264); Connecting… 16 below (opening.html:65, :273).
 - Offline, error, no plan and deleted: the small lockup, 24/28 and 12/16, 4 apart (opening.html:84-86, :299).
 - The wordmark is two-tone in every state (RR-0785 item 1).
 - How it is built: Opening-only class keys; two optional style fields of the shared page-table builder; one optional brand-tail prop that the shared renderer reads. No other screen's tree moves. Rows and content are unchanged.
 - The descriptor line that calls the wordmark plain text is corrected, with its census copy and the 127 pages.
 - Goldens are regenerated and listed.
2. **App icon**, the approved preview geometry (~/Buildo-scratch/mcfrontend/task-512-preview/icon-preview.html:27-32).
 - Content: the landing-v11 house path (src.html:417; path only, no rect), transform translate(92,-18) scale(30) with stroke 2 units, above "Max" #1d1b18 and "BLD" #b45309 at 170 px weight 800 and letter-spacing -5.1, centred at x 512 with the baseline at 822.
 - icon.png: 1024, opaque, full-bleed paper #f4f1eb.
 - adaptive-icon.png: 1024, transparent, the stack scaled 0.71 about the centre, inside the 626 px circle. That is 66/108 × 1024; 66/108 is Android's adaptive-icon safe zone (guideline outside the repo).
 - The files come from a repo script under scripts/surfaces (RR-0785 item 4).
 - The script's own still is shown to the operator once before any asset is replaced.
3. **Splash image.** The expo-splash-screen entry gains image ./assets/splash-lockup.png and imageWidth 200. The picture is the two-tone lockup at the Opening's splash size, 3 px per pt. A test lock checks it.
4. **The stale account-linking sheet descriptor.** Its why texts and its sign-in.tsx evidence pointers moved to useProviderSignIn.ts. The fix covers the census row and the two regenerated 127 registry pages (task-479 note "owed to the later half").
5. **A measured list of dark phone files, each with an owner.** No MaxBLD page is dark at 5e2893e1a, so nothing is built for this item.
 - The three ownerless phone pages (update-app, ask-for-a-link, set-password) are one line owed to task-510 (RR-0785 item 3). Not built here.
 - The dead dark tables in parcelSearch.ts are a second line proposed for task-510; the orchestrator writes it (RR-0694).

Not in scope:
- The landing details and the red Delete account link (task-474, RR-0581).
- The three ownerless phone pages (task-510 line).
- Web parts. The loading animation (task-499). Log in and Create account (task-479).
- favicon.png (Expo web is unused; RR-0509 stands for it).
- Android monochrome and iOS dark or tinted icons.
- The other 38 rows of the task-479 integration#7 census family and its three other descriptors (owed, named).
- The parcelSearch.ts dead tables (task-510 line).

Dependencies:
- task-479 (BUILT): supplied expo-splash-screen 58.0.15, the paper colour and the auth lockup classes.
- task-499: the running phone lane. This card launches from the board after task-499 folds. No file of task-499's diff is on this Files line.

Files: scripts/analysis/bylaw-validation/coa-expected/prereg-MF-103-2.json, docs/reports/panels/MF-103.json, backlog/tasks/task-512 - McApp-card-10b-the-Opening-page-with-a-larger-MaxBLD-the-house-app-icon-with-the-MaxBLD-brand-beneath-it-and-the-splash-image-in-Daylight-the-later-half-of-task-479.md, docs/specs/00-architecture/117_maxbld_brand.md, mobile/src/components/surfaces/PageTableBinding.tsx, mobile/src/components/surfaces/SurfaceRenderer.tsx, mobile/src/components/surfaces/OpeningBinding.tsx, mobile/src/constants/authPage.ts, mobile/__tests__/pageTable.logic.test.ts, mobile/__tests__/surfaceRenderer.smoke.test.tsx, mobile/__tests__/openingScreens.golden.test.ts, scripts/surfaces/parcel_product/F01/surfaces/mobile_parcel_opening.descriptor.json, src/tests/fixtures/surfaces/mobile_parcel_opening/loading.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_opening/offline.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_opening/error.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_opening/empty.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_opening/miss.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_opening/unauthorized.mobile.json, mobile/__tests__/fixtures/surfaces/mobile_parcel_opening.goldens.json, scripts/surfaces/brand-images.ts, src/tests/surfaces/brand-images.logic.test.ts, mobile/assets/icon.png, mobile/assets/adaptive-icon.png, mobile/assets/splash-lockup.png, mobile/app.json, mobile/__tests__/appIcon.test.ts, scripts/surfaces/_schema/census/mobile-product.json, scripts/surfaces/platform_shared/F10/surfaces/overlay_account_linking_sheet.descriptor.json, docs/reports/generated/127-surface-registry.md, docs/reports/generated/127-surface-review-queue.md, scripts/surfaces/_schema/bindings.json, src/tests/surfaces/contract-binding.logic.test.ts

Rulings, verbatim (MD = ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md):
- RR-0785 (MD:4117): "All of these are approved - let's see the new icon". Applied to task-512's four questions as recommended (MD:4118-4119): 1 the Opening wordmark is two-tone; 2 the mock's large size; 3 the three ownerless phone pages are one line on task-510; 4 the card may add a script under scripts/surfaces.
- Item 4 is the ruling for the one scripts/ file against Spec 00 section 10.2 ("Frontend WFs must NOT modify files in `scripts/`", 00_engineering_standards.md:224).
- RR-0786 (MD:4123): "MaxBLD app icon approved. This is approved as well." (the preview ~/Buildo-scratch/mcfrontend/task-512-preview/icon-preview.html).
- RR-0782 (MD:4098): "4. 479 as a new card or this card - this is important and needs the next phone slot ... use the right labels on this one - high priority optimized since its lamost finished.  It's next in line ont he phone front - correct?"
- RR-0783 (MD:4104): "The MaxBLD logo goes beneath it - this is the apple icon - the brand MAxBld will appear beneath the icon as part of it. As well as the name beneath the app itself."
- RR-0575 (MD:2971): "(1) APP SLpash page in Daylight on MaxBLD Small Pages with one addition make the MaxBLD bigger and tighten the spacing with LOT Intelligence ... (c) For the app logo for the app screen - I want to use a new icon - the one located beside Lot Intelligence on MaxBLD Lot Inteeligence artifact and landing page with the "MaxBLD" logo beneath the 2 dimensional house - we needed a simplier icon here."
- RR-0508 (MD:2642), cited for the BLD colour only: "Also \" BLD\" of MaxBLD - should not be black but our agreed colour."
- RR-0509 (MD:2646): "Let's go back to just the icon with out the name." Superseded on the name by RR-0783 (MD:4106).
- RR-0503 (MD:2618): "1 a ... 3. a". Item 3 A's "plain-text name" (MD:2619) is superseded for the Opening by RR-0785 item 1.
- RR-0545 (MD:2819): "ensure that we are using the MaxBLD Lot Intelligence aritfact in teh Daylight mode - this is the key approved landing page"
- RR-0546 (MD:2824): "All web is done in Daylight.  Every web or app page is in Dayligtht - no confusion"
- RR-0499 (MD:2598): "1a" (the lead-app screens stay unreachable).
- RR-0605 item 4 (MD:3110; heading :3109): "4. keep system font"
- RR-0694 (MD:3578): a gap becomes a line on an existing card.

## Acceptance criteria

## Implementation Plan
PLAN-512-v4
v4: plan review round 2 folds (grounder Dunlin-Rule-P512b): no arm B (binding note 3), the three sha256 lists and the Node line of Spec 98:128, the writer of the ownerless-pages line, the sha256 compare at the C3 write, and the per-line circle assertion worded by farthest corner; no design, Files line, commit order or test file change.
v3: cites and head line brought to e256c0d85 after task-499's fold (ec383fa77); no design, Files line, commit order or test change.

Head: e256c0d859c8234f6926e19add8fd3102c3016f4 (wf2/board).
- Between 5e2893e1a and this head, task-499's fold (ec383fa77) and other folds changed code (`git diff --name-only`); of the files cited below, Spec 126, Spec 136, Spec 137, Spec 90 and surface-conformance.logic.test.ts changed, and the Spec 126 and surface-conformance cites are moved to their lines at this head. Every repo cite below was re-read and holds at this head.
- Brief re-run at this head: it prints the line below and 14 traps.

Known traps: Spec 137 §7.6 sha256:dd765dcdab10
1: not applicable, no count pin moves: no binding module or mount is added (surface-conformance.logic.test.ts:430), no state or golden is added (surface-validate.logic.test.ts:111), and no test count is pinned for surfaceRenderer.smoke
2: applies, section 4: every generated output is on the Files line with its generator (goldens, descriptors, 127 pages, PNGs)
3: applies, section 3: commit messages name rows in words; MF-103 only in its own trailer
4: applies, the head above; no line cite into task-499's diff (section 7)
5: not applicable, no page-table key is added or removed: static-page.json and the Opening content file are unchanged; the two-tone split reads the existing "MaxBLD" string
6: not applicable, no new file under a chk3 glob (docs/reports/policy/policy-config.json:3-8); SurfaceRenderer.tsx and OpeningBinding.tsx are edits, not additions
7: applies, section 6 (Readers and pins)
8: applies, C1: the loading flag comes from decideMaxbldGate through MaxbldAppGate.tsx:125, read as s.kind in openingProps
9: applies, section 4: the goldens' writer is opening-golden-capture.ts and the mobile copy is written by emit-mobile-surfaces.mjs; the fingerprint member moves with the descriptor
10: applies, the DESC Files line; not repeated here
11: applies, C0 and the close: prereg-MF-103-2 and each saved report are written once by their tools
12: applies, C1 (375 px, tablet) and C3 (iPad icon and splash)
13: not applicable, no no-value or placeholder copy is added: the images carry the ruled MaxBLD and the content file's Lot Intelligence only
14: applies, section 2: task-479's carried items (stale descriptor, interim splash note 117:326, D1 font) are built or listed

Rule lists (resolve at this head): eng-all, mobile-90, mobile-98, mobile-99, surface-136, step-132, plan-protocol, inc-1-2, ms-1-2. The lane reads them whole before C1.

#### 1. Premises (file:line)
**The Opening page today**
- Wordmark and tagline are `text` header rows (static-page.json:4200-4211). Both are drawn with styles.heading (PageTableBinding.tsx:109-110), which is L.semiHeading "mt-6 w-full text-lg font-bold leading-6 text-report-ink" (lotMap.ts:50). The column has gap-6 (parcelSearch.ts:93), so the two lines sit about 48 apart.
- The builder's existing optional fields are barTitle (:38-39) and notice title and small (:41-42). contentContainerStyle is fixed at :159. The heading class is set at :110.
- The status uses L.semiLoadingText (OpeningBinding.tsx:44; lotMap.ts:71), which four bindings read.
- openingProps (OpeningBinding.tsx:58-65): the loading flag is s.kind === 'loading'. MaxbldAppGate.tsx:125 calls openingProps({ kind: gate }).

**Rendering**
- SurfaceRenderer.renderNode passes props through (SurfaceRenderer.tsx:199-219) and turns string children into strings (:215). DATA_PROPS at :197 are skipped.
- The web split for the trailing capitals is StaticBinding.tsx:984-999 (BRAND_EDGE :988, BRAND_WORD :989).
- The colour key report-wordmark #b45309 is in mobile/tailwind.config.js:60.
- Log in draws BLD with AUTH_PAGE.wordmarkBld 'font-black' (authPage.ts:56-57).
- RNTL finds a nested two-tone lockup by its whole text: signIn.behaviour.test.tsx:201 getByText('MaxBLD') passes on sign-in's nested lockup (sign-in.tsx:289-291).

**The mock**
- Large lockup .wm.big (opening.html:87), centred (:64, :263-264), Connecting… 16 below (:65).
- Small lockup (:84-86; frames :281, :299; no-plan.html:263; delete-account.html:310).

**Spec 126**
- Neither §11b.3 (126:971) nor §11b.7 (126:1054; phone table 126:1071-1080) has a row for mobile_parcel_opening. The nearest row is A1 (126:1075, MF-49).
- No ruling there constrains the lockup. Spec 136:190's pointers (126:963, :1032) have drifted; this plan reads 126:971 and 126:1054.

**The descriptor line on the wordmark**
- mobile_parcel_opening.descriptor.json:302: "the wordmark is plain text; no Help & Support (RR-0503 3 A)."
- Its measured line :303: "no accent role".
- Census copy at mobile-product.json:16120.
- Goldens fingerprint the descriptor's hash (opening-golden-capture.ts:32-40).

**Icon and splash**
- Icon pins: appIcon.test.ts:32 (1024, colour type 2), :34 (adaptive 1024), :48-57 (the comment says no image; the exact splash entry at :56; root splash undefined :54; adaptive background :53), :74-78 (the plant reads splash-icon.png).
- app.json: :8 icon, :11 supportsTablet, :21-23 adaptiveIcon, :36 favicon, :42-45 splash entry.
- iOS icons: removeTransparency on a white fill (withIosIcons.js:202, :217-222).
- Android adaptive baseline 108 (withAndroidIcons.js:109). 66/108 is Android's guideline, outside the repo. Spec 117:194 records only the 443 px tile.
- Splash:
- imageWidth defaults to 100 (getIosSplashConfig.js:24).
- iOS draws the image at imageWidth square, scaled to fit (InterfaceBuilder.js:166-167).
- Android draws imageWidth × density on a 288 canvas (withAndroidSplashImages.js:163-164).
- sharp 0.34.5 is an optional dependency of next (package-lock.json:18802, :21144-21150); task-313 M9 used it the same way.
- Clear space is the M height (Spec 117:202).

**Stale account-linking sheet descriptor**
- Why texts :75, :149, :181; evidence :20, :26, :78, :104, :176, :183-185. All point into sign-in.tsx.
- That code is now in useProviderSignIn.ts (:68, :99-140). sign-in.tsx :116 calls the hook and :587 mounts the sheet.
- The census and descriptor equality is checked at surface-registry.infra.test.ts:277-282.

**Building on a phone**
- Spec 98's fresh-build proof is at 98_mobile_testing_protocol.md:128.
- mobile/eas.json has a development profile (:7-8) but 23 REPLACE_WITH placeholders.

#### 2. Measured dark list (scope 5)
Scan as in task-479; run at e30faaca3. No code changed between that head and 5e2893e1a.
- **No MaxBLD page is dark.** The hits in authPage.ts, lotMap.ts, reportPage.ts, shelf.ts and OtpInputField.tsx are the Daylight ink #1d1b18 and ok #1a7340.
- **Lead app only (RR-0499):**
- mobile/app/_layout.tsx :285-326 (decideAuthGateRoute.ts:77-79 skips those arms for parcel_tool).
- mobile/src/components/paywall/SubscriptionLoadingGuard.tsx:15 and mobile/src/components/shared/OfflineBanner.tsx:71: mounted only on the lead path; (app)/_layout.tsx:303 sends MaxBLD to mobile/src/components/parcel/MaxbldAppGate.tsx.
- The lead screens of (app) and (onboarding), and src/components/feed, paywall and settings.
- **Owned elsewhere:**
- NotificationToast.tsx: task-270.
- mobile/src/constants/parcelSearch.ts PARCEL_SEARCH_TOKENS (:37-64) and PARCEL_SHELF_HEX (:217-226): no reader. A dead-tables line on task-510 (proposed; the orchestrator writes it, RR-0694).
- buildFrame.ts: task-499's file, named only.
- **Ownerless phone pages:** update-app, ask-for-a-link, set-password. One line owed to task-510 (RR-0785 item 3); the orchestrator writes it with the parcelSearch line (RR-0694) before the close: the three ownerless phone pages update-app, ask-for-a-link and set-password, a dark-list line from task-512.
- **task-479 items carried:** D1 system font stands (RR-0605 item 4). The interim splash line 117:326 is closed by C3. The stale descriptor is built in C4.

#### 3. Commits in order (tests red first, real hooks; trailer Task: task-512)
How evidence is captured:
- Phone tests are not run by pre-commit (its related run reads src/ and scripts/, .husky/pre-commit:56). So mobile red and green are captured with `npm run test:ci -- --coverage=false <files>` in mobile and saved under docs/reports/lanes/<date>/mcapp512/.
- One coverage-on run of the touched mobile test files is saved beside them. No threshold is configured, so the printed table is the evidence for Spec 90:94.
- Root tests are proven by the hook's related run.

**C0. Records.**
- prereg-MF-103-2.json (the -1 already names the Opening page, icon and splash as MF-103-2) and the MF-103 panel record, committed alone with the card (137:218).
- The card note: the rulings verbatim and the section 2 list.
- The Green Light checklist, written now: a 5-10 item PASS or FAIL self-check drawn from Spec 117 section 6, walked at Green Light.

**C1. Opening, two-tone.**

Red, in mobile:
- pageTable.logic.test.ts:
- (a) With headings, centre and accentTail absent, JSON.stringify of the account, wall and semi-question trees equals the same trees built today. The fields are a conditional spread on the :159 literal and are read only in the text case.
- (b) A text row takes headings[id] and falls back to heading; its key, testID and role are identical with and without headings.
- (c) accentTail[id] adds the prop accentTail only to that row's Text.
- surfaceRenderer.smoke.test.tsx:
- A Text with accentTail 'x' and the child "MaxBLD" renders an outer Text with "Max" and a nested Text of class x holding "BLD". getByText('MaxBLD') finds it.
- Without the prop the tree is unchanged.
- A string with no such word is drawn as it is.
- openingScreens.golden.test.ts:
- A new case loops all six situations and checks classes per state:
  - loading (golden loading): the big wordmark and tagline;
  - offline (offline) and error (error): the small lockup;
  - no_plan (empty), none (miss), deleted (unauthorized): the small lockup.
  - keeping is an overlay with no golden.
- The wordmark has no mt-6 and no semiHeading. The tagline carries only its negative margin.
- The wordmark row carries accentTail in every state.
- The third header of no_plan, none and deleted still carries L.semiHeading.
- The loading status node has the Opening status class.
- The :110 case title "the plain wordmark and the tagline" is renamed to "the two-tone wordmark and the tagline". Its key and order assertions (:113-114) stay as they are.
- AUTH_PAGE.lockup, .wordmark and .tagline stay byte-identical (authPage.ts:54-58).
- L.semiLoadingText and L.semiHeading are pinned unchanged.

Then:
- **PageTableBinding.tsx:** three optional fields. `headings?: Record<string, string>`, `accentTail?: Record<string, string>` and `centre?: boolean`. centre spreads `{ flexGrow: 1, justifyContent: 'center' }` onto the literal only when it is set.
- **SurfaceRenderer.tsx:**
- accentTail is consumed as a data prop and is not passed to the component.
- For a node carrying it, each string child is split with the web's BRAND_EDGE and BRAND_WORD regexes (StaticBinding.tsx:988-989, copied unexported).
- The tail is drawn by renderNode of a synthetic Text node `{ className: accentTail }`. That reuses the mapped Text, adds no JSX element and no import, and leaves C-8m unchanged.
- A node without the prop renders exactly as today, so no other screen's tree or render moves.
- **authPage.ts:** a new export OPENING_LOCKUP:
- wordmark: `w-full ${AUTH_PAGE.wordmark}`
- tagline: `w-full -mt-5 ${AUTH_PAGE.tagline}` (24 to 4)
- wordmarkBig: 'w-full text-center text-[44px] leading-[50px] font-extrabold tracking-[-1.32px] text-report-ink'
- taglineBig: 'w-full text-center -mt-3 text-[14px] leading-[20px] font-semibold tracking-[2.24px] uppercase text-report-muted' (24 to 12)
- status: '-mt-2 text-base font-normal text-report-muted' (24 to 16)
- tail: 'font-black text-report-wordmark'
- columnCentre: 'w-full gap-6 px-4 pt-6 items-center' (pinned equal to `${LOT_MAP_LAYOUT.column} items-center`)
- **OpeningBinding.tsx:** openingProps chooses between two PageStyles tables by s.kind.
- SMALL spreads STYLES and adds headings {wordmark, tagline} and accentTail {wordmark: tail}.
- LOADING spreads SMALL with the big headings, status, columnCentre and centre: true.
- centre is absent from the small table. headings is present in both, because the non-loading states need the small lockup. Unnamed rows (the no-plan title) fall back to L.semiHeading.
- **Census row of mobile_parcel_opening :16120**, then the registry generator writes descriptor :302: "Connecting… shows for the whole loading state, not after 2 s; the wordmark is two-tone, BLD in report-wordmark (RR-0785 item 1); no Help & Support (RR-0503 3 A)". Its measured line names "the accentTail of the wordmark row (OpeningBinding.tsx)".
- **Spec 117 section 6 dated note** (prior text kept):
- RR-0575 (1) for the large loading lockup; RR-0785 items 1-2 for two-tone and 44/50.
- RR-0583 (MD:3009, about web pages) applied by reading, as authPage.ts:3 does.
- Cites opening.html:64-65, :84-87.

Layout: at 375 px, "MaxBLD" at 44 is about 150 pt inside 16 px side padding. On a tablet, the same column, capped at SEARCH_MAX_WIDTH and centred.

**C2. Image script.**

Red, root src/tests/surfaces/brand-images.logic.test.ts (SPEC LINK Spec 117 section 5). It is refused by the hook's related run until the module exists. It imports the pure builders iconSvg, adaptiveSvg, splashSvg and GEOMETRY from scripts/surfaces/brand-images.ts.

GEOMETRY holds the approved preview's numbers:
- house translate(92,-18) scale(30), stroke 2 units, round joins, butt caps;
- text x 512, baseline 822, 170 px, weight 800, letter-spacing -5.1;
- adaptive scale 0.71 about 512;
- splash: wordmark 44, Lot Intelligence 14, gap 12, 3 px per pt, canvas 600 = 3 × imageWidth 200.

Asserted:
- House path exactly "M7 20V12l7-5 7 5v8", stroke #b45309, no `rect` other than the icon's full paper ground.
- iconSvg ground #f4f1eb full bleed; adaptiveSvg and splashSvg transparent.
- Per builder: icon, adaptive and splash are each two-tone, Max #1d1b18 and BLD #b45309 in separate tspans.
- Splash: the tagline text is "Lot Intelligence" in capitals at 0.16em in #4d4841 (the Opening's text-report-muted). Wordmark 132 px, tagline 42 px, gap 36 px (12 pt at 3 px per pt), matching OPENING_LOCKUP's big sizes.
- Each declared anchor point of the scaled adaptive stack is inside radius 313 (the 626 circle).
- Each line of the splash lockup has its farthest glyph corner (half-width and vertical offset taken together, as a distance from the canvas centre) inside the 192 dp circle (radius 96 pt = 288 px).

Planted defects, each asserted to be found:
- a rect border added;
- BLD in #1d1b18;
- the adaptive stack at scale 0.9 (past the circle);
- the splash tagline missing.

Then the module: pure builders, and a main that runs only when executed (`node_modules/.bin/tsx scripts/surfaces/brand-images.ts --preview <dir> | --write`).
- sharp is loaded with a computed specifier inside main, so neither tsc nor the test resolves it. The root typecheck result (pre-commit `npm run typecheck`) is recorded in the card note.
- icon.png is flattened to RGB on #f4f1eb.
- The script prints each file's sha256.
- --preview also renders "MaxBLD" at weights 700 and 800 and in a serif. It stops with a message if the 800 width equals the 700 width or the serif width (a fallback face), and prints sharp.versions and the font family the renderer used for the lettering.

**STOP S1 (the script's own still, shown once).**
The lane runs --preview into ~/Buildo-scratch/lanes-<date>/mcapp512/still/:
1. icon.png at 1024, and at 180, 120, 87 and 60 px (60, 40, 29 and 20 pt at 3x) under a rounded-square mask;
2. the adaptive image under the 72/108 circle at 160 and 48 px;
3. the splash image on its 288 canvas under the 192 circle;
4. the splash lockup laid over the Opening loading frame at 390 pt, stating the measured Connecting offset.

The lane stops until the operator's yes, recorded verbatim on the card with the three sha256 as the approved pixels and sharp 0.34.5 named. The test never pins those hashes, because the bytes depend on the sharp and librsvg versions.

**C3. Assets and splash.**

Red, in mobile:
- appIcon.test.ts:56 is re-pinned to the exact entry `['expo-splash-screen', { backgroundColor: '#f4f1eb', resizeMode: 'contain', image: './assets/splash-lockup.png', imageWidth: 200 }]`.
- :53 (adaptive background) and :54 (root splash undefined) are kept.
- The :48 comment and the :51 title that say "no image" are rewritten.
- A case: splash-lockup.png exists, is a PNG, is 600 square, has an alpha channel, and is not in the template set.
- :74-78 stays unedited; splash-icon.png is kept, since the planted case reads it.

Red, root: brand-images.logic.test.ts gains pixel facts decoded with node:zlib, never the files' own hashes:
- icon.png corner pixels equal #f4f1eb (no border), and every non-paper pixel lies within [123, 901], the M-height clear space (Spec 117:202);
- adaptive alpha is 0 outside the 626 circle;
- splash alpha is 0 outside radius 288 px of the canvas centre;
- the icon sha256 differs from the task-313 file.

Then `brand-images.ts --write` (the approved pixels; the three sha256 it prints equal the S1 record, and the lane STOPS and reports to the orchestrator if any differs), app.json, and a Spec 117 section 5 dated note:
- RR-0575 (c) and RR-0783 govern placement.
- RR-0508 is cited for the BLD colour only, from landing-v11 --wm #b45309 (src.html:67).
- The chain: RR-0509 replaced RR-0508 and is superseded on the name by RR-0783.
- The note supersedes RR-0509 for the icon and the 117:326 interim line (prior text kept).
- It records 626 = 66/108 × 1024 (Android guideline).
- It names the test in plain text, so the system map does not move (scripts/generate-system-map.mjs:102).

**C4. Account-linking sheet descriptor.**
- First, `generate-surface-registry.mjs --check` on the unedited tree, recorded clean.
- Red: edit only the census row, run the check, and record the refusal.
- Then the writer, producing the descriptor and both 127 pages. The why texts and evidence point at useProviderSignIn.ts and sign-in.tsx :116 and :587, re-read at the lane head.
- The card notes are updated in C1 to C4. Then the station suite on the last work commit, the review inputs and the close (137:212).

#### 4. Regenerations per commit
- C1:
1. Census edit, then scripts/violations/generate-surface-registry.mjs (write mode), producing the descriptor and the two 127 pages; then --check.
2. `node_modules/.bin/tsx --tsconfig mobile/tsconfig.json scripts/surfaces/opening-golden-capture.ts --write`, producing the 6 src goldens with the new descriptor fingerprint.
3. `node scripts/surfaces/emit-mobile-surfaces.mjs --write`, producing the mobile goldens copy. The slice does not move; its --check is the proof.
- Order matters: the descriptor comes before the capture.
- C3: brand-images.ts --write produces the three PNGs.
- C4: the generator again (descriptor and 127 pages), then --check (also at .husky/pre-commit:38).
- Spec 117 is not a rule-list source, so rule-lists-by-kind.md does not move.

#### 5. Acceptance criteria (red, then green, per commit)
- **C0.** Red: none, records only. Green: plan-prep and the pre-commit checks pass on the records commit.
- **C1.**
- Red: the new pageTable, smoke and openingScreens cases fail on the head's code (mobile capture red-1.out), and generate-surface-registry --check refuses the census edit alone.
- Green: the same files pass (green-1.out); the coverage-on run is saved; opening-golden-capture --check, emit-mobile-surfaces --check and generate-surface-registry --check are clean; maxbldAppGate.behaviour passes unedited.
- **C2.** Red: the hook's related run refuses brand-images.logic.test.ts with the module missing. Green: the hook's related run passes, including the four planted cases; root typecheck is clean.
- **S1.** The operator's verbatim yes on the card, with the three sha256.
- **C3.** Red: the appIcon re-pin and the root pixel cases fail on the old assets. Green: both pass after --write; daylightApp and nativeProjectConfig pass unedited.
- **C4.** Red: --check refuses the census-only edit. Green: --check is clean and surface-registry.infra passes.
- **Close.** The station suite passes on the last work commit (STATION.pass).

#### 6. Readers and pins (trap 7)
- **Changed by this card:** pageTable.logic.test.ts; surfaceRenderer.smoke.test.tsx; openingScreens.golden.test.ts (the :110 title and the new cases); appIcon.test.ts :48-57; the 7 golden files; the mobile_parcel_opening descriptor :302-303 and census :16120.
- **Must stay green unedited:**
- maxbldAppGate.behaviour.test.tsx:78-81 (getByText('MaxBLD'), as signIn.behaviour.test.tsx:201 shows for a nested lockup);
- appIcon.test.ts:74-78; daylightApp.test.ts:75-79 and its dark scan of authPage.ts; nativeProjectConfig.test.ts:20-24;
- surface-conformance.logic.test.ts:430 and :875 (no module), C-2b over SurfaceRenderer (no display text added) and C-8m (no new component);
- page-arm.logic.test.ts:125; static-page.logic.test.ts:110-111, :140; surface-validate.logic.test.ts:111;
- account, wall, semi-question, tracked, report and search goldens (their trees carry no new field);
- confirmScreen.behaviour, signIn.behaviour and signUp.behaviour (Log in's classes untouched);
- system-map.infra.test.ts (pre-commit :47).

#### 7. Shared with task-499 (folded at ec383fa77)
task-499's diff at 88b8b03d4: BuildAnimation.tsx, buildAnimation.ts, reportPage.ts, buildFrame.ts, buildScene.ts, its tests, prereg-MF-114-1, panel MF-114 and lane records.
- Overlap with this Files line: none.
- SurfaceRenderer.tsx is not in task-499's diff.
- The lane is cut after task-499's fold regenerates the board.

#### 8. Switch points (built arm named)
- **P2, render face.** BUILT: arm A, the system face through sharp's librsvg, passing the --preview weight checks. Arm B: if the checks stop the script, the operator supplies the PNGs and they replace the files, nothing else changing (task-313 M9).
- **P5, Android splash circle.** BUILT: arm A, one image for both platforms, the per-line circle assertion green. There is no arm B on this card: if the assertion fails at the approved sizes the lane STOPS and reports to the orchestrator (Implementation Notes, binding note 3); no android.image is set, no file is added and the Files line is not edited by the lane.
- P1, P3 and P4 of v1 are settled: two-tone (RR-0785 item 1), Opening keys in authPage.ts (integration#4: no import rule exists), 44/50 (RR-0785 item 2).

#### 9. What a phone shows, and what tests prove
- **Proven by tests:** the Opening trees and their classes; the two-tone split; icon opacity, paper corners, clear space; adaptive and splash content inside their circles; the splash entry; the SVG geometry.
- **Shown, not proven:** device masking, legibility, the splash-to-Opening hand-off.
- **The Opening change** shows after a dev-client reload (JavaScript only).
- **The icon and splash** need a native build, done as Spec 98's fresh-build proof (98:128):
1. A fresh worktree that never held mobile/ios. The board tree holds a stale prebuild.
2. `cd mobile && npx expo prebuild --platform ios --clean`.
3. Check that SceneDelegate.swift exists, Info.plist holds UIApplicationSceneManifest, and no LOCAL TEST PATCH mark is present.
4. The sha256 lists of the files under mobile/ios (Pods and build left out), taken after prebuild, after pod install and after the build of step 5, show no difference (98:128); they are saved under docs/reports/lanes/<date>/mcapp512/ with the output of node -v, which is on a supported line (22.13 or newer on 22, 24.3 or newer on 24, or 26 and later). PENDING the operator: 98:128 names the simulator build and step 5 builds on the device; the default built here takes the third list after the device build, and if he rules the simulator build is required, a simulator build and a fourth list are added to step 5.
5. `npx expo run:ios --device`, with the old app deleted first (iOS caches the icon and launch screen; UNVERIFIED).
- The eas.json development profile (:7-8) still holds 23 REPLACE_WITH placeholders, so EAS is not a working route today.
- Android needs google-services.json, which a worktree does not have.

#### 10. Size
Re-measured estimate (GUESS from measured file sizes):
- goldens with the accentTail prop and fingerprints: about 13k
- SurfaceRenderer and its smoke test: about 4.5k
- PageTableBinding, OpeningBinding and authPage: about 7k
- pageTable and openingScreens tests: about 9k
- brand-images.ts: about 10k; its test: about 10k
- appIcon test: about 3k
- descriptors, census and 127 pages (two rows): about 7k
- Spec 117 notes: about 5k
- prereg: about 4.7k; panel: about 1k
- card notes: about 12k
- PNGs: one line each

Total about 85-95k: one review part under the 120,000 bound. If the measured diff exceeds 120,000, the part line falls after C2 (part 1: C0-C2; part 2: S1 record, C3, C4).

#### 11. Risks
- **Icon text at small sizes.** Approved preview geometry: M about 123 px of 1024. That is about 7 pt at 60 pt (legible), about 5 pt at 40, about 3.5 pt at 29 and about 2.4 pt at 20, where only the house reads. Android is about 0.71 of that. Approved by the operator on the preview (RR-0786) and shown again at 20 pt on S1.
- **The rendered face** may differ from the preview's browser face. The --preview checks and S1 cover it.
- **Android 12+ splash circle** (guideline outside the repo): P5.
- **Hand-off offset** between the screen-centred splash and the ScrollView-centred Opening: shown on the S1 overlay and checked on the device.
- **sharp is undeclared.** The script fails loudly if it is absent; the test never loads it.
- **The SurfaceRenderer edit** is shared; the absent-prop equality cases and the unedited goldens of every other surface are the guard.

#### 12. Folds of round 1 (GROUNDER-PLAN.md, Slate-Rule-P5; each CONFIRMED id with the plan words that carry it)
- plan-compliance-inc-7#1: "GEOMETRY holds the approved preview's numbers"
- plan-compliance-inc-7#2: "a new export OPENING_LOCKUP"
- plan-compliance-inc-7#3: "Per builder: icon, adaptive and splash are each two-tone"
- plan-compliance-inc-7#4: "re-pinned to the exact entry"
- plan-compliance-inc-7#5: "A dead-tables line on task-510 (proposed; the orchestrator writes it, RR-0694)"
- plan-compliance-mobile-90#2: "One coverage-on run of the touched mobile test files is saved beside them"
- plan-compliance-mobile-90#6: "keeping is an overlay with no golden"
- plan-compliance-mobile-90#7: "A dead-tables line on task-510 (proposed; the orchestrator writes it, RR-0694)"
- plan-compliance-mobile-98#1: "done as Spec 98's fresh-build proof (98:128)"
- plan-compliance-mobile-98#3: "sharp is loaded with a computed specifier inside main"
- plan-compliance-mobile-99-p1#2: "Per builder: icon, adaptive and splash are each two-tone"
- plan-compliance-mobile-99-p1#3: "GEOMETRY holds the approved preview's numbers"
- plan-compliance-mobile-99-p2#1: "AUTH_PAGE.lockup, .wordmark and .tagline stay byte-identical"
- plan-compliance-ms-7#3: "The loading status node has the Opening status class"
- plan-compliance-plan-protocol#3: "Wordmark 132 px, tagline 42 px, gap 36 px"
- plan-compliance-plan-protocol#4: "tagline: `w-full -mt-5 ${AUTH_PAGE.tagline}` (24 to 4)"
- plan-compliance-step-132#3: "Wordmark 132 px, tagline 42 px, gap 36 px"
- plan-compliance-step-132#5: "none (miss)"
- plan-compliance-surface-136#1: "Neither §11b.3 (126:971) nor §11b.7 (126:1054"
- plan-compliance-surface-136#2: "Planted defects, each asserted to be found"
- plan-compliance-surface-136#3: "The wordmark has no mt-6 and no semiHeading"
- plan-compliance-surface-136#4: "## 5. Acceptance criteria (red, then green, per commit)"
- plan-compliance-surface-136#5: "RR-0508 is cited for the BLD colour only"
- plan-engineering-eng-all#3: "a 5-10 item PASS or FAIL self-check drawn from Spec 117 section 6"
- plan-error-paths#2: "with the three sha256 as the approved pixels"
- plan-error-paths#3: "splash-icon.png is kept, since the planted case reads it"
- plan-error-paths#5: "the splash image on its 288 canvas under the 192 circle"
- plan-ux#1: "the splash lockup laid over the Opening loading frame at 390 pt"
- plan-ux#2: "A new case loops all six situations"
- plan-ux#3: "the splash image on its 288 canvas under the 192 circle"
- plan-ux#4: "60, 40, 29 and 20 pt at 3x"
- integration#1: "The loading status node has the Opening status class"
- integration#2: "openingProps chooses between two PageStyles tables by s.kind". Deviation, stated in C1: headings sits in both tables, because the non-loading states draw the small lockup.
- integration#3: "maxbldAppGate.behaviour.test.tsx:78-81"
- integration#4: "Opening keys in authPage.ts (integration#4: no import rule exists)"
- integration#6: "never the files' own hashes"
- reality-check#1: "626 = 66/108 × 1024"
- reality-check#2: "also renders \"MaxBLD\" at weights 700 and 800 and in a serif"
- reality-check#3: "inside the 192 dp circle"
- reality-check#5: "RR-0575 (c) and RR-0783 govern placement"
- reality-check#6: "RR-0583 (MD:3009, about web pages) applied by reading"
- reality-check#7: "still holds 23 REPLACE_WITH placeholders"
- reality-check#8: "PARCEL_SEARCH_TOKENS (:37-64)" and "RR-0605 item 4 (MD:3110; heading :3109)"
- reality-check#9: "mobile/src/components/paywall/SubscriptionLoadingGuard.tsx:15"
- regression#1: "a conditional spread on the :159 literal"
- regression#2: "L.semiLoadingText and L.semiHeading are pinned unchanged"
- regression#3: "Unnamed rows (the no-plan title) fall back to L.semiHeading"
- regression#4: "The third header of no_plan, none and deleted still carries L.semiHeading"
- regression#5: ":53 (adaptive background) and :54 (root splash undefined) are kept"
- regression#6: "splash-icon.png is kept, since the planted case reads it"
- regression#8: "its key, testID and role are identical with and without headings"
- regression#10: "--check` on the unedited tree, recorded clean"
- regression#11: "supersedes RR-0509 for the icon and the 117:326 interim line"
- regression#12: "The :48 comment and the :51 title that say \"no image\" are rewritten"

CONFLICT verdicts settled by RR-0785 (MD:4117):
- mobile-90#3, plan-protocol#1 and reality-check#4: two-tone (C1 and C2).
- plan-protocol#5: 44/50.
- mobile-99-p2#3: the task-510 line.
- eng-all#1: item 4, against 00_engineering_standards.md:224.
- integration#10 (REJECTED under plain) is now built: descriptor :302 in C1.

Folds of round 2 (plan review round 2, grounder Dunlin-Rule-P512b; each ruled id with the plan words that carry it):
- plan-compliance-inc-7#1: "There is no arm B on this card"
- plan-compliance-inc-7#2: "There is no arm B on this card"
- plan-compliance-mobile-90#3: "There is no arm B on this card"
- plan-compliance-ms-7#1: "There is no arm B on this card"
- plan-compliance-plan-protocol#1: "There is no arm B on this card"
- plan-compliance-step-132#1: "There is no arm B on this card"
- plan-compliance-mobile-98#1: "taken after prebuild, after pod install and after the build of step 5" and "which is on a supported line (22.13 or newer on 22"
- plan-compliance-mobile-98#2: "taken after prebuild, after pod install and after the build of step 5" and "which is on a supported line (22.13 or newer on 22"
- plan-compliance-mobile-99-p1#2: "the orchestrator writes it with the parcelSearch line (RR-0694) before the close"
- plan-compliance-ms-7#5: "the orchestrator writes it with the parcelSearch line (RR-0694) before the close"
- plan-compliance-plan-protocol#2: "the orchestrator writes it with the parcelSearch line (RR-0694) before the close"
- plan-compliance-surface-136#2: "the orchestrator writes it with the parcelSearch line (RR-0694) before the close"
- plan-error-paths#1: "the three sha256 it prints equal the S1 record"
- plan-error-paths#2: "the three sha256 it prints equal the S1 record"
- plan-ux#2: "farthest glyph corner (half-width and vertical offset taken together"

#### 13. UNVERIFIED
- The write-mode invocation of generate-surface-registry.mjs (task-479 used it with rc 0).
- That C-2b treats the copied regex literals as non-display (the pre-commit related run decides).
- iOS icon and launch-screen caching.
- Android's 66/108 and 192 dp figures (platform guidelines outside the repo).
- No test was run.

Superseded plan review round 1: 54 folded, 0 task, 6 ruling, 0 wontfix, 0 pile; grounder docs/reports/reviews/task-512/GROUNDER-PLAN.md; triage docs/reports/reviews/task-512/TRIAGE-PLAN.md
Superseded round 1 plan-compliance-inc-7#1 HIGH folded GEOMETRY holds the a
Superseded round 1 plan-compliance-inc-7#2 MED folded a new export OPENING
Superseded round 1 plan-compliance-inc-7#3 MED folded Per builder: icon, a
Superseded round 1 plan-compliance-mobile-90#2 MED folded One coverage-on run
Superseded round 1 plan-compliance-mobile-90#3 MED ruling RR-0785
Superseded round 1 plan-compliance-mobile-98#1 HIGH folded done as Spec 98's fr
Superseded round 1 plan-compliance-mobile-98#3 MED folded sharp is loaded with
Superseded round 1 plan-compliance-mobile-99-p1#2 MED folded Per builder: icon, a
Superseded round 1 plan-compliance-mobile-99-p1#3 MED folded GEOMETRY holds the a
Superseded round 1 plan-compliance-mobile-99-p2#1 MED folded AUTH_PAGE.lockup, .w
Superseded round 1 plan-compliance-plan-protocol#1 HIGH ruling RR-0785
Superseded round 1 plan-compliance-plan-protocol#3 MED folded Wordmark 132 px, tag
Superseded round 1 plan-compliance-plan-protocol#4 MED folded w-full -mt-5 ${AUTH_
Superseded round 1 plan-compliance-step-132#3 MED folded Wordmark 132 px, tag
Superseded round 1 plan-compliance-surface-136#1 HIGH folded Neither §11b.3 (126:
Superseded round 1 plan-compliance-surface-136#2 MED folded Planted defects, eac
Superseded round 1 plan-compliance-surface-136#3 MED folded The wordmark has no
Superseded round 1 plan-engineering-eng-all#1 HIGH ruling RR-0785
Superseded round 1 plan-engineering-eng-all#3 MED folded a 5-10 item PASS or
Superseded round 1 plan-error-paths#2 MED folded with the three sha25
Superseded round 1 plan-error-paths#3 MED folded splash-icon.png is k
Superseded round 1 plan-error-paths#5 MED folded the splash image on
Superseded round 1 plan-ux#1 HIGH folded the splash lockup la
Superseded round 1 plan-ux#2 MED folded A new case loops all
Superseded round 1 plan-ux#3 MED folded the splash image on
Superseded round 1 plan-ux#4 MED folded 60, 40, 29 and 20 pt
Superseded round 1 integration#1 MED folded The loading status n
Superseded round 1 integration#2 MED folded openingProps chooses
Superseded round 1 integration#6 MED folded never the files' own
Superseded round 1 reality-check#1 MED folded It records 626 = 66/
Superseded round 1 reality-check#2 MED folded at weights 700 and 8
Superseded round 1 reality-check#3 MED folded inside the 192 dp ci
Superseded round 1 reality-check#4 MED ruling RR-0785
Superseded round 1 regression#1 MED folded a conditional spread
Superseded round 1 regression#2 MED folded L.semiLoadingText an
Superseded round 1 regression#3 MED folded Unnamed rows (the no
Superseded round 1 regression#5 MED folded :53 (adaptive backgr
Superseded round 1 regression#10 MED folded on the unedited tree

Plan review round 1: 38 folded, 0 task, 6 ruling, 0 wontfix, 2 pile; grounder docs/reports/reviews/task-512/GROUNDER-PLAN.md; triage docs/reports/reviews/task-512/TRIAGE-PLAN.md
plan-compliance-inc-7#1 HIGH folded There is no arm B on
plan-compliance-inc-7#2 HIGH folded There is no arm B on
plan-compliance-inc-7#3 MED ruling RR-0385
plan-compliance-mobile-90#3 MED folded There is no arm B on
plan-compliance-mobile-98#1 HIGH folded taken after prebuild
plan-compliance-mobile-98#2 MED folded which is on a suppor
plan-compliance-mobile-99-p1#2 MED folded the orchestrator wri
plan-compliance-ms-7#1 HIGH folded There is no arm B on
plan-compliance-ms-7#2 MED ruling RR-0385
plan-compliance-ms-7#5 MED folded the orchestrator wri
plan-compliance-plan-protocol#1 HIGH folded There is no arm B on
plan-compliance-plan-protocol#2 HIGH folded the orchestrator wri
plan-compliance-step-132#1 HIGH folded There is no arm B on
plan-compliance-step-132#2 MED ruling RR-0385
plan-compliance-surface-136#2 MED folded the orchestrator wri
plan-engineering-eng-all#2 MED ruling RR-0385
plan-error-paths#1 HIGH folded the three sha256 it
plan-error-paths#2 MED folded the three sha256 it
plan-error-paths#4 MED ruling RR-0385
plan-ux#2 MED folded farthest glyph corne
integration#1 MED folded The loading status n
integration#2 MED folded openingProps chooses
integration#6 MED folded never the files' own
reality-check#1 MED folded It records 626 = 66/
reality-check#2 MED folded at weights 700 and 8
reality-check#3 MED folded inside the 192 dp ci
reality-check#4 MED ruling RR-0785
regression#1 MED folded a conditional spread
regression#2 MED folded L.semiLoadingText an
regression#3 MED folded Unnamed rows (the no
regression#5 MED folded :53 (adaptive backgr
regression#10 MED folded on the unedited tree

## Implementation Notes
2026-12-04 RR-0785 and RR-0786 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4116, :4122): the operator approved the icon preview (~/Buildo-scratch/mcfrontend/task-512-preview/icon-preview.html: house above the two-tone MaxBLD on paper, no border) and the four plan questions as recommended: 1 the Opening wordmark and the launch picture are TWO-TONE (BLD in the brand colour), so the shared renderer change and the mobile_parcel_opening descriptor line are in scope; 2 the mock's large size 44/50; 3 the three ownerless phone pages (update-app, ask-for-a-link, set-password) go as one line on task-510; 4 the image script under scripts/surfaces is allowed on this card. These settle the six CONFLICT verdicts of GROUNDER-PLAN.md round 1. Plan v2 owed: fold the 54 kept findings and these answers. The card's own still of the rendered image files is still shown to the operator once before assets are replaced (my reading).

Dated note 2026-12-04 (M-246, prior text kept; RR-0786 · task-512 · Backlog; operator, verbatim: "This is approved as well.")

Dated note 2026-12-04 (M-246, prior text kept; RR-0785 · task-512 · Backlog; operator, verbatim: "All of these are approved")

2026-12-04 Grounder re-read of plan v2 (Slate-Rule-P5): RE-READ PASS, all 54 kept findings and the six ruled conflicts folded. Binding notes for the lane: 1. integration#2 deviation accepted by the grounder: headings sits in both style tables; centre, the big headings, the loading status class and columnCentre only in the LOADING table; SMALL carries headings (wordmark, tagline) and accentTail (wordmark); unnamed rows fall back to L.semiHeading. 2. SurfaceRenderer accentTail: copy the web regexes with no index arithmetic; consume accentTail in renderNode so it never reaches the component; give the synthetic tail node a unique key; run surface-conformance.logic and surfaceRenderer.smoke in C1. 3. P5 Android splash circle may trip (grounder's estimate, UNVERIFIED: the tagline is about 187 pt wide): if the per-line assertion fails at the approved sizes the lane STOPS and reports to the orchestrator; it does not edit the Files line or add the android image file itself. 4. Re-read every cite at the lane head; StaticBinding.tsx is under src/components/surfaces/web/. 5. static-page.json line 2 is a comment only: leave it untouched.

2026-12-06 taken on the board at lane launch (lane mcapp512, worktree /Users/brettpreston_macmini/Buildo-wt-mcapp512, branch wf2/mcapp512), RR-0240

2026-12-05 session 1 (lane mcapp512), commit 0: prereg-MF-103-2.json, round 249 (claimed in ~/Buildo-scratch/ids/round-249), alone with this card; totals copied by script from prereg-MB-118-2.json (round 248, the newest prereg on this tip). Deviation from plan C0 wording: the MF-103 panel record update moves to C1, because the prereg commit may hold only the prereg and the card file (scripts/analysis/mcbylaws-loop/loop-task-file.mjs soleOrWithOwnTaskFile); the record docs/reports/panels/MF-103.json already exists with plan and output, so arm P passes before C1.
Rulings verbatim: as on the card Description (RR-0785, RR-0786, RR-0782, RR-0783, RR-0575, RR-0508, RR-0509, RR-0503, RR-0545, RR-0546, RR-0499, RR-0605 item 4, RR-0694). Section 2 list: as plan section 2 (no MaxBLD page dark; the three ownerless pages and the parcelSearch.ts dead tables are task-510 lines the orchestrator writes).
Green Light checklist (PASS or FAIL, walked at Green Light; drawn from Spec 117 sections 5 and 6): G1 icon.png is 1024 opaque on paper #f4f1eb with no border; G2 Max is #1d1b18 and BLD is #b45309 in the icon, the adaptive icon and the splash image; G3 the icon content keeps the M-height clear space (Spec 117 section 5, clear-space rule); G4 the adaptive foreground lies inside the 626 px circle; G5 the splash image on paper lies inside the 192 dp circle on its 288 canvas; G6 the Opening loading state draws the two-tone lockup at 44/50 and Lot Intelligence 12 below, centred; G7 the other Opening states draw the small two-tone lockup at Log in's size; G8 system font only (RR-0605 item 4); G9 no MaxBLD phone page is dark (RR-0546); G10 the app name still sits under the icon on the home screen (RR-0783).

2026-12-05 C1 (two-tone Opening). Red: docs/reports/lanes/2026-12-06/mcapp512/red-1.out (9 of the new cases fail on the code at 81f062f80: pageTable B8 a-d, the two split cases, the three Opening lockup cases); generate-surface-registry --check refused the census edit alone (c1-registry-red.out). Green: green-1.out (9 suites, 203 tests, with maxbldAppGate.behaviour, signIn.behaviour, daylightApp and the account, wall and semi goldens unedited), green-1-pins.out (the tracked, report, parcel, lot map and daylight search goldens, confirmScreen, signUp, appIcon and nativeProjectConfig, unedited, 128 tests), coverage-1.out (coverage on: OpeningBinding 100 lines, PageTableBinding 100 lines, authPage 100, SurfaceRenderer 81 lines; no threshold configured, Spec 90:94); opening-golden-capture --check, emit-mobile-surfaces --check and generate-surface-registry --check clean.
Deviation 1 (premise measured false at the lane head): the plan reads the Opening column as gap-6 (parcelSearch.ts:93), but line 93 is TRACKED_LOTS_LAYOUT.column; the Opening column is PARCEL_SEARCH_LAYOUT.column 'w-full px-4' with no gap (parcelSearch.ts:256, read by lotMap.ts:13), and each line carried its own mt-6 (L.semiHeading). Built literally, the small tagline (-mt-5) would overlap the wordmark by 20 and the wordmark would lose its 24 from the column top. Built to the plan's own measured spacings instead: small wordmark mt-6 (24 from the top, as before), small tagline mt-1 (4 below); big tagline mt-3 (12), status mt-4 (16); columnCentre 'w-full px-4 items-center', so the plan's pin columnCentre = LOT_MAP_LAYOUT.column + items-center holds. The test cases assert those margins in place of 'no mt-6' and 'only its negative margin' (the wordmark is still never L.semiHeading). The red run was made with the planned strings; the revised assertions also fail at 81f062f80 (OPENING_LOCKUP did not exist).
Deviation 2: the census purpose of mobile_parcel_opening also said 'the plain wordmark'; a dated sentence is appended to it (prior text kept), so the descriptor prose is true. Deviation 3: the MF-103 panel record note lands here (C0 holds only the prereg and the card, loop-task-file.mjs soleOrWithOwnTaskFile).
Spec 117 section 6 dated note added (RR-0575 (1), RR-0785 items 1-2, RR-0583 by reading). Root typecheck (npm run typecheck) rc 0; mobile tsc --noEmit clean.

Dated note 2026-12-05 (M-246, prior text kept; RR-0823 · task-512 · Backlog; operator, verbatim, relayed as text by the orchestrator: "512 shoud not stop - just replace teh assets I can review later with a phone walk-thru."): STOP S1 (the still shown once and the operator's yes) is waived; the lane still runs --preview into the still folder and records the three sha256 with sharp's version, then goes on to C3; he reviews the images later on a phone walk-through. The C3 sha256 compare, the preview's own face checks and binding note 3 still stop the lane.

2026-12-05 STOPPED before C2 (lane mcapp512, session 1): the preview's own face check and the adaptive circle fail at the approved sizes on this renderer, measured before the script is written (lane probe; sharp 0.34.5, librsvg 2.61.2, bundled fontconfig 2.17.1). (1) Fallback face: librsvg resolves the approved family list (-apple-system, BlinkMacSystemFont, SF Pro Text, Inter, Helvetica Neue, Arial, sans-serif) to Helvetica Neue, and no family offers an 800: MaxBLD at 170 px trims to 647 px wide at 700, 800 and 900 alike, and the serif face also trims to 647 px, so the plan's --preview check (stop if the 800 width equals the 700 width or the serif width) stops the script (plan section 8, P2; orchestrator: a fallback face stops the lane). SF Pro Text, .SF NS and the system names fall to other faces with the same flat weights. (2) Adaptive circle: with that face the 0.71 stack reaches 318.3 px from the centre (content box x 282..744, y 263..733), outside the 313 px radius of the 626 circle, so the C3 pixel case (adaptive alpha 0 outside the 626 circle) and the declared text corners of the C2 anchor case would fail. (3) Binding note 3 holds: the splash lockup (132 px wordmark, 42 px tagline, 36 px gap, on the 600 canvas) reaches 267.7 px, inside 288; the tagline measures 488 px wide (163 pt), not the estimated 187 pt. The icon content box is x 189..839, y 162..824, inside [123, 901]. Not built: C2, C3, C4. Built: C0 (81f062f80) and C1 (4d1091baf).

2026-12-05 session 2 (lane mcapp512). Deviation 4 (C1 follow-up, spacing units): NativeWind's rem is 14 on the phone (mobile/node_modules/react-native-css-interop/dist/css-to-rn/parseDeclaration.js:1132 inlineRem default 14; runtime rem 14 at dist/runtime/native/unit-observables.js:7; mobile/metro.config.js:7 passes no inlineRem, and global.css sets no root font-size; repo comments parcelSearch.ts:242, :251, reportPage.ts:7 agree), so mt-1, mt-3 and mt-4 drew 3.5, 10.5 and 14. The three new OPENING_LOCKUP margins are now px classes: tagline mt-[4px], taglineBig mt-[12px], status mt-[16px]; the small wordmark keeps mt-6 as before (L.semiHeading's own margin). Red: docs/reports/lanes/2026-12-06/mcapp512/red-1b.out (2 Opening cases fail on the old strings); green: green-1b.out (openingScreens, pageTable, maxbldAppGate.behaviour, 64 pass). The 6 Opening goldens and the mobile copy regenerated; the three generator checks clean.
Binding note 2: surfaceRenderer.smoke.test.tsx run once on its own: 36 pass (docs/reports/lanes/2026-12-06/mcapp512/binding-note-2-smoke.out). surface-conformance.logic.test.ts is a root test and was not run by the lane: standing rule 18 allows root tests only through the pre-commit related run, which skips a commit with no staged src/ or scripts/ source file (C1 and this follow-up); it runs at the station.
Measure-only (no worktree file): the approved lettering drawn by the repo's Chromium (playwright, Chromium 147.0.7727.15) resolves -apple-system to .SF NS with a true 800 instance (.SFNS-Regular_wdth_opsz600000_GRAD_wght3200000); MaxBLD 170 px trims to 607 (700), 620 (800), 648 (serif, Times-Bold); at 800 the adaptive 0.71 stack's farthest ink is 308.3 of 313 px and the splash lockup's 260.7 of 288 px. Lane work files work/probe-chromium.cjs and PROBE-chromium.out.

2026-12-05 session 3 (lane mcapp512): C2 red attempt with brand-images.logic.test.ts and this card staged alone, the module absent.

Deviation 5, binding note 4 (sent as text by the orchestrator under lane practice 1, 2026-12-05; source grounder Sanderling-Rule-S512; verbatim): "Render route. Grounder Sanderling-Rule-S512, 2026-12-05: the operator's approved preview (task-512-preview/icon-preview.html:5, :29) was a browser drawing in the system face at weight 800; sharp's librsvg cannot reach that face and draws Helvetica Neue Bold, so the plan's face check fails there. The lane's measurement (work/PROBE-chromium.out) shows the Chromium the repo already declares (root package.json playwright) resolves the approved stack to the system face at a real 800 (width 620, against 607 at 700 and 648 in serif), with the adaptive stack at the approved 0.71 reaching 308.3 of 313 px and the splash lockup 260.7 of 288 px. So plan section 8 P2 arm A is built with the SVG rasterised by that Chromium and sharp used only to convert and flatten the result; nothing else in the plan changes. No new dependency, no install. Not an operator ruling; logged for the operator, who reviews on the phone walk-through (RR-0823)."
C2 (pure builders and their test). Red: docs/reports/lanes/2026-12-06/mcapp512/red-2.out, the commit attempt with brand-images.logic.test.ts and this card staged alone and the module absent was refused at the pre-commit typecheck (TS2307, cannot find module ../../../scripts/surfaces/brand-images), before the related run. Green: the C2 commit's own hook run. GEOMETRY.maxInkWidth (icon 624, splash wordmark 492, tagline 500 px) are declared bounds for the circle and clear-space checks, set from the Chromium measurement (620, 481, 470) with a margin; --preview re-measures each line and stops when a render is wider. The script is macOS only (header): only the asset script launches the browser; the tests load neither the browser nor sharp. surface-conformance.logic first runs at the station.

S1 (2026-12-05, session 3): waived by RR-0823 (operator, verbatim: "512 shoud not stop - just replace teh assets I can review later with a phone walk-thru."); the operator reviews the images later on a phone walk-through, so the lane did not wait for a yes. The still was made by the script's own --preview into ~/Buildo-scratch/lanes-20261206/mcapp512/still/ (icon at 1024, 180, 120, 87 and 60 px under the rounded square; adaptive at 160 and 48 px under the 72/108 circle; the splash on its 288 dp canvas under the 192 dp circle; the splash over the Opening loading frame at 390 pt), output still-preview.out there. Checks, all PASS: face 800 620 px (.SF NS, wght 800 instance) against 700 607 px (.SFNS-Bold) and serif 648 px (Times-Bold); ink widths icon 620, splash wordmark 481, tagline 470 px (declared bounds 624, 492, 500); adaptive farthest ink 308.3 of 313 px; splash farthest ink 260.7 of 288 px; the same render twice gives identical bytes, and a second whole --preview run printed the same three sha256. Hand-off: the Opening wordmark sits 20.0 pt above the splash wordmark (Connecting… is centred with the lockup), shown on the still, not proven. Recorded pixels, sharp 0.34.5 (convert and flatten only), Chromium 147.0.7727.15: icon.png f6fe5325a068f2cb758b0660318700c0cdc6b4d0fb1634dca4a5064cf7e15998; adaptive-icon.png 2084261f480b8d4efaa7ea6b1e18eeb0e484f9e20b7fe067c8012da97379b7d1; splash-lockup.png 6212c194caa77351111f2963613075941124ab383ca6430bf4b4bd2893289fa9. No test pins these hashes.

C3 red attempt: brand-images.logic.test.ts (pixel cases) and appIcon.test.ts staged with this card, the assets and app.json not yet written.

C3 (assets and splash). Red: red-3-mobile.out (appIcon: the re-pinned splash entry and the splash image case fail on the old app.json and assets) and red-3.out (the attempt with the two test files and this card staged was refused by the related run: the splash circle case and the not-the-task-313-icon case fail). brand-images.ts --write printed the same three sha256 as the S1 record (write-3.out; compare: SHA MATCH). Green: green-3-mobile.out (appIcon, daylightApp and nativeProjectConfig, 38 pass, the last two unedited) and the C3 commit's own related run. app.json: the expo-splash-screen entry gains image ./assets/splash-lockup.png and imageWidth 200. Spec 117 section 5 dated note (RR-0575 (c), RR-0783, RR-0786, RR-0785 item 4; RR-0508 for the BLD colour only; supersedes the task-313 icon note and the interim no-image line; 626 = 66/108 x 1024).

C4 (the account-linking sheet descriptor). generate-surface-registry --check on the unedited tree: clean (c4-registry-clean-before.out). Red: the census row alone edited, --check refused (red-4.out, 127-surface-registry.md stale). Then the writer and --emit-descriptors; --check clean (green-4.out). The row's why texts (outputs, the linking_email_guard check, emits) and its evidence (gate, emits, outputs, guards.session, errors, emits) now point at mobile/src/hooks/useProviderSignIn.ts (handleAuthError :150-176, linkPendingIdentity :95-148, the events :166 shown, :126 completed, :105 failed) and sign-in.tsx :116 (the hook call) and :587 (the sheet mount), re-read at the lane head. Only 127-surface-registry.md moved; the review queue page is unchanged. surface-conformance.logic first runs at the station.

2026-12-05 session 4: current-checks at 7942e5043 clean (docs/reports/lanes/2026-12-06/mcapp512/current-checks.out); records committed before the station suite.

2026-12-05 session 4: STATION FAIL on 82910d023 (~/Buildo-scratch/push-station/fail/82910d0238ca6baad63a876ead15110df540566b.fail). All gates before the suite passed (mcbylaws-gate, step-validate, spec-split, typecheck, mobile-typecheck, mobile-tests). Four suite failures, one cause: SV-SBIND (scripts/surfaces/screen-checks.mjs:360-361) judges the new golden props as display values: 'raw string at .../props/accentTail' on all six Opening goldens, and on loading.mobile.json 'non-string display value at /props/children/0/props/contentContainerStyle/flexGrow' and 'raw string at .../contentContainerStyle/justifyContent'. Failing: contract-binding.logic (FE-32 b), mcfront-proof.infra (canary b control), surface-conformance.logic (C-1; its first run, at the station), surface-validate.logic (FE-13). The fix by precedent (tasks 465, 271, 474) is three keys, accentTail, flexGrow and justifyContent, on non_display_keys in scripts/surfaces/_schema/bindings.json with a dated note; that file is not on this card's Files line and the plan's trap 1 did not foresee it, so the lane STOPS for the orchestrator (no edit made).

2026-12-05 session 5. The Files line gains scripts/surfaces/_schema/bindings.json and src/tests/surfaces/contract-binding.logic.test.ts, for the station fail on 82910d023 (~/Buildo-scratch/push-station/fail/82910d0238ca6baad63a876ead15110df540566b.fail: SV-SBIND read accentTail and contentContainerStyle flexGrow and justifyContent as display values).
Deviation 6, ruling of the separate grounder Turnstone-Rule-S512b (2026-12-05, sent as text by the orchestrator under lane practice 1; not an operator ruling, logged for the operator): "accentTail carries a class string ('font-black text-report-wordmark' in the Opening goldens) and the visible letters still arrive through the bound content part opening.wordmark, so listing it by name is the honest reading of the binding check (Spec 136 fe.18; scripts/surfaces/screen-checks.mjs:354-367; className and iconClassName are listed by name the same way at scripts/surfaces/_schema/bindings.json:109); flexGrow and justifyContent are layout style values judged key by key inside contentContainerStyle, as paddingBottom and alignItems are, and are listed the same way. Precedents: tasks 465, 271 and 474 (commits 0aa1b011e, 6fce4c969, 2b855f38c), each with a dated $comment note." So accentTail, flexGrow and justifyContent join non_display_keys with a dated note, and the contract-binding pin moves 88 to 91. No vendored or generated copy of the list exists: git grep non_display_keys finds only readers of bindings.json (screen-checks.mjs, screen-data.schema.json as a type, surface-conformance, report-mobile, reportScreens.golden, contract-binding) and records.

For the output review (plain words, session 4). Read with the plan above:
- Deviation 1: the plan said the Opening column has gap-6 (parcelSearch.ts:93), but line 93 is the Tracked Lots column; the Opening column is PARCEL_SEARCH_LAYOUT.column 'w-full px-4' with no gap (parcelSearch.ts:256). So the Opening lines carry positive top margins (small wordmark mt-6 as before, small tagline 4 px, big tagline 12 px, Connecting… 16 px), not the plan's negative ones; the plan's distances are kept. Ruled within the lane's remit by the orchestrator (backlog-brief.mjs:215).
- Deviation 4: the new margins are px classes (mt-[4px], mt-[12px], mt-[16px]) because NativeWind's rem is 14 on the phone (react-native-css-interop parseDeclaration.js inlineRem default 14; no override in mobile/metro.config.js or global.css), so mt-1, mt-3 and mt-4 would draw 3.5, 10.5 and 14.
- Deviation 2: the census purpose of mobile_parcel_opening said "the plain wordmark"; a dated sentence was appended (prior text kept).
- Deviation 3: the MF-103 panel record note moved from C0 to C1, because the prereg commit may hold only the prereg and the card (loop-task-file.mjs soleOrWithOwnTaskFile).
- Deviation 5, binding note 4 (grounder Sanderling-Rule-S512, 2026-12-05, sent as text by the orchestrator; not an operator ruling): the images are rasterised by the Chromium the repo already declares (root package.json playwright) in the macOS system face at a real 800, because sharp's librsvg draws Helvetica Neue Bold and fails the plan's face check; sharp only converts and flattens. The script is macOS only; the tests load neither the browser nor sharp.
- S1 was waived by RR-0823, operator verbatim: "512 shoud not stop - just replace teh assets I can review later with a phone walk-thru." The still is in the lane folder; the three sha256 printed by --write equal the recorded preview sha256.
- The Opening-to-splash hand-off: on the still the Opening wordmark sits 20.0 pt above the splash wordmark (Connecting… is centred with the lockup). Seen on the still, not proven by a test.
- Deviation 6 (grounder Turnstone-Rule-S512b, not an operator ruling): accentTail, flexGrow and justifyContent were added to non_display_keys in scripts/surfaces/_schema/bindings.json (with its dated note), and the contract-binding pin moved 88 to 91 (commit C5); both files joined the Files line.
- surface-conformance.logic first ran at the station: on 82910d023 it FAILED (C-1, SV-SBIND on the accentTail and centre props, with contract-binding, mcfront-proof and surface-validate); after C5 the station PASSED on 00dbe19d5 (~/Buildo-scratch/push-station/pass/00dbe19d57be37458951a4bde64a5c7229934412.pass), every step rc 0.

2026-12-05 session 5: STATION PASS on 00dbe19d5 (~/Buildo-scratch/push-station/pass/00dbe19d57be37458951a4bde64a5c7229934412.pass). Output review not made: lens-input refused the whole-range diff (406,362 characters, 22 files, from check-lane-close.mjs --review-diff task-512) with: 'file mobile/assets/icon.png is 85757 characters of diff and cannot be split inside a file: at most 82407 fit one input beside the rule list part of 0 (bound 120000); report it to the orchestrator: a generated file may get an exempt row by the operator's ruling'. icon.png is generated by scripts/surfaces/brand-images.ts (a git binary patch); adaptive-icon.png (48,188) and splash-lockup.png (12,607) fit. Stopped for the orchestrator.

Dated note 2026-12-06 (M-246, prior text kept; RR-0824 · task-512 · Backlog; operator, verbatim: "1 y", his answer to the orchestrator's question "Task-512: raise the lens bound to 125,000 for this round, for mobile/assets/icon.png? I recommend yes."): the output review round runs lens-input and the review tool with --max-chars 125000 --ruling RR-0824, for mobile/assets/icon.png (85,757 characters of binary patch). For the review: binding note 4 (the Chromium render route) and deviations 1 to 6 are above; RR-0823 leaves the look of the images to the operator's phone walk-through.

2026-12-06 output round 1 ruled by the separate grounder Godwit-Rule-O512 (GROUNDER.md saved by rule-lists.mjs save-report): 13 CONFIRMED, 3 REJECTED; p3#1 (MED) fixed, p3#2 and p3#3 fixed in the same commit, ten LOW/NIT to the pile. Fix: SurfaceRenderer.tsx brandSplit now splits on a capturing group (no lookbehind) and keys each tail by its occurrence (the length Array.push returns); the orchestrator's sketch (a global scan slicing at match.index and match[0].length, a counter) was not taken literally because report-no-maths (FE-05) reads this binding module and bans the + and += it needs; the output and the pieces are as before. authPage.ts:146 comment now says mt-6 is 21 px at rem 14 (class unchanged, deviation 1). The web copy (src/components/surfaces/web/StaticBinding.tsx) is untouched. Red: docs/reports/lanes/2026-12-06/mcapp512/red-6.out (the duplicate-key warning on two brand words, and the lookbehind in the source). Green: green-6.out (smoke, openingScreens, maxbldAppGate.behaviour, signIn.behaviour; 120 pass); mobile tsc clean.

Dated note 2026-12-06 (M-246, prior text kept; RR-0830 · task-512 · Backlog; operator, verbatim: "1y", his answer to the orchestrator's question "Task-512 size: accept the four-part review as a one-off, and let the 125,000 icon bound cover the re-made review? I recommend yes."): the four-part output review is accepted once for this card, and the 125,000 bound for mobile/assets/icon.png also covers the review re-made after the round 1 fix (lens-input --max 125000; the icon part's review call --max-chars 125000 --ruling RR-0830). Station note: the run on f9f2526b5 passed every step but failed on 'worktree changed during the run' (fail file ~/Buildo-scratch/push-station/fail/f9f2526b5fe5734fea125203a2710b6c1ddb6ac7.fail): context-r15.md was written into docs/reports/reviews/task-512/ at 10:28 by the s8 ticket generation, not by the lane; it is committed here and the station is run again.

2026-12-06 output round 2 lens bound: orchestrator decision under RR-0710 (operator standing ruling 2026-12-03, MORNING-DECISIONS.md:3660, verbatim in part "of course - that's part of the protocol ... No need to ask"), not a new operator ruling: task-512 round 2 lens bound 130,000 for mobile/assets/icon.png, the refusal's own named remedy. lens-input refused the round 2 cut at 125,000 (RR-0830) because the grown review context left 84,144 characters of room beside the material and the icon patch is 85,757; the file is unchanged. lens-input runs with --max 130000; the icon part's review call with --max-chars 130000 --ruling RR-0710; every other part bare.

## References
- docs/reports/reviews/task-512/GROUNDER-PLAN.md
- docs/reports/reviews/task-512/TRIAGE-PLAN.md
- docs/reports/reviews/task-512/seat-integration-1.md
- docs/reports/reviews/task-512/seat-reality-check-1.md
- docs/reports/reviews/task-512/seat-regression-1.md
- compliance:eng-all docs/specs/00_engineering_standards.md
- compliance:surface-136 docs/specs/02-web-admin/136_mcfrontend_handbook.md
- compliance:mobile-90 docs/specs/03-mobile/90_mobile_engineering_protocol.md
- compliance:mobile-98 docs/specs/03-mobile/98_mobile_testing_protocol.md
- compliance:mobile-99 docs/specs/03-mobile/99_mobile_state_architecture.md
- compliance:step-132 docs/specs/01-pipeline/132_step_standard_handbook.md
- compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
- compliance:inc-7 backlog/docs/increments/doc-10 - Increment-7-requirements.md
- compliance:ms-7 backlog/milestones/m-9 - increment-7-semi-detached-(renovation-only)-[7].md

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
- RR-0385 McFix Final plan: Opus plans and builds, engineering seat, two rounds, validation without the operator, unbuilt gates withdrawn, tests are the focus — "proceed. Are there any more questions - Label all realted tasks McFix Final. Ensure the previously mentioned tasks outside this plan are either updated or deleted or kept" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:1915)
- RR-0386 Task-367: gates parked, handbook tests start fresh; landing gates A and B is a later decision with its own card
- RR-0387 McFixReborn: each built task gets its own output review and confirmed findings are fixed by ordinary fix tasks; no new infrastructure; old findings dropped
- RR-0388 McFixReborn waits until the new tests are in place
- RR-0389 The model conflict is resolved by updating the key specs and docs themselves
- RR-0390 task-430 output review size: option A, one larger review message, tried once
- RR-0391 a card to widen the security lens; McFixReborn next once these close
- RR-0392 one push for all four; no other infrastructure beyond this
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
- RR-0533 Card 3: the earlier Tracked Lots mock is the design; the cut-down sketch is rejected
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
- RR-0786 icon approved; five counters; one dev pass; two GOs; the capture trap — "This is approved as well." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4123)
- RR-0785 task-512 questions approved: two-tone wordmark, mock size, task-510 line, image script — "All of these are approved" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4117)
- RR-0794 the approved report design is draft v3
- RR-0166 Answer ONE-12
- RR-0799 the report value ladder
- RR-0803 task-132 size
- RR-0741 ridge the other way
- RR-0656 costs read Not yet available
- RR-0804 roof pairing table stored now on task-130
- RR-0805 one bounded push of d3ca67d6c approved; the small test fix goes by the small-fix card path, not an orchestrator commit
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
- RR-0385 McFix Final plan: Opus plans and builds, engineering seat, two rounds, validation without the operator, unbuilt gates withdrawn, tests are the focus (names RR-0385) — "proceed. Are there any more questions - Label all realted tasks McFix Final. Ensure the previously mentioned tasks outside this plan are either updated or deleted or kept" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:1915)
- RR-0499 the MaxBLD app lives inside the one project (A); search page not converted to table rows; Expo upgrade yes (names RR-0499) — "unlcear why we would convert it - maybe a stale task. 10. upgrade" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2598)
- RR-0503 card 313 front door: no-plan user reaches search and sees the notice (1 A); start-up screen differences accepted (3 A) (names RR-0503) — "maybe its faster just to rebuild from scratch clen 3. a" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2618)
- RR-0508 phone icon: MaxBLD inside the square just above the house; BLD in the agreed colour (names RR-0508) — "We want the MaxBLD within the icon - just above the top of the image of the house in the same square." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2642)
- RR-0509 phone icon: the mark alone, no name inside (replaces RR-0507 and RR-0508) (names RR-0509) — "go back to just the icon with out the name." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2646)
- RR-0545 the landing page is the MaxBLD Lot Intelligence artifact in Daylight (names RR-0545) — "Regarding the McWeb line-up ensure that we are using the MaxBLD Lot Intelligence aritfact in teh Daylight mode - this is the key approved landing page" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2819)
- RR-0546 McWeb card 9 with web account delete approved; card 8 form button approved; every web and app page is Daylight (names RR-0546) — "1 yes and add teh account delete 2. approved 3. when the push completed. All web is done in Daylight.  Every web or app page is in Dayligtht - no confusion" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2824)
- RR-0786 icon approved; five counters; one dev pass; two GOs; the capture trap (names task-512, RR-0786) — "This is approved as well." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4123)
- RR-0785 task-512 questions approved: two-tone wordmark, mock size, task-510 line, image script (names task-512, RR-0785) — "All of these are approved" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4117)

## Prior reviews and lane reports
### task-512 (this task)
- docs/reports/reviews/task-512/FINDINGS-PLAN.md
- docs/reports/reviews/task-512/FOLD-CHECK.md
- docs/reports/reviews/task-512/GROUNDER-PLAN-r1.md
- docs/reports/reviews/task-512/GROUNDER-PLAN.md
- docs/reports/reviews/task-512/TRIAGE-PLAN-r1.md
- docs/reports/reviews/task-512/TRIAGE-PLAN.md
- docs/reports/reviews/task-512/seat-integration-1.md
- docs/reports/reviews/task-512/seat-reality-check-1.md
- docs/reports/reviews/task-512/seat-regression-1.md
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
- docs/reports/lanes/2026-12-04/mcapp499/REPORT.md (lane report naming task-499)

## Dependencies
- task-479 McWeb and McApp card 10: the landing's three owed details, the red Delete account link, and the remaining phone pages in Daylight · status: BUILT
  final summary: First half of card 10 (PLAN-479-phone-now): the phone Log in, Create account and Confirm pages, the shared auth parts, the shelf, the theme, ErrorBoundary and the native colours in Daylight, drawn to Small Pages v8 with the ruled departures of section 9B plus D10 (the G mark, RR-0605 item 3) and D11 (Google and Apple on Create account wait for the terms box, RR-0612 item 5); Google and Apple on Create account through one shared hook, useProviderSignIn; expo-splash-screen and expo-system-ui with the paper splash in the plugin entry (RR-0605 item 2). Not proven by a run: the phone tests of eba92cc28 and dacc1fa28 were not run by any hook (the pre-commit related run reads src/ and scripts/ only); the grounder read the new case and rules it fails on the old code and passes on the new, unverified by a run; they prove at the push station (pre-push mobile-tests). The iOS launch screen stays the system white until the splash image lands (expo-splash-screen 58.0.15 writes the colour only with an image; RR-0575 (a), the later half). Owed to the later half MF-103-2: the Opening page, the icon, the splash image, and the stale overlay_account_linking_sheet descriptor and census rows (notes). Owed to the operator: the pictures that need a finger and the shelf shot (lane REPORT.md).

Review round 1: 0 fixed, 0 task, 0 ruling, 0 wontfix, 9 pile; grounder /Users/brettpreston_macmini/Buildo-scratch/lanes-20261130/BL-MCAPP479/grounder/r1/GROUNDER.md (round 1 as ruled, outputs at efc75e012); triage /Users/brettpreston_macmini/Buildo-scratch/lanes-20261130/BL-MCAPP479/grounder/r1/TRIAGE.md

Review round 2: 0 fixed, 0 task, 0 ruling, 0 wontfix, 12 pile; grounder docs/reports/lanes/2026-11-30/BL-MCAPP479/GROUNDER.md; triage docs/reports/lanes/2026-11-30/BL-MCAPP479/TRIAGE.md

No third review round ran (two at most, RR-0385): the line below is the close check's label for the re-close after the test-only fix 428d54524 (the footer link test), which the push station passed (STATION.pass); the rulings are round 2's, unchanged.

Review round 3: 0 fixed, 0 task, 0 ruling, 0 wontfix, 12 pile; grounder docs/reports/lanes/2026-11-30/BL-MCAPP479/GROUNDER.md; triage docs/reports/lanes/2026-11-30/BL-MCAPP479/TRIAGE.md
- task-499 McApp card: the loading animation playing in the app, the story, the wiring and the cover, changed to answer the mock review (second half of task-492) · status: BUILT
  final summary: Landed on wf2/mcapp499: 59a0675ff commit 0; 62a00a4cc D; 571b98b61 F and 88b8b03d4 its fix; 5293c39f2 RR-0784 note; 3b15c696e W (the report screen mounts the loading animation) and a7ea6996d its fix; 259b41cd1 N (spec notes, Spec 136 regenerated); 754b094da L (stage line widths); f0a1fec9b output review round 1 records (code-review lens, 5 parts, 21 findings); 3ba533625 the test-only fix of out-code-review-p2#2; 87ffe1561 STATION.pass of 3ba533625. Every commit through the real hooks (GATE OK, POLICY CHECKS OK). Red then green: D, F, W and L red/green files in docs/reports/lanes/2026-12-04/mcapp499/. Station PASS on 3ba533625 (every step rc=0; mobile-tests 84 suites, 1397 tests); only records changed after it. Grounder Finch-Rule-O499 (separate): 14 CONFIRMED, 7 REJECTED (the HIGH p3#1 rejected, reason on the card); outcomes pre-check rc=0, 14 ids. Review round 2 skipped: test-only fix with a later station pass (08_agents.md:366; check-lane-close.mjs:606-617). DoD 1 plan section 1; 2 and 3 the red/green files and hook tails; 4 station PASS; 5 dated rulings in the notes; 7 these shas; 9 plan Principles line. OPEN: Step M, the frame rate on the operator's iPhone (RR-0771 C, 30 frames a second), is the operator's own step; fps.out says not run; no figure invented.

Review round 1: 1 fixed, 0 task, 0 ruling, 0 wontfix, 13 pile; grounder docs/reports/lanes/2026-12-04/mcapp499/GROUNDER.md; triage docs/reports/lanes/2026-12-04/mcapp499/TRIAGE.md
out-code-review-p2#2 MED fixed 3ba5336
