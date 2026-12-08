# Review context for task-523 (no plan id) written 2026-12-08 by backlog-brief.mjs (round 6)

## Task
task-523 Walk fixes, web and phone: search works on the phone, every MaxBLD page matches its approved Small Pages mock, tracked lots loads
status: RUNNING · milestone: m-3 · assignee: @lane-mcphone523 · labels: LANE-PHONE, McFrontend

## Description
type: fix

Opened on the operator's ask of 2026-12-07, after his web and phone walk on tip 5784c2010. The rulings are in ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:
- RR-0889 (web findings) and RR-0890 (phone findings).
- RR-0891: "organize a task to correct all the problems with the web and the phone".
- RR-0914 adds that the Account page must match its mock.
- RR-0917 takes the Tracked Lots portion out of this card: "proceed without the tracked lot portion".
- RR-0918 sets the scope: "proceed - Still in the plan: search on the phone, splash and Connecting, the look-up page, the Account page rebuilt to its mock on phone and web, the web title, the terms tick box and the list bullets".

The design is Small Pages Version 7 as he accepted it (RR-0896, RR-0901, RR-0907):
- ~/Buildo-scratch/mcfrontend/small-pages-v8-additions/opening.html and search.html;
- the published Version 7 pages account.html, login.html, help.html, terms-privacy.html and create-account.html, byte-identical to ~/Buildo-scratch/mcfrontend/small-pages-v8/.
Daylight only. One larger card (RR-0544).

What a person sees, in the operator's order:
1. Search works on the phone. Typing an address no longer shows "Couldn't find a LinkingContext context". The drop-down opens, and a tap opens the lot.
2. The basics and styling match Version 7.
   - Splash and Connecting (phone):
     - MaxBLD and Lot Intelligence sit 2 pt apart, and Lot Intelligence is 12 pt.
     - The downloading screen and the Connecting screen draw the same lockup in the same place.
     - Connecting is 13/20.
   - Lookup (phone and web):
     - MaxBLD and Lot Intelligence sit 2 px apart.
     - "6 of 10 reports left until 9 Dec 2026" is a small pill just above "This is an estimate…", also while the drop-down is open.
     - The box has the mock's light shadow when closed and the card shadow when open.
   - Web:
     - MaxBLD pages without their own title read "MaxBLD Lot Intelligence" in the tab.
     - Create account's terms box is ink with a white tick.
     - Terms and Privacy lists show their bullets.
3. Account matches its mock.
   - Phone:
     - "Account" sits in the top bar.
     - Profile shows the Email row.
     - Plan shows the rows "Current period ends | 9 Dec 2026", "Reports used | 4 of 10" and "Tracked Lots | 3", in the mock's order (account.html:268-272), then "Your plan is managed on the web."
     - A payment that failed shows "Payment failed. Update your card on the web. You keep access while we retry."
     - "Help & legal" shows three link rows with a chevron.
     - Log out is a text button; Delete account is red text, last.
   - Web:
     - Reports used and Current period ends are rows, not sentences.
     - A Tracked Lots row is added.
     - Manage plan, Payment methods and Invoices are rows with an arrow.

Scope: the three groups above, the goldens and generated outputs they move, and red evidence.

Not in scope:
- The Tracked Lots page, working and matching a design (RR-0917; owed on a later card).
- The landing's sample report and animation (task-345, task-518, task-522).
- The report page.
- The loading animation (task-510).
- Walk set-up: the address the phone opens for Help, Terms and Privacy.

Files: backlog/tasks/task-523 - Walk-fixes-web-and-phone-search-works-on-the-phone-every-MaxBLD-page-matches-its-approved-Small-Pages-mock-tracked-lots-loads.md, mobile/src/constants/parcelSearch.ts, mobile/src/components/surfaces/SearchBinding.tsx, src/components/surfaces/web/SearchBinding.tsx, mobile/__tests__/parcelScreens.golden.test.ts, src/tests/surfaces/search-reports-left.logic.test.ts, src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_search/empty.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_search/error.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_search/loading.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_search/miss.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_search/redirect.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_search/static.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_search/suggest.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.web.json, src/tests/fixtures/surfaces/mobile_parcel_search/empty.web.json, src/tests/fixtures/surfaces/mobile_parcel_search/error.web.json, src/tests/fixtures/surfaces/mobile_parcel_search/loading.web.json, src/tests/fixtures/surfaces/mobile_parcel_search/miss.web.json, src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.web.json, src/tests/fixtures/surfaces/mobile_parcel_search/redirect.web.json, src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.web.json, src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.web.json, src/tests/fixtures/surfaces/mobile_parcel_search/static.web.json, src/tests/fixtures/surfaces/mobile_parcel_search/suggest.web.json, src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.web.json, mobile/__tests__/fixtures/surfaces/mobile_parcel_search.goldens.json, src/tests/surfaces/search-web-binding.ui.test.tsx, docs/specs/03-mobile/100_mobile_parcel_cost_tool.md, mobile/tailwind.config.js, scripts/surfaces/brand-images.ts, mobile/assets/splash-lockup.png, src/tests/surfaces/brand-images.logic.test.ts, mobile/src/constants/authPage.ts, mobile/src/components/surfaces/OpeningBinding.tsx, mobile/src/components/surfaces/PageTableBinding.tsx, mobile/__tests__/openingScreens.golden.test.ts, src/tests/fixtures/surfaces/mobile_parcel_opening/loading.mobile.json, mobile/__tests__/fixtures/surfaces/mobile_parcel_opening.goldens.json, scripts/surfaces/_schema/static-page.schema.json, scripts/surfaces/_schema/static-page.json, scripts/surfaces/_schema/bindings.json, scripts/surfaces/screen-checks.mjs, src/tests/surfaces/page-arm.logic.test.ts, scripts/surfaces/parcel_product/F01/surfaces/mobile_parcel_account.content.json, scripts/surfaces/parcel_product/F01/surfaces/mobile_parcel_account.descriptor.json, scripts/surfaces/parcel_product/F17/contracts/contract_parcels_tracked.descriptor.json, scripts/surfaces/_schema/census/mobile-product.json, scripts/surfaces/_schema/census/contracts.json, scripts/surfaces/_schema/census/web-product.json, docs/reports/generated/127-surface-registry.md, docs/reports/generated/127-surface-review-queue.md, src/tests/surfaces/surface-conformance.logic.test.ts, src/tests/surfaces/surface-validate.logic.test.ts, mobile/src/components/surfaces/AccountBinding.tsx, mobile/src/constants/lotMap.ts, mobile/app/(app)/parcel-tool/account.tsx, mobile/src/hooks/useTrackedLots.ts, mobile/src/generated/surfaces/mobile_parcel_account.json, mobile/__tests__/fixtures/account.situations.json, src/tests/fixtures/surfaces/mobile_parcel_account/degraded.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_account/empty.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_account/error.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_account/hit.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_account/loading.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_account/plan_only.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_account/static.mobile.json, mobile/__tests__/fixtures/surfaces/mobile_parcel_account.goldens.json, mobile/__tests__/accountScreens.golden.test.ts, mobile/__tests__/accountPage.behaviour.test.tsx, mobile/__tests__/pageTable.logic.test.ts, src/lib/surfaces/maxbld-account.ts, src/lib/parcels/tracked.ts, scripts/surfaces/parcel_product/F06/surfaces/web_account.content.json, scripts/surfaces/parcel_product/F06/surfaces/web_account.descriptor.json, src/tests/fixtures/surfaces/web_account/degraded.web.json, src/tests/fixtures/surfaces/web_account/empty.web.json, src/tests/fixtures/surfaces/web_account/error.web.json, src/tests/fixtures/surfaces/web_account/hit.web.json, src/tests/fixtures/surfaces/web_account/miss.web.json, src/tests/fixtures/surfaces/web_account/partial.web.json, src/tests/fixtures/surfaces/web_account/unauthorized.web.json, src/tests/surfaces/web-account.logic.test.ts, src/tests/surfaces/web-subscribe.ui.test.tsx, src/tests/surfaces/static-web-binding.ui.test.tsx, src/app/(maxbld)/parcel-tool/layout.tsx, src/components/auth/LoginForm.tsx, src/tests/maxbld-auth.logic.test.ts, src/components/surfaces/web/StaticBinding.tsx, src/tests/fixtures/surfaces/web_terms/static.web.json, src/tests/fixtures/surfaces/web_privacy/static.web.json, src/tests/surfaces/static-page.logic.test.ts, docs/specs/00-architecture/117_maxbld_brand.md, docs/reports/red-evidence/MF-128/search-red.txt, docs/reports/red-evidence/MF-128/opening-red.txt, docs/reports/red-evidence/MF-128/account-red.txt, docs/reports/red-evidence/MF-128/web-account-red.txt, docs/reports/red-evidence/MF-128/web-red.txt, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-128-1.json, docs/reports/panels/MF-128.json, scripts/steps/_schema/src-sql-ledger.json, docs/reference/maxbld-report-field-inventory.md, docs/reference/maxbld-report-field-inventory.json

## Acceptance criteria
- #1 In every committed search situation the phone search box carries exactly one shadow class, shadow-report-small when closed and shadow-report-card when open (parcelScreens.golden.test.ts); no variable, container, pressable or animation token first appears after the first render on any key, and a production build is covered by the same guard test; the input keeps focus when the drop-down opens; on a dev build, typing "41 der" opens the drop-down with no render error and no "CssInterop upgrade warning" in the bundler log.
- #2 On phone and web the reports-left pill comes after every result block, directly before the estimate line (phone, 10 apart: legal mt-[10px] pt-0) or the footer (web); it is drawn whenever the entitlement read answered with all three fields, including while the drop-down is open, and not when any one is absent; the copy stays "{left} of {allowance} reports left until {reset}".
- #3 The search lockup gap is 2 px on phone and web, at rest and while the drop-down is open.
- #4 splash-lockup.png is regenerated by brand-images.ts --write: wordmark 132 px; tagline 36 px at tracking 5.76; gap 6 px; the splash BLD at 900 while Max and the icon and adaptive builders stay 800; the lockup centred on 300; every line inside the 192 dp circle.
- #5 The Opening loading state: wordmark 44/50; tagline 12/16 at 1.92 px tracking, 2 below; Connecting 13/20, 16 below; the lockup centre is the window centre with no top safe-area inset and no bottom padding in the loading state only (edges: {}); offline, error, no_plan and deleted keep LOT_MAP_BOTTOM_PADDING and the top edge; the window centring is a derived departure from opening.html:62-65 that follows RR-0896 item 2 and the native splash centring, not a mock number; on the 375 simulator the wordmark baseline in the native splash and in the Connecting frame is within 1 pt.
- #6 Phone Account plan state, in the order of account.html:262-282 with the plan rows in the mock's order (:268-272): "Account" in the 56 top bar; PROFILE, then Email | <session email>; PLAN, then Current period ends | {date}, Reports used | {used} of {limit}, Tracked Lots | {count}, then "Your plan is managed on the web."; HELP & LEGAL, then three link rows with a chevron; Log out as a text button; Delete account in red text, last; consecutive sections 32 apart; a tracked count of 0 draws the row with 0; used above limit prints as served ('12 of 10').
- #7 Phone Account other cases: past_due may combine with plan or plan_only and opens with the payment-failed notice (one string, without the mock's bold lead and alert icon: a named departure); plan_only (a count null) may show Email and Tracked Lots, leaves out Reports used and Current period ends when their value is null (never 'null of null'), keeps "Your plan is managed on the web.", and the old notice parts leave the tree; a tracked read that is loading or failed leaves out the Tracked Lots row and the rest of the page draws; a session with no email leaves out the Email row and the PROFILE heading is drawn only with its Email row (the section's own flag is the email), as the web does at maxbld-account.ts:147; no_plan keeps its sentence and draws no Tracked Lots row on the phone, because GET /api/parcels/tracked answers 403 for an account outside trial, active, past_due and admin_managed (route.ts:44-48, tool-gate.ts:15-17), so the read cannot answer (a named departure from account.html:380, the same for expired and cancelled_pending_deletion); loading and failed are unchanged.
- #8 Web Account hit and error: Plan | {plan name}, Current period ends | {date}, Reports used | {used} of {limit} and Tracked Lots | {count} are dl rows in the mock's order (account.html:268-272); an active user with counts is hit; a tracked count read that throws leaves its row out, is logged, and the page still answers; Manage plan, Payment methods and Invoices are full-width rows with a right chevron (the existing down chevron rotated) and keep their four form actions, all still posting to signOut, managePlan, paymentMethods and invoices (RR-0547); partial and miss drop the rows they have no value for, and the web miss keeps showing no count rows.
- #9 Every MaxBLD web page that sets no title of its own reads "MaxBLD Lot Intelligence"; the root layout title (src/app/layout.tsx:6) is unchanged; the parcel-tool layout covers every (maxbld)/parcel-tool page without its own title, and not (maxbld)/admin.
- #10 The Create account terms box is a real input (id mx-terms), 22 px, with the ink fill and white tick when ticked and no blue; it keeps its accessible name, announced checked state, keyboard focus and the label as the hit target; an unticked submit still shows terms.required.
- #11 In web_terms and web_privacy, list items show a disc marker in report-soft with a 24 px indent; the disc and the report-soft colour are derived from the operator's 'the list bullets' (RR-0918) and the palette, not from mock numbers (the mock draws only ol.toc with decimal markers, terms-privacy.html:226, :266, :277); the 24 indent holds; the items in L.list (StaticBinding.tsx:521) are body items, not the Contents list (L.toc :488), which keeps its numbering.
- #12 Every golden, census shard and generated file on the Files line equals its writer's output or its descriptor.
- #13 Each commit carries its red evidence and goes through the real hooks; the full suite and the phone tests pass at the tip.

## Implementation Plan
PLAN-523-v6: PLAN-523-v5 with the fold-check edits E1 to E6 applied (C3 and C4 land as one Account commit). v5 was PLAN-523-v4 with plan review round 1 folded: every confirmed finding of Sonnet-Rule-P523 (docs/reports/reviews/task-523/GROUNDER-PLAN.md: 43 confirmed, 10 rejected) is folded as its fold list F1 to F28 rules. Nothing rejected is folded.

Known traps: Spec 137 §7.6 sha256:dd765dcdab10
1: applies, in the one Account commit (C3 and C4 land together, see C3): it moves the S-sbind string count pinned by the string 'S-sbind ok (26 surfaces, 674 strings)' in surface-conformance.logic.test.ts and by the stdout in surface-validate.logic.test.ts:111, and re-pins both from a surface-validate --check run on its own tree, with a dated comment that keeps the prior pin. The golden count (148) holds, so accountScreens.golden.test.ts:72 and search-reports-left.logic.test.ts:99 hold.
2: applies, every generated output is on the Files line with its writer: search-golden-capture.ts, opening-golden-capture.ts, account-golden-capture.ts, emit-mobile-surfaces.mjs, the surface-goldens.ts one-line caller, brand-images.ts --write and generate-surface-registry.mjs --write (C1-C5).
3: applies, every commit message names its rows in words, carries no M-n, LC-n, R-XX, INV-n, BOOT-1 or FE id, and ends "Task: task-523".
4: applies, cites were read at f5bc0c0c8 and hold at 4fb0d2764. git diff --stat f5bc0c0c8 4fb0d2764 over every file of the v4 Files line and every v4 base file is empty. Of the files the folds add, only surface-conformance.logic.test.ts changed (the task-518 fold, its lines 47-52); it is named by its quoted pin string and never by a line cite, because mcreport522 is changing it (Spec 137 section 7.6 trap 4). Two running lanes touch files this card also changes. mcreport522 (task-522) edits src/tests/surfaces/surface-conformance.logic.test.ts (a dated staging comment on its S-sbind pin line; its pin is measured, not moved). mcrecords502 (task-502) regenerates docs/reports/generated/127-surface-registry.md and 127-surface-review-queue.md. No lane merges another lane's branch: each commit here measures and regenerates at its own base. Whichever of task-522, task-502 and task-523 folds later merges the board tip first, keeps both dated comments on the pin line, re-measures with surface-validate --check, sets the pin to the measured value with a new dated comment, and regenerates the two pages with generate-surface-registry.mjs --write. task-518 is folded, so its read-stored.ts is no longer a running lane's file; it stays uncited.
5: applies, the one Account commit (C3 and C4) changes page-table rows (static-page.json screens.mobile_parcel_account and pages.web_account); their slice, their 7+7 goldens and the census shards are regenerated or edited to equal their descriptors; no response fixture or landing sample reads them.
6: not applicable, no non-test file is added under a client component glob: every change edits an existing file, and the only new files are red-evidence text.
7: applies, "Tests turned red and pins" lists every pin found by grep, and each is re-pinned in its commit.
8: applies, every value has a named source that holds once its read answers: the pill and the Account plan rows read GET /api/parcels/entitlement (useParcelLookup.ts:354); the phone Email comes from the auth store user (authStore.ts:285; set at sign-in; not persisted, :192); the phone Tracked Lots row reads the served count of GET /api/parcels/tracked (tracked/types.ts:46) through the existing useTrackedLots; the web tracked_count is read server-side at render; safeTop and bottomPadding 0 are static constants.
9: applies, the mobile golden copies are written only by emit-mobile-surfaces.mjs, the web goldens only by surface-goldens.ts, the splash PNG only by brand-images.ts, and the two registry pages only by generate-surface-registry.mjs.
10: applies, the Files list is written once, in the Description.
11: applies, each red-evidence file is written once by its commit (the one Account commit writes account-red.txt and web-account-red.txt, both saved before the code); review round records are written by the review tool once, last.
12: applies, see "Layout at 375 px and tablet".
13: applies, copy sources: the pill copy is unchanged (ruled MORNING-DECISIONS.md:1218); the new Account labels are the mock's words (account.html:263-282); the payment-failed line is the mock's state 4 text; no_plan keeps "This account has no active plan yet.".
14: not applicable, task-523 has had no earlier fold, so no F-numbered item was carried to it.

Head the cites hold at: 4fb0d2764d54814ed81544c69b15938762b44d0d (wf2/board). They were read at f5bc0c0c8; see trap 4.

#### Findings the commits rest on

Search crash:
- The open box gains shadow-report-card only when the drop-down opens (SearchBinding.tsx:83; parcelSearch.ts:269, :271).
- NativeWind's shadow utility sets --tw-shadow-color (mobile/node_modules/nativewind/src/tailwind/shadows.ts:66-67).
- A variable first set after the first render takes the "variables" upgrade. In development, its printUpgradeWarning (render-component.js:78-81, :120-135) walks the props into the LinkingContext default getter, which throws (expo-router/build/react-navigation/native/LinkingContext.js:60-63).
- This matches phone-metro.log:246-358 (render-component.js:81 under SurfaceRenderer.tsx:241).
- The fix: the mock's closed shadow sh-1 (search.html:41; tailwind report-small, mobile/tailwind.config.js:67), so the variable is set on the first render.

Reports-left line and lockup:
- The line is drawn only when showCount (SearchBinding.tsx:118, :274; web :232, :364), sits under the box (:259; web :349), and takes its classes from parcelSearch.ts:294 and web :117.
- The mock draws a pill above the estimate line in both screens (search.html:48-49, :149, :175).
- The lockup gap is built at 6 px (parcelSearch.ts:260-261; web :86-87); the mock draws 2 px (search.html:38; opening.html:87).

Opening:
- OPENING_LOCKUP is authPage.ts:150-156; the mock is opening.html:87-89, :267, :276.
- The loading column is centred with LOT_MAP bottom padding and a top safe-area edge (PageTableBinding.tsx:164, :169).
- react-native-safe-area-context 5.11.1 reads a missing edges prop as all four edges additive (SafeAreaView.tsx:12-16, :26-28) and an empty edges record as all four off (:38-43).
- Splash geometry is brand-images.ts:36-40. The splash draws BLD at 800 (:52-53); the app draws it at 900 (authPage.ts:156).

Web title:
- The root title is src/app/layout.tsx:6. The MaxBLD layout sets only the icon (src/app/(maxbld)/parcel-tool/layout.tsx:22).
- landingMetadata().title is "MaxBLD Lot Intelligence" (src/lib/surfaces/maxbld-landing.ts:220-224).

Terms box:
- LoginForm.tsx:363 draws a native box with accent-report-ink, pinned at maxbld-auth.logic.test.ts:375. The tick is React state (:150), and an unticked submit stops at :190.
- The mock draws a native box with accent-color ink (create-account.html:121, :269).
- The phone draws its own box (authPage.ts:103-105). StaticIcon "tick" is staticIcons.tsx:20.

Lists: L.list is StaticBinding.tsx:151-152, used at :521. Only web_terms and web_privacy carry list items.

Account, phone (built):
- account.tsx:24-31 reads only the entitlement read; the state is picked at AccountBinding.tsx:49-54.
- It draws the rows of screens.mobile_parcel_account (static-page.json:4378):
  - a text heading "Account";
  - a plan notice holding "{used} of {limit} reports used", "Your count resets on {date}." and "Your plan is managed on the web.";
  - five outline buttons.
- The mobile page table has no row kind (PageTableBinding.tsx:25-31, :99-160). Its bar title is derived only (:102-107). Its button variant passes straight to the vendored Button (:79).

Account, web (built):
- pages.web_account hit draws: Email (fact), Plan (fact), two sentences count_line and reset_line, three act buttons, Log out as a quiet action (StaticBinding.tsx:539), and Delete account as a red link to /account/delete (DANGER_HREFS :385, dangerLink :370; host-policy.ts:65).
- The web reads the phone content table (maxbld-account.ts:73); fillPhone throws on a missing key (:78). The reads are :47 and :169-170. The page state is decided from values.count_line at :171.
- Facts draw as dl rows (StaticBinding.tsx:362-364). Section labels come from LABEL_SECTIONS (:383). Each act is a form with one submit button (:541).

Data for the Account mock rows:
- Tracked count: served by GET /api/parcels/tracked (tracked/types.ts:46). That route answers 403 when parcelToolAccess is null (route.ts:44-48), which happens for a status outside trial, active, past_due and admin_managed (tool-gate.ts:12-16).
- user_tracked_lots has primary key (user_id, parcel_id) and a cascading parcels foreign key (migrations/335_user_tracked_lots.sql:20-26).
- Email: the session, on the phone (authStore.ts:285) and on the web (maxbld-account.ts:93-100).
- Plan name: served on the web only (maxbld-account.ts:185).
- Full name: user_profiles.full_name (migrations/114_user_profiles_mobile_columns.sql:9), written only by the lead route (src/app/api/user-profile/route.ts:307). MaxBLD sign-up writes the name to auth metadata under two keys: display_name on the web (src/lib/supabase/maxbld-actions.ts:74) and full_name on the phone (mobile/app/(auth)/sign-up.tsx:182). No MaxBLD route reads or writes it.
- Monthly extra-report limit: entitlements.overage_cap (migration 322; stored default 0, the hard stop, :4). No route serves it.

#### Account, element by element (account.html; verdict: matches / different, fixed here / not built, with source)

Phone (states 1-5):
1. Top bar "Account", 56 high, 22/28 (:262). Different: built as a column heading (lotMap.ts:50). C3 makes it the bar title.
2. "PROFILE" heading (:263). Not built; fixed in C3. It is drawn only with its Email row (the section's own flag is the email), as the web does at maxbld-account.ts:147.
3. Full name, editable, with Save and "Name saved" (states 2-3). Not built in this card.
   - The operator has not ruled it out (RR-0638 "All these stay"; timing not set; not named in RR-0918).
   - It is a new personal-data read and write with a new text-box part, owed on the later Account card. See the optional block.
4. Email, read-only (:265). Not built; fixed in C3 from the session, as a declared derived value.
5. "PLAN" heading (:266). Not built; fixed in C3.
6. Plan | Basic (:268). Ruled out on the phone by RR-0523 Q5 A ("plan name on Account: A no").
7. Current period ends (:269). Different: built as a sentence. C3 makes it a row, first in the mock's order (account.html:268-272).
8. Reports used (:270). Different: built as the notice title. C3 makes it a row, after Current period ends in the mock's order (account.html:268-272).
9. Monthly extra-report limit (:271). Not built, left off as the default pending the operator.
   - RR-0586 removes the lines that state a charge for extra reports, and RR-0589 removes two sentences ('Extra reports need a paid plan', 'You can set a monthly limit in Account'); neither names this Account row.
   - RR-0638 'All these stay' (the orchestrator's reading includes the row) and RR-0639 (b) is 'NOT answered: still open; decided when the later Account card is planned'.
   - No route serves entitlements.overage_cap (migration 322, stored default 0 = hard stop), and the mock value '10 extra reports ($9.90)' states a charge, so building it adds a read the card does not name.
   - It is owed on the later Account card with Full name and Notifications. A no changes nothing here; a yes adds one row on phone and web and a read of overage_cap.
10. Tracked Lots | 3 (:272). Not built; fixed in C3 as a read-only count.
    - The mock draws it on Account, and the count is already served.
    - It is not a link, and the Tracked Lots page itself is not touched (RR-0917).
11. "Your plan is managed on the web." (:274). The words match. C3 draws it as small text under the rows.
12. Settings > Notifications (:275). Not built: ruled later by RR-0498 item 3 ("notifications and plan change later"; MF-59, task-270).
13. "HELP & LEGAL" with three chevron link rows (:276-280). Different: built as outline buttons. C3 makes them link rows; ChevronRight is already in ICONS.
14. Log out as a tertiary text button (:281; .btn.g :129). Different: built as an outline button. Fixed in C3.
15. Delete account as danger text, last (:282; .btn.d :130). Different: built as an outline button. Fixed in C3.
16. State 4, payment failed (past_due). Not built, though the status is served.
    - It was left out only by PLAN-271-v1 section 9; Small Pages DECISIONS B6 draws it on app and web. Fixed in C3.
    - The notice is one string, without the mock's bold lead and alert icon; that is a named departure.
17. State 5, no plan.
    - The Plan row stays as the built sentence, because a plan row is the plan-name row that RR-0523 Q5 A rules out.
    - No Tracked Lots row on the phone (named departure, RR-0917: no new source).
18. Tab bar. Matches. Its Tracked Lots tab opens the existing Tracked Lots page, unchanged here (RR-0917).

Web (states 6-7):
1. Top bar Lookup · Tracked Lots · Account.
   - Account matches.
   - Lookup and Tracked Lots are not built. The web lookup is off (MAXBLD_WEB_LIVE false, src/lib/surfaces/maxbld-web.ts:22), sign-in lands on Account while it is off (RR-0544 card 8 1A), there is no web Tracked Lots page, and RR-0917 takes Tracked Lots out.
   - A named departure, not an RR-0587 ruling (RR-0587 covers the web search page only): the Lookup link would open a page that is off (maxbld-web.ts:22) and the Tracked Lots link a page that does not exist (RR-0917), so neither is drawn.
2. Full name. Not built in this card; see the optional block.
3. Email row. Matches.
4. Plan | Basic. Matches (RR-0544 card 8 2a).
5. Current period ends and Reports used. Different: built as sentences. C4 makes them rows in the mock's order (account.html:268-272).
6. Monthly extra-report limit. Not built, left off as the default pending the operator, on the same terms as phone element 9:
   - RR-0586 removes the lines that state a charge for extra reports, and RR-0589 removes two sentences ('Extra reports need a paid plan', 'You can set a monthly limit in Account'); neither names this Account row.
   - RR-0638 'All these stay' (the orchestrator's reading includes the row) and RR-0639 (b) is 'NOT answered: still open; decided when the later Account card is planned'.
   - No route serves entitlements.overage_cap (migration 322, stored default 0 = hard stop), and the mock value '10 extra reports ($9.90)' states a charge, so building it adds a read the card does not name.
   - It is owed on the later Account card with Full name and Notifications. A no changes nothing here; a yes adds one row on phone and web and a read of overage_cap.
7. Tracked Lots row. Not built; fixed in C4 as a server count.
8. Manage plan, Payment methods and Invoices as rows with arrows. Different: built as act buttons. C4 makes them chevron rows that keep the four approved actions (RR-0547). RR-0638's list names these rows among the parts that stay.
9. Settings > Notifications. Not built: ruled later by RR-0498 item 3.
10. Log out and Delete account. Match: Log out is a quiet action (StaticBinding.tsx:539); Delete account is a red link to /account/delete (:370, :385).
11. State 7, payment failed. Matches (the partial state, same words).
12. Footer. Matches.

#### Walk findings, where each is handled

RR-0889 (web):
- Landing (1) and (2): not in this card (task-345, task-518, task-522).
- Sign in:
  - (1) Tab header: C5.
  - (2) Not multi-coloured: no change. The wordmark is already two-tone, as in the mock (LoginForm.tsx:386).
  - (3) Font: no change. It is already Inter 600 12/16 .14em (LoginForm.tsx:387).
  - (4) Positioning: no change. It sits on the left axis, as in the mock (login.html:172).
  - (5) "Or": no change. It is centred between rules, as in the mock (LoginForm.tsx:378; login.html:170-171).
  - (6) Space before Create account: no change. It is 8 px, as in the mock (LoginForm.tsx:384; login.html:167).
  - (7) Footer: no change. Version 7 draws it on the left axis (login.html:172), which RR-0907 accepted.
  - "The right page": yes, the MaxBLD page (host-policy.ts:43).
- Create account:
  - (1) As sign in.
  - (2) Confirm password: ruled RR-0913 (one box); not built.
  - (3) Blue check mark: Step 0 and C5.
- Privacy, contact and terms formatting: C5 list markers. Help matches help.html state 4 in the walk picture help-built-1440.png.

RR-0890 (phone):
- (1) Icon: no change.
- (2) Downloading screen: C2.
- (3) Connecting screen: C2.
- (3) Search spacing: C1. (b) LinkingContext: C1. (c) Search bar: C1.
- (4) "9 of 10 reports": C1.
- Account support pages go to sign in: walk set-up. The phone opens the production https://maxbld.ca addresses (maxbldHelp.ts:12-16), which are public rows (host-policy.ts:51-53).
- Account reports used, and "does this match the mock": C3.
- Tracked Lots error: not in this card (RR-0917); owed on a later card.

Walk machine notes:
- On the walk machine, the Tracked Lots row is absent on phone and web until migration 335 is applied (the walk database lacks it).
- Email is null on the first frame after a cold boot and may appear after first paint.
- The Tracked Lots row may appear after its retried read.
- The phone tracked read failure is logged the way the web's is.

#### Commits in order (each a test-and-code commit, C3 and C4 together as one; the red run is saved before the code change)

Step 0 (no commit, before C1): the screen-by-screen list in ~/Buildo-scratch/lanes-20261207/mcphone523/screen-list/.
- Every changed page, on the phone at 375 (simulator) and on the web at 375 and 1440, each beside its frame.
- The native splash beside the Connecting frame.
- The entitlement read served for mctest-paid.
- Establish the cause of the blue tick the operator saw:
  - The built box already carries accent-report-ink (LoginForm.tsx:363) and did at tip 5784c2010, and the mock draws a native box with accent-color ink (create-account.html:121, :269).
  - Show the ticked walk box and its computed accent colour, and check whether accent-report-ink is in the built CSS.
  - If the native box shows ink with a white tick, C5 keeps it, records the cause, and changes only a pin.
- Any difference not covered below goes to the orchestrator before C1.

C1, search (phone and web).
- Red:
  - parcelScreens.golden.test.ts:224 gap-[2px].
  - :225 shadow-report-small when closed and shadow-report-card when open, plus a new case: every situation's box carries exactly one shadow-* token.
  - A guard test over every key whose tokens differ between situations (not only the box): no variable, container, pressable or animation token first appears after the first render.
  - :233 the pill tokens.
  - :240 legal mt-[10px] and pt-0 after the pill (was pt-[16px]).
  - search-reports-left.logic.test.ts:84-91: on mobile the pill sits after the scroll and directly before parcel-search-legal; on web it is the last child of the column.
  - New in-memory cases, built in the test: reports_left with showCount false draws one pill; with any one of left, allowance or reset absent, it draws none.
  - search-web-binding.ui.test.tsx:
    - :339 pins gap-0.5 at rest and open;
    - :346 pins the pill classes, with the pill last in the column;
    - :218-230 keeps the line found in the open state;
    - the web box shadow is re-pinned: shadow-report-small closed, shadow-report-card open.
  - Saved to search-red.txt.
- Green:
  - parcelSearch.ts:
    - the box gets shadow-report-small;
    - header and headerOpen get gap-[2px];
    - the pill gets 'self-center rounded-full border-report-button-border bg-report-card px-[14px] py-[6px] text-[12px] leading-[16px] font-semibold text-report-muted';
    - legal after the pill gets mt-[10px] and pt-0 (mock .count + .legal, search.html:49).
  - Mobile SearchBinding.tsx: remove only the showCount term from the reports-left line (:118, :274); reportsLeftShown stays as the all-three-fields guard; showCount stays as the field that keys the header and box looks (:66, :83); move the pill between the ScrollView and legal (:259, :263).
  - Web SearchBinding.tsx:
    - gap-0.5;
    - the pill;
    - box shadow-report-small closed and shadow-report-card open;
    - the pill last in the column;
    - remove only the showCount term (:232, :364; web :179 stays).
  - parcelSearchMatch.ts (:340, :421), maxbld-web.ts:32 and mobile/__tests__/fixtures/parcelSearch.situations.json are untouched; parcelSearchMatch.test.ts:512-514 stays green.
  - Check at 375 x 667 that the pill, the pinned legal line and the keyboard still leave the suggestion rows visible (UNVERIFIED on a device).
  - Replaced, each quoted from its source:
    - the line-under-the-box placement (Spec 100 :152, :188 and the title of search-reports-left.logic.test.ts 'the line sits under the box'), replaced by RR-0896 (reports count to the bottom, in a pill);
    - the 6 px gap (task-480 commit a0ebf2761);
    - the closed box with no shadow (parcelSearch.ts:270 comment 'the closed shadow is 6 percent in the mock and is not drawn').
  - A dated note in docs/specs/03-mobile/100_mobile_parcel_cost_tool.md beside :152 and :188.
  - The stale comments at parcelSearch.ts:270 and mobile/tailwind.config.js:66 are refreshed.
  - The copy "{left} of {allowance} reports left until {reset}" is kept.
  - Regenerate: search-golden-capture.ts --write, emit-mobile-surfaces.mjs --write, and the web goldens via surface-goldens.ts.

C2, splash and Connecting (phone).
- Red:
  - brand-images.logic.test.ts:33-38 and :55-62: tagline 36 at 5.76, gap 6, splash BLD 900.
  - openingScreens.golden.test.ts:230-231:
    - taglineBig 'w-full text-center mt-[2px] text-[12px] leading-[16px] font-semibold tracking-[1.92px] uppercase text-report-muted';
    - status 'mt-[16px] text-[13px] leading-[20px] font-normal text-report-muted';
    - wordmarkBig gains mt-[36px].
  - pageTable.logic.test.ts: safeTop false gives an explicit empty record, edges: {}, never an omitted prop (react-native-safe-area-context 5.11.1 reads a missing edges prop as all four edges additive, SafeAreaView.tsx:26-28). The opening loading golden pins it. Every other page-table screen keeps edges: { top: 'additive' } (PageTableBinding.tsx:164).
  - Saved to opening-red.txt.
- Green:
  - brand-images.ts GEOMETRY.splash: gapPt 2, taglinePt 12, taglineLinePt 16, bldWeight 900. twoTone takes an optional BLD weight, and svgProblems accepts it.
  - Max stays 800, and the icon and adaptive builders stay 800 in the brand-images pins (:60-61, :64). Only the splash BLD goes to 900.
  - If --preview stops on maxInkWidth.splashWordmark 492, the lockup size, not the weight, is the open question, and it goes to the orchestrator.
  - Run --preview, then --write.
  - authPage.ts: OPENING_LOCKUP as pinned.
  - PageTableBinding.tsx: optional safeTop.
  - OpeningBinding.tsx:63: only LOADING gets bottomPadding 0 and safeTop false; offline, error, no_plan and deleted keep LOT_MAP_BOTTOM_PADDING and the top edge.
  - The lockup centre on the window centre is a derived departure from opening.html. The mock's screen padding (24 top, 32 bottom) and its centred block of lockup plus 16 plus 20 (:62-65) put the mock lockup about 22 pt above the window centre. This plan follows RR-0896 item 2 (Connecting matches the splash exactly) and the native splash centring, not a mock number.
  - The wordmarkBig mt-[36px] equals the status block (16 plus 20). It holds only while the status line keeps its 20 pt line, so the status line keeps its space when hidden (mock hold class, opening.html:88). The test comment says so.
  - Regenerate: opening-golden-capture.ts --write, emit-mobile-surfaces.mjs --write.
  - A native rebuild is needed for the PNG to show.

C3, phone Account.
C3 and C4 land as one commit. The web Account reads the phone content table (maxbld-account.ts:73, :169-170; fillPhone throws on a missing key), and SV-SBIND refuses an orphan content key (screen-checks.mjs:404), so the old phone keys cannot outlive the phone parts that read them. Both red runs are saved before the code, and the commit message names both pages in words. C3 and C4 stay as labels for the two halves of that one commit.
- Red:
  - accountScreens.golden.test.ts, the hit tree in order:
    - a bar titled account.title;
    - PROFILE, then Email | {derived email};
    - PLAN, then Current period ends, Reports used, Tracked Lots | {contract_parcels_tracked.count} (the mock's order, account.html:268-272), then managed as small text;
    - HELP & LEGAL, then three open_page link rows with ChevronRight;
    - sign_out as a text button;
    - delete as a danger text button.
  - Consecutive sections are 32 apart, pinned.
  - In-memory cases:
    - past_due opens with the notice;
    - no tracked data leaves out the Tracked Lots row;
    - no email leaves out the Email row and the PROFILE heading;
    - no_plan shows its sentence and no Tracked Lots row.
  - In-memory REDs for plan_only, past_due with plan_only, and count 0.
  - pageTable.logic.test.ts:
    - kind rows (View and Text, label left, value right, hairlines);
    - link rows with a chevron and their action;
    - a throw without styles.rows;
    - a bar title from content;
    - with the new style keys absent, every Semi, Wall and Opening golden is byte-identical.
  - pageProblems learns rows, with planted cases (a rows item with an unknown content key; one with a value outside ACCOUNT_VALUE_NAMES), each giving a finding (page-arm.logic.test.ts).
  - accountPage.behaviour.test.tsx: the screen passes the session email and the tracked read.
  - surface-conformance.logic.test.ts (the 'S-sbind ok' pin, found by grep at the build head, no line cite) and surface-validate.logic.test.ts:111: the S-sbind string count re-pinned from a surface-validate --check run, with a dated comment keeping the prior pin.
  - Saved to account-red.txt.
- Green:
  - static-page.schema.json: screen_rows in the screens oneOf (beside :802-805).
  - static-page.json screens.mobile_parcel_account: the sections above.
  - Content: the new row keys (Profile, Email, Plan, Current period ends, "{date}", Reports used, "{used} of {limit}", Tracked Lots, Help & legal, the payment-failed line of account.html state 4) are added, and account.plan.used and account.plan.resets are deleted, in this commit; the web reads move to the new keys in the same commit (C4 Green).
  - mobile_parcel_account.descriptor.json: contract_ref gains '/api/parcels/tracked'; the derived email deviation.
  - contract_parcels_tracked.descriptor.json: sharing.surfaces and consumers gain mobile_parcel_account. sharing.answer and sharing.why name the Account as a reader of the count field only, and say the row is left out while the read loads or fails. The census copy at census/contracts.json matches.
  - PageTableBinding.tsx:
    - case 'rows';
    - a bar title from content;
    - the text and danger looks as optional style keys on the existing ButtonRow.
  - AccountBinding.tsx:
    - flags past_due (a new name on ACCOUNT_FLAG_NAMES), tracked and email;
    - ACCOUNT_VALUE_NAMES gains email.
  - lotMap.ts: the row and button classes from mock .rows, .sec-h, .btn.g and .btn.d (account.html:82, :129-130), as new keys with no edit of an existing LOT_MAP_LAYOUT key. The 32 section gap is pinned.
  - account.tsx: reads the existing useTrackedLots and the session email.
  - account.situations.json: hit gains email and the tracked count.
  - Census and registry pages: census/mobile-product.json (mobile_parcel_account :5892; its text at :6023-6030 and :6150 rewritten), census/contracts.json (contract_parcels_tracked :23446 and its sharing text) and census/web-product.json (web_account :7535, in C4) are edited to equal their descriptors. generate-surface-registry.mjs --write then regenerates docs/reports/generated/127-surface-registry.md and 127-surface-review-queue.md in the same commit.
  - scripts/surfaces/_schema/bindings.json: non_display_keys gains only the prop names SV-SBIND reports on the regenerated Account goldens (measured with surface-validate --check, not predicted), with a dated note naming them.
  - scripts/surfaces/screen-checks.mjs: pageProblems checks rows items.
  - Regenerate: account-golden-capture.ts --write, emit-mobile-surfaces.mjs --write.
  - fe.31 reading (the planner's reading, not an operator sentence):
    - rows is one more section kind of the existing PageTableBinding, drawn from the existing View and Text, so it is no new library, component kind or binding file.
    - The operator's words that name the page are RR-0914 part a and RR-0918 ('the Account page rebuilt to its mock on phone and web'), on the ground of RR-0525 for AccountBinding.tsx.
    - The text and danger looks are optional style keys on the existing ButtonRow, mapped onto the vendored Button's existing variants (ghost or link) with class strings; no new Button variant.
    - With the keys absent, every Semi, Wall and Opening golden is byte-identical (RED: they do not move).
    - Every text, danger and link row carries min-h-[44px] (C-9m, fe.57) and keeps accessibilityRole and accessibilityLabel (PageTableBinding.tsx:81).
    - The bar title keeps role heading and numberOfLines 1 (:106) and takes its text from a content key.
    - A row reads as one item (label, then value).

C4, web Account.
- Red:
  - web-account.logic.test.ts:
    - hit and error carry the fact rows Plan, Current period ends, Reports used ("4 of 10" from the shared template) and Tracked Lots, in the mock's order (account.html:268-272);
    - the billing actions are chevron rows that keep their acts;
    - miss shows no count rows;
    - a tracked count read that throws leaves the row out and logs;
    - an active user with counts is hit and carries the four rows (plant: leave :171 on count_line and the case goes red);
    - :182, :202 and :280-286 re-pinned to the new keys.
  - All four acts still post to signOut, managePlan, paymentMethods and invoices (forms, no href, no anchor).
  - web-subscribe.ui.test.tsx:344-355: the plan dl is pinned to plan_name, current period end, reports used and tracked_count; the profile dl stays email; the VALUES objects use the new keys.
  - static-web-binding.ui.test.tsx:372, :379, :466-492: the same re-pin, plus a miss case with no count rows.
  - Saved to web-account-red.txt.
- Green:
  - maxbld-account.ts:
    - ACCOUNT_READS (:47) replaces count_line and reset_line (:169-170, using fillPhone :76 with the new phone keys) with reports_used, period_end and tracked_count;
    - :171 passes counted as values.reports_used !== undefined, not values.count_line; past_due stays partial, expired stays miss;
    - the two old phone keys are already deleted in this commit's content step.
  - src/lib/parcels/tracked.ts: countTrackedLots(db, uid), a COUNT over user_tracked_lots. Nothing on the Tracked Lots page changes.
    - It counts the session uid's user_tracked_lots rows. With the primary key (user_id, parcel_id) and the parcels foreign key (migration 335 :21-26), COUNT(*) equals the phone's lots.length; no DISTINCT.
    - uid is session.uid from account/page.tsx:27.
    - A throw leaves the row out and is logged as logError(TAG, err, { read: 'tracked_count', uid }) (the form at maxbld-account.ts:164); the email is never in the context.
  - static-page.json pages.web_account, web_account.content.json and its descriptor; census/web-product.json (web_account :7535) edited to equal it, and the two registry pages regenerated.
  - StaticBinding.tsx: an action-row look for the plan section (LABEL_SECTIONS :383).
    - The existing down chevron icon (staticIcons.tsx unchanged, no new list entry) is rotated by a class, aria-hidden, and drawn inside the same submit Button.
    - Each act stays a form with one submit button and its two testIDs static-act-<act> and static-act-<act>-button.
    - Order in hit: Manage plan, Payment methods, Invoices. The partial order stays as pinned.
  - Regenerate the 7 web_account goldens via surface-goldens.ts.

C5, web pages and close-out.
- Red:
  - maxbld-auth.logic.test.ts:
    - the layout title is landingMetadata().title;
    - pin the literal 'MaxBLD Lot Intelligence' as well as landingMetadata().title; the layout description is left as it is on purpose, and a page with its own title wins;
    - :375 re-pinned by intent (id, type, size, ink fill when ticked, links, order before the submit button, button not disabled), plus a RED that the unticked refusal shows terms.required.
  - static-page.logic.test.ts: the terms and privacy lists carry list-disc ps-6 marker:text-report-soft.
  - Saved to web-red.txt.
- Green:
  - layout.tsx:22: the title from landingMetadata().title, keeping the icon. The icons entry and the Inter import stay.
  - LoginForm.tsx:362-364, only if Step 0 shows the native box cannot show ink with a white tick: one real input type=checkbox id=mx-terms with appearance-none, 22 px, in the tab order (never display none), checked and onChange kept; the tick an aria-hidden sibling with no pointer events; a focus-visible outline; the 44 px label kept.
  - StaticBinding.tsx:151: L.list.
  - Regenerate the web_terms and web_privacy goldens.
  - Spec 117 dated note (RR-0896, RR-0901).
  - Card notes for RR-0913, RR-0914, RR-0917, RR-0918 and the extra-report row (left off, pending the operator under RR-0639 (b)), with the status line in the same commit.
  - Related runs kept green: host-policy.logic.test.ts:414, web-daylight.logic.test.ts:57 and :111-113, web-landing.logic.test.ts:474.

#### Size
One card in two review parts (Spec 137:209):
- part 1 is C1 and C2 (search, splash, Connecting);
- part 2 is the Account commit (C3 and C4) and C5 (Account and web pages).
The range is measured with backlog-brief --review-diff at output review. If a part exceeds about 80,000 characters, the answer is the once-per-card size ruling asked at that time (the RR-0916 form), not a third part. The 31 hours stay UNVERIFIED.

#### Tests turned red and pins found by grep (each re-pinned in its commit)
- mobile/__tests__/parcelScreens.golden.test.ts:224, :225, :233, :240.
- src/tests/surfaces/search-reports-left.logic.test.ts:84-91.
- src/tests/surfaces/search-web-binding.ui.test.tsx:339, :346, :218-230.
- mobile/__tests__/openingScreens.golden.test.ts:230-231.
- src/tests/surfaces/brand-images.logic.test.ts:33-38, :55-62.
- src/tests/maxbld-auth.logic.test.ts:375.
- mobile/__tests__/accountScreens.golden.test.ts and accountPage.behaviour.test.tsx (the Account tree).
- src/tests/surfaces/web-account.logic.test.ts:182, :202, :280-286 (the count_line and reset_line reads).
- src/tests/surfaces/web-subscribe.ui.test.tsx:344-355.
- src/tests/surfaces/static-web-binding.ui.test.tsx:372, :379, :466-492.
- src/tests/surfaces/surface-conformance.logic.test.ts (the 'S-sbind ok' pin, found by grep at the build head, no line cite) and surface-validate.logic.test.ts:111 (the Account commit).
- src/tests/surfaces/page-arm.logic.test.ts.
- Every golden test over the regenerated goldens.
- Related runs kept green: wallScreens, lotMapScreens, semiQuestionScreens and trackedScreens golden tests, and mobile/__tests__/fixtures/lotMap.situations.json; parcelSearchMatch.test.ts:512-514; host-policy.logic.test.ts:414; web-daylight.logic.test.ts:57 and :111-113; web-landing.logic.test.ts:474.
- Before each commit the builder re-greps the old strings in src/tests and mobile/__tests__: 'account.plan.resets', 'count_line', 'reset_line', 'text-base leading-6 text-report-muted'. The last also appears on other nodes at web-subscribe.ui.test.tsx:174, :208, :220, :273, :314, expected unaffected.

#### Layout at 375 px and tablet
- Phone Lookup:
  - 375: a px-20 column; the pill centred above the estimate line, 10 apart, both pinned above the tab bar.
  - Tablet: the column capped at SEARCH_MAX_WIDTH; the pill and the line centred.
- Web Lookup: a max-w-md px-5 column at every width, with the pill last.
- Phone Opening: the lockup at the window centre at 375 and on tablet, in the loading state only.
- Phone Account:
  - 375: a 56 top bar and a px-16 column. Consecutive sections are 32 apart (mock .screen gap 24 plus .section ~ .section margin-top 8, account.html:62, :67; Log out and Delete account are each their own section); 24 only from the payment-failed notice to the first section. Rows are 52 high, label left and value right. Link rows have the chevron right. Text buttons sit on the left axis.
  - Tablet: the same column, capped at SEARCH_MAX_WIDTH.
- Web Account:
  - 375: the column falls to the 16 gutter; dl rows and billing rows run full width.
  - Tablet and desktop: the 608 column on the wordmark's left edge.
- Web Create account: the 430 column at every width.
- Web Terms and Privacy: a 24 list indent at 375; the 720 reading column on tablet and desktop.

#### What is NOT built here
- The Tracked Lots page, working and matching a design. Owed on a later card per RR-0917 ("proceed without the tracked lot portion"); that card settles which design. The walk database's missing migration 335 belongs to that card's walk set-up.
- On the walk machine:
  - the Tracked Lots row is absent on phone and web until migration 335 is applied (the walk database lacks it);
  - Email is null on the first frame after a cold boot and may appear after first paint;
  - the Tracked Lots row may appear after its retried read;
  - the phone tracked read failure is logged the way the web's is.
- The phone Tracked Lots row for no_plan, expired and cancelled_pending_deletion. A named departure from account.html:380 (RR-0917: no new source); GET /api/parcels/tracked answers 403 for these accounts.
- A second confirm-password box (ruled RR-0913: one Password box with Show, create-account.html:268).
- Full name on Account (edit, Save, "Name saved") on phone and web. Owed on a later Account card, which the orchestrator opens (none exists yet), unless the operator rules it in; see the optional block. RR-0918 did not name it.
- The Monthly extra-report limit row. Not built, left off as the default pending the operator, on the terms set out at phone element 9 and web element 6: neither RR-0586 nor RR-0589 names this row; RR-0639 (b) is still open; no route serves entitlements.overage_cap; and the mock value states a charge. It is owed on the later Account card with Full name and Notifications. A yes there adds one row on phone and web and a read of overage_cap.
- The phone plan-name row (RR-0523 Q5 A).
- The Notifications row on phone and web (RR-0498 item 3; MF-59).
- The web Lookup and Tracked Lots header links: a named departure (maxbld-web.ts:22; RR-0917), not an RR-0587 ruling.
- The state 4 notice's bold lead and alert icon (one string; named departure).
- A 2-second wait before Connecting (RR-0503 3 A).
- A centred sign-in footer (the Version 7 left axis, accepted at RR-0907).
- The terms-step box colour (TermsAcceptClient.tsx:43; not named by the operator).
- The phone Help, Terms and Privacy URLs: they stay the production addresses (walk set-up).

#### Optional block (applies only if the operator rules Full name into task-523; NOT part of this card as planned)
- What it adds:
  - a MaxBLD read and write of the name, with one home for the field (user_profiles.full_name or the auth metadata, to be chosen); today the two sign-ups write different keys (maxbld-actions.ts:74, sign-up.tsx:182);
  - the editable field with Save, and "Name saved" with Dismiss (account.html states 2-3), on phone and web.
- New parts:
  - a text-box part in the page binding, which needs the operator's approving sentence (Spec 136 fe.31, as RR-0525 and RR-0541);
  - a route.
- Files (to be fixed by its plan review):
  - a new route under src/app/api/parcels/ with its types and an infra test;
  - a security test;
  - the account content, descriptor and goldens again;
  - a contract descriptor for the new read;
  - PageTableBinding.tsx, StaticBinding.tsx and maxbld-account.ts;
  - mobile/app/(auth)/sign-up.tsx and src/lib/supabase/maxbld-actions.ts, if the key is unified.
- Seats: a security seat (a personal-data read and write) and the Regression Guardian.
- Hours: about 12 (UNVERIFIED).

Acceptance:
- In every committed search situation the phone search box carries exactly one shadow class, shadow-report-small when closed and shadow-report-card when open (parcelScreens.golden.test.ts); no variable, container, pressable or animation token first appears after the first render on any key, and a production build is covered by the same guard test; the input keeps focus when the drop-down opens; on a dev build, typing "41 der" opens the drop-down with no render error and no "CssInterop upgrade warning" in the bundler log.
- On phone and web the reports-left pill comes after every result block, directly before the estimate line (phone, 10 apart: legal mt-[10px] pt-0) or the footer (web); it is drawn whenever the entitlement read answered with all three fields, including while the drop-down is open, and not when any one is absent; the copy stays "{left} of {allowance} reports left until {reset}".
- The search lockup gap is 2 px on phone and web, at rest and while the drop-down is open.
- splash-lockup.png is regenerated by brand-images.ts --write: wordmark 132 px; tagline 36 px at tracking 5.76; gap 6 px; the splash BLD at 900 while Max and the icon and adaptive builders stay 800; the lockup centred on 300; every line inside the 192 dp circle.
- The Opening loading state: wordmark 44/50; tagline 12/16 at 1.92 px tracking, 2 below; Connecting 13/20, 16 below; the lockup centre is the window centre with no top safe-area inset and no bottom padding in the loading state only (edges: {}); offline, error, no_plan and deleted keep LOT_MAP_BOTTOM_PADDING and the top edge; the window centring is a derived departure from opening.html:62-65 that follows RR-0896 item 2 and the native splash centring, not a mock number; on the 375 simulator the wordmark baseline in the native splash and in the Connecting frame is within 1 pt.
- Phone Account plan state, in the order of account.html:262-282 with the plan rows in the mock's order (:268-272): "Account" in the 56 top bar; PROFILE, then Email | <session email>; PLAN, then Current period ends | {date}, Reports used | {used} of {limit}, Tracked Lots | {count}, then "Your plan is managed on the web."; HELP & LEGAL, then three link rows with a chevron; Log out as a text button; Delete account in red text, last; consecutive sections 32 apart; a tracked count of 0 draws the row with 0; used above limit prints as served ('12 of 10').
- Phone Account other cases: past_due may combine with plan or plan_only and opens with the payment-failed notice (one string, without the mock's bold lead and alert icon: a named departure); plan_only (a count null) may show Email and Tracked Lots, leaves out Reports used and Current period ends when their value is null (never 'null of null'), keeps "Your plan is managed on the web.", and the old notice parts leave the tree; a tracked read that is loading or failed leaves out the Tracked Lots row and the rest of the page draws; a session with no email leaves out the Email row and the PROFILE heading is drawn only with its Email row (the section's own flag is the email), as the web does at maxbld-account.ts:147; no_plan keeps its sentence and draws no Tracked Lots row on the phone, because GET /api/parcels/tracked answers 403 for an account outside trial, active, past_due and admin_managed (route.ts:44-48, tool-gate.ts:15-17), so the read cannot answer (a named departure from account.html:380, the same for expired and cancelled_pending_deletion); loading and failed are unchanged.
- Web Account hit and error: Plan | {plan name}, Current period ends | {date}, Reports used | {used} of {limit} and Tracked Lots | {count} are dl rows in the mock's order (account.html:268-272); an active user with counts is hit; a tracked count read that throws leaves its row out, is logged, and the page still answers; Manage plan, Payment methods and Invoices are full-width rows with a right chevron (the existing down chevron rotated) and keep their four form actions, all still posting to signOut, managePlan, paymentMethods and invoices (RR-0547); partial and miss drop the rows they have no value for, and the web miss keeps showing no count rows.
- Every MaxBLD web page that sets no title of its own reads "MaxBLD Lot Intelligence"; the root layout title (src/app/layout.tsx:6) is unchanged; the parcel-tool layout covers every (maxbld)/parcel-tool page without its own title, and not (maxbld)/admin.
- The Create account terms box is a real input (id mx-terms), 22 px, with the ink fill and white tick when ticked and no blue; it keeps its accessible name, announced checked state, keyboard focus and the label as the hit target; an unticked submit still shows terms.required.
- In web_terms and web_privacy, list items show a disc marker in report-soft with a 24 px indent; the disc and the report-soft colour are derived from the operator's 'the list bullets' (RR-0918) and the palette, not from mock numbers (the mock draws only ol.toc with decimal markers, terms-privacy.html:226, :266, :277); the 24 indent holds; the items in L.list (StaticBinding.tsx:521) are body items, not the Contents list (L.toc :488), which keeps its numbering.
- Every golden, census shard and generated file on the Files line equals its writer's output or its descriptor.
- Each commit carries its red evidence and goes through the real hooks; the full suite and the phone tests pass at the tip.
Questions: none for the operator; the later Account card still owes the editable Full name, the Notifications row and the Monthly extra-report limit row (pending the operator under RR-0639 (b)).

Plan review round 1: 43 folded, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/reviews/task-523/GROUNDER-PLAN.md; triage docs/reports/reviews/task-523/TRIAGE-PLAN.md
plan-error-paths#2 MED folded an unticked submit s
plan-ux#2 MED folded it keeps its accessi
plan-ux#4 MED folded the PROFILE heading
integration#1 HIGH folded census/mobile-produc
integration#2 HIGH folded re-pins both from a
integration#3 HIGH folded the plan dl is pinne
integration#4 HIGH folded :339 pins gap-0.5 at
integration#5 MED folded pageProblems learns
integration#6 MED folded sharing.answer and s
integration#7 MED folded reportsLeftShown sta
reality-check#1 HIGH folded Current period ends
reality-check#2 HIGH folded draws no Tracked Lot
reality-check#3 MED folded no variable, contain
reality-check#4 MED folded legal mt-[10px] and
reality-check#5 MED folded The lockup centre on
reality-check#6 MED folded Consecutive sections
reality-check#8 MED folded Establish the cause
regression#1 HIGH folded an explicit empty re
regression#2 HIGH folded :171 passes counted
regression#3 HIGH folded the web reads move t
regression#4 HIGH folded :346 pins the pill c
regression#5 MED folded showCount stays as t
regression#6 MED folded A dated note in docs
regression#7 MED folded the text and danger
regression#8 MED folded The existing down ch
regression#9 MED folded Not built, left off
regression#10 MED folded plan_only (a count n
regression#11 MED folded fe.31 reading (the p
regression#12 MED folded re-pinned by intent

## Implementation Notes
2026-12-07 evening: the operator's mock review is done and the hold of RR-0893 is lifted (RR-0907, his words: 'This should close the loop on the items you need my help on the walk-thru fix'). The plan takes in, from ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md: RR-0896 (splash: less space between MaxBLD and Lot Intelligence and Lot Intelligence slightly smaller; splash frame 2 exactly matches frame 1; the word Connecting at the mock's size, not the larger size seen on the phone; the search page did not look like the mock; the reports count, e.g. 9 of 10 reports, moves to the bottom of the search page above the This is an estimate line, in a pill, more visible than that line but not prominent) and RR-0901 (Connecting smaller on frame 2). The mocks as he accepted them are Small Pages Version 7 (https://claude.ai/artifact/8KLUsAtd4JN6r2j8CxZSU7; sources ~/Buildo-scratch/mcfrontend/small-pages-v8-additions/opening.html and search.html). Create account: no second confirm-password box is planned; the mock draws one Password box with Show (create-account.html) and the operator has not ruled otherwise (orchestrator's recommendation, put to him at RR-0907).

DATED NOTE 2026-12-07 night (board record by the orchestrator): PLAN-523-v4 posted as the planner handed it back (v3 re-formed for the posting tool with no change of substance; cites hold at board head afbeaeba2). Operator rulings carried: RR-0913 (one Password box), RR-0914 part a (Account matches its mock), RR-0917, verbatim "proceed without the tracked lot portion" (the Tracked Lots page is out and owed on a later card), RR-0918, verbatim "proceed - Still in the plan: search on the phone, splash and Connecting, the look-up page, the Account page rebuilt to its mock on phone and web, the web title, the terms tick box and the list bullets". Reading (the orchestrator's, recorded with RR-0918): the editable Full name box is left out and owed on a later Account card; the plan's optional block applies only if the operator rules it in. The Monthly extra-report limit row stays off per RR-0586 and RR-0589. No plan review has run on this text yet: the plan-prep review, the seats and a separate grounder come next (RR-0359). Queue row MF-128 is written at the lane launch.

DATED NOTE 2026-12-07 night (board record by the orchestrator): PLAN-523-v5 posted, the fold of plan review round 1 (docs/reports/reviews/task-523/GROUNDER-PLAN.md, commit 4fb0d2764: 43 CONFIRMED, 10 REJECTED, 0 CONFLICT). The planner folded the grounder's fold list F1 to F28 as ruled. No question for the operator (RR-0839): the editable Full name, the Notifications row and the Monthly extra-report limit row (RR-0639 (b)) stay owed on the later Account card. Next: the grounder's triage, the round record, the fold check on the posted text. The planner's REPLACED list follows, placed as handed back.

(1) REPLACED (v4 text replaced, each quoted in full with its fold; then v4 sentences kept whole with text appended)

Replaced:
- F1: "pageTable.logic.test.ts: safeTop false gives no edges prop." became the edges: {} red line, written as ruled.
- F1: "OpeningBinding.tsx:63: LOADING gets bottomPadding 0 and safeTop false." became "OpeningBinding.tsx:63: only LOADING gets bottomPadding 0 and safeTop false; offline, error, no_plan and deleted keep LOT_MAP_BOTTOM_PADDING and the top edge."
- F2: "account.plan.resets goes." became the sentence that keeps both old keys in C3 and deletes them in C4.
- F3: Trap 1, "1: not applicable, no commit adds or removes a golden file or a counted state (past_due is tested in memory, not as a golden), so accountScreens.golden.test.ts:72 and search-reports-left.logic.test.ts:99 hold.", became the ruled "1: applies for strings…" line.
- F3: in trap 4, "None is in a file the running lane mcrecords502 changes." became the ruled two-lane landing-order text.
- F4: "If surface-validate.mjs or census/contracts.json must name the new kind or consumer, add them through the backlog CLI with a dated note quoting the hook." became the ruled census and registry sentence.
- F7: "Mobile SearchBinding.tsx: drop showCount (:118, :274); move the pill between the ScrollView and legal (:259, :263)." became the ruled sentence.
- F7: "drop showCount (:232, :364)" became "remove only the showCount term (:232, :364; web :179 stays)".
- F7: "A new in-memory case (reports_left with showCount false) draws one pill." became "New in-memory cases, built in the test: reports_left with showCount false draws one pill; with any one of left, allowance or reset absent, it draws none."
- F8: "legal after the pill gets pt-0" became "legal after the pill gets mt-[10px] and pt-0 (mock .count + .legal, search.html:49)".
- F8: ":240: legal pt-0 after the pill." became ":240 legal mt-[10px] and pt-0 after the pill (was pt-[16px])".
- F11, Description: '"Reports used | 4 of 10", "Current period ends | 9 Dec 2026" and "Tracked Lots | 3"' became '"Current period ends | 9 Dec 2026", "Reports used | 4 of 10" and "Tracked Lots | 3"', with "in the mock's order (account.html:268-272)" added.
- F11, AC #6: "Reports used | {used} of {limit}, Current period ends | {date}, Tracked Lots | {count}" became "Current period ends | {date}, Reports used | {used} of {limit}, Tracked Lots | {count}".
- F11, AC #8: "Plan | {plan name}, Reports used | {used} of {limit}, Current period ends | {date} and Tracked Lots | {count}" became "Plan | {plan name}, Current period ends | {date}, Reports used | {used} of {limit} and Tracked Lots | {count}".
- F11, C3 red tree: "Reports used, Current period ends, Tracked Lots" became "Current period ends, Reports used, Tracked Lots".
- F11, C4 red: "Plan, Reports used ("4 of 10" from the shared template), Current period ends and Tracked Lots" became "Plan, Current period ends, Reports used ("4 of 10" from the shared template) and Tracked Lots".
- F12: "sections 24 apart" in the Layout line became the ruled 32 sentence.
- F14, AC #7: "no_plan keeps its sentence plus the Tracked Lots row" became the ruled 403 sentence.
- F14, C3 red: "no_plan shows its sentence plus the Tracked Lots row" became "no_plan shows its sentence and no Tracked Lots row".
- F14, element 17: "The Tracked Lots row is added in C3." became "No Tracked Lots row on the phone (named departure, RR-0917: no new source)."
- F16, phone element 9: "Not built: off per RR-0586 ("Let's remove teh extra report cost - because we can't charge for that now") and RR-0589. Card note: row left off per RR-0586 and RR-0589; RR-0639 (b) closed by this card; the row returns with a charging card." became the ruled pending text.
- F16, web element 6: "Not built: RR-0586, RR-0589." became the same pending text.
- F16, What is NOT built: "The Monthly extra-report limit row (RR-0586, RR-0589)." became the pending text, condensed to point back to phone element 9.
- F16, C5 card-note item: "the extra-report row line" became "the extra-report row (left off, pending the operator under RR-0639 (b))".
- F17: "Named reason for the new rows kind: no mobile kind draws a label-and-value row (PageTableBinding.tsx:25-31), and the mock draws every Account value as one." became the ruled fe.31 reading.
- F17: "button variants text and danger" became "the text and danger looks as optional style keys on the existing ButtonRow".
- F18: "StaticBinding.tsx: an action-row look for the plan section (LABEL_SECTIONS :383)." became the ruled sentence: rotated chevron, forms, testIDs, order.
- F19: "LoginForm.tsx:362-364: the drawn box with the StaticIcon tick." became the ruled "only if Step 0 shows…" sentence.
- F19, AC #10: "The Create account terms box is 22 px, radius 2, with a report-field edge on white; when ticked it is report-ink with a white tick (StaticIcon "tick"); it does not use the native accent colour." became the ruled AC.
- F19, C5 red: ":375 is re-pinned to the drawn box" became the ruled by-intent re-pin, plus the terms.required RED.
- F22, AC #9: "the Buildo root title is unchanged" became "the root layout title (src/app/layout.tsx:6) is unchanged; the parcel-tool layout covers every (maxbld)/parcel-tool page without its own title, and not (maxbld)/admin".
- F26, web element 1: "Reading RR-0587 as covering these header links is the orchestrator's reading, flagged thin by the grounder." became the ruled named-departure sentence.
- F26, What is NOT built: "The web Lookup and Tracked Lots header links. The web lookup is off (maxbld-web.ts:22); see RR-0544 card 8 1A and RR-0917." became "The web Lookup and Tracked Lots header links: a named departure (maxbld-web.ts:22; RR-0917), not an RR-0587 ruling."
- Coordinator's instruction: the Questions line "Questions: Please confirm the reading of RR-0918: Full name on Account stays out of task-523 and is owed on a later Account card (the optional block is kept, so you can switch it on)." became the no-question line.
- Trap 4 head statement: "applies, cites were read at f5bc0c0c8, and `git diff --stat f5bc0c0c8 afbeaeba2` over every file on the Files line and every file cited as a base is empty, so every cite holds at afbeaeba2 (after the task-518 fold at 0362782ac)." became the 4fb0d2764 statement.
- Head line: "Head the cites hold at: afbeaeba26a32ff450752efccca87b22c34d6523 (wf2/board). They were read at f5bc0c0c8, and none of the files changed between the two heads." became "Head the cites hold at: 4fb0d2764d54814ed81544c69b15938762b44d0d (wf2/board). They were read at f5bc0c0c8; see trap 4."

Kept whole, with text appended:
- F1: AC #5 "…with no top safe-area inset and no bottom padding" gains "in the loading state only (edges: {})", plus the kept-edges sentence.
- F2: C4 Green gains the :171 sentence; C4 Red gains the hit plant and the :182, :202, :280-286 re-pin.
- F3: the Files line and the C3 and C4 red lists gain surface-conformance.logic.test.ts and surface-validate.logic.test.ts.
- F4: the Files line gains the three census shards and the two registry pages; C4 gains the web-product.json edit.
- F5: the Files line and the C4 red list gain web-subscribe.ui.test.tsx and static-web-binding.ui.test.tsx, with their re-pins and the miss case.
- F6: the Files line and the C1 red list gain search-web-binding.ui.test.tsx, with :339, :346, :218-230 and the box shadow.
- F7: C1 gains the untouched-files sentence and the 375 x 667 check.
- F9: C1 gains the Replaced lines, the Spec 100 note and the comment refresh; the Files line gains Spec 100 and mobile/tailwind.config.js.
- F10: C1 Red gains the all-keys guard test; AC #1 gains input focus and the production-build sentence.
- F12: lotMap.ts and accountScreens pin the 32 gap.
- F13: C2 and AC #5 gain the derived-departure and status-line sentences.
- F14: What is NOT built gains the phone no_plan departure; the web miss sentence is added to AC #8.
- F15: AC #6, AC #7 and the C3 red list gain plan_only, past_due with plan_only, count 0, used above limit, and the state 4 departure; past_due is added to ACCOUNT_FLAG_NAMES; element 16 gains the departure sentence.
- F17: the Files line gains bindings.json, screen-checks.mjs and page-arm.logic.test.ts; C3 red gains the planted pageProblems cases and the byte-identical goldens check.
- F18: C4 red and AC #8 gain the four-acts-still-post line.
- F19: Step 0 gains the blue-tick cause step.
- F20: AC #7, C3 and phone element 2 gain the PROFILE-with-Email sentence.
- F21: walk machine notes and What is NOT built gain the ruled walk text.
- F22: C5 Red gains the literal pin; C5 gains the related-run list and the icons/Inter sentence.
- F23: C2 gains the Max/icon/adaptive 800 and the --preview stop sentences; AC #4 gains the 800 clause.
- F24: AC #11 gains the derived-disc text.
- F25: C3 gains the sharing.answer/why and census sentence and the new-keys sentence; the pins section gains the related goldens.
- F26: C4 gains the countTrackedLots sentence (key, uid, log form).
- F27: a Size section is added.
- F28: the Files line additions, as listed in F3 to F9 and F17.

DATED NOTE 2026-12-07 night (board record by the orchestrator): PLAN-523-v6 posted: the grounder's fold check on the v5 text upheld two of the planner's objections and found trap 1 out of gate form; its edits E1 to E6 are applied and nothing else (the phone and web Account halves land as one commit; the conformance pin is named by its quoted string, not a line). No question for the operator. Next: the grounder's re-check, triage, round record and fold check on this text. The planner's REPLACED list for this pass follows, placed as handed back.

REPLACED (this pass only; the base is v5 as posted at bce419d36)

- E1. Trap 1, "1: applies for strings. C3 (mobile_parcel_account strings) and C4 (web_account strings) each move the S-sbind string count pinned at surface-conformance.logic.test.ts:294 and surface-validate.logic.test.ts:111; each commit re-pins both from a surface-validate --check run on its own tree, with a dated comment that keeps the prior pin. The golden count (148) holds, so accountScreens.golden.test.ts:72 and search-reports-left.logic.test.ts:99 hold.", was replaced by the E1 text, "1: applies, in the one Account commit (C3 and C4 land together, see C3): …".
- E2. In trap 4:
  - "its :294 cite was read at 4fb0d2764." was replaced by "it is named by its quoted pin string and never by a line cite, because mcreport522 is changing it (Spec 137 section 7.6 trap 4)."
  - "(a dated staging comment on the :294 line; its pin is measured, not moved)" was replaced by "(a dated staging comment on its S-sbind pin line; its pin is measured, not moved)".
  - "keeps both dated comments on the :294 line" was replaced by "keeps both dated comments on the pin line".
- E3. "surface-conformance.logic.test.ts:294 and surface-validate.logic.test.ts:111: the S-sbind string count re-pinned from a surface-validate --check run, with a dated comment keeping the prior pin." (C3 Red) was replaced by "surface-conformance.logic.test.ts (the 'S-sbind ok' pin, found by grep at the build head, no line cite) and surface-validate.logic.test.ts:111: the S-sbind string count re-pinned from a surface-validate --check run, with a dated comment keeping the prior pin."
- E3. The same bullet in C4 Red was deleted.
- E3. "src/tests/surfaces/surface-conformance.logic.test.ts:294 and surface-validate.logic.test.ts:111 (C3 and C4)." (Tests turned red) was replaced by "src/tests/surfaces/surface-conformance.logic.test.ts (the 'S-sbind ok' pin, found by grep at the build head, no line cite) and surface-validate.logic.test.ts:111 (the Account commit)."
- E4. The C3 Green content bullet, "Content: account.plan.resets and the current account.plan.used text stay in C3, because the web Account reads both through the shared phone table (maxbld-account.ts:73, :169-170) and fillPhone throws on a missing key. C3 adds the new row keys beside them (Profile, Email, Plan, Current period ends, "{date}", Reports used, "{used} of {limit}", Tracked Lots, Help & legal, the payment-failed line of account.html state 4). C4 deletes the two old keys in the same commit that moves the web reads.", was replaced by the E4 content text.
- E4. In C4 Green, "account.plan.used and account.plan.resets are deleted from the phone content file in this commit." was replaced by "the two old phone keys are already deleted in this commit's content step."
- E5. "scripts/surfaces/_schema/bindings.json: non_display_keys gains the new style keys, with a dated note." was replaced by "scripts/surfaces/_schema/bindings.json: non_display_keys gains only the prop names SV-SBIND reports on the regenerated Account goldens (measured with surface-validate --check, not predicted), with a dated note naming them."
- E6. The heading "### Commits in order (each a test-and-code commit; the red run is saved before the code change)" was replaced by "### Commits in order (each a test-and-code commit, C3 and C4 together as one; the red run is saved before the code change)".
- Kept consistent with "one Account commit" (E1/E4):
  - Trap 5, "5: applies, C3 and C4 change page-table rows (static-page.json screens.mobile_parcel_account and pages.web_account); their slice, their 7+7 goldens and the census shards are regenerated or edited to equal their descriptors; no response fixture or landing sample reads them.", was replaced by "5: applies, the one Account commit (C3 and C4) changes page-table rows (…); …" (the rest unchanged).
  - In the Size section, "part 2 is C3, C4 and C5 (Account and web pages)." was replaced by "part 2 is the Account commit (C3 and C4) and C5 (Account and web pages)."
  - The plan header, "PLAN-523-v5: PLAN-523-v4 with plan review round 1 folded. Every confirmed finding of Sonnet-Rule-P523 (docs/reports/reviews/task-523/GROUNDER-PLAN.md: 43 confirmed, 10 rejected) is folded as its fold list F1 to F28 rules. Nothing rejected is folded.", was replaced by "PLAN-523-v6: PLAN-523-v5 with the fold-check edits E1 to E6 applied (C3 and C4 land as one Account commit). v5 was PLAN-523-v4 with plan review round 1 folded: …" (the rest unchanged).

Appended (no sentence replaced):
- E4. The paragraph at the top of the C3 section, as given ("C3 and C4 land as one commit. … names both pages in words."), plus one sentence for the labels: "C3 and C4 stay as labels for the two halves of that one commit."
- Trap 11: "(the one Account commit writes account-red.txt and web-account-red.txt, both saved before the code)" was inserted after "each red-evidence file is written once by its commit".

Not changed: the Description, the Files line, the Acceptance lines, the Questions line, and every other v5 sentence. Traps 2, 7 and 9 name no C3 or C4 separately and are unchanged. The acceptance line "Each commit carries its red evidence…" still holds with the Account commit carrying two files.

2026-12-08 taken on the board at lane launch (lane mcphone523, worktree /Users/brettpreston_macmini/Buildo-wt-mcphone523, branch wf2/mcphone523), RR-0240

2026-12-08 commit 0: prereg-MF-128-1.json, round 259 (claimed in ~/Buildo-scratch/ids/round-259 by the lane by mkdir), committed alone with this card file, because the McFrontend judgement reads the newest prereg-MF-128-k.json at the parent of every commit that touches a frontend path (the first C1 attempt was refused by the commit-msg gate, FAIL:C:no-rules and FAIL:P:no-record). No by-law path moves; every CoA total is copied by script from prereg-MF-121-1.json (round 255, the newest prereg on this tip). Rules: RULED Spec 135 rows FE-05, FE-07, FE-18, FE-31, FE-32.

2026-12-08 commit 0: the Files line gains the two commit 0 paths the plan left off, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-128-1.json and docs/reports/panels/MF-128.json (check-task-files refused the first commit 0 attempt); nothing else on the line moves.

2026-12-08 C1 (search, phone and web) built: the closed box carries shadow-report-small and the open box shadow-report-card on both targets (the LinkingContext render error, RR-0890 (3)(b)); a guard test over every key refuses a variable, container, pressable or animation token that first appears after the first render; the lockup gap is 2 (gap-[2px], web gap-0.5); the reports-left line is a pill after the scroll directly above the estimate line on the phone (legal mt-[10px] pt-0) and last in the column on the web, drawn whenever the read answered with all three fields, the drop-down open included. Pill class: the plan's string plus 'border' (the mock .count draws a 1 px line; without a border width no edge shows). One pin the plan's grep list missed was re-pinned: parcelScreens.golden.test.ts MF-58 legal-line case (screen children now scroll, reports-left, legal for reports_left). Spec 100 dated notes beside the task-480 note and the RR-0313 note. The panel record docs/reports/panels/MF-128.json lands with C1. Red: docs/reports/red-evidence/MF-128/search-red.txt.

2026-12-08 C2 (splash and Connecting, phone) built: brand-images.ts GEOMETRY.splash gapPt 2, taglinePt 12, taglineLinePt 16, bldWeight 900 (twoTone takes an optional BLD weight; svgProblems accepts it); --preview passed (ink widths splashWordmark 485 of 492, splashTagline 403 of 500; splash farthest ink 249.3 of 288; the measured hand-off 0.0 pt in the Chromium frame), then --write: splash-lockup.png sha256 238e8b7f6f7d7cc0b20abb086f3a3c713f1531ccd570f8d454b3cdb4b02af1e8; icon.png and adaptive-icon.png unchanged (f6fe5325..., 2084261f...). The --preview overlay frame now follows the new OPENING_LOCKUP. OPENING_LOCKUP: wordmarkBig mt-[36px], taglineBig mt-[2px] 12/16 at 1.92 px, status 13/20; PageTableBinding optional safeTop (false gives edges {}); only LOADING gets bottomPadding 0 and safeTop false. One pin the plan's grep list missed was re-pinned: openingScreens.golden.test.ts the six-situations margins case (big mt-[36px] then mt-[2px]). The simulator check (wordmark baseline within 1 pt on the 375 simulator) is UNVERIFIED from this lane; a native rebuild is needed for the PNG to show. Red: docs/reports/red-evidence/MF-128/opening-red.txt.

2026-12-08 C2: a second pin the plan's grep list missed, brand-images.logic.test.ts (f) the planted wide splash tagline, moves from 305.83 (123 px below the centre) to 298 (102 px below), the new 204 px lockup.

Account commit (C3 and C4 as one, stage 2 of lane mcphone523, 2026-12-08). Phone: a rows section kind in PageTableBinding.tsx (heading, fact and link items, a note line), the text and danger looks on the button row, a bar title from a content key; AccountBinding.tsx flags past_due, email, planned, period_end, reports_used, tracked and the value email; account.tsx reads useTrackedLots (count only) and the session email. Web: the count rows period_end, reports_used and tracked_count (countTrackedLots in src/lib/parcels/tracked.ts; a throw is logged and leaves the row out), the billing acts as chevron rows that stay forms. Red: docs/reports/red-evidence/MF-128/account-red.txt and web-account-red.txt. Departures for the output grounder: (1) the partial golden (plan_only) is a past_due plan_only, because SV-SBIND refuses a content key no golden uses and account.past_due has no declared state of its own; (2) the Tracked Lots count is drawn as a direct contract ref, with no '{count}' content key (the plan listed '{date}' and '{used} of {limit}' only); (3) the 52 px link rows pass the Button height rule by min-h-[52px] (account.html:181), so accountProblems accepts min-h-[52px] beside 44 and 48; (4) the 24 gap under the payment-failed notice is a -mb-2 on the Account's error notice class (the failed notice takes it too); (5) AccountSituation's three new fields are optional so delete-account.tsx (not on the Files line) is unchanged; (6) countTrackedLots is read for every state that reaches the plan read (empty and miss included; no row is drawn there). S-sbind 674 -> 683 strings, re-pinned with dated comments.

2026-12-08 the Account commit: the Files line gains three generated paths the plan left off, scripts/steps/_schema/src-sql-ledger.json (countTrackedLots adds a SQL string), docs/reference/maxbld-report-field-inventory.md and .json (they hash contract_parcels_tracked.descriptor.json); check-task-files refused the first attempt; nothing else on the line moves.

2026-12-08 C5 built: the parcel-tool layout title is landingMetadata().title ('MaxBLD Lot Intelligence'); the Create account terms box is drawn by hand (appearance-none input, ink when ticked, white tick an aria-hidden sibling), because the native accent box drew the system blue on the walk (RR-0889; Step 0 not run: the walk is the evidence, screens UNVERIFIED); the Terms and Privacy body lists carry list-disc ps-6 marker:text-report-soft; Spec 117 dated note (RR-0896, RR-0901, RR-0918). Departure: the unticked-submit refusal (LoginForm.tsx:190-191, unchanged) has no new red case; the existing code path is untouched. Rulings in this card: RR-0913 (one Password box with Show, create-account.html:268; no second box), RR-0914 part a (Account matches its mock; built in the Account commit d413d0252), RR-0917 (Tracked Lots page out of this card), RR-0918 (scope). The Monthly extra-report limit row is left off as the default, pending the operator under RR-0639 (b): a yes adds one row on phone and web and a read of overage_cap; a no changes nothing.

2026-12-08 dated note (lane mcphone523, stage 3, the output review size): the operator ruled RR-0920 part (a) (2026-12-08, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4751), verbatim "yes to both and dev Go for picutres and yes picture card concept carousel and see blueprint can move to a new card - ensure it runs right after and is labeled with the right lane and priority", to the question "Task-523 (walk fixes): may the review run on about 252,000 characters in two parts?" Ruled: the output review of task-523 runs in two parts on the measured 251,596 characters of review diff (check-lane-close.mjs --review-diff task-523 at dc4178e5f, 57 files; files only in part 1, C1 and C2: 77,193; files only in part 2, the Account commit and C5: 156,562; files in both: 17,576), once, for this card only; it sets no precedent (the RR-0830 and RR-0916 form; Spec 137 section 7.1).

2026-12-08 the departures for the output review, every stage, in one list (stage 1 and 2 notes above; REPORT.md of the lane): (1) the reports-left pill class is the plan's string plus border (the mock .count draws a 1 px line); (2) three pins the plan's grep list missed, re-pinned with dated comments: parcelScreens MF-58 legal-line case, openingScreens six-situations margins case, brand-images (f) planted wide tagline 305.83 to 298; (3) Step 0 (simulator and browser screens) not done: every screen UNVERIFIED; (4) the partial phone golden (plan_only) is a past_due plan_only; (5) the Tracked Lots value is a direct contract ref (contract_parcels_tracked.count), no '{count}' content key; (6) correction of departure (3) of the Account commit note above: the link rows are min-h-[44px] with py-[14px] (52 tall), as the goldens show, and accountProblems accepts 44 and 48 only (accountScreens.golden.test.ts:52), not min-h-[52px]; (7) the 24 gap under the payment-failed notice is -mb-2 on the Account error notice class; (8) AccountSituation email, trackedCount, pastDue are optional (delete-account.tsx unchanged); (9) countTrackedLots runs in every web state that reaches the plan read; (10) the button style field is named appearance, not look (FE-61 refuses a look key); (11) the Files line gained the two commit 0 paths and three generated paths through the CLI; (12) accountProblems accepts the derived name email, and the plan-only no-notice case allows only past_due; (13) the terms box is drawn by hand on the walk's evidence (Step 0 not run); the tick is text-report-card because FE-61 refuses text-white; the layout title test reads the layout source; (14) no new red case for the unticked-submit refusal (LoginForm.tsx:190-191, unchanged); (15) the walk database lacks migration 335, so the Tracked Lots row is absent on the walk machine.

2026-12-08 stage 3 stop before the output review (the brief's stop: a part that cannot fit under the ceiling is handed back with the numbers): cut at the commit lines, as the Size section says, the files only in part 2 (the Account commit and C5) are 156,562 characters of diff; with the code-review lens template and the context sections of context-r4.md (48,992 fixed characters: template 4,250 with the Task, Description, Acceptance criteria, Decisions naming this task and Implementation Notes sections, 45,199) the part 2 prompt is at least 205,554 characters before the stamp and path head, over the 200,000 ceiling (RR-0710, RR-0716); with the 17,576 characters of files in both parts it is about 225,900. Part 1 fits (about 123,400 alone, about 141,000 with the shared files). Measured, not run: lens-input's own two-chunk cut at file boundaries in diff order gives about 185,800 and 169,100, both under the ceiling, but that cut is not at the commit lines. No lens ran; nothing was fixed.

2026-12-08 stage 4, deviation 16 (for the output grounder to rule): the output review runs in two parts cut by the review tool (rule-lists.mjs lens-input) at file boundaries in diff order, on the whole-range diff of check-lane-close.mjs --review-diff task-523 (251,596 characters, 57 files), not reordered and not hand-cut; measured before the run about 186,800 and 170,100 characters of prompt, both under the 200,000 ceiling (RR-0716). The Size section planned commit-line parts (C1 and C2 / the Account commit and C5); cut there, part 2 was about 209,400, over the ceiling, and the close check refuses a path in two chunks. RR-0920 (a) rules two parts on about 252,000 characters, once, for this card only, and names no cut line; the routing to the tool's own two chunks is the orchestrator's reading (logged under RR-0920), ruled ALLOWED AS ROUTED by the read-only rules grounder of 2026-12-08. The bound is raised per part under RR-0710 with --ruling RR-0920, never past 200,000. No third part.

2026-12-08 stage 5, the round-1 fixes as the output grounder ruled them (Sonnet-Rule-O523 at 840f623f1; 9 CONFIRMED, 3 REJECTED; deviations 3 and 13 rejected with a remedy).
(a) Deviation 13, the named check, run before any edit: the prior native terms box (h-[22px] w-[22px] flex-none accent-report-ink, from 5784c2010) was rendered ticked in Chromium 147 with the repo's built CSS (globals.css through @tailwindcss/postcss, which emits accent-color: var(--color-report-ink)); the computed accent-color is rgb(29, 27, 24) and the fill reads #1d1b18 (374 of 484 pixels) with a white tick (#ffffff). Ink with a white tick, so LoginForm.tsx is restored to its pre-lane content (the native box, as create-account.html:121 draws it) and the maxbld-auth.logic.test.ts pin is re-pinned by intent to the native box with a dated comment (red: the commit attempt with that test staged, refused). The C5 hand-drawn box is retired. The walk's blue stays unexplained by this check (Chromium draws ink); the operator's walk ticks the box in his own browser (Safari not run here). Lane evidence: terms-native-ticked-chromium.json and .png.
(b) Deviation 14, a survive-the-fix lock: src/tests/LoginForm.ui.test.tsx:72-86 pins the unticked refusal in both directions through the real mx-terms input (unticked shows terms.required and sends nothing; ticked signs up). It ran green before (station suite on dc4178e5f, 24 tests passed, the drawn box) and runs again on the fix commit (the native box).
(c) Deviation 17: part 2 of the round-1 lens was run twice; the first call returned no answer (all 65,536 output tokens spent on reasoning, no finding line, no VERDICT); the empty copy is kept outside the repo (lane dir out-code-review-p2.attempt1-empty.txt) and only the second output is committed.
(d) The px departure (out-code-review-p1#1, MED, and the same-rule sweep): NativeWind's inlineRem is 14 (mobile/metro.config.js passes none), so every Account key in lotMap.ts now writes the mock's px in brackets: column gap-[32px] px-[16px] pt-[24px], section gap-[12px], section heading 12/16, rows gap-[12px] py-[12px], row label, value, link, Log out and Delete text 16/24. The link row is now 14 + 24 + 14 = 52 as stated. The payment-failed banner drops the shared notice's mt-3 (it drew 10.5 lower; the mock's banner is the first child of .screen, account.html:346) and keeps -mb-[8px]. Named departures, shared keys not changed: the shared 56 bar's px-4 draws its title 14 in, 2 left of the column's 16; the shared notice text text-sm draws 12.25/17.5 against the mock .banner 14/20, and the shared notice radius and padding stay as on the other pages. Values derived from the config and the NativeWind source, not measured on a device.
(e) Also fixed: p1#3 the failed phone tracked read is logged (Sentry, the read name only, never the email) with a behaviour case; p1#2 the OpeningBinding comment; p2#1 the MF-106 comment back above FAVOURITE_SQL; p1#4 and p1#6 test-only; the deviation 4 case (plan_only with pastDue false draws no notice and keeps the web line). Piled as ruled: p1#5, p1#7, p2#4.

2026-12-08 stage 5, deviation 18 (for the output grounder to rule): the station suite on the fix commit 44b952ade failed one case, C-2 the import boundary (src/tests/surfaces/surface-conformance.logic.test.ts: "mobile/app/(app)/parcel-tool/account.tsx:17: mount file imports @sentry/react-native"; a mount file imports only the mount_internal prefixes of scripts/surfaces/_schema/bindings.json). The grounder's form (the Sentry call in account.tsx) is kept in behaviour and moved: mobile/src/hooks/useTrackedLots.ts exports logTrackedReadFailure(error, context), which the screen calls on tracked.isError; the behaviour case keeps the real function (jest.requireActual) so the Sentry call is still the one checked. The Files line gains mobile/src/hooks/useTrackedLots.ts through the CLI (check-task-files refuses an unlisted path; the deviation 11 form).

## References
- decision:RR-0889 RR-0890 RR-0891 ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md
- docs/reports/reviews/task-523/GROUNDER-PLAN.md
- docs/reports/reviews/task-523/TRIAGE-PLAN.md
- docs/reports/reviews/task-523/seat-integration-1.md
- docs/reports/reviews/task-523/seat-reality-check-1.md
- docs/reports/reviews/task-523/seat-regression-1.md
- compliance:mobile-90 docs/specs/03-mobile/90_mobile_engineering_protocol.md
- compliance:mobile-98 docs/specs/03-mobile/98_mobile_testing_protocol.md
- compliance:mobile-99 docs/specs/03-mobile/99_mobile_state_architecture.md
- compliance:surface-136 docs/specs/02-web-admin/136_mcfrontend_handbook.md
- compliance:eng-all docs/specs/00_engineering_standards.md
- compliance:step-132 docs/specs/01-pipeline/132_step_standard_handbook.md
- compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
- compliance:inc-1 backlog/docs/increments/doc-4 - Increment-1-requirements.md
- compliance:ms-1 backlog/milestones/m-3 - increment-1·d-detached-house-+-shared-report-page-.md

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
- RR-0359 Nothing is folded before the grounder has ruled — "That's ridiculous to fold before the grounder review - the focus is on getting it right" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:1687)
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
- RR-0498 McApp and McWeb: Account first version yes; nightly tests later; card for plans, success and cancel pages; 8 db test failures onto the loose-ends card; paid test user to its limit on the test database — "Obviously, users will need to save lots 3. y 4. yes later 5. y" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2593)
- RR-0499 the MaxBLD app lives inside the one project (A); search page not converted to table rows; Expo upgrade yes
- RR-0500 saving a lot builds now with McApp
- RR-0501 Increment 1-C plan approved: McApp four cards first, then McWeb three with wiring; polish and later items to the last increment
- RR-0502 review skip list: add the generated phone picture copies (card 465 blocker)
- RR-0503 card 313 front door: no-plan user reaches search and sees the notice (1 A); start-up screen differences accepted (3 A) — "maybe its faster just to rebuild from scratch clen 3. a" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2618)
- RR-0504 stay with A: the MaxBLD app stays inside the one project
- RR-0505 card 313: a deleted account reaches search with the no-plan notice until card 2 (A)
- RR-0506 McApp: the phone icon logo joins card 313; card 469 order: build, station, review, grounder, fold, close
- RR-0507 the phone icon is the approved House Mark with the MaxBLD brand name added at the top
- RR-0157 Push 6 R-MD
- RR-0508 phone icon: MaxBLD inside the square just above the house; BLD in the agreed colour
- RR-0509 phone icon: the mark alone, no name inside (replaces RR-0507 and RR-0508)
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
- RR-0523 McApp card 2: no-plan page at the front door; delete by a second screen; no plan name; Q1 and Q3 to be mocked — "for q2 it belongs at the front door - why make them search first" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2710)
- RR-0524 McApp card 2: sign-in boxes on the sign-in page itself, no Back step
- RR-0525 McApp card 2: four new button actions, the Account binding and the Delete account page approved — "3 yes" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2718)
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
- RR-0541 McWeb card 7: existing Stripe prices; Daylight; page after purchase A; new parts approved — "Sorry, use the existing stripe prices.  All the mocks are approved. Daylight only.  Page after purchase A. New parts. Approved" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2791)
- RR-0542 Tracked Lots: empty size slot Not yet evaluated; Address not published; option names approved; largest option stands
- RR-0543 Tracked Lots list source C (stored result only); task-265 planned now
- RR-0544 answers on card 7, card 4, card 8, store on first open; larger cards — "1a 2 a - sotre on first open - just ensure this hasnt bee n built already Card 4 1a 2 yes 3 a Card 8 1A 2. a 3.b we also creating larger cards/tasks. This works better with out process so keep that in mind. 4a what are the major tasks remaining in McApp and McWeb? Let's me see the line-up per lane and the dependencies" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2809)
- RR-0545 the landing page is the MaxBLD Lot Intelligence artifact in Daylight
- RR-0546 McWeb card 9 with web account delete approved; card 8 form button approved; every web and app page is Daylight
- RR-0547 the form button on the web Account page approved; card 9 approved — "1. approved - form button on web Account page 2. approved 3. done." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2830)
- RR-0548 McWeb card 9 answers Q1 B Q2 B Q3 A
- RR-0163 Answer ONE-2
- RR-0549 McWeb card 9 five new parts approved
- RR-0550 generated 127 surface reports exempt from the output review
- RR-0551 cut McWeb card 8 lane now on card 7 unfolded branch
- RR-0552 task-475 also adds a review-table row for the step scorecard reports
- Card 8 wording on the plans pages approved: Go to Account; Cancel any time in Account > Manage plan.
- All of card 8's new Account-page wording approved
- RR-0555 store on first open: record-table choice A, task-265 creates the empty record table now
- RR-0586 extra report cost removed; five web page decisions — "Let's remove teh extra report cost - because we can't charge for that now.  1. build now - add the server later 2. yes 3. Leave it off 4. draw first 5. build it" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3025)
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
- RR-0786 icon approved; five counters; one dev pass; two GOs; the capture trap
- RR-0785 task-512 questions approved: two-tone wordmark, mock size, task-510 line, image script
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
- RR-0313 Search box says Enter a Toronto address (task-352 question 3) — "c. can't we put in the search box. Enter a Toronto address" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:1216)
- RR-0314 Outside-Toronto notice stays

## Milestone
m-3 Increment 1·D Detached house + shared report page [1]

### Description

Increments 1-2: detached house

### Problems
- Customer report returns nothing (page:null until MB-44) (~/Buildo-scratch/plan-gen/out/finalplan.json:1426) "Customer report returns nothing (page:null until MB-44)"
- All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design (~/Buildo-scratch/plan-gen/out/finalplan.json:1433) "All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design"
- Display-text registry empty, so the renderer throws (~/Buildo-scratch/plan-gen/out/finalplan.json:1441) "Display-text registry empty, so the renderer throws"
- Report declaration generated from the catalogue, not designed (design-fit) (~/Buildo-scratch/plan-gen/out/finalplan.json:1447) "Report declaration generated from the catalogue, not designed (design-fit)"
- CoA: no owner, no catalogue rows (~/Buildo-scratch/plan-gen/out/finalplan.json:1453) "CoA: no owner, no catalogue rows"

### Project objectives
- Objective: finish a completed project, a database that works and is ready (operator 2026-11-17) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:652) "our objective is to finish a completed project ie a database that works and is ready"
- The database exists to service the designed report, details and search page (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:635) "the database is created to service the existing report and details as clairfied in the McFrontend. This includes the search page"
- A task that serves neither a designed element nor a supporting function is most likely not relevant (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:635) "If the ultimate numbers are not servicing this... or a supporting function the task most likely is not relevant or feeds old code"
- Five principles, keep it simple, no scope creep (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:3) "standardization, observability, scalability, accuracy, understandability; keep it simple; no scope creep"
- One plan only (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:652) "we need one plan - we can only execute one plan"

### Increment objectives
- Increment 1 adds the detached house core numbers only; cases are the 25 golden cases (origin:.cursor/MCBYLAWS-QUEUE.md:87) "Detached house, core numbers only"
- Increment 2 adds the clause-required refinements only (origin:.cursor/MCBYLAWS-QUEUE.md:88) "Detached house, clause-required refinements only"
- What the customer sees: Option 1 pitched roof and Option 2 flat roof (~/Buildo-scratch/lanes-20261117/req-elements/elements-by-inc.json:3) "Detached house (Option 1 pitched roof, Option 2 flat roof)"
- The shared slice pieces are built once with this first slice (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:11) "the route (MB-44 W), the headline table (MB-38), the text registry, the cost capture, the CoA mechanism, the check"

### Deliverable
- Done means the scenario works for a customer on a real lot on the real page (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:11) "An increment is done only when, on a real lot on the real page"
- The nine parts: engine rows, storage as ruled, page section and binding, display text, public route, cost line, CoA per option, search hand-off, measured check (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:11) "(1) engine rows right (answer key); (2) stored as ruled"
- Measured population: the designed element is populated, counted on the admin/tester page (~/Buildo-scratch/lanes-20261117/replan/SCENARIO-SLICES.md:44) "P12 Measured population"
- Measurable check: 1.6: Measured check C-1 = the existing L3b design-fit check: every stored headline field is a value or a  (~/Buildo-scratch/plan-gen/out/finalplan.json:1363) "Measured check C-1 = the existing L3b design-fit check: every stored headline field is a value or a "
- Problem closed at the end of this group: Customer report returns nothing (page:null until MB-44) (~/Buildo-scratch/plan-gen/out/finalplan.json:1426) "Customer report returns nothing (page:null until MB-44)"
- Problem closed at the end of this group: All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design (~/Buildo-scratch/plan-gen/out/finalplan.json:1433) "All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design"
- Problem closed at the end of this group: Display-text registry empty, so the renderer throws (~/Buildo-scratch/plan-gen/out/finalplan.json:1441) "Display-text registry empty, so the renderer throws"
- Problem closed at the end of this group: Report declaration generated from the catalogue, not designed (design-fit) (~/Buildo-scratch/plan-gen/out/finalplan.json:1447) "Report declaration generated from the catalogue, not designed (design-fit)"
- Problem closed at the end of this group: CoA: no owner, no catalogue rows (~/Buildo-scratch/plan-gen/out/finalplan.json:1453) "CoA: no owner, no catalogue rows"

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
- Spec 126 MaxBLD surface standard: origin:docs/specs/02-web-admin/126_maxbld_surface_standard.md (report bindings and display text rules)
- Spec 135 McFrontend decisions register: origin:docs/specs/02-web-admin/135_mcfrontend_decisions_register.md (FE rules for report elements)
- Spec 88 parcel cost model: origin:docs/specs/01-pipeline/88_parcel_cost_model.md (cost lines)
- Spec 89 parcel cost model tool (search): origin:docs/specs/02-web-admin/89_parcel_cost_model_tool.md (search parser rules)
- Spec 100 mobile parcel cost tool: origin:docs/specs/03-mobile/100_mobile_parcel_cost_tool.md (mobile payload tiers)
- McFrontend phase1 open-questions.md (report rulings): ~/Buildo-scratch/mcfrontend/phase1/open-questions.md (dated report rulings)
- REPORT-LAYOUT-BRIEF-v4.md (superseded where CHANGES.md differs): ~/Buildo-scratch/mcfrontend/fields/REPORT-LAYOUT-BRIEF-v4.md (B-sections per element)
- MF-83 plan (Daylight colour ruling D-1): ~/Buildo-scratch/mcfrontend/MF-83/plan.md (colour entry and condition at line 219)
- req-rulings/CHANGES.md (report element rulings after the brief): ~/Buildo-scratch/lanes-20261117/req-rulings/CHANGES.md (later rulings win over the brief)
- elements-by-inc.json (per-scenario report element list): ~/Buildo-scratch/lanes-20261117/req-elements/elements-by-inc.json (what the customer must see)
- LOT-VIEWS-RULE.md: ~/Buildo-scratch/mcfrontend/report-themes/LOT-VIEWS-RULE.md (lot view drawing rule)
- Report Theme B · Daylight model (latest drawn mock; local report-themes/pub/B.html): https://claude.ai/artifact/LRAd9sbNHxyoDWhBcyZpyJ (latest drawn report; the current report = this mock + later rulings, base confirmed by the operator 2026-11-18)
- Daylight B Report Colours: https://claude.ai/artifact/N91HBpVkcX24DRcCMNVX4p (report colour keys)
- Fixed Image Candidates: https://claude.ai/artifact/RyQ7nMKmMXtdkzerixu8gQ (fixed option pictures)
- inc-plan/1-2 (review, sitting, push contents): ~/Buildo-scratch/lanes-20261117/inc-plan/1-2/SITTING.md (the increment plan reviewed under the protocol)
- mcbylaws inc2 open-questions: ~/Buildo-scratch/mcbylaws/inc2/open-questions.md (increment 2 decisions)

### Rulings
- Increment order is 7 semi, 8 sixplex, 9 merged measure, 10 McProof (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:342) "7 is semit detached 8 is sixplex and 9 merger and 10 is McProof"
- Launch means users on the live customer report, not tester preview (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:568) "LAUNCH = users on the live report"
- McStorage ST-1..ST-8 approved as ruled (headline record per lot and option; detail on demand) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:5) "ST- all y"
- Colour ruling D-1 (2026-11-14): the built report must look like the Daylight B mock; this is a colour ruling, not a whole-layout approval (~/Buildo-scratch/mcfrontend/MF-83/plan.md:219) "the built report must look like the Daylight B mock"
- Earlier approval: dark mock v21 (2026-11-10); superseded for colour, summary, gallery, lot views and See details sheets by the later theme and rulings (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:866) "2026-11-10 mock v21: APPROVED (operator, verbatim)"
- Theme ruled: Daylight B (light) with the summary at the top (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1094) "RULING: report theme = B Daylight model (with the options-at-a-glance summary)"
- Report base confirmed by the operator: the published Report Theme B · Daylight model + the later rulings (CHANGES.md); identity of the published page vs pub/B.html being checked (REPORT-DELTA) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:665) "I have the artifact Report Theme b - Daylight  model"
- Increment 2 adds the main-wall share caps only (2026-11-03, Q1 option a); street-side yard and front-yard averaging were already in (origin:.cursor/MCBYLAWS-QUEUE.md:88) "increment 2 adds the main-wall share caps (x.40.10(2)) only"
- Cost tile carries no confidence pill; size tile keeps its badge (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1088) "fine lose the pill but everything else stays that lien"
- Can you build bigger shows Not yet evaluated until MB-38/MB-44; no feeding of the legacy variance model (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1124) "numbers wait for MB-38/MB-44"
- Status word where no row is stored: Not yet estimated; never 0 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:592) "amend M-367 label to"
- FSI cap line stays in See details (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1145) "FSI cap line stays in See details"
- Open question 5 (ONE-SITTING.md): MB-44 order and the three dated notes W needs (RESOLVE R10, R11, R12), plus wiring What-we-checked into the route (gap Q (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:15) "MB-44 order and the three dated notes W needs (RESOLVE R10, R11, R12), plus wiring What-we-checked into the route (gap Q"
- Open question 12 (ONE-SITTING.md): Gap Q1 (1.4): fix the two search-parser defects (street direction guard, unit-token strip) before launch? (a) yes, with (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:22) "Gap Q1 (1.4): fix the two search-parser defects (street direction guard, unit-token strip) before launch? (a) yes, with"
- Open question 13 (ONE-SITTING.md): Gap Q3 (1.1): customer rule for lots under 50 m2 or over 5,000 m2: (a) show the not-evaluated state with one closed reas (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:23) "Gap Q3 (1.1): customer rule for lots under 50 m2 or over 5,000 m2: (a) show the not-evaluated state with one closed reas"
- Open question 17 (ONE-SITTING.md): Gap Q8 + Q11 (1.5, and the permits.storeys chain 7.7, 7.8, 7.9, 7.23): serve null for storeys 0 (key kept, Spec 100 Tier (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:27) "Gap Q8 + Q11 (1.5, and the permits.storeys chain 7.7, 7.8, 7.9, 7.23): serve null for storeys 0 (key kept, Spec 100 Tier"
- Open question 20 (ONE-SITTING.md): Q-COA and Q-COAN (CO.1, CO.2: on the critical path): (a) status-only CoA rows land in the increment 8 seed window and nu (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:35) "Q-COA and Q-COAN (CO.1, CO.2: on the critical path): (a) status-only CoA rows land in the increment 8 seed window and nu"

### Storage set-up
- McStorage policy v2: a lot's numbers (main page and See details) are computed on first open from the search page (behind the 35 s loading screen), on track, or on owner input; stored with the stamp (Layer 2 table_version, evaluator_version, settings sha); a stale record is never served and is recomputed; no record for unopened lots; no all-lot fill (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:704; ~/Buildo-scratch/lanes-20261117/storage-policy/McSTORAGE-POLICY-v2.md) "undefined"
- Loading screen: starts at the search pick, waits for the numbers up to 35,000 ms (LOAD.1 to LOAD.3); skipped for a re-opened lot (its record is read); no screen for owner input or the Tracked Lots list (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:696; ~/Buildo-scratch/mcfrontend/MF-62/plan.md:44) "undefined"
- Page parts shared by all scenarios (header, summary, About this lot, lot-size box, See details rows) are in the same record (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:700) "undefined"
- ST-5 AMENDED 2026-11-18 (store on first open; prior text kept, superseded where it conflicts) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:126) "undefined"
- ST-6 AMENDED (one list, record columns of an opened lot) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:153) "undefined"
- ST-3 AMENDED (Layer 3 sizing line and room check for the opened-lot store) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:75) "undefined"

### Register rulings of this group (operator words)
- RR-0012 2026-11-15: Increment order is 7 semi, 8 sixplex, 9 merged measure, 10 McProof (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:342) "7 is semit detached 8 is sixplex and 9 merger and 10 is McProof"
- RR-0014 undated: McStorage ST-1..ST-8 approved as ruled (headline record per lot and option; detail on demand) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:5) "ST- all y"
- RR-0028 undated: Cost tile carries no confidence pill; size tile keeps its badge (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1088) "fine lose the pill but everything else stays that lien"
- RR-0044 2026-11-18: Search pages come first in the plan, before increment 1 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:673) "the search pages should be even before the increment 1"
- RR-0137 2026-11-18: For increments 1b-10: all tasks present to fulfil each increment's objectives and deliverables (rulings most relevant, McStorage policy, compliance, project objectives; ensure relevancy); tasks optimised holistically, then within each increment, updated in the plan (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:729) "ensure all tasks are present to fufill the increments objectives and deliverables"
- RR-0143 2026-11-18: Concept photo lot-size bands: six bands, under 1000 sq ft, 1000-2000, 2000-3000, 3000-4000, 4000-5000, 5000+ (operator answer IMG-1 b; replaces the three-band rule) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "IMG-1 b, note: "Under 1000 sq ft 1000-2000,2000-3000,3000-4000, 4000-5000, 5000+""
- RR-0144 2026-11-18: Stored lot records are purged after 90 days unopened (operator answer PRG-1 a); tracked lots are never purged while tracked (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "PRG-1 a (purge after 90 days unopened)"
- RR-0145 2026-11-18: Tracked lots are refreshed in the background when the stamp moves (operator answer TRK-1 a) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "TRK-1 a (background refresh of tracked lots when the stamp moves)"
- RR-0154 2026-11-18: When a task completes the next ready task starts at once; a task blocked on an operator question goes to the answer page and work moves to the next unblocked task; nothing waits idle. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:754) "it should pull the next task as something completes or move to the next task if a question remains"
- RR-0165 2026-11-18: MB-44: T now, per-increment checks now, W built after J9 in increment 8, with the three dated notes (RESOLVE R10, R11, R12), as recommended (ONE-5 y) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "ONE-5 "y""
- RR-0167 2026-11-18: Lots under 50 m2 or over 5,000 m2 show the "Not yet evaluated" state with one closed reason and no number (1.1) (ONE-13 a) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "ONE-13 a"
- RR-0174 2026-11-18: Loading screen: the animation always runs its full set length (report_check_min_ms = 35,000 ms, default and maximum); the button to open the report shows when the lot's numbers are ready, at any time after the animation completes. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:779) "the animation still needs to be complete.. the button shows when its ready - anytime after the animation completes"
- RR-0176 2026-11-18: Loading screen: the animation keeps its own length (23 s today, may change later) and always runs to completion; the button to open the report shows only when the report AND See details are loaded, however long that takes (no 35 s cap); the 35,000 ms setting change (LOAD.3) is not needed now. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:785) "yes that is correct"
- RR-0178 2026-11-18: MB-44: T now, per-increment checks now, and the customer read module W (1.3) built NOW in Increment 1 (not after J9 in increment 8), because McStorage policy v2 computes at the search pick (MD:704). (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:789) "1. it has to happen now - read the objectives"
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
- RR-0215 2026-11-19: Images round 4: sets A and D only; every option and the corner/through lot variants; basement seen through the land; one rotation, one plane thickness, one palette across sets and options. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:857) "Set A and Set D were the best overall"
- RR-0217 2026-11-19: Concept photo gallery: three concept photos per scenario, each a different idea; options 1 and 2 add the 1,500 / 3,000 / 5,000 sq ft sizes. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:861) "we need three each"
- RR-0219 2026-11-19: Backlog-home plan v8 is authorized (PLAN LOCKED): loader + three gates + Backlog's browser; D1-D5, D7-D10 as recommended; every relevant spec note lands; every imported task carries all available information; the 1·A tasks are updated or removed against the plan through the panel. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:871) "approved. ensure that all the relevant specs are updated and all the increment tasks with all the new information that can be given to the tasks"

### Compliance codes in use
- PAN: Panel lenses on every plan item: compliance, grounding, reality, options, regression, integration, surrounding work, then final check (~/Buildo-scratch/panel-tools/PROTOCOL.md:9)
- FIVE: Five principles: standardization, observability, scalability, accuracy, understandability; keep it simple; no scope creep (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:3)
- SC: Simplicity guard: a task is added only if it fills one of the nine slice parts or one supporting function, with a source (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:25)
- STAT: One status line per row, replaced in the same commit as the work (Spec 137 rules 1 and 3) (origin:docs/specs/00-architecture/137_mcqueue.md:45)
- BLD: Build on the tip: red tests first, then code, through the real hooks (MCINC-4) (origin:docs/specs/00-architecture/08_agents.md:490)
- HS: Hooks plus the full suite on the current origin tip before anything is called ready (MCINC-4) (origin:docs/specs/00-architecture/08_agents.md:490)
- DN: A ruling enters its row as a verbatim dated note, prior text kept (M-246; Spec 137 rule 10) (origin:docs/specs/00-architecture/137_mcqueue.md:109)
- FIT: Design-fit gate: every stored or built value maps to a designed McFrontend element or a named supporting function; every designed number bound, served, populated (~/Buildo-scratch/panel-tools/PROTOCOL.md:25)
- BYL: McBylaws process: by-law step conversion; queue row first; no code names a zone, scenario or regulation id (M-61) (origin:.cursor/MCBYLAWS-QUEUE.md:100)
- STO: McStorage rulings ST-1..ST-8: headline record per (parcel, option); detail on demand; long form for bounded cohorts only (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:130)
- MCP: McProof: scope and answer key first, hand-derived from the by-law text; disputed items walked one at a time (Spec 08 11.8 MCINC-1) (origin:docs/specs/00-architecture/08_agents.md:486)
- DDV: Data-driven validation: test readings against permits, CoA and past research before asking the operator (operator 2026-10-31) (~/.claude/projects/-Users-brettpreston-macmini/memory/data-driven-bylaw-validation.md:3)
- AV3: McDonald's Airtight V3: the step standard (Spec 122/124/132 path); no exception paths; calcs as data, switches, tests first (origin:docs/specs/01-pipeline/124_step_standard_policy.md:250)
- RDG: Every reading we made ourselves carries a confidence and an evidence pointer (M-481) (origin:docs/specs/01-pipeline/69a_mcbylaw_register.md:624)
- ID: Claim every MF, FE, MB, migration, prereg round, D and M number in the ID ledger before use (MCINC-8) (origin:docs/specs/00-architecture/08_agents.md:496)
- REN: Relay check: a claim that nothing covers it is checked by a grep of the full record and the search is quoted (~/Buildo-scratch/panel-tools/PROTOCOL.md:48)

### Documents
- Requirements: backlog/docs/increments/doc-4 - Increment-1-requirements.md
- McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-4 - Increment-1-requirements.md#L34) and docs/reports/plan-import/raw/2026-11-19/elements-by-inc.json#1
- McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md#L109-L109 and docs/reports/plan-import/raw/2026-11-19/storage-by-group.json#1

## Document sections
Cap: 120 KB in total, 12 KB per block (document blocks below; an omitted block costs its notice against the total); a block that would pass the total is listed as omitted. Sections named in a link (#L<n>-<m> or a section title) are read; with none named, the first 12 KB.

### Requirements: backlog/docs/increments/doc-4 - Increment-1-requirements.md (not readable: ENOENT; read it at Requirements: backlog/docs/increments/doc-4 - Increment-1-requirements.md)

### McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-4 - Increment-1-requirements.md (not readable: ENOENT; read it at McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-4 - Increment-1-requirements.md)

### McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md (not readable: ENOENT; read it at McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md)

## Decisions naming this task
- RR-0359 Nothing is folded before the grounder has ruled (names RR-0359) — "That's ridiculous to fold before the grounder review - the focus is on getting it right" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:1687)
- RR-0498 McApp and McWeb: Account first version yes; nightly tests later; card for plans, success and cancel pages; 8 db test failures onto the loose-ends card; paid test user to its limit on the test database (names RR-0498) — "Obviously, users will need to save lots 3. y 4. yes later 5. y" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2593)
- RR-0503 card 313 front door: no-plan user reaches search and sees the notice (1 A); start-up screen differences accepted (3 A) (names RR-0503) — "maybe its faster just to rebuild from scratch clen 3. a" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2618)
- RR-0523 McApp card 2: no-plan page at the front door; delete by a second screen; no plan name; Q1 and Q3 to be mocked (names RR-0523) — "for q2 it belongs at the front door - why make them search first" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2710)
- RR-0525 McApp card 2: four new button actions, the Account binding and the Delete account page approved (names RR-0525) — "3 yes" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2718)
- RR-0541 McWeb card 7: existing Stripe prices; Daylight; page after purchase A; new parts approved (names RR-0541) — "Sorry, use the existing stripe prices.  All the mocks are approved. Daylight only.  Page after purchase A. New parts. Approved" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2791)
- RR-0544 answers on card 7, card 4, card 8, store on first open; larger cards (names RR-0544) — "1a 2 a - sotre on first open - just ensure this hasnt bee n built already Card 4 1a 2 yes 3 a Card 8 1A 2. a 3.b we also creating larger cards/tasks. This works better with out process so keep that in mind. 4a what are the major tasks remaining in McApp and McWeb? Let's me see the line-up per lane and the dependencies" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2809)
- RR-0547 the form button on the web Account page approved; card 9 approved (names RR-0547) — "1. approved - form button on web Account page 2. approved 3. done." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2830)
- RR-0586 extra report cost removed; five web page decisions (names RR-0586) — "Let's remove teh extra report cost - because we can't charge for that now.  1. build now - add the server later 2. yes 3. Leave it off 4. draw first 5. build it" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3025)
- RR-0313 Search box says Enter a Toronto address (task-352 question 3) (names RR-0313) — "c. can't we put in the search box. Enter a Toronto address" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:1216)

## Prior reviews and lane reports
### task-523 (this task)
- docs/reports/reviews/task-523/FINDINGS-PLAN.md
- docs/reports/reviews/task-523/FOLD-CHECK.md
- docs/reports/reviews/task-523/GROUNDER-PLAN.md
- docs/reports/reviews/task-523/TRIAGE-PLAN.md
- docs/reports/reviews/task-523/seat-integration-1.md
- docs/reports/reviews/task-523/seat-reality-check-1.md
- docs/reports/reviews/task-523/seat-regression-1.md

## Dependencies
- (none)
