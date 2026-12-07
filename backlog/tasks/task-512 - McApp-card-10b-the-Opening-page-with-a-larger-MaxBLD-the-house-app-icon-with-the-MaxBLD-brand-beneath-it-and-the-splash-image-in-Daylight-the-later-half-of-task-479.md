---
id: TASK-512
title: >-
  McApp card 10b: the Opening page with a larger MaxBLD, the house app icon with
  the MaxBLD brand beneath it, and the splash image, in Daylight (the later half
  of task-479)
status: BUILT
assignee:
  - '@lane-mcapp512'
created_date: '2026-12-04T20:08:00Z'
updated_date: '2026-12-06T17:00:00Z'
labels:
  - LANE-PHONE
  - McApp
milestone: m-9
dependencies:
  - TASK-479
  - TASK-499
references:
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
  - >-
    compliance:inc-7 backlog/docs/increments/doc-10 -
    Increment-7-requirements.md
  - >-
    compliance:ms-7 backlog/milestones/m-9 -
    increment-7-semi-detached-(renovation-only)-[7].md
  - docs/reports/lanes/2026-12-06/mcapp512/REPORT.md
  - docs/reports/lanes/2026-12-06/mcapp512/GROUNDER.md
  - docs/reports/lanes/2026-12-06/mcapp512/TRIAGE.md
priority: high
type: build
ordinal: 3003
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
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
<!-- SECTION:DESCRIPTION:END -->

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
- [ ] #9 The principles the task serves are named — "Each task names the ones it serves." (.cursor/MCBYLAWS-QUEUE.md:104)
- [x] #10 The close-out reply ends with one STATUS line and at most one question — "Every reply ends with one line" (docs/specs/00-architecture/08_agents.md:505)
<!-- DOD:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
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

## 1. Premises (file:line)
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

## 2. Measured dark list (scope 5)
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

## 3. Commits in order (tests red first, real hooks; trailer Task: task-512)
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

## 4. Regenerations per commit
- C1:
1. Census edit, then scripts/violations/generate-surface-registry.mjs (write mode), producing the descriptor and the two 127 pages; then --check.
2. `node_modules/.bin/tsx --tsconfig mobile/tsconfig.json scripts/surfaces/opening-golden-capture.ts --write`, producing the 6 src goldens with the new descriptor fingerprint.
3. `node scripts/surfaces/emit-mobile-surfaces.mjs --write`, producing the mobile goldens copy. The slice does not move; its --check is the proof.
- Order matters: the descriptor comes before the capture.
- C3: brand-images.ts --write produces the three PNGs.
- C4: the generator again (descriptor and 127 pages), then --check (also at .husky/pre-commit:38).
- Spec 117 is not a rule-list source, so rule-lists-by-kind.md does not move.

## 5. Acceptance criteria (red, then green, per commit)
- **C0.** Red: none, records only. Green: plan-prep and the pre-commit checks pass on the records commit.
- **C1.**
- Red: the new pageTable, smoke and openingScreens cases fail on the head's code (mobile capture red-1.out), and generate-surface-registry --check refuses the census edit alone.
- Green: the same files pass (green-1.out); the coverage-on run is saved; opening-golden-capture --check, emit-mobile-surfaces --check and generate-surface-registry --check are clean; maxbldAppGate.behaviour passes unedited.
- **C2.** Red: the hook's related run refuses brand-images.logic.test.ts with the module missing. Green: the hook's related run passes, including the four planted cases; root typecheck is clean.
- **S1.** The operator's verbatim yes on the card, with the three sha256.
- **C3.** Red: the appIcon re-pin and the root pixel cases fail on the old assets. Green: both pass after --write; daylightApp and nativeProjectConfig pass unedited.
- **C4.** Red: --check refuses the census-only edit. Green: --check is clean and surface-registry.infra passes.
- **Close.** The station suite passes on the last work commit (STATION.pass).

## 6. Readers and pins (trap 7)
- **Changed by this card:** pageTable.logic.test.ts; surfaceRenderer.smoke.test.tsx; openingScreens.golden.test.ts (the :110 title and the new cases); appIcon.test.ts :48-57; the 7 golden files; the mobile_parcel_opening descriptor :302-303 and census :16120.
- **Must stay green unedited:**
- maxbldAppGate.behaviour.test.tsx:78-81 (getByText('MaxBLD'), as signIn.behaviour.test.tsx:201 shows for a nested lockup);
- appIcon.test.ts:74-78; daylightApp.test.ts:75-79 and its dark scan of authPage.ts; nativeProjectConfig.test.ts:20-24;
- surface-conformance.logic.test.ts:430 and :875 (no module), C-2b over SurfaceRenderer (no display text added) and C-8m (no new component);
- page-arm.logic.test.ts:125; static-page.logic.test.ts:110-111, :140; surface-validate.logic.test.ts:111;
- account, wall, semi-question, tracked, report and search goldens (their trees carry no new field);
- confirmScreen.behaviour, signIn.behaviour and signUp.behaviour (Log in's classes untouched);
- system-map.infra.test.ts (pre-commit :47).

## 7. Shared with task-499 (folded at ec383fa77)
task-499's diff at 88b8b03d4: BuildAnimation.tsx, buildAnimation.ts, reportPage.ts, buildFrame.ts, buildScene.ts, its tests, prereg-MF-114-1, panel MF-114 and lane records.
- Overlap with this Files line: none.
- SurfaceRenderer.tsx is not in task-499's diff.
- The lane is cut after task-499's fold regenerates the board.

## 8. Switch points (built arm named)
- **P2, render face.** BUILT: arm A, the system face through sharp's librsvg, passing the --preview weight checks. Arm B: if the checks stop the script, the operator supplies the PNGs and they replace the files, nothing else changing (task-313 M9).
- **P5, Android splash circle.** BUILT: arm A, one image for both platforms, the per-line circle assertion green. There is no arm B on this card: if the assertion fails at the approved sizes the lane STOPS and reports to the orchestrator (Implementation Notes, binding note 3); no android.image is set, no file is added and the Files line is not edited by the lane.
- P1, P3 and P4 of v1 are settled: two-tone (RR-0785 item 1), Opening keys in authPage.ts (integration#4: no import rule exists), 44/50 (RR-0785 item 2).

## 9. What a phone shows, and what tests prove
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

## 10. Size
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

## 11. Risks
- **Icon text at small sizes.** Approved preview geometry: M about 123 px of 1024. That is about 7 pt at 60 pt (legible), about 5 pt at 40, about 3.5 pt at 29 and about 2.4 pt at 20, where only the house reads. Android is about 0.71 of that. Approved by the operator on the preview (RR-0786) and shown again at 20 pt on S1.
- **The rendered face** may differ from the preview's browser face. The --preview checks and S1 cover it.
- **Android 12+ splash circle** (guideline outside the repo): P5.
- **Hand-off offset** between the screen-centred splash and the ScrollView-centred Opening: shown on the S1 overlay and checked on the device.
- **sharp is undeclared.** The script fails loudly if it is absent; the test never loads it.
- **The SurfaceRenderer edit** is shared; the absent-prop equality cases and the unedited goldens of every other surface are the guard.

## 12. Folds of round 1 (GROUNDER-PLAN.md, Slate-Rule-P5; each CONFIRMED id with the plan words that carry it)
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

## 13. UNVERIFIED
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
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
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

2026-12-06 correction (size figures): the 406,362 in the round 1 FINDINGS.md Diff line and in the session 5 note is a byte count (wc -c), not characters. The review range is 287,566 characters in round 1 and 289,453 in round 2 (408,249 bytes); without the three PNG patches it is about 141,000 characters. The four parts came from the icon.png patch (85,757 characters) not fitting beside the rest at the default bound, not from the non-image diff. No ruling text holds the byte figure (RR-0824 and RR-0830 name 125,000 and four parts).

2026-12-06 (kept for the record): round 2 ran the icon part at 130,000 as an orchestrator decision under RR-0710, not an operator ruling; RR-0710's text names a refused hand-written plan review, so its use for a generated file in an output round is a reading (the grounder's answer (a)), logged to the operator.

2026-12-06 round 2 grounder Godwit-Rule-O512, UNVERIFIED items 1 to 3 (carried, not ticked): 1. Hermes support for a lookbehind is no longer needed (the lookbehind is gone and a smoke case pins its absence); the original question stays unproven from the repo. 2. Whether check-lane-close accepts --ruling RR-0710 for the round 2 icon review. 3. The pixel look of the images (RR-0823, the phone walk-through), and that a butt cap leaves no ink below the house endpoint is geometry from the SVG attributes, not a rendered measurement. Open, not ticked: the Spec 98:128 fresh-build proof (simulator or device build, PENDING the operator) and the milestone m-9 title (increment 7 semi-detached) not matching this card's subject.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Review round 1: 3 fixed, 0 task, 0 ruling, 0 wontfix, 10 pile; grounder /Users/brettpreston_macmini/Buildo-scratch/lanes-20261206/mcapp512/grounder-r1/GROUNDER.md; triage /Users/brettpreston_macmini/Buildo-scratch/lanes-20261206/mcapp512/grounder-r1/TRIAGE.md

Landed: C0 81f062f80 (prereg-MF-103-2), C1 4d1091baf and its follow-up 838400bcb (the two-tone Opening, px margins), C2 67498b27f (the brand image script), C3 38584c056 (icon, adaptive icon, splash image, app.json), C4 7942e5043 (account-linking sheet descriptor), C5 e2aa4912e (non_display_keys), round 1 fix f0c6203e0; each red then green through the real hooks (red/green files in docs/reports/lanes/2026-12-06/mcapp512). STATION PASS on e354584d2 (~/Buildo-scratch/push-station/pass/e354584d2cdeca5a2daf0cc66670e2f4c687a752.pass, every step rc 0). Images rendered by the repo's Chromium (binding note 4); S1 waived by RR-0823, the look is the operator's phone walk-through.

Review round 2: 0 fixed, 0 task, 0 ruling, 0 wontfix, 12 pile; grounder docs/reports/lanes/2026-12-06/mcapp512/GROUNDER.md; triage docs/reports/lanes/2026-12-06/mcapp512/TRIAGE.md

MED history: round 1 out-code-review-p3#1 (the lookbehind) fixed in f0c6203e0; round 2 out-code-review-p3#1 (the tail key) lowered to LOW by the grounder and piled; round 2 out-code-review-p4#1 (the house box bottom edge) REJECTED.

Open, not ticked: Spec 98:128 fresh-build proof on a simulator or device (PENDING the operator); milestone m-9 title does not match this card's subject; DoD #6 (the MF-103 queue row) and #9 left to the orchestrator on the board.
<!-- SECTION:FINAL_SUMMARY:END -->
