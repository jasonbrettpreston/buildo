# Review context for task-474 (no plan id) written 2026-12-01 by backlog-brief.mjs (round 8)

## Task
task-474 McWeb card 9: MaxBLD web in Daylight: the landing matches the approved Lot Intelligence artifact, the built dark pages move to their approved Daylight designs, and web account delete
status: RUNNING · milestone: m-2 · assignee: @lane-BL-MCWEB474 · labels: McWeb

## Description
Opened by the operator's rulings RR-0545, RR-0546 and RR-0547 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md, grep '^## RR-0545', '^## RR-0546'; verbatim "ensure that we are using the MaxBLD Lot Intelligence aritfact in teh Daylight mode - this is the key approved landing page"; "1 yes and add teh account delete 2. approved 3. when the push completed. All web is done in Daylight.  Every web or app page is in Dayligtht - no confusion"). McWeb card 9, one larger card (RR-0544: larger cards work better with the process).
What it brings: (1) the landing page on maxbld.ca matches the approved "MaxBLD Lot Intelligence" artifact in Daylight (source ~/Buildo-scratch/mcfrontend/landing-v11), checked frame by frame against the built page (MF-76 names landing v9; every difference found is listed and built, not only the colour); (2) the built web pages that draw dark today move to their approved Daylight designs (Small Pages v8, RR-0533): Help, Terms, Privacy, and, where the check finds them dark, the sign-in family (log in, create account, set and reset password, accept terms), the refused and not-found pages and the web search page; (3) web account delete on the web Account page (ruled out of card 8 by RR-0544 Q3 b and placed here by RR-0546), with Keep my account for a person inside the 30 days, per Spec 96 section 10 and the approved delete-account frame.
Measured 2026-11-28 on wf2/board: src/components/surfaces/web/StaticBinding.tsx:78 and SearchBinding.tsx:68 paint bg-zinc-950; src/app/(maxbld)/parcel-tool/layout.tsx:15-16 forces the dark scheme. Card 7 (task-466) builds the Daylight look value of the static page binding; this card is cut after cards 7 and 8 fold. No dark look is planned, kept as a fallback or offered as an option.
Files: scripts/analysis/bylaw-validation/coa-expected/prereg-MF-100-1.json, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-100-2.json, docs/reports/panels/MF-100.json, .cursor/MCFRONTEND-QUEUE.md, src/app/(maxbld)/parcel-tool/, src/components/surfaces/web/StaticBinding.tsx, src/components/surfaces/web/SearchBinding.tsx, src/components/surfaces/web/footerNode.ts, src/components/auth/LoginForm.tsx, src/app/globals.css, scripts/surfaces/_schema/static-page.json, scripts/surfaces/_schema/static-page.schema.json, scripts/surfaces/_schema/bindings.json, scripts/surfaces/_schema/converted-surfaces.json, scripts/surfaces/_schema/census/web-product.json, scripts/surfaces/_schema/census/contracts.json, scripts/surfaces/_schema/surface-rule-map.json, scripts/surfaces/parcel_product/F06/surfaces/, scripts/surfaces/platform_shared/F16/surfaces/, src/lib/surfaces/maxbld-landing.ts, src/lib/surfaces/maxbld-static.ts, src/lib/surfaces/maxbld-account.ts, src/lib/supabase/maxbld-actions.ts, src/lib/auth/account-deletion.ts, src/lib/auth/host-policy.ts, src/app/api/user-profile/delete/route.ts, src/app/api/user-profile/reactivate/route.ts, src/app/api/parcels/entitlement/route.ts, scripts/steps/_schema/src-sql-ledger.json, src/tests/surfaces/, src/tests/fixtures/surfaces/, src/tests/maxbld-web-pages.logic.test.ts, src/tests/LoginForm.ui.test.tsx, src/tests/maxbld-auth.logic.test.ts, src/tests/host-policy.logic.test.ts, src/tests/account-deletion.infra.test.ts, src/tests/user-profile-delete-stripe.infra.test.ts, src/tests/reactivate-stripe.infra.test.ts, src/tests/user-profiles.infra.test.ts, src/tests/parcels-entitlement.infra.test.ts, tests/e2e/scenarios.json, docs/specs/00-architecture/117_maxbld_brand.md, docs/specs/02-web-admin/126_maxbld_surface_standard.md, docs/specs/02-web-admin/128_surface_standard_policy.md, docs/specs/02-web-admin/135_mcfrontend_decisions_register.md, docs/specs/02-web-admin/136_mcfrontend_handbook.md, docs/specs/03-mobile/95_mobile_user_profiles.md, docs/specs/03-mobile/96_mobile_subscription.md, docs/specs/00-architecture/00_system_map.md, docs/reports/generated/127-surface-registry.md, docs/reports/generated/127-surface-review-queue.md, docs/reports/generated/rule-lists-by-kind.md, src/components/surfaces/web/staticIcons.tsx, src/tests/non-null-assertion-comment.logic.test.ts, scripts/surfaces/platform_shared/F15/contracts/contract_user_profile_delete.descriptor.json, scripts/surfaces/platform_shared/F15/contracts/contract_user_profile_reactivate.descriptor.json, scripts/surfaces/platform_shared/F14/surfaces/shell_app_root.descriptor.json, scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json, scripts/surfaces/parcel_product/F01/surfaces/mobile_parcel_account.descriptor.json, scripts/surfaces/_schema/census/mobile-product.json, src/tests/maxbld-account-actions.infra.test.ts, src/tests/maxbld-account.security.test.ts, src/tests/property/account-deletion-window.property.test.ts, src/app/(maxbld)/parcel-tool/icon.svg, mobile/tailwind.config.js, src/lib/surfaces/web/theme.generated.json, mobile/__tests__/fixtures/surfaces/mobile_parcel_account.goldens.json, mobile/__tests__/accountScreens.golden.test.ts, mobile/__tests__/reportScreens.golden.test.ts, scripts/surfaces/platform_shared/F14/surfaces/binding_web_static.descriptor.json, src/lib/surfaces/maxbld-subscribe.ts, src/tests/subscribe.security.test.ts, src/tests/choose-plan-action.infra.test.ts, src/lib/auth/maxbld-after-sign-in.ts, src/lib/auth/require-parcel-tool-page.ts, src/tests/parcel-checkout-actions.infra.test.ts, src/app/auth/callback/route.ts, src/tests/parcel-checkout.infra.test.ts, scripts/surfaces/report-page-capture.ts, src/components/surfaces/web/LandingSampleAnimation.tsx, src/components/surfaces/web/landing-sample.css, src/components/surfaces/web/sampleScene.ts

## Acceptance criteria
- #1 The landing on maxbld.ca matches the Lot Intelligence artifact in Daylight, every frame checked and every difference built or ruled
- #2 No MaxBLD web page draws dark: Help, Terms, Privacy, the sign-in family, refused, not-found and the web search page are in their approved Daylight designs
- #3 A signed-in person can ask for account deletion on the web Account page and can keep the account inside the 30 days, per Spec 96 section 10
- #4 Existing behaviour of each restyled page is unchanged (same words, same links, same states); goldens re-stamped and reviewed

## Implementation Plan
Operator answers (RR-0548, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md, verbatim "Q1b Q2B Q3A"): Q1 B (the animated sample is built once as the shared part in the loading-animation card; this card ships the Daylight frame with one hand-off and names the difference), Q2 B (also build Show, the hint line and the busy label on the sign-in pages), Q3 A (the Account scheduled for deletion page). Parts N1 to N5 approved by RR-0549 (same file, verbatim "1-5 the with examples are much better. They are all approved"; shown on ~/Buildo-scratch/lanes-20261128/mcweb-474/see-it/card9-parts.html). The keep-failed sentence is a draft shown to the operator before the push.

ROUND 1 FOLD (plan grounder Cairn-Ground-P474, board head e3c193391; card 7 re-read at d51a29508, card 8 at 054f6dc85, B5 part 1). RR-0549 is the fe.31 and fe.46 approving sentence for N1 to N5: all five are built here and none waits for a further sentence. RR-0548 Q2 B means Show on every password box plus the two hint lines "At least 6 characters." and "Must match the new password."; the busy label already exists in all four modes and is only restyled; the terms checkbox, Continue with Apple, Resend and the other frame states stay out (Q2 B: "the rest go to a named later card"). RR-0548 Q3 A means the public page "Account scheduled for deletion" at /account/deleted. Acceptance 4 is read as: targets, states and outcomes of each restyled page are unchanged; the words and links the approved frame draws (RR-0541 "All the mocks are approved", RR-0533: the v8 mock is the design, never a cut-down) and the three Q2 B additions are intended and listed in section 3. The keep-failed sentence stays a draft shown before the push (RR-0549 read-as, MD:2842).

PLAN-474-v1 (planner Cairn-Plan-474, 2026-11-28). Card task-474, McWeb card 9, "MaxBLD web in Daylight". Planned read-only on /Users/brettpreston_macmini/Buildo-wt-board, branch wf2/board, tip 1efbdd0fe. Nothing written; no test, hook, generator or model call run; no env file opened.

Six things the brief did not expect:
- **The built landing is v9, and v9 is the dark version.** v10 and v11 are the Daylight ones. The gap is colour, structure and the sample demo (F1, section 3).
- **The v11 animated sample has no product part in the repo**, on web or phone. It is the one large landing difference this card cannot close with existing parts (Q1).
- **The sign-in family is not drawn by a binding.** It is hand-written JSX with zinc classes in the shared `LoginForm` and `TermsAcceptClient`. It has no goldens and takes no `look` key.
- **MF-92 restyled the phone search pages only.** The web search binding is still zinc (F6).
- **The shared footer already has a `copyright` role, and "© MaxBLD" is already a content string.** The plain pages just do not use it (F9).
- **Delete and keep already accept the web's cookie session.** They are only unreachable on maxbld.ca, because the host table has no row for them (F10).

#### 1. RULES QUOTED
MD = ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md. Q = .cursor/MCFRONTEND-QUEUE.md. HB = docs/specs/02-web-admin/136_mcfrontend_handbook.md. OQ = ~/Buildo-scratch/mcfrontend/phase1/open-questions.md. SP = ~/Buildo-scratch/mcfrontend/small-pages-v8/.

- RR-0545, MD:2819, verbatim: "Regarding the McWeb line-up ensure that we are using the MaxBLD Lot Intelligence aritfact in teh Daylight mode - this is the key approved landing page".
- RR-0546, MD:2824, verbatim: "1 yes and add teh account delete 2. approved 3. when the push completed. All web is done in Daylight.  Every web or app page is in Dayligtht - no confusion".
- RR-0547, MD:2830: "2. approved" (card 9 with web account delete).
- RR-0544, MD:2809: "Card 8 1A 2. a 3.b we also creating larger cards/tasks. This works better with out process so keep that in mind."
- RR-0533, MD:2752: "What happened to the old arifact with the saved lots - this new version is missing most of the key items". The v8 mock is the starting design.
- RR-0541, MD:2791: "All the mocks are approved. Daylight only."
- R-D1, OQ:1098-1100, verbatim: "Just looking at the small pages - love it! Let's go with modern. ... Let's go with modern on the landing page as well. We need to adjust the demo and than the sample report. They need to work together." Reading at OQ:1100: Daylight is the standard, "small pages (v8), landing (v10+)".
- R-D3, OQ:1102: the report must not "arrive twice"; one hand-off.
- R-D4, OQ:1103: Basic $9.99 for 10 reports, Pro $14.99 for 25, extra reports $0.99.
- Landing v8 feedback, OQ:1039, verbatim: "Sub title cost MaxBLD (should be branded) .... renovations for that specific lot (we want to emphasize that."
- Landing v9 rulings, OQ:1043: "Wow this looks great! 1. y 2. add not legal advice as well. 3. keep it 4. I think we need subscription boxes ...".
- MF-46 round, ~/Buildo-scratch/mcfrontend/MF-46/DECISIONS.md "Operator round (2026-11-11 ~15:45)": "1 y 2 y 3 ? 4y 5 y 6 y 7 y - buildo doesnt exist - focus on MaxBLD 8. y".
  - Decision 4 (a): the demo is the app's own processing screen; "the animated lot picture: no product part exists; one shared part later, as a new row"; step 1's search pill and step 3's alert card wait.
  - Decision 8 approves D-6 (a): Help & Support is a mailto.
- RR-0534, MD:2756: "on the landing page we have a different icon that is better - let's use this icon".
- RR-0523 Q4 A, MD:2710-2711: delete is "a second screen with two buttons, 30-day kind".
- Card note 2026-11-26, quoted in card 8's plan: the web Account pages "are to use the same words" as the phone.
- Spec 96 section 10, docs/specs/03-mobile/96_mobile_subscription.md:274-275: a pending-deletion person "must not be shown any app content"; "it is not signed out (a forced sign-out would loop on the next sign-in)".
- Spec 13 section 3.2, docs/specs/00-architecture/13_authentication.md:35, with src/lib/auth/get-user.ts:186-193: an account mutation uses the revocation-checked verifier.
- Handbook section 2, read whole (HB:32-206):
  - fe.05 HB:46; fe.07 HB:52 ("mobile, web, admin and PDF render the same declaration"); fe.18 HB:85; fe.33 HB:130; fe.36 HB:139; fe.37 HB:142; fe.54 HB:193; fe.56 HB:199; fe.57 HB:202.
  - fe.31 HB:124: "library imports only".
  - fe.46 HB:169: "a new library, a new component kind or a new binding outside §11b.5 is an operator ruling before it is built".
  - fe.48 HB:175: "Anything in a Stitch export with no source ... is left out".
  - fe.50 HB:181: "Auth and checkout are existing or hosted, not converted."
  - fe.59, on wf2/mcweb466 only, HB:208: "the page key look closed to daylight ... a page with no look draws as before".
- Spec 126 §0b item 1, docs/specs/02-web-admin/126_maxbld_surface_standard.md:72: "Wider scope than the row is a new row, not a longer brief".
- Spec 117 :165-171: Inter is the type of a brand-primary web surface (maxbld.ca).
- MF-91, Q:719: "this is a shared component" (the footer).
- RR-0548, MD:2837, read as: Q1 B (the animated sample is built once in the loading-animation card), Q2 B ("the sign-in pieces that need no new server behaviour (Show on passwords, the hint line, the busy label); the rest go to a named later card"), Q3 A ("the mock's 'Account scheduled for deletion' page with 'Back to log in'"). RR-0549, MD:2842, read as: "the fe.31 / fe.46 approving sentence for parts N1 to N5".
- Q:352 (.cursor/MCFRONTEND-QUEUE.md:352, operator-accepted 2026-11-14): the MF-47 checkout row is "split from the overage row"; parcel_tool_overage_enabled ships 0.
- Spec 117 :148, section 3.4: "Do not introduce a light-mode toggle for the brand-primary experience without a new spec"; RR-0546 is the later ruling that all web is Daylight. Spec 117 :160-171, section 4.1: the heading table is "proposed"; the approved parts page (card9-parts.html:3 and :19) loads Inter 400, 600, 700 and 800 and draws the headline at 800.
- Next 15.5.15 compares a server action's Origin with its Host (node_modules/next/dist/server/app-render/action-handler.js:366-376). The auth cookie is `sameSite: 'lax'` (src/lib/supabase/server.ts:33, src/middleware.ts:119).
- reactivate/route.ts:83: "NOT clear cancel_at_period_end" (RULED 2026-07-14, review_followups D3): a person who keeps the account inside the paid period keeps access to its end.

#### 2. FACTS FOUND
- **F1. v9, v10, v11.** All three are titled "MaxBLD Lot Intelligence".
  - v9 (~/Buildo-scratch/mcfrontend/landing-v9/index.html, 11 Nov 16:09) is dark: `color-scheme:dark` at :56. Approved by "Wow this looks great!" (OQ:1043). MF-76 built it (Q:516; code landed aad56b804, 4501903ea).
  - v10 (11 Nov 19:43) is the first Daylight one (src.html:69-81), with the Daylight scene demo and a "View report" sheet. It follows R-D1 the same evening.
  - v11 (src.html 12 Nov 09:15, index.html 09:19) differs from v10 as below (diff of the two src.html and wire.js files):
    - R-D3: one hand-off. The cover the demo folds is the top of the sample report; the report continues in the same frame; no "View report"; a "Scroll the sample" pill.
    - R-D4: prices and allowances (trial 10, Basic 10, Pro 25, `extraPrice` $0.99) and the extra-report lines.
    - The sample is the real golden lot A0175 under the made-up address (ruling "W-1 a", cited in src.html).
    - The scenario count is counted from the option list.
    - Favicons from the house mark.
    - Review fixes over two rounds (shots -r1, -r2, -final).
  - No ruling names "v11" by number. Its approvals are R-D1 ("landing (v10+)"), R-D3, R-D4 and RR-0545, whose pasted headings match v10 and v11.
  - **The frame check is against landing-v11.**
- **F2. The forced dark scheme.** src/app/(maxbld)/parcel-tool/layout.tsx:15-16 has `forceColorScheme="dark"` and `scheme="dark"`. It is pinned by src/tests/maxbld-web-pages.logic.test.ts:202-206.
- **F3. The dark class tables.** `WEB_STATIC_LAYOUT` (src/components/surfaces/web/StaticBinding.tsx:77-128, `bg-zinc-950` at :78) and `WEB_SEARCH_LAYOUT` (SearchBinding.tsx:67-114, `bg-zinc-950` at :68).
- **F4. Card 7 as built so far** (wf2/mcweb466, commit 4a6d8cd90):
  - `WEB_DAYLIGHT_LAYOUT` has every key of the dark table, built from report-* tokens.
  - A module-level `let L` is swapped inside `staticWebTree` by `page.look === 'daylight'`.
  - The schema has `look` as an enum of `daylight` only.
  - Prose roles `link` and `mark`, prose `value`, the plans `action`; register row FE-59.
  - Its Daylight `boxes` key is `md:grid-cols-2` where the dark table has `md:grid-cols-4`. Both approved designs draw four boxes across on a wide screen: landing-v11/src.html:314 (`repeat(4,...)`, two at 1080 px and under at :348, one at 640 px and under at :377) and Small Pages frame 6, plans.html:158 (four from 900 px). Card 7 built two across, a miss against frame 6, so the one `boxes` key becomes four across, two at the 1080 breakpoint and one on a phone, for the landing and the plans page alike.
  - Card 7's pages are on the branch (re-read at d51a29508): plans, success and cancel, and the landing price reads (`maxbld-landing.ts` LANDING_READS `trial_length`, `price_basic`, `price_pro`, `pro_reports`; content `plans.trial.length` and `plans.trial.then`). Card 8 on wf2/mcweb468 (054f6dc85) has `web_account` (S-101, `look: daylight`), `maxbld-account.ts`, `(static)/account/page.tsx` and `actions.ts`, FE-60 and MAXBLD_POST_LOGIN `/account`.
- **F5. The Daylight tokens.** src/app/globals.css:88-123 holds the `--color-report-*` keys and `--shadow-report-card` in `@theme` (MF-83, Daylight B values). `ReportPage` and `ReportView` already use only these, so the landing sample is already light inside a dark page. Missing against v11's tokens (landing-v11/src.html:63-71):
  - `--band` #ebe5da: no token.
  - `--wm` #b45309: no token. The task-322 precedent maps it to report-amber-ink (docs/reports/reviews/task-322/context-2026-11-19.md:287, "OPERATOR item (token delta)").
  - `--sh-3`: no token.
- **F6. MF-92 (task-322, DONE) restyled the phone search pages only.** The web table is untouched; its token map (context-2026-11-19.md:270-290) is the pattern to reuse.
- **F7. Per page, as built on the board:**

| maxbld.ca path | Drawn by | Colours today | Approved frame |
|---|---|---|---|
| `/` | StaticBinding, page table `web_landing` (static, degraded); embeds ReportView and ReportPage | zinc table; report regions light | landing-v11 |
| `/help` | StaticBinding `web_help`, plus the HelpPrefill island | zinc table | SP help.html, frame 18 (web states 1, 3-6) |
| `/terms`, `/privacy` | StaticBinding `web_terms`, `web_privacy` | zinc table | SP terms-privacy.html, frame 19 |
| not found and refused under (static) | StaticBinding `web_maxbld_error` miss; refused/page.tsx calls notFound() | zinc table | no v8 frame |
| (static) error | StaticBinding `web_maxbld_error` error | zinc table | no v8 frame |
| `/login`, `/signup`, `/reset-password`, `/set-password` | MaxbldAuthClient into the shared `LoginForm` `renderMaxbld` (src/components/auth/LoginForm.tsx:200-290): hand-written JSX, Tailwind zinc and amber-500, no explicit background (the dark comes from the Mantine body) | zinc | SP login.html (2), create-account.html (3), reset-password.html (4) |
| `/terms-accept` | TermsAcceptClient.tsx: hand-written JSX, zinc | zinc | no frame of its own (frame 3 draws the box inline; D-2 b ruled a separate step) |
| `/parcel-tool` (search), parcel-tool/not-found.tsx, parcel-tool/error.tsx | SearchBinding (Mantine parts), `WEB_SEARCH_LAYOUT` | zinc table | SP search.html state 5, replaced where they differ by the task-465 mock (RR-0487) |
| `/parcel-tool/[parcelId]` | a stub: notFound() while `MAXBLD_WEB_LIVE` is false | draws nothing | the report, not this card |

- **F8. Goldens.** A golden is a props tree that carries the class strings (src/tests/surfaces/surface-goldens.ts:92). Web goldens on the board that this card moves: web_landing 2, web_help 1, web_terms 1, web_privacy 1, web_maxbld_error 2, mobile_parcel_search `.web.json` 12. That is 19. The sign-in family has none (web_login is not converted, fe.50).
- **F9. The footer.** footerNode.ts:10 has roles link, legal, line, copyright. "© MaxBLD" is in mobile_parcel_search.content.json:2. The F06 page tables use link and legal only.
- **F10. Delete and keep today.**
  - POST /api/user-profile/delete (src/app/api/user-profile/delete/route.ts:22-183) and /reactivate (reactivate/route.ts:26-end) hold their logic inline.
  - Both authenticate with `getUserIdFromSession`, which is `getVerifiedUid`: a bearer token if the header is present, else the Supabase cookie; revocation-checked (get-user.ts:150-196, :214).
  - Neither has an Origin or CSRF check.
  - Neither path is in `MAXBLD_ROUTES` (src/lib/auth/host-policy.ts:39-59), so on maxbld.ca both are an empty 404 (src/middleware.ts:44-63).
  - The 30 days is typed in four TypeScript files and the sweep: `DELETION_WINDOW_DAYS = 30` (src/app/api/parcels/entitlement/route.ts:41), `daysElapsed >= 30` (reactivate/route.ts:63), `Math.ceil(30 - daysElapsed)` (src/app/api/subscribe/portal-session/route.ts:66 and src/app/api/user-profile/route.ts:90), and the sweep (migrations/233_pg_cron_maintenance_catalog.sql:47-48; hardened by 235).
  - Delete is idempotent (:59) and schedules the Stripe cancel at period end (:122-144).
  - The phone calls both (mobile/app/(app)/parcel-tool/delete-account.tsx; mobile/src/hooks/useKeepAccount.ts).
- **F11. The phone's words** (scripts/surfaces/parcel_product/F01/surfaces/):
  - mobile_parcel_account.content.json:14-19: "Delete account"; "This deletes your profile and Tracked Lots."; "Log back in within 30 days to keep it. After that it can't be undone."; "We couldn't delete your account. Try again."; "Keep my account".
  - mobile_parcel_opening.content.json:18-20: "Keep your account?"; "It's set to be deleted on {date}."; "Keep my account".
- **F12. Not in the repo.** No Inter font is loaded on the web (no next/font in src/app/layout.tsx or globals.css). No icon file under src/app. No house mark anywhere (search for house-mark, bpr-mark). "Finding the max build" is nowhere in src, mobile or scripts/surfaces: the approved loading animation is not built.
- **F13. Privacy already promises web delete.** web_privacy.content.json:38: "Delete your account from Account. It is removed after 30 days." This is true on the web only after this card.
- **F14. Queue rows.** MF-76 is DONE and names v9. MF-52's title holds delete; card 8 uses prereg-MF-52-2. The next free id is MF-100 (Q:5), and ~/Buildo-scratch/ids holds MF-95 to MF-99 only. No prereg or panel file for MF-100 exists.
- **F15. McTest.** The web step `delete_account` (tests/e2e/scenarios.json:371-375) waits on MF-52.
- **F16. Rule-list row.** The row `surface-contract-routes` (scripts/analysis/rule-lists.json:127-128) lists ten routes, none under user-profile. This card adds no API route (the web uses server actions), so the row does not move.

#### 3. THE FRAMES

#### Landing: landing-v11 against the built page
The built page table is `pages.web_landing` in scripts/surfaces/_schema/static-page.json; its words are in web_landing.content.json.

| Element or state | Artifact (v11) | Built today | This card |
|---|---|---|---|
| Page ground, type | paper #f4f1eb, Inter, warm ink | zinc-950, system font | Built: Daylight table; Inter at weights 400, 600, 700 and 800 (as the artifact and card9-parts.html:3 load it) through next/font/google, applied in the parcel-tool layout only (N2, approved by RR-0549) |
| Top bar | sticky, white, hairline; two-tone Max\|BLD; How it works, Pricing, Sign in; small amber Start free trial | same links, one-colour "MaxBLD", not sticky | Built: classes, sticky, two-tone wordmark with BLD in the new token `report-wordmark` #b45309, the artifact's own colour: every wordmark is 19 px or larger at weight 800, which is large text, where WCAG asks 3:1 and #b45309 gives 4.45:1 on paper and 4.01:1 on the band (the task-322 map to report-amber-ink was for the phone's small marks) |
| Lockup | house mark + "Lot Intelligence", 28 px bold ink | small uppercase amber text, no mark | Built: type and the house mark (N1, approved by RR-0549) |
| Headline | 64/68, weight 800, "possible!" in amber ink | same parts, smaller | Built: classes |
| Sub line | "MaxBLD" branded and "the specific lot you enter" in bold ink (ruled, OQ:1039) | one plain sentence | Built with the hero emphasis role (N3, RR-0549): the phrase in semibold ink (weight 600, src.html:127) and MaxBLD as the two-tone wordmark |
| Main button | amber, ink text, arrow, min-width 300 px, full width on a phone (src.html:128-129, :360) | amber button, no arrow | Built: classes; the arrow icon (N1) |
| Trial terms | "1 month free · 10 reports · Card required", then "Then $9.99 / month, CAD, plus HST. Cancel any time." | "{n} reports · Card required · Cancel any time"; no length, no price line | Built by card 7 (maxbld-landing.ts reads `trial_length`, `price_basic`, `price_pro`, `pro_reports`; content `plans.trial.length`, `plans.trial.then`); this card changes classes only, and a missing read leaves its part out as card 7 built it (fe.37) |
| Fine print | under a hairline | present | Built: classes |
| Sample frame | white card, radius 24, long shadow; bar "Sample report", status, Skip/Replay; amber progress line | a bordered scroll box; Skip is a link | Built: frame, bar label, status word from the shared loading view. Replay and the progress line go with the shared animated part of the loading-animation card (RR-0548 Q1 B) |
| Sample demo | animated scene (city, street, lot, by-law roll, each option built), the check wheel, the ready line | the shared loading state: the five citywide check lines, CSS paced | The loading-animation card builds it once for phone and web (RR-0548 Q1 B); the landing takes it there and stays different until then |
| Hand-off | the cover becomes the report top; the report continues in the same frame; no View report; "Scroll the sample" pill | the demo, then a View report link to a second region below | Built: one frame, one arrival. The landing's loading view is sent without the View report link; the demo leaves and the sample enters on the same CSS pacing; the sample region is in the page from the first byte and the pacing only reveals it, Skip stays (the shared view's own link) and reduced motion shows the report at once, so a paused or failed pacing never leaves the page without its sample. The pill goes with the shared animated part (Q1 B) |
| Sample report | real lot A0175 figures, made-up address; summary top with the house mark | synthetic web_landing.sample.json through ReportPage | Not here: task-16 (LS.7). The report's own look is the report's cards |
| Sample caption | "Sample report. Address and figures are illustrative." | same | Built: classes |
| "Know the lot before the showing." | heading and lede left; one white card right with three rows (label, quoted question, line) | three columns | Built: layout by classes; the quote marks go into the content strings (fe.18) |
| "Sized. Costed. Sourced." | a band; one sheet; heading cell; two large amber figures; five figures; number large, label small | a list of whole sentences | Built: the figure is drawn in two levels, the server value and the rest of its content template (no new role, no maths); band and sheet by classes |
| Steps heading and three steps | numbered 1, 2, 3; h3; one line each | titles and lines, no numbers | Built: numbers from list order (decorative); classes |
| Step 1 picture | a search pill showing the sample address | none | Built with N4 (RR-0549); the address is the sample's own |
| Step 2 picture and title | the first three options (picture, Option n, name, Max build); "The Building Possibilities Report™" with "Report™" in amber | a picture slot that is empty (no image signer); title without ™ | Built: ™ added to the content (R-D2); the rows from the sample view's own first three options with N4; the pictures wait for the image signer (they have no source yet, fe.48, HB:175) and no empty picture slot is drawn |
| Step 3 picture | an alert card: "New", "Can you build bigger? Now up to 3,122 sq ft", "Approved nearby" | none | Not built: the artifact itself marks 3,122 "ILLUSTRATION ONLY ... no engine source" (src.html:39-40), and MF-46 decision 4 (a) makes it wait for the alert work (MF-59) |
| Pricing heading and offer | "Try it on your next listing."; "**1 month free with 10 reports.** Then pick the plan that fits how many lots you run." | heading only | Built: the offer line, its two values read |
| Four plan boxes | white cards, four across; the trial box ringed in amber with a filled button | dark boxes | Built: classes; the one `boxes` key, four across (two at 1080 px, one on a phone), for the landing and the plans page alike, because both approved designs draw four (landing-v11/src.html:314, plans.html:158); no per-section key and no new part |
| Trial box | "1 month free", Card required, "10 reports", "Then Basic, $9.99 / month, CAD, plus HST. Cancel any time." | name, note, tick, link | Built with card 7's values |
| Trial box "Extra reports need a paid plan." | present | absent | Not built: the overage row is OUT (Q:352, operator-accepted 2026-11-14, MF-47 "split from the overage row"; parcel_tool_overage_enabled ships 0): the lines would promise a charge nothing makes |
| Basic and Pro boxes | price, "/ month", "CAD, plus HST", "Up to n reports a month" | name, Basic tick, link | Built by card 7 (`price_basic`, `price_pro`, the Pro tick); this card changes classes only |
| Extra reports $0.99 lines, both boxes and the foot | present | absent | Not built: overage row OUT, as above (Q:352) |
| Enterprise | "Call for a quote", "Contact us" to /contact | same words, link to /help#topic=enterprise | Kept: there is no /contact path; /help#topic=enterprise opens Help's Enterprise topic, whose mailto "Ask about the Enterprise plan" is web_help.content.json:9 |
| Foot | "... approves nearby. Unused reports don't carry over." | first sentence only | Built: the second sentence (no rollover is ruled, OQ:1104) |
| Tick marks | green checks | none | Built: N1 (the tick icon, report-ok) |
| Footer | a band; wordmark; Pricing, Terms, Privacy, Help & Support; legal; © MaxBLD | the shared footer: Terms of Service, Privacy Policy, Help & Support, legal | Built as landing page-row parts only: band, wordmark, a Pricing link, © from the static content. footerNode.ts, `FOOTER_TEXT_KEYS` and `FooterLayout` are unchanged: the footer is one shared component for the landing, search and report pages (MF-91, Q:719 "this is a shared component"), so its link words (Terms of Service, Privacy Policy, Help & Support) stay and the artifact's shorter words are a recorded difference; a test pins the search and report footers byte-identical |
| Favicon | the house mark | none | Built: N1, one committed icon.svg behind one public host row (Group C) |
| Reduced motion | no motion; the report shown at once | already so | Kept |
| Narrow screens (1080, 640, 360) | one column; the sample under the copy | md breakpoints | Built: classes |

#### The other pages
- **Help, frame 18** (help.html).
  - Built: Daylight; the page header (wordmark and Log in, the hero wordmark and nav roles); ©.
  - "Common questions" (four): not built. The answers are not written (SP/DECISIONS.md:48, "Help: answers not written"); fe.48 (HB:175) leaves out what has no source.
  - The contact form and its sent and failed states: not built. D-6 (a) ruled the contact a mailto, which is built.
  - The signed-in header (Lookup, Tracked Lots, Account): not built here. Lookup has no live page (MAXBLD_WEB_LIVE is false), Tracked Lots has no web page, and reading a session would make a public page dynamic (section 6: public pages read no session). Every visitor gets frame 18 state 4, the signed-out header with Log in; a signed-in visitor who presses Log in reaches the sign-in form (the /login page does not redirect), so there is no dead end. The header travels with the live-switch row and MF-51.
- **Terms and Privacy, frame 19.** Built: Daylight; the header; the "Contents" list as links to the page's own sections; "Back to contents" under each section (card 7's prose `link`); ©. The drafted legal text stays. Three new words from the mock: "Contents", "Back to contents", "Log in". They are intended under acceptance 4's reading (header paragraph): the approved frame draws them (RR-0541, RR-0533).
- **Not found, refused, error.** No v8 frame draws these pages; they keep their layout and take the one Daylight table, which is what "approved Daylight design" means for a page with no frame (RR-0546 "no confusion", RR-0541 "Daylight only"); no other change.
- **Log in, Create account, Reset and Set password (frames 2 to 4).** Built: Daylight classes in `renderMaxbld`; same words, links and states (acceptance 4). Q2 B (RR-0548) adds only the Show control on every password box, the hint "At least 6 characters." under the new password (create account and reset) and "Must match the new password." under the confirm box (reset). The busy label already exists in all four modes (web_login.content.json:12, 22, 32, 41) and is only restyled. Out: the terms checkbox (MF-46 D-2 b, DECISIONS-v1.md:10-11: terms are their own step), Continue with Apple (DECISIONS-v1.md:66: the iOS app's), Resend, "Confirm your email first.", "Email confirmed", "Link expired" and "Password saved", which need new server behaviour ("the rest go to a named later card", listed on the MF-100 row).
- **Accept terms.** No frame. Daylight classes; the same one box.
- **Web search and its not-found and error.** Token restyle by the task-322 map; the box, the list and the notices keep their structure (the task-465 design). The web top bar and Recent chips are not built: the lookup is off, RR-0180 defers the chips, and card 8 found an Account link moves shared phone files.
- **Delete account, frame 17** (drawn for the app, seven states; dated in part by RR-0523 Q4 A). The web page is the phone's two-button page in the phone's words, drawn by the static page binding in Daylight under the web header.
  - State 1 confirm: built. Title "Delete account"; the two sentences; "Delete account" (a form post); "Keep my account" (a link back to Account).
  - The typed DELETE box and the Now choice: not built (RR-0523 Q4 A).
  - States 2 and 3, the trial and plan-end lines: not built, as on the phone. "Your free trial ends now" is not what the server does: it cancels at period end.
  - State 4 "Account scheduled for deletion": built (RR-0548 Q3 A), see D3.
  - State 5 "Deleted now": not built (the 30-day kind only).
  - State 6 "Keep your account?": built on the Account page for a person inside the 30 days, with the date and Keep my account and Log out.
  - State 7 error: built, in the phone's words.
- **Account, frame 15, web.** Card 8's page gains the "Delete account" link (the mock's `/account/delete`) in every state but pending deletion.

#### 4. THE CHANGE, IN BUILD ORDER
One mechanism. End state: each binding has ONE class table, and it is Daylight; the layout is light; no dark class and no look switch is left in the code.

Reused, nothing rebuilt: `StaticBinding` and its page table; `SearchBinding`; `footerNode` (the copyright role); card 7's Daylight table, prose `link`, `mark` and `value`; card 8's `web_account`, its form-button `action`, `maxbldSignOutAction` and its account reads; `ReportView` and `ReportPage`; `AdminMantineProvider` (it already takes `scheme`); the report-* tokens; `formatDateDmyFixed`; the delete and keep logic.

**Queue row.** One new row, by Spec 126 §0b item 1. MF-76 is DONE for v9; MF-52 is card 8's; MF-92 was the phone half. The id is the queue's next free one, MF-100 (Q:5), claimed with `mkdir ~/Buildo-scratch/ids/MF-100` before the cut, because the Files line holds the number; if another card takes it first, the cut re-points the three paths and the Next free id line in one edit. The row also lists what RR-0548 Q2 B left to a named later card (section 9). Dated notes go on MF-76, MF-52, MF-86 and MF-92.

**Commit 0, alone:** the first prereg and the panel record.
**Commit 1, alone:** the second prereg, listing the new register row.
**Commit 2, alone:** the Spec 135 rows, ids claimed with mkdir at build (card 8's tip says Next free id FE-61). One row RULED by RR-0546: every MaxBLD web page draws from the one Daylight table, the page key `look` is retired, Lock src/tests/surfaces/web-daylight.logic.test.ts (it must resolve). One row RULED by RR-0549 (the sentence of fe.31 and fe.46, verbatim): N1 to N5, each list closed (the icon list, the hero emphasis role, the items role, the two acts), its lock the part's own test. FE-59 gets a dated note (look retired; its lock static-web-binding.ui.test.tsx stays and is rewritten) and FE-60 a dated note (the act list is six: delete_account and keep_account), prior text kept. The Next free id line moves in the same commit.

**Group A. The mechanism (colour only; no word and no structure moves).**
- layout.tsx: `forceColorScheme="light"` and `scheme="light"`. Mantine's own text and controls then default to dark-on-light, and every page under the layout follows. Every MaxBLD page is under this one layout (login, signup, reset-password, set-password, terms-accept, the (static) home, help, terms, privacy and error pages, the search page), so no second scheme flip exists. Inter (next/font/google, weights 400, 600, 700, 800) is applied here by a wrapper class, never in src/app/layout.tsx, which Buildo shares. The admin layout src/app/(maxbld)/admin/layout.tsx is untouched.
- StaticBinding.tsx: `WEB_STATIC_LAYOUT` takes card 7's Daylight values. `WEB_DAYLIGHT_LAYOUT`, the mutable `let L`, the try/finally swap and the `LOOKS` read are deleted; `L` is a const again. The `boxes` value is the four-across value, so the six web_plans goldens change by that one class string and nothing else. Card 8's throw "an act is drawn on a Daylight page only" (StaticBinding.tsx:468 on wf2/mcweb468) goes with the table: an act is drawn in a prose section only (FE-60). Step 0 of the lane: `git grep -n -E "look|WEB_DAYLIGHT_LAYOUT"` on the folded tip.
- **The `look` key is removed.** It goes from static-page.schema.json and from the page rows of cards 7 and 8.
  - Reason: a key with one legal value that every page must carry is a second way to be wrong. Once it is gone, a `look` of any value fails the schema, and there is no table to fall back to.
  - Card 7's and card 8's page trees do not change, because the look was never in the tree; their goldens stay byte-identical except the six web_plans `boxes` class strings, and that is asserted.
- SearchBinding.tsx: `WEB_SEARCH_LAYOUT` values to report-* tokens by the task-322 map. The one non-class colour is the Loader's `color: 'yellow'` (SearchBinding.tsx:155), legible on paper and kept; T3 renders the binding under the light provider.
- LoginForm.tsx (`renderMaxbld` only; the Buildo branch is untouched) and src/app/(maxbld)/parcel-tool/terms-accept/TermsAcceptClient.tsx: the class strings to report-* tokens. Q2 B (own commit, after the colour commit): the Show control, the two hint lines and their content keys under web_login (scripts/surfaces/platform_shared/F16/surfaces/web_login.content.json); the Show state and the hints live inside `renderMaxbld`.
- globals.css: the tokens v11 uses and the theme lacks, beside their twins: `report-band` #ebe5da, `report-wordmark` #b45309, `report-amber-hi` #fbbf24 (button hover), the deep card shadow and the small shadow (--sh-1). `--sage` is defined by the artifact and used by no row, so it is not added. No arbitrary hex and no amber-500 class (T2).
- The 19 goldens are regenerated by the repo builders, never by hand.

**Group B. The plain pages to their frames:** the header, Contents and Back to contents, ©. These are page-table rows and content keys only.

**Group C. The landing to v11**, per the section 3 table: page-table rows, content keys, the two-level figure, the one-frame hand-off, the footer parts. Card 7's reads (`trial_length`, `price_basic`, `price_pro`, `pro_reports`) are used as built and no value is added. Parts N1 to N5 are approved by RR-0549 and built here: N1 the closed icon list (house mark, arrow, tick, bell, search glass, chevron) in a new src/components/surfaces/web/staticIcons.tsx (inline svg by closed name; a raw svg in a page row stays refused) and the favicon, one committed src/app/(maxbld)/parcel-tool/icon.svg behind ONE public host row `/icon.svg` (exact, internal `/parcel-tool/icon.svg`) in host-policy.ts, pinned in host-policy.logic.test.ts, with the layout metadata linking `/icon.svg` (the matcher at src/middleware.ts:216-220 excludes only favicon.ico, so a Next-generated link to the internal path would be refused on maxbld.ca; a test resolves the emitted href through resolveHost and it does not touch Buildo); N2 Inter; N3 the hero emphasis role; N4 the items role for steps 1 and 2; N5 the two acts (Group D).

**Group D. Web delete.**
- D1, a pure move, its own commit. NEW src/lib/auth/account-deletion.ts with `requestAccountDeletion(uid)` and `keepAccount(uid)`: the two routes' bodies moved unchanged, returning closed outcomes. It also holds `DELETION_WINDOW_DAYS` and one pure `daysRemaining` predicate, read by the entitlement route (comparison unchanged), the keep check (`>= 30`, unchanged) and card 8's account module (maxbld-account.ts); `subscribe/portal-session/route.ts:66` and `user-profile/route.ts:90` keep their typed `30 - daysElapsed` as recorded exceptions (not edited; T9 pins all four operators). No client file may import the module (a test greps the import graph; the `server-only` package is not installed here). The moved bodies keep the routes' `logError('[user-profile/delete]', ...)` tags; the two actions log with `logError('[maxbld/delete-account]' or '[maxbld/keep-account]', err, { uid, stage })`, uid and stage only. The known-gap comment (delete/route.ts:146-173, with its ban and unban revisit note) moves unchanged, and so does reactivate's rule not to clear cancel_at_period_end (reactivate/route.ts:83). The two routes keep their auth and map each outcome to the same status and body as today, each handler keeping its overarching try/catch around the lib call and the outcome mapping, logging with logError. `no_profile` of delete is reachable only by a race (the route inserts the row first, delete/route.ts:37), and keep answers the same body because the one interpolated statement, `PROFILE_SELECT_SQL` (reactivate/route.ts:24, read inside the transaction at :168), stays in the route and the lib runs it through an `inTxn(client)` callback the route passes (the web action passes none). That is why CLOSED_INTERPOLATED_SET (scripts/analysis/src-sql-ledger.mjs:82, which lists reactivate/route.ts and is pinned at src/tests/src-sql-ledger.logic.test.ts:233-241) does not move and neither file is edited: editing the .mjs would add two rule lists (agents-s5-1to3, agents-s7-s11) to this card, each needing a plan lens output. The move turns these red and the same commit fixes them: scripts/steps/_schema/src-sql-ledger.json is regenerated for the other moved statements (the lane checks the ledger class of each); the `rows[0]!` at reactivate/route.ts:52 gets a documented comment or a guard so the pin at src/tests/non-null-assertion-comment.logic.test.ts:56 moves down by one and the new file holds none; the evidence lines that cite the routes by line move with them: the descriptors contract_user_profile_delete, contract_user_profile_reactivate, shell_app_root, contract_parcels_entitlement and mobile_parcel_account, and census/contracts.json and census/mobile-product.json. The claude-only PII glob (scripts/lib/exec-policy.json `src/app/api/user-profile/**`, src/tests/deepseek-exec-pii-globs.infra.test.ts:49) is not extended: this lane's provider is claude (CLAUDE.md section 11: money, auth and PII), the glob guards the deepseek engine only, and exec-policy.json is not on this card's line.
  - Reason for the file: a server action cannot call a route, and the logic must have one home.
- D2. Two server actions in src/lib/supabase/maxbld-actions.ts, `maxbldDeleteAccountAction` and `maxbldKeepAccountAction`.
  - Each takes no argument. The uid comes only from the server client's `getUser()` (revocation-checked, Spec 13 section 3.2), with the isUuid guard. It deliberately differs from card 8's claims-based `sessionUid()` (require-parcel-tool-page.ts:30), which suits a read and not a mutation; in dev mode the sentinel fails isUuid, so the action does nothing and redirects to `/login`.
  - Delete: call the lib, then sign out with scope `local` (card 8's reason: the phone keeps its session and its own Keep page), then redirect to `/account/deleted` (the public page of RR-0548 Q3 A), last and outside any try. The sign-out is the person's own Delete press, as on the phone (delete-account.tsx:42), not a forced gate sign-out: Spec 96 section 10's "not signed out" forbids the gate's forcing, and a person who signs back in lands on Account (MAXBLD_POST_LOGIN, card 8 Q1 A), which shows Keep, so there is no loop.
  - Keep: call the lib, refresh the page cache, redirect to `/account`.
  - A failure returns to the page with a closed error code in the query: `DELETE_FAILED` to the delete page (its error state, the phone's sentence) and `KEEP_FAILED` to Account (the pending-deletion state draws the keep-failed sentence above Keep); a code is read only from the closed list and never echoed as text.
- D3. The pages.
  - Card 8's `act` list (FE-60) gains `delete_account` and `keep_account` (N5, RR-0549): the schema enum, `ACT_ACTIONS`, `SUBMIT_ACTIONS`, `StaticActions`, the ctx lookup and bindings.json; Delete draws as the outlined billing row with the destructive text colour from a new `actDanger` class key (report-no) and Keep as the amber primary key the plan button uses, both keys in the one Daylight table.
  - `web_account`: the Delete link in every state but pending deletion. The pending-deletion state gains the title "Keep your account?" and the Keep button whenever days remain or the stored date is missing (the server's window check decides, so a failed date read never hides a Keep the server would accept). With the window passed it shows the date line and Log out only, and the shared footer's Help & Support link is the way out if the sweep has not yet run.
  - NEW surface `web_account_delete` (states static, error, scheduled): descriptor, content, page rows. `static` and `error` are the signed-in confirm page, mounted at src/app/(maxbld)/parcel-tool/(static)/account/delete/page.tsx (under (static), so a read failure falls to web_maxbld_error); a pending-deletion person is sent to `/account`. `scheduled` is Q3 A's public page: title "Account scheduled for deletion", the phone's sentence "Log back in within 30 days to keep it. After that it can't be undone." and the link "Back to log in" to /login; it reads no session and no row, is mounted at src/app/(maxbld)/parcel-tool/(static)/account/deleted/page.tsx, and has its own golden.
  - Two host-table rows (host-policy.ts is protected: owner y at push): `/account/delete` (exact, authenticated, internal `/parcel-tool/account/delete`) and `/account/deleted` (exact, public, internal `/parcel-tool/account/deleted`), plus the favicon row of Group C; host-policy.logic.test.ts pins the row classes and that the two API paths have no row.
  - The words are the phone's, copied under the same key names. One new sentence, for a failed keep, is a draft shown to the operator before the push (RR-0549 read-as): draft "We couldn't keep your account. Try again." under the key `account.keep_failed`, one content file to change if he words it differently. The phone's strings and the new ones use the straight apostrophe, copied byte for byte.
- D4. tests/e2e/scenarios.json: the web `delete_account` step re-owned to this row.

**Group E. Docs.** Dated notes, prior text kept:
- Spec 126 §11b.3, §11b.4 and §11b.7: the MaxBLD web layout is light; the new pages. fe.53 first: the lane reads the §11b.3 row of each page it changes and the §11b.7 amendments and records them read in its first note.
- Spec 117 §3.4 (:148, "Do not introduce a light-mode toggle for the brand-primary experience without a new spec") and §6.1: dated notes quoting RR-0546 verbatim, prior text kept: the brand-primary web is Daylight, and the web search palette is Daylight; §4.1: Inter at 400, 600, 700 and 800 on the MaxBLD web (its table is "proposed"; the approved page card9-parts.html:3 and :19 loads and draws 800).
- Spec 128 §4: the closed-list changes.
- Spec 96 section 10 and Spec 95 §6.3 and §6.4: the web path; the logic's new home.
- Generated: Spec 136, surface-rule-map.json, rule-lists-by-kind.md, the two 127 reports, the system map, census/web-product.json, each made by its own generator and never by hand; the lane names the existing drift test of each in its red evidence, and web-daylight.logic.test.ts pins the retired `look` key and the dark table absent.
- The queue row and the task file in the same commit as the work.

New files and strings, each with its reason:
- account-deletion.ts (one home).
- The `web_account_delete` descriptor, content and mount (the approved second screen).
- Test files: web-daylight.logic.test.ts, account-deletion.infra.test.ts and account-deletion-window.property.test.ts (fast-check), and the edits named in T1 to T13.
- Content keys copied from the phone or the mocks.
- One new sentence (keep failed).
- staticIcons.tsx (N1, RR-0549); no other new component file (N4 is a role of StaticBinding).

#### 5. TESTS FIRST
Red today, and why:
- T1 maxbld-web-pages.logic.test.ts: the parcel-tool layout forces light. Red: it forces dark. The existing dark pin (now :215-220 on wf2/mcweb468; re-cited at the cut) is rewritten in the same commit, and the parcel-tool file-count pin (34 on 466 and 468) moves for card 8's files and again for account/delete/page.tsx, account/deleted/page.tsx and icon.svg, each red first.
- T2 NEW src/tests/surfaces/web-daylight.logic.test.ts.
  - No file among the two web bindings and src/app/(maxbld)/parcel-tool/** (which holds the sign-in pages and terms-accept/TermsAcceptClient.tsx), and no text of `renderMaxbld` (sliced by its function boundaries, because the shared file's Buildo branch legitimately holds `text-white`), contains `zinc-`, `bg-black`, `text-white`, `amber-500` or a dark scheme.
  - No web golden of a MaxBLD page does either.
  - The schema has no `look`, and a page carrying one is refused.
  - Every class naming `report-` resolves to a key of globals.css.
  - The parcel-tool layout loads Inter at 400, 600, 700 and 800 and src/app/layout.tsx does not.
  - Red on all counts today. Planted: one `text-zinc-300` put back; a page with `look`.
- T3 static-web-binding.ui.test.tsx and search-web-binding.ui.test.tsx: the screen class is `bg-report-page`; every control still 44 px. The dark-class assertions flip, and the three `provided` helpers move to `scheme: 'light'` (static-web-binding.ui.test.tsx:44, search-web-binding.ui.test.tsx:29, web-subscribe.ui.test.tsx:30). The search binding is rendered under the light provider and asserted free of dark classes, the Loader colour included; each restyled page also gets a 375 px render beside the 360 px check.
- T4 the intended-colour proof for Group A.
  - A helper strips every `className` value from a tree.
  - For each of the 19 goldens, the stripped new golden equals the stripped copy of the old one, held for this commit as `*.pre.json` and deleted in Group B's first commit.
  - The review also runs the mechanical check `git diff -U0 <base> -- 'src/tests/fixtures/surfaces/**/*.web.json'`: every changed line is a className line.
  - A colour change passes both. A dropped node, a changed word or a changed href fails.
  - Groups B and C then move structure in separate commits, where each diff is read against the section 3 table.
- T5 card 7's and card 8's page goldens are byte-identical after `look` is removed, except the six web_plans goldens, whose only change is the `boxes` class string; `WEB_STATIC_LAYOUT` equals card 7's Daylight table on every other key.
- T6 LoginForm.ui.test.tsx and maxbld-auth.logic.test.ts: the MaxBLD variant carries report-* classes; every string, link and state is the same as before (the existing assertions, unedited) except Q2 B's additions, which are asserted new: Show on every password box (aria-label "Show password", as the frames), "At least 6 characters." on create account and reset, "Must match the new password." on reset, the busy label unchanged. The Buildo branch's markup is pinned by a new byte-for-byte test of `renderToStaticMarkup(<LoginForm/>)`, written and shown green before the first edit.
- T7 web-landing.logic.test.ts and .ui.test.tsx.
  - Every v11 element of section 3 that is built is present.
  - A failed price or length read leaves its part out.
  - The landing's loading view has no View report link.
  - The sample region is one named region.
  - The figure draws value and label from one template.
  - Planted: a typed price; a second sample region.
  - The step 1 and 2 pictures (N4), the arrow, tick and house mark draw; step 2 has no empty picture slot; the sample region is in the page from the first byte; the favicon row resolves.
- T8 static-page.logic.test.ts: Help, Terms and Privacy carry the header, Contents and © rows; each Contents link names a section id that exists. Planted: a Contents link to an absent id; a page without the © row.
- T9 NEW src/tests/account-deletion.infra.test.ts.
  - The lib's outcomes: deleted, already deleted, no profile; kept, not deleted, window expired, not found.
  - The Stripe failure marker.
  - The window is the one constant in the files this card writes, and the four typed comparisons (entitlement, reactivate `>= 30`, the two `30 - daysElapsed`) keep their operators; planted: a lib with 29. One cancel call at delete however many presses, and a keep on a not-deleted account makes no Stripe call.
  - A fast-check property in src/tests/property/account-deletion-window.property.test.ts: below 30 days keep is permitted, at 30 and above it expires, both boundaries included.
  - Origin: the bar is Next's own Origin and Host check and the lax cookie (section 6); the test pins that next.config sets no `serverActions.allowedOrigins` and that the auth cookie is not SameSite none; a forged-Origin post through the framework is not claimed as tested.
  - The actions: no session does nothing and redirects to `/login`; the uid is never taken from input; delete signs out with scope local and only after success; a thrown lib call signs nobody out; keep after the window changes nothing.
  - The three existing route tests stay green unedited apart from a mock line if the import moves.
- T10 the `web_account` and `web_account_delete` goldens.
  - Delete link present in five states and absent in pending deletion.
  - Keep present only with days remaining.
  - No link to the plans in the pending-deletion state.
  - The delete page's 30 days equals the constant.
  - The scheduled state (public, no read) has its golden; `web_account` pending deletion draws the keep-failed sentence for `KEEP_FAILED`; planted: a Keep shown past the window.
  - The words equal the phone's keys, byte for byte.
- T11 host-policy.logic.test.ts: the `/account/delete` row (authenticated), the `/account/deleted` row (public) and the `/icon.svg` row; no row for the two API paths; planted: a missing row.
- The pinned counts of surface-conformance, surface-validate and converted-surfaces move, each red first.
- T12 the tests that pin `look`, the dark fallback and the act throw are rewritten in the commit that removes them: static-web-binding.ui.test.tsx (:210-217 the `page(look)` helper, :297-312 the Daylight and no-look tests, :403 an act without the Daylight look throws), static-page.logic.test.ts (:331-334, :364 the look enum pin, :377 an unknown look, :390), web-subscribe.ui.test.tsx (:8, :71), site-footer.logic.test.ts (:17, :97-103), lines as on wf2/mcweb468 at 054f6dc85 and re-cited at the cut. Card 8's exclusion test (task-468 line 207: `account.delete`, `account.delete_page.*` and `account.back` must not be in the web copy) flips to require them.
- T13 the search and report footers are byte-identical before and after (the shared builder is unchanged), taken before the edit.
- Each test file is run on its own with the allowed single-file command of CLAUDE.md (Allowed Commands, "Run specific tests"), and each red log carries the PASS line of its test.

Red evidence is saved before the code. The full suite runs only through the push station.

#### 6. SECURITY, PRIVACY AND FAILURE PATHS
- **Delete and keep on the web are form posts to server actions.** There is no GET and no client fetch. A server action has the framework's same-origin check (Next 15.5.15 compares Origin with Host, action-handler.js:366-376), the cookie is SameSite lax (server.ts:33, middleware.ts:119) and Delete is a second screen with a confirm button (RR-0523 Q4 A): that is the bar, recorded and not claimed as tested end to end. The routes get no Origin check, because the phone calls them with a bearer and no Origin. The two API routes stay off maxbld.ca. They are not reworked beyond the move in D1, so the phone's contract is unchanged.
- **Signed out.** The page gate redirects to `/login`; the action re-checks and does nothing.
- **Pending deletion.**
  - Sign-in lands on Account (card 8 Q1 A), which shows the Keep page.
  - The search page gives no entry (the gate reads the plan).
  - The plans page shows card 7's one plain line.
  - Checkout refuses (src/lib/stripe/parcel-checkout.ts:144-146) and the portal refuses (:282-289).
  - So no purchase offer reaches a deleted account.
  - The gate never forces a sign-out (Spec 96 section 10); the person's own Delete press signs them out locally, as the phone does.
- **Double press.** Delete is idempotent; keep on a kept account answers "not deleted" and returns to Account.
- **Stripe down at delete.** The delete still succeeds and the debt is marked for the sweep (the existing behaviour, moved).
- **Session revocation.** Other sessions of a deleted account stay live until expiry: the known gap recorded at delete/route.ts:146-173, unchanged.
- **Logs.** uid and stage only; no email.
- **Rate limit and sessions, recorded.** No throttle is added: the routes are the phone's contract (a 429 would change it) and wiring `withRateLimit` (src/lib/auth/rate-limit.ts) to them is a separate card; the bar is idempotence (T9 counts the Stripe calls). A compromised session that outlives a delete could also press Keep inside the 30 days; closing that needs ban and unban as a matched pair on the shared money and auth path, which no ruling names (124a :988), so it stays the recorded risk R7.
- **Public pages.** They still set no cookie and read no session.

#### 7. DB IMPACT
None. No migration, no new column, no new statement. The delete and keep statements move file, so scripts/steps/_schema/src-sql-ledger.json moves. No parcels column is read, so consumer-registry.json and the pipeline specs' consumers lines do not move. The phone packages are untouched: no shared content word changes and nothing under mobile/ is edited; the close check is an empty diff under mobile/.

#### 8. OPERATOR STEPS AND THE WALK
- Before the build: nothing is open. Q1 to Q3 are answered (RR-0548) and N1 to N5 approved (RR-0549). The keep-failed line is shown to him before the push.
- At push: owner y for host-policy.ts.
- The walk, on the preview at Host maxbld.ca, each page beside its artifact:
  1. `/` against the Lot Intelligence artifact, wide and at phone width, with reduced motion on and off.
  2. Help, Terms, Privacy.
  3. Log in, Create account, Reset password, the set-password link, Accept terms.
  4. A wrong address, for not found.
  5. The search page, signed in.
  6. Account, then Delete account, then log back in, then Keep my account.
  7. A second test account left pending, to see the date.
  8. Delete account, then the public "Account scheduled for deletion" page and its Back to log in link; Show and the two hint lines on create account and reset password; the favicon in the tab and the page font.

#### 9. NOT BUILT HERE, AND WHERE IT GOES
- The animated sample: the loading-animation card, once, as the shared phone and web part (RR-0548 Q1 B; the phone's loading screen is task-267 LOAD.2); the MF-100 row names it as the one place the landing still differs.
- The sample from one real lot: task-16.
- The step 3 alert picture: MF-59.
- The extra-report lines and "Extra reports need a paid plan.": the overage row (Q:352, operator-accepted 2026-11-14), because the lines would promise a charge nothing makes.
- The option pictures in step 2: the image signer (no empty slot is drawn meanwhile).
- Help's common questions: when the answers are written (fe.48; SP/DECISIONS.md:48).
- The web top bar's Lookup and Tracked Lots, and the signed-in header of Help, Terms and Privacy: the live-switch row and MF-51.
- The frames' extra sign-in states (terms checkbox, Continue with Apple, Resend, "Confirm your email first.", "Email confirmed", "Link expired", "Password saved"): a named later sign-in card, listed on the MF-100 row (RR-0548 Q2 B).
- The trial and plan-end lines on the delete page: with the phone, a later card.
- The app's pages: the McApp cards (Spec 126 section 0b item 1: wider scope is a new row); RR-0546's standing rule binds each of them, and this card builds no app page.

#### 10. RISKS
- R1. This card sits on two unbuilt halves: card 7's pages and prices, and card 8 whole. Every cited line is re-read when the lane is cut.
- R2. Mantine under the light scheme was not rendered here. A light-variant amber button may fail contrast (the F1 defect the landing fixed once), so buttons keep explicit report-* classes and T3 checks them.
- R3. All web goldens move in one lane. The className-only proof (T4) keeps the colour commit reviewable.
- R4. The move of the delete logic touches a money path. It is a pure move in its own commit with the three route tests unedited.
- R5. Removing `look` right after card 7 added it means FE-59 is amended within a day. The register row says why.
- R6. Card 8 (B4 to B6) already adds `look: daylight` rows and tests for web_account and rewrites the post-login pins; the lane re-greps on the folded tip as step 0 and removes `look` in one commit with the table collapse. Card 8's B6 edits the same Spec 126, 128 and 135 notes and the same queue text, so the Next free id line is the merge conflict to expect.
- R7. Delete does not end other sessions (the known gap) and Keep is by session alone: recorded, not closed (section 6).
- R8. The favicon row and Inter are untried on the live host: resolveHost tests prove the row and the href, and the walk looks at the tab and the font.

**Size, honestly.** The Files line has 64 entries (5 of them folders); the real change is likely 90 to 130 files, as card 7 (111 files, +10168/-431, 12 commits) and card 8 (119 files, +11735/-456) were. 19 goldens re-stamped by colour only plus the six web_plans `boxes` strings; the lane-day figure was never measured and is dropped. One card, six commit groups (A to E after the three alone commits, Q2 B its own commit). Group A can fold first and be walked alone.

Files: scripts/analysis/bylaw-validation/coa-expected/prereg-MF-100-1.json, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-100-2.json, docs/reports/panels/MF-100.json, .cursor/MCFRONTEND-QUEUE.md, src/app/(maxbld)/parcel-tool/, src/components/surfaces/web/StaticBinding.tsx, src/components/surfaces/web/SearchBinding.tsx, src/components/surfaces/web/footerNode.ts, src/components/auth/LoginForm.tsx, src/app/globals.css, scripts/surfaces/_schema/static-page.json, scripts/surfaces/_schema/static-page.schema.json, scripts/surfaces/_schema/bindings.json, scripts/surfaces/_schema/converted-surfaces.json, scripts/surfaces/_schema/census/web-product.json, scripts/surfaces/_schema/census/contracts.json, scripts/surfaces/_schema/surface-rule-map.json, scripts/surfaces/parcel_product/F06/surfaces/, scripts/surfaces/platform_shared/F16/surfaces/, src/lib/surfaces/maxbld-landing.ts, src/lib/surfaces/maxbld-static.ts, src/lib/surfaces/maxbld-account.ts, src/lib/supabase/maxbld-actions.ts, src/lib/auth/account-deletion.ts, src/lib/auth/host-policy.ts, src/app/api/user-profile/delete/route.ts, src/app/api/user-profile/reactivate/route.ts, src/app/api/parcels/entitlement/route.ts, scripts/steps/_schema/src-sql-ledger.json, src/tests/surfaces/, src/tests/fixtures/surfaces/, src/tests/maxbld-web-pages.logic.test.ts, src/tests/LoginForm.ui.test.tsx, src/tests/maxbld-auth.logic.test.ts, src/tests/host-policy.logic.test.ts, src/tests/account-deletion.infra.test.ts, src/tests/user-profile-delete-stripe.infra.test.ts, src/tests/reactivate-stripe.infra.test.ts, src/tests/user-profiles.infra.test.ts, src/tests/parcels-entitlement.infra.test.ts, tests/e2e/scenarios.json, docs/specs/00-architecture/117_maxbld_brand.md, docs/specs/02-web-admin/126_maxbld_surface_standard.md, docs/specs/02-web-admin/128_surface_standard_policy.md, docs/specs/02-web-admin/135_mcfrontend_decisions_register.md, docs/specs/02-web-admin/136_mcfrontend_handbook.md, docs/specs/03-mobile/95_mobile_user_profiles.md, docs/specs/03-mobile/96_mobile_subscription.md, docs/specs/00-architecture/00_system_map.md, docs/reports/generated/127-surface-registry.md, docs/reports/generated/127-surface-review-queue.md, docs/reports/generated/rule-lists-by-kind.md, src/components/surfaces/web/staticIcons.tsx, src/tests/non-null-assertion-comment.logic.test.ts, scripts/surfaces/platform_shared/F15/contracts/contract_user_profile_delete.descriptor.json, scripts/surfaces/platform_shared/F15/contracts/contract_user_profile_reactivate.descriptor.json, scripts/surfaces/platform_shared/F14/surfaces/shell_app_root.descriptor.json, scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json, scripts/surfaces/parcel_product/F01/surfaces/mobile_parcel_account.descriptor.json, scripts/surfaces/_schema/census/mobile-product.json, src/tests/maxbld-account-actions.infra.test.ts, src/tests/maxbld-account.security.test.ts, src/tests/property/account-deletion-window.property.test.ts, src/app/(maxbld)/parcel-tool/icon.svg, mobile/tailwind.config.js, src/lib/surfaces/web/theme.generated.json, mobile/__tests__/fixtures/surfaces/mobile_parcel_account.goldens.json, mobile/__tests__/accountScreens.golden.test.ts, mobile/__tests__/reportScreens.golden.test.ts, scripts/surfaces/platform_shared/F14/surfaces/binding_web_static.descriptor.json, src/lib/surfaces/maxbld-subscribe.ts, src/tests/subscribe.security.test.ts, src/tests/choose-plan-action.infra.test.ts, src/lib/auth/maxbld-after-sign-in.ts, src/lib/auth/require-parcel-tool-page.ts, src/tests/parcel-checkout-actions.infra.test.ts, src/app/auth/callback/route.ts, src/tests/parcel-checkout.infra.test.ts, scripts/surfaces/report-page-capture.ts, src/components/surfaces/web/LandingSampleAnimation.tsx, src/components/surfaces/web/landing-sample.css, src/components/surfaces/web/sampleScene.ts

**Rule lists.** `rule-lists.mjs resolve --type build --letter 1-2` on this line, executed: eng-all, surface-136, step-132, mobile-90, mobile-98, mobile-99, plan-protocol, inc-1-2, ms-1-2. Unmatched: none.
- The resolver refuses a Files line with a docs/reports/red-evidence/ path (no row matches it). The red evidence path is therefore not on the line; card 7's line has none either.
- The resolver also refuses a build task without `--letter`.

#### OPERATOR ITEMS (new parts, fe.31 and fe.46: APPROVED by RR-0549, MD:2842, one sentence for all five; nothing is asked again)
- N1. A closed icon list for the static page: the house mark (RR-0534 names it), arrow, tick, bell, search glass, chevron; and the favicon from the house mark. Reason: the binding refuses a raw svg, and the artifact uses these seven.
- N2. Loading the Inter font on the MaxBLD web pages. Reason: the artifact and Spec 117 :165-171. Built with next/font/google (Spec 117 section 4.1) at weights 400, 600, 700 and 800, in the parcel-tool layout.
- N3. One hero role for emphasised words in the sub line. Reason: his ruling at OQ:1039.
- N4. One items role for a step picture built from existing text parts (the search pill; the three option rows). Reason: the artifact's steps 1 and 2.
- N5. Two more values of card 8's form-button action list: `delete_account` and `keep_account`. Reason: delete and keep must be form posts.
- Token deltas (colour tokens in @theme beside their twins; no part, role or enum): `--wm` #b45309 becomes `report-wordmark`, for large text only (section 3); new tokens `report-band`, `report-amber-hi`, the deep and the small shadow.

#### OPERATOR QUESTIONS
- **Q1. The animated sample on the landing (ANSWERED B, RR-0548)** (the scene, the wheel, the progress line, Replay, the scroll pill). It is in the artifact and is not built anywhere; the phone's loading animation is the same family and is also unbuilt.
  - A: build its web part in this card, as a new component with his sentence; about 3 to 4 more days.
  - B: it is built once, in the loading-animation card, as the shared part for phone and web, and the landing takes it there; this card ships the Daylight frame with one hand-off and names this as the one place the landing still differs.
  - Recommend B. fe.07 and MF-46 decision 4 (a) say one shared part, and the animation's rules moved after v11 (RR-0517 to RR-0519, RR-0534).
- **Q2. The sign-in pages (ANSWERED B, RR-0548).** Frames 2 to 4 draw things the built form lacks: a Show control on passwords; "At least 6 characters."; the email-not-confirmed line with Resend link; the check-your-email page's Resend and "Use a different email"; "Email confirmed"; "Link expired"; "Password saved"; Continue with Apple. Acceptance 4 says same states.
  - A: this card moves the look only; the missing states are listed on the row for a named later card.
  - B: also build here the ones that need no new server behaviour (Show, the hint line, the busy label).
  - C: build all of them here; this adds auth actions and widens the security review; about 2 to 3 more days.
  - Recommend B.
- **Q3. After Delete account on the web (ANSWERED A, RR-0548).**
  - A: the mock's page "Account scheduled for deletion. Log back in within 30 days to keep it. After that it can't be undone." with "Back to log in" (frame 17 state 4; one more public page state, no read).
  - B: straight to Log in, as the phone does.
  - Recommend A: the web person is signed out at that moment and should be told what happened (fe.54).

#### UNVERIFIED
- Re-read at the fold on the branches: card 7 at d51a29508 and card 8 at 054f6dc85 (through B5 part 1); card 8's B5 rest and B6 are not built yet.
- The published artifact was not fetched. landing-v11/index.html is taken as its source on RR-0545's own measure.
- No ruling names "v11". "W-1 a" was read only as cited inside landing-v11/src.html.
- Only one screenshot was opened (landing-1280-full-final.png). The small-pages frames were read as text, not artwork.
- The MF id (MF-100) and the new register row's id are the next free values on the page; both are claimed at build.
- SearchBinding's one non-class colour prop is the Loader `color: 'yellow'` (:155); Mantine under the light scheme is proved by T3, not rendered by hand.
- Apple sign-in is the iOS app's by ruling (MF-46 DECISIONS-v1.md:66), so it is not configured for the web.
- Whether the web search goldens can be rebuilt without touching the phone's generated copy was read from the script header only.
- Which census and descriptor evidence lines cite the two routes' line numbers was not listed.
- The frame check file's own line numbers were not re-counted. Its verdicts on frames 2 to 4, 8, 15, 17, 18 and 19 were checked against the mocks' text.
- Contrast, measured by the reality-check seat: ink on paper 15.24, t2 8.03, t3 5.61, amber-ink on white 6.26, the wordmark #b45309 4.45 on paper and 4.01 on the band (large text, 3:1).

STATUS: ready

Plan review round 1: 80 folded, 0 task, 0 ruling, 0 wontfix, 2 pile; grounder docs/reports/reviews/task-474/GROUNDER-PLAN.md; triage docs/reports/reviews/task-474/TRIAGE-PLAN.md
plan-compliance-inc-1-2#1 HIGH folded adds only the Show c
plan-compliance-inc-1-2#2 HIGH folded is Q3 A's public pag
plan-compliance-inc-1-2#4 MED folded through next/font/go
plan-compliance-inc-1-2#5 MED folded Acceptance 4 is read
plan-compliance-inc-1-2#6 MED folded the overage row is O
plan-compliance-mobile-90#1 HIGH folded adds only the Show c
plan-compliance-mobile-90#2 MED folded The search binding i
plan-compliance-mobile-90#4 MED folded the footer is one sh
plan-compliance-mobile-90#5 MED folded the overage row is O
plan-compliance-mobile-90#6 HIGH folded RR-0549 is the fe.31
plan-compliance-mobile-98#1 HIGH folded adds only the Show c
plan-compliance-mobile-98#2 HIGH folded is Q3 A's public pag
plan-compliance-mobile-98#3 HIGH folded RR-0549 is the fe.31
plan-compliance-mobile-98#4 MED folded the lines would prom
plan-compliance-mobile-98#5 MED folded fe.48 (HB:175) leave
plan-compliance-mobile-98#6 MED folded this card builds no
plan-compliance-ms-1-2#1 HIGH folded adds only the Show c
plan-compliance-ms-1-2#2 HIGH folded is Q3 A's public pag
plan-compliance-ms-1-2#3 MED folded the lines would prom
plan-compliance-ms-1-2#4 MED folded Acceptance 4 is read
plan-compliance-plan-protocol#1 HIGH folded adds only the Show c
plan-compliance-plan-protocol#2 HIGH folded is Q3 A's public pag
plan-compliance-plan-protocol#3 MED folded the matcher at src/m
plan-compliance-plan-protocol#4 MED folded no empty picture slo
plan-compliance-plan-protocol#5 MED folded Before the build: no
plan-compliance-step-132#1 MED folded Acceptance 4 is read
plan-compliance-step-132#4 MED folded The known-gap commen
plan-compliance-step-132#6 MED folded The search binding i
plan-compliance-step-132#7 MED folded RR-0549 is the fe.31
plan-compliance-step-132#8 MED folded the overage row is O
plan-engineering-eng-all#1 MED folded the two actions log
plan-engineering-eng-all#2 MED folded each handler keeping
plan-engineering-eng-all#3 MED folded No throttle is added
plan-engineering-eng-all#5 MED folded A fast-check propert
plan-engineering-eng-all#6 MED folded each made by its own
plan-error-paths#2 MED folded a code is read only
plan-error-paths#3 MED folded whenever days remain
plan-error-paths#4 MED folded the sample region is
plan-security#1 MED folded the bar is Next's ow
plan-security#2 MED folded so it stays the reco
plan-ux#1 MED folded Every visitor gets f
plan-ux#2 HIGH folded (the pending-deletio
plan-ux#3 MED folded the lines would prom
plan-ux#4 MED folded fe.48 (HB:175) leave
plan-ux#6 MED folded no empty picture slo
in#1 HIGH folded are the signed-in co
in#2 HIGH folded Card 7 built two acr
in#3 HIGH folded does not move and ne
in#4 MED folded The 30 days is typed
in#5 MED folded in dev mode the sent
in#6 MED folded the matcher at src/m
in#7 MED folded the Spec 135 rows, i
in#8 MED folded are rewritten in the
in#9 MED folded Card 7's pages are o
in#10 MED folded The Buildo branch's
rc#1 MED folded The 30 days is typed
rc#2 MED folded The busy label alrea
rc#3 MED folded the real change is l
rg#1 MED folded dated notes quoting
rg#2 MED folded goes with the table:
rg#3 MED folded that is the bar, rec
rg#5 MED folded the search and repor

#### Walk fix plan v1 (2026-11-30, RR-0581 to RR-0589)

Lane BL-MCWEB474. Branch wf2/mcweb474, tip f7d26ddc9, status RUNNING. No code is changed by this plan. Rulings: RR-0581 to RR-0587 (WALK-FINDINGS-20261130.md). Line numbers are at f7d26ddc9.

#### 1. Why the pages differ
The root cause is how I planned the card. PLAN-474-v1 treated "move to the approved Daylight design" as two things for every page except the landing:
- a colour swap from the dark table to the report-* tokens;
- a few named parts.

On the sign-in pages, Group A only replaced class names. The T4 "mechanical" check counted that only className lines changed (REPORT.md, Group A). No page was ever put beside its mock or the artifact at type, spacing or width level. The tests pin structure, words and colours, not layout.

What follows was never compared unless it is marked RECORDED.

- **Hero accent tiny.** The artifact puts `<em>possible!</em>` inside the h1, so it inherits 64/68 (src.html:124-125).
  - Ours draws the accent as a Mantine `Text` span without `inherit` (StaticBinding.tsx:321).
  - Mantine Text sets its own size (16 px), so it shrinks and sits inline.
  - brandOf uses `inherit` correctly (StaticBinding.tsx:567). The accent was missed.
- **Stats tiles are one line.** The artifact tiles are `<b>` number over `<span>` label (src.html:486-492).
  - Ours draws the five citywide tiles as one server string each, e.g. "496,536 lots scanned" (`derived(checked.citywide.k)`, StaticBinding.tsx:370).
  - Only the two `figure` parts are two-level (:369).
  - The grid is `sm:grid-cols-2 lg:grid-cols-4` (figureList, :187). The artifact puts five small tiles in one row.
- **Step pictures missing, step 2 boxes reading "not yet estimated", no alert card.** Each artifact step has a framed `.vis` panel (src.html:503-508).
  - Step 1 is the search pill, step 2 the option list, step 3 the alert card.
  - Ours draws the pill and the option rows bare, with no frame (StaticBinding.tsx:399-401). Step 3 has nothing.
  - The rows show the sample view's own words: the committed synthetic tree has no costs, so its labels read "not yet estimated".
  - RECORDED in part: N4 (RR-0549) was my reading of the frames. The alert card was never planned.
- **Sample frame tall and flat.**
  - The frame is `max-h-[640px]` over the embedded ReportPage (`sample`, :163).
  - The demo stage is the app's loading view drawn as plain lines.
  - The bar ("Sample report", "Report ready") is missing. RECORDED: D14, owed to task-479 by RR-0567, now back in this card (RR-0581).
  - Skip is the loading view's plain link.
  - The animated parts stay with the loading-animation card (RR-0548 Q1 B). Question Q5.
- **Top bar inset.** `topBar` is inside the `wide` column (`-mx-4` inside `max-w-6xl`, :141-145), so it never spans the page.
  - Its nav links are Mantine Buttons `size: 'lg'` (linkNode, :232-233), which is why they are big and spread apart.
- **Every link is a button.** linkNode draws every link part as a Mantine `Button size lg` (:232-233). That covers:
  - footer links (footerNode layout `link: 'rounded-xl …'`, :135, :293);
  - Contents;
  - Back to contents (`proseLink`, :206);
  - plan box links (`boxLink` variant `light` amber, :457, which gives pale cream buttons);
  - See a sample report, Back to plans.

  This one cause explains the large footer "Terms of Service", the pill Contents and the cream plan buttons.
- **Columns.** Every small page uses `column: 'mx-auto w-full max-w-2xl'` (:124), which is 672 px centred. v8 places content at the bar's left edge:
  - 608 px for forms and help;
  - 768 px for Terms and Privacy;
  - 1120 px for plans;
  - a centred focus column for the checkout return pages;
  - 430 px for the sign-in family (v8 CSS `.state.web .screen` and `.wide`, `:has(.plans)`, `.focus`; auth `.state{max-width:430px}`).
- **Plan boxes two by two.**
  - The landing boxes sit in `boxes: … sm:grid-cols-2 min-[1081px]:grid-cols-4` (:191). Why 2x2 shows at 1440 is UNVERIFIED: I will measure the rendered width.
  - Prices and the "Then Basic …" line are missing because `keepValued` drops parts whose price value is absent. The test stack has no Stripe price rows (maxbld-landing.ts:157-171). This is data on the test stack, not layout. The walk will need prices seeded on the test stack.
  - There is no trial ring. RECORDED: D14.
- **Trial facts stacked.** `terms` is a left flex list with `last:basis-full` (:158-159). The artifact centres it with "·" separators drawn by CSS (src.html:130-133). Ours has no separator and no centring.
- **Type scale.**
  - The small pages use `title: text-3xl` (30/36), `heading: text-xl` (20) and `paragraph: leading-7` (28) (:126-129).
  - The mocks use 28/34, 18/24, 16/24 and 13/18.
  - The sign-in shell uses 28/34 for its h1 (LoginForm.tsx:243) where the mock uses 22/28.
  - The tagline is sentence-case 14 px (:287) where the mock uses 12/16 600 uppercase with .14em tracking.
  - The column is `max-w-[400px] px-4` (:283).
  - Placeholders, the "or" hairlines, underlined text links and button shadows are absent (REVIEW-A §login 1-13).
- **Help nearly empty.** The questions and form were never built. The six mailto buttons are dropped because the support inbox is unset on the test stack (keepValued).
- **Plans and checkout behind login.** The host rows are authenticated (host-policy.ts). The mock draws plans signed out (RR-0586).
- **Red Delete link.** RECORDED: D22, now back in this card (RR-0581).
- **/icon.svg answers 307.**
  - The host row rewrites `/icon.svg` to `/parcel-tool/icon.svg` (host-policy.ts:55).
  - The redirect target is `/login?redirect=/parcel-tool`, which is the redirect of requireParcelToolPage (require-parcel-tool-page.ts:48).
  - So the rewritten path reaches a page that gates: most likely `[parcelId]/page.tsx` claims "icon.svg" as a parcel id before the icon metadata route does. UNVERIFIED until measured.
- **"1 Issue".** Headless Chrome on the running server logs one hydration mismatch: `data-mantine-color-scheme="light"` on `<html>` (lane/console-landing.txt).
  - It is attribute-only. The root layout (src/app/layout.tsx, off the Files line) or the color-scheme script differs server against client.
  - It does not by itself block clicks.
- **Links "not working".** The landing DOM holds real anchors (/signup, /terms, /privacy, /help, /#sample; lane/dom-landing.html). I have not reproduced a failed click. I will test by a scripted click in Chrome before building (section 5). UNVERIFIED.

#### 2. Shared parts first (RR-0583)
**Existing parts that carry them:**
- the static tree builder `StaticBinding.tsx`, which has the hero nav kind and `WEB_STATIC_LAYOUT`;
- the shared footer builder `footerNode.ts`, which is used by static, search, ReportPage and the admin preview, each with its own `FooterLayout`;
- the sign-in shell `LoginForm.tsx renderMaxbld`.

**The parts:**
1. **Header.** One builder in the static tree draws the 64 px full-width white bar.
   - The bar holds the wordmark (20/24 800, -.03em), nav text links (15/500) and, on the landing, the Start free trial button.
   - It sits outside the content column, with its inner edge at `max(24px, 50% - 560px)` (v8 `.state.web .top`).
   - Every static page and the landing use it.
   - The sign-in shell draws the same wordmark with its tagline: Q1 decides where the tagline sits.
2. **Wordmark and tagline.** One class pair in `WEB_STATIC_LAYOUT`: wordmark 24/28 800, tagline 12/16 600 uppercase .14em t2.
   - LoginForm reads the same table entries rather than its own literals.
   - LoginForm already imports nothing from StaticBinding. Exporting the table keys is a type-safe read, not a new component.
3. **Footer.** `footerNode.ts` stays the one footer builder.
   - Static pages get a `FooterLayout` matching v8 `.wfoot`: a full-width hairline band, the legal line first, then 13/18 text links with a 24 px gap, then ©.
   - Search and ReportPage keep their layouts, so they do not move here.
   - Q2 decides whether the landing's band footer (wordmark, Pricing) replaces `.wfoot` everywhere.
4. **Column widths.** One rule, from the page content, with no new page key (the retired `look` key stays retired):
   - a page with a plans section gets 1120;
   - a page with a Contents section gets 768;
   - the checkout return pages get the centred focus column;
   - everything else gets 608;
   - the sign-in shell gets 430.

   This is the v8 CSS rule itself (`:has(.plans)`, `.wide`).
5. **Text links against buttons.** linkNode gains a text-link form: Mantine `Text component={Link}`, 13/18 or 16/24 per role, underline offset 3. Text is already in `mapping.web.STATIC`, so there is no bindings change and no new component.
   - Buttons stay Buttons. There is one amber primary per screen; the others are white outlined with `--sh-1` (`shadow-report-small`, exists).
   - Text links keep a 44 px hit area with `inline-flex min-h-11 items-center`. The text stays small (Spec 126 line 351 floor).
6. **Type scale.**
   - Small pages: h1 28/34 700 -.02em, h2 18/24 700, body 16/24, small 13/18.
   - Sign-in: h1 22/28.
   - Landing: kept at the artifact values (h1 64/68, already right).

   The values go into `WEB_STATIC_LAYOUT` and LoginForm's classes.

**New components:** none planned.

**Questions on parts:**
- Q3: the help form needs inputs that STATIC does not draw.
- If a colour the mocks use has no report-* token, a new token needs D-95's route: globals.css plus the phone twin. Candidates are t2 #4d4841, soft #655f55, field-b #8a8172 and hairline #e9e3d8. I will measure each against the existing tokens first.

#### 3. Page by page
- **Landing (src.html), all 29 walk items:**
  - full-width bar;
  - accent inherits (one line);
  - centred terms with dots;
  - the frame: bar with mark and "Sample report", the rounded inset stage, the Skip pill, a fixed height matching the artifact;
  - Know the lot spacing and the 5/7 columns (`split` exists; measure the gap);
  - figures: the server sends each citywide figure as number and label (two values), drawn two-level; five small tiles in one row;
  - steps: a framed `.vis` panel over each step (pill; option list; alert card from the sample address and the sample's largest "build bigger" figure, server-sent);
  - plans: four across, the trial box ring and filled button, the others white outlined, price lines as drawn;
  - extra-report lines removed (RR-0586);
  - the band footer (Q2).
- **Log in, create account, reset and set password:**
  - the shell fixes listed in section 1;
  - placeholders from content (web_login.content.json, F16);
  - the "or" hairlines;
  - text links bold and underlined;
  - hint 13/18;
  - shadows;
  - the 430 column.
- **Create account:** the terms checkbox row as drawn.
  - The submit stays disabled until it is ticked.
  - maxbldSignUpAction writes the terms server-stamped (acceptTerms, maxbld-actions.ts).
  - No Apple button (RR-0586).
- **Scheduled for deletion:** the sign-in shell layout (430 column, wordmark and tagline, 22/28, full-width white bordered button, small footer). The page moves from StaticBinding's column to the shell form.
- **Help:** "Common questions" (four rows from help.html) and "Contact us" (Topic, Your email, Message, Send message, "We reply by email."). Send per the pending ruling (Q3).
- **Terms and Privacy:**
  - "CONTENTS" as a small label over a numbered text list;
  - Back to contents as a small text link;
  - h2 18/24;
  - titles and Privacy entry words as v8 (Q8);
  - bold lead-ins;
  - bullets with markers;
  - the 768 column.
- **Plans:**
  - public host row;
  - a signed-out "Log in" header;
  - plan buttons post when signed in and link to /signup?redirect=/subscribe when signed out;
  - the 1120 column with four across;
  - price on one line;
  - one amber;
  - no extra-report lines (RR-0586; the two pending lines wait for his answer);
  - "We'll email you before your trial ends.";
  - "Questions? Help & Support";
  - the business line only if a value exists.
- **Checkout success and cancel:**
  - the focus column;
  - the green disc mark (an existing `mark` plus a class);
  - wording per checkout-return.html;
  - the hairline rows for the paid state;
  - a full-width amber Back to plans;
  - Go to Lookup (Q6).
- **Account and Delete account:** never reviewed. I will compare them to account.html and delete-account.html in the same way. The Delete link is red text.
- **Not found and Something went wrong:** WAIT for his yes (RR-0588 rejected the draft mock). Terms acceptance: no page (section 3b).

#### 3b. RR-0588: no terms page; one box on sign-in (reverses MF-46 D-2 b)
What reads the terms today:
- **Reads of `tos_accepted_at`:** termsAccepted and acceptTerms (src/lib/auth/maxbld-terms.ts:9-21, read and written only while empty). Its callers:
  - requireParcelToolPage (require-parcel-tool-page.ts:66-73, sends to /terms-accept);
  - accountRedirect (maxbld-account.ts:45, :113, TERMS_TO_ACCOUNT);
  - the subscribe page, actions and success/cancel pages under parcel-tool/subscribe;
  - maxbldAcceptTermsAction (maxbld-actions.ts).

  Off the web: user-profile/route.ts, admin users route, userProfile.schema.ts (unchanged).
- **Readers of the /terms-accept route:**
  - host-policy.ts:48 (the authenticated row);
  - maxbld-after-sign-in.ts:10 (the post-sign-in target when terms are missing);
  - require-parcel-tool-page.ts:73;
  - maxbld-account.ts:45;
  - the page and TermsAcceptClient under parcel-tool/terms-accept/;
  - layout.tsx:10 (a comment);
  - Spec 126.
- **Tests that read it:** host-policy.logic, maxbld-auth.logic, maxbld-web-pages.logic (walk count), web-account.logic, web-daylight.logic, maxbld-account.security, static-page.logic, web-landing.logic, choose-plan-action.infra, parcel-checkout-actions.infra, subscribe.security, and tests/e2e/scenarios.json.

**Common to both options:**
- The page, its client and its host row are removed.
- Every redirect to /terms-accept becomes the box's page with the return path kept.
- maxbldAcceptTermsAction is kept as the box's server write (server time, only while empty).
- A signed-in person with no recorded terms who reaches a gated page (an old account, or a Google first sign-in) is sent to the box (option A: create account in its "agree to continue" state; option B: log in).

**Option A: the box on Create account only.**
- Email sign-up posts the tick with the form. maxbldSignUpAction refuses without it and records the time once the user id exists.
- A new Google user who starts from Log in never sees the box. The callback (src/app/auth/callback/route.ts) and maxbld-after-sign-in.ts tell new from returning by `termsAccepted(uid)`: no time recorded means "new to the terms".
- That person is sent to /signup in a signed-in state showing only the box and Continue (no extra page, the same route).

**Option B: the box on Log in too.**
- Continue with Google and Log in stay disabled until the box is ticked, every time.
- The tick rides through Google as a server-set, short-lived, httpOnly cookie that the callback reads, records (only while empty) and clears.
- Returning users tick a box whose write is a no-op.
- No new-versus-returning test is needed. The cost is one more tick for every returning person.

**Recommendation:** A. It matches the mock (the box is drawn on create account only) and asks returning people nothing. B touches the OAuth callback.

**Files:**
- Off the Files line for both options: src/lib/auth/maxbld-after-sign-in.ts, src/lib/auth/require-parcel-tool-page.ts, src/tests/parcel-checkout-actions.infra.test.ts, src/tests/choose-plan-action.infra.test.ts, src/tests/subscribe.security.test.ts.
- Off the Files line for B only: src/app/auth/callback/route.ts.

Page not found and Something went wrong: WAIT for his yes. Not planned from the draft mock.

#### 3c. RR-0589: extra-report lines and the help Send
- **Extra-report lines.** No built content file carries one today:
  - grep of web_landing.content.json and web_plans.content.json for "extra", "paid plan" and "limit in Account" finds nothing;
  - the walk saw them only in the artifact and the v8 mock.

  So the fix adds none: not the priced lines, "Extra reports need a paid plan", or "You can set a monthly limit in Account." That holds on the landing boxes, the plans page and the checkout pages. A test pins their absence (web-landing.logic and web-subscribe.logic, on the Files line).
- **Account page.** It shows no monthly-limit control and no extra-report line:
  - the declared reads are email, plan_name, count_line, reset_line and deleted_line (maxbld-account.ts:47);
  - web_account.content.json has no limit or extra key.
- **Help Send** (not mail; not ruled). There is no contact, support or message route, table or mail sender in the code:
  - src/app/api holds admin, builders, coa, entities, leads, notifications, onboarding, parcels, permits, products, quality, subscribe, sync, trades, user-profile and webhooks;
  - no send library is in src/lib.

  The options the code allows, none picked:
  - (1) No send: the form is drawn as designed and Send is disabled with one line saying the form opens soon. Cost: one new sentence (his words) and a disabled state.
  - (2) A server action that only writes the message to the server log (logInfo). Cost: small. But the message and email are personal data in a log (Spec 128 and the PII glob rules forbid emails in logs), so it needs a ruling and a redaction rule.
  - (3) A new table and a server action that stores the message for the admin side. Cost: a migration, a McStorage decision, an admin view later. A database change, so out of this card unless he rules it in.
  - (4) Reuse an existing route: none fits. The notifications route is push preferences, not messages.

#### 4. /icon.svg and the links
1. **Measure first:**
   - curl `/parcel-tool/icon.svg` with the session cookie;
   - read `[parcelId]/page.tsx`.

   Then fix with the smallest change: rename the metadata file so no dynamic segment claims it, or move it to `src/app/(maxbld)/parcel-tool/(static)/`. Both are on the Files line.
2. **Clicks:** a scripted click in headless Chrome over the DevTools protocol, from a node script in the lane folder (not the repo).
   - It clicks the landing's links, watches the server log, and records the next URL.
   - If a click fails, I report the cause before planning the fix.
   - The hydration attribute mismatch is reported, not fixed, unless the click test ties it to the failure (root layout off the Files line).

#### 5. Proof
Pictures go only under `~/Buildo-scratch/lanes-20261130/web-walk-474/lane/`. Nothing is added to the repo.
- **Desktop:** `Chrome --headless=new --screenshot --window-size=1440,H --host-resolver-rules="MAP maxbld.ca 127.0.0.1"`. The artifact and mocks are opened as files.
- **True 390 px:** the same scratch node script drives Chrome over the DevTools protocol (`Emulation.setDeviceMetricsOverride` width 390, mobile true, scale 2) and saves `Page.captureScreenshot` with captureBeyondViewport. This bypasses the 500 px window floor.
  - If it does not give 390, I say so and do not claim phone width.
- **Pairs:** one built-and-mock pair per page per width, section crops for the landing, and an index file listing each pair with its finding numbers.
- **Signed-in pages:** pictured with a test-stack session cookie the operator's walk already uses. If none can be made without a database write, I mark them UNVERIFIED.

#### 6. Commits, tests first, and what moves
Each commit is red first through the hook, then green, using the D1 trailers. The order:
1. **Shared header, footer layout, text links, widths, type scale** (StaticBinding.tsx, footerNode.ts layout only, globals.css only if a token is owed). Red: static-web-binding.ui and site-footer cases pin the new classes and the text-link form.
2. **Sign-in shell** (LoginForm.tsx, F16 content, maxbld-actions.ts terms at sign-up). Red: LoginForm.ui, maxbld-auth cases.
3. **Landing** (StaticBinding.tsx, maxbld-landing.ts two-value figures and the alert card value, F06 web_landing content and page rows). Red: web-landing.ui and .logic.
4. **Help** (form per Q3; web_help content and rows).
5. **Terms, Privacy, Plans signed out, checkout pages** (host-policy.ts, the subscribe page and actions, F06 content and rows). Red: web-subscribe, host-policy.
6. **Account, delete account, scheduled-for-deletion page** (moves to the shell).
7. **Icon fix.**
8. **Specs:** dated notes in Spec 126, 128 §4 and 135 (new FE row if a part is ruled), regenerated Spec 136 and the 127 reports, the queue row.

**Readers of what moves:**
- ON the Files line:
  - every web golden under src/tests/fixtures/surfaces/web_*;
  - static-page.logic (T1 page count, T3 one footer, T4 header hrefs, T5 mounts);
  - static-web-binding.ui (g, g2, g3, act classes);
  - web-landing.ui and .logic (N4 three rows, figure regex, the top bar);
  - web-account.logic, web-subscribe.logic and .ui;
  - site-footer.logic (T13 byte pins of the search and report footers: they must stay byte-identical, so only the static layout changes);
  - site-footer.ui, site-footer-route.ui;
  - search-web-binding.ui (must not move);
  - web-daylight.logic;
  - surface-conformance (S-sbind string count, mounts count);
  - surface-validate.logic stdout pin (strings, goldens);
  - admin-media.golden (fresh.size);
  - report-colours.logic and mobile/tailwind.config.js and reportScreens.golden (pin 40) if a token is added;
  - LoginForm.ui (Buildo branch byte pin A0);
  - maxbld-auth.logic;
  - host-policy.logic (the /subscribe class);
  - maxbld-web-pages.logic (walk count; new files);
  - auth-class-parity.infra;
  - census web-product.json and the F06/F16 descriptors (guards.session of web_plans);
  - static-page.schema.json if a role is added;
  - bindings.json only if Q3 adds a binding to a mount;
  - the 127 reports;
  - Spec 126, 128, 135, 136.
- OFF the Files line:
  - src/lib/surfaces/maxbld-subscribe.ts (the plans page reads, signed out);
  - src/tests/subscribe.security.test.ts (pins /subscribe to /login at :49) and src/tests/choose-plan-action.infra.test.ts (the signed-out choice);
  - src/components/surfaces/web/FormBinding.tsx (only if Q3 picks it; no edit expected, a mount import);
  - src/tests/surface-registry.infra.test.ts (only if a new component file is added; none planned);
  - src/app/layout.tsx (only if the hydration attribute is fixed);
  - src/lib/auth/maxbld-terms.ts (read only, no edit expected);
  - scripts/surfaces/_schema/census/admin-*.json (no).

**Measured by me, because I cannot run the web suite:**
- the no-maths scan in memory (scanModules, as done for f7d26ddc9);
- the R-13 ownership walk in memory;
- surface-validate --check, the generators' --check, typecheck;
- the phone suite (`npm run test:ci` in mobile) and phone typecheck.

Tests that read files from disk (no-maths, registry, mcfront-proof, the generated-only lock) are not picked by the hook. They are measured in memory as above, and only the station proves them.

**Extra paths for the Files line (RR-0570):**
src/lib/surfaces/maxbld-subscribe.ts, src/tests/subscribe.security.test.ts, src/tests/choose-plan-action.infra.test.ts, src/lib/auth/maxbld-after-sign-in.ts, src/lib/auth/require-parcel-tool-page.ts, src/tests/parcel-checkout-actions.infra.test.ts
(add src/app/auth/callback/route.ts if the box is also on Log in, option B)

(subscribe-routes.logic.test.ts:32 already expects /subscribe public in classifyRoute, so it does not move. Add src/components/surfaces/web/FormBinding.tsx only if Q3 = a; add src/app/layout.tsx only if the hydration fix is approved.)

#### 7. task-480 and task-479
- **task-480** (the web search page) should draw the same header builder, the static `FooterLayout`, the text-link form and the type scale from `WEB_STATIC_LAYOUT`, not its own copies. SearchBinding today builds its own header and passes its own footer layout. Card 9 leaves SearchBinding unchanged so the search golden pins stay byte-identical.
- **task-479** loses the landing's three details and the red link (back here by RR-0581). It keeps the phone pages in Daylight.

#### 8. Open questions (only those the rulings and mocks do not answer)
- **Q1. Wordmark and tagline.** v8 web pages draw the wordmark alone in the white bar. The sign-in pages draw wordmark plus "LOT INTELLIGENCE" tagline in the 430 column. The landing draws "Lot Intelligence" as the hero lockup. Which one goes on every page (RR-0583)?
  - Recommend: the bar with the wordmark on every page, and the tagline under the wordmark only on the sign-in pages, as drawn.
  - Cost: none beyond the plan.
- **Q2. One footer.** The landing footer band (wordmark, Pricing, Terms, Privacy, Help, legal, ©) differs from v8 `.wfoot` and from the small sign-in footer.
  - Recommend: one `footerNode` with these three layouts, each page as its mock draws.
  - Cost: none. The alternative, one look everywhere, departs from v8 on two of the three.
- **Q3. Help form.** STATIC draws no inputs.
  - (a) Recommend: render the form with the existing FormBinding (RJSF) under the help page. Cost: a small schema file plus one mount import; FormBinding.tsx joins the Files line.
  - (b) Alternative: add input roles to STATIC. Cost: new closed-list parts and a ruling.
  - Send: not mail (RR-0589); options in section 3c, none picked.
- **Q5. Sample frame.**
  - Recommend: build the frame's still look now (bar, inset stage, Skip pill, height), and leave the progress line, Replay and animation with the loading-animation card (RR-0548 Q1 B).
  - Cost: the frame still shows the app's loading lines during the demo.
- **Q6. Checkout success "Go to Lookup".** The web lookup is off (`MAXBLD_WEB_LIVE` false).
  - Recommend: keep the app line and leave Go to Lookup out until web search is live.
  - Cost: one drawn button missing.
- **Q7. Signed-in header** (Lookup, Tracked Lots, Account).
  - Recommend: Account only until those web pages exist.
  - Cost: two links missing against the mock.
- **Q8. Terms and Privacy titles and Privacy entry words.** v8 says "Terms of Service" and "Payment (Stripe)", while the built drafted legal text uses other words.
  - Recommend: v8 words for titles and contents, drafted body text kept.
  - Cost: content edits only.

#### 9. Size, time, UNVERIFIED
**Size:**
- about 8 commits;
- StaticBinding.tsx about 250 lines changed, LoginForm.tsx about 120, maxbld-landing.ts about 40;
- about 12 content and page-row files;
- about 60 goldens regenerated;
- about 20 test files.

**Time:** two to three lane sessions, plus a round 4 review and the station.

**UNVERIFIED:**
- why the plan boxes show two by two at 1440;
- the /icon.svg cause;
- whether clicks fail, and why;
- whether a true 390 px capture works;
- whether the signed-in pages can be pictured without a database write;
- whether any new colour token is needed;
- whether choose-plan-action.infra reads the signed-out path as written (I will read it at build).

#### Walk fix plan v1, dated addition 2026-11-30 (RR-0590, RR-0591)
- Terms box (RR-0591): option A of section 3b. The box is on Create account only; no box on Log in. A first-time Google user (no tos_accepted_at recorded) is sent to the sign-up route showing only the box and Continue; maxbldAcceptTermsAction records the time (server-stamped, only while empty). src/app/auth/callback/route.ts stays off the Files line; the redirect for a missing terms time lives in maxbld-after-sign-in.ts and require-parcel-tool-page.ts (both already on the Files line).
- Help Send (RR-0590, the orchestrator's reading of the operator's "a", not yet confirmed by him): the Contact us form is drawn as in the mock (Topic, Your email, Message) and Send message is switched off, with one line beside it, until the server part exists; no log action, no table, no mail. Proposed line, for his wording: "Sending from this page is coming soon." Option 1 of section 3c; options 2 to 4 are dropped.

#### Walk fix plan v1, dated addition 2026-11-30 (RR-0594)
- Terms (supersedes the RR-0591 addition's callback line): the box is on Create account. ONE server-side terms check runs wherever a signed-in person enters MaxBLD or starts a checkout: the subscribe page and its actions choosePlan and startParcelCheckout, success and cancel, the account pages, and requireParcelToolPage BEFORE its entitled check. A recorded acceptance shows nothing; none recorded (a first-time Google user, an older phone-made account) shows the same single box once (the sign-up route showing only the box and Continue), then the person carries on to their target. The acceptance time is recorded by the server from a confirmed session, never from the unconfirmed sign-up return and never from client metadata. src/app/auth/callback/route.ts and src/tests/parcel-checkout.infra.test.ts join both Files lines. Tests first, including: a signed-in user with no terms reaches no page and no action that creates a checkout; every sign-in path (email log in, Google from either page, reset and set password, a phone-made account). Before building: verify the user_profiles foreign key and how the phone records acceptance per trade.
- Plans page public: only /subscribe goes public (success and cancel stay authenticated); readPlans gets a signed-out branch; a test proves a signed-out choosePlan and portal call still return NOT_SIGNED_IN and create nothing.

## Implementation Notes
Dated note 2026-11-28 (M-246, prior text kept; RR-0548 · task-474 · Backlog; operator, verbatim: "Q1b Q2B Q3A")

Dated note 2026-11-28 (M-246, prior text kept; RR-0549 · task-474 · Backlog; operator, verbatim: "1-5 the with examples are much better. They are all approved")

2026-11-29 taken on the board at lane launch (lane BL-MCWEB474, worktree /Users/brettpreston_macmini/Buildo-wt-mcweb474, branch wf2/mcweb474), RR-0240

2026-11-29 commit 0 (lane BL-MCWEB474): the MF-100 queue row (registered here, before any build commit, per Spec 126:72 and the MF-99 commit 0 form 0cb350264; the plan lists the row with the work, a departure recorded in the lane report), prereg-MF-100-1.json (round 212, claimed in ~/Buildo-scratch/ids/round-212; no by-law path, nothing moves; totals copied from prereg-MF-52-2.json) and the panel record docs/reports/panels/MF-100.json. Base wf2/board dd6ef7e91 holds cards 7, 8 and 3 folded. RR-0556 (MD:2874) approves the keep-failed sentence verbatim: "We couldn't keep your account. Try again.". The MF-100 row names task-476 for the sign-in pieces left out (RR-0548 Q2 B, RR-0557).

2026-11-29 commit 1 (lane BL-MCWEB474): prereg-MF-100-2.json (round 213, claimed in ~/Buildo-scratch/ids/round-213), superseding prereg 1: rules gain FE-61 and FE-62 (ids claimed in ~/Buildo-scratch/ids/FE-61 and FE-62), the two Spec 135 rows committed alone next; nothing else moves.

2026-11-29 commit 2 (lane BL-MCWEB474): Spec 135 rows FE-61 (the one Daylight table; look retired; RULED by RR-0546, lock src/tests/surfaces/web-daylight.logic.test.ts) and FE-62 (parts N1 to N5; RULED by RR-0549, lock src/tests/surfaces/static-web-binding.ui.test.tsx), dated notes on FE-59 and FE-60, Next free id FE-63; Spec 136 and the generated files regenerate in the Group A commit.

2026-11-29 Group A red (lane BL-MCWEB474): tests first, staged alone with this task file (T1 maxbld-web-pages, T2 web-daylight, T3 static/search/subscribe/landing bindings under the light provider, T4/T5 web-daylight-colour-only with the 37 *.web.pre.json copies, T6 maxbld-auth Buildo pin and MaxBLD Daylight, T12 look pins rewritten); the refused commit attempt is the red evidence (lane dir red-groupA.out).

2026-11-29 A0 (lane BL-MCWEB474): the Buildo branch of LoginForm pinned byte for byte (sha256 03f898f94272... of renderToStaticMarkup(<LoginForm/>), read from the red attempt on the unedited file), committed green alone before the first edit of LoginForm.tsx (PLAN-474-v1 T6).

2026-11-29 Group A (lane BL-MCWEB474): the mechanism, colour only. Parcel-tool layout forced light with the paper wrapper and Inter (FE-62 N2); StaticBinding one Daylight table (card 7's values), the second table, the swap, LOOKS and the act throw deleted, boxes four across; look removed from the schema and the 18 page rows; SearchBinding table to report-* by the task-322 map; renderMaxbld and TermsAcceptClient to report-*; 21 goldens regenerated by the repo builder (19 moved + the 2 web_plans states that draw boxes; the plan read six web_plans goldens, measured two); mechanical check: every changed golden line is a className line (0 of 1118 not). Spec 136 and surface-rule-map regenerated; system map regenerated. Departure: the new globals.css tokens (report-band, report-wordmark, report-amber-hi, the two shadows) move to Group C, where the landing uses them: every --color-report-* key has a mobile twin pinned by src/tests/surfaces/report-colours.logic.test.ts and mobile/ is off this card; Group A uses report-amber/90 for the hover. The 375 px render of T3 is not built: jsdom draws no layout (UNVERIFIED by test; the walk checks it).

2026-11-29 Q2 B red (lane BL-MCWEB474): maxbld-auth.logic.test.ts (Show on every password box, the two hint lines, nothing else new) and LoginForm.ui.test.tsx (the toggle) staged alone; refused attempt saved as red-q2b.out.

2026-11-29 Q2 B (lane BL-MCWEB474): Show on every MaxBLD password box (password.show "Show", password.show.label "Show password", a type=button toggle with aria-pressed), the hint password.hint "At least 6 characters." under the new password of create account and set password, set.mismatch reused under the confirm box; the busy labels unchanged. Departure for the grounder: the auth content test refuses any digit; password.hint is its one named exception, and a new case pins its digit to supabase/config.toml minimum_password_length = 6, so the hint cannot drift from the GoTrue setting.

2026-11-29 Group B first commit (lane BL-MCWEB474): the 37 src/tests/fixtures/surfaces/*/*.web.pre.json copies and src/tests/surfaces/web-daylight-colour-only.logic.test.ts deleted (T4 and T5 held them for the Group A colour commit only, PLAN-474-v1 T4: "deleted in Group B's first commit"); Group B and C move structure, each diff read against the section 3 table.

2026-11-29 Group B red (lane BL-MCWEB474): T8 in static-page.logic.test.ts (header, © row, Contents and Back to contents on Help, Terms and Privacy; prose sections drawn with their id; planted: a Contents link to an absent id, a page without the © row), with the T3 footer pin and the T4 in-page anchor reading, staged alone; the refused attempt is red-groupB.out in the lane dir.

2026-11-29 Group B (lane BL-MCWEB474): the plain pages to frames 18 and 19. The one footer gains the copyright row last on every page (footer.copyright "© MaxBLD", the search page's own string, in every F06 content file; footer kind role copyright in static-page.schema.json, drawn by the shared footerNode unchanged). Terms and Privacy: the Contents section (contents.heading "Contents", one link per numbered section whose text is that section's own heading key, href /terms#sN or /privacy#sN) and one prose section per numbered heading ending with Back to contents (contents.back, href #contents); StaticBinding draws a prose section with its id. The header (MaxBLD home, Log in) was already built (SEARCHFIX.3); Log in is the existing nav.sign_in, so the new words are only "Contents" and "Back to contents". 25 goldens regenerated by the repo builder (every page's footer gains the © row; every prose section its id; Terms and Privacy split). Departure: the © row is on every page, not only Help, Terms and Privacy, because T3 pins one footer on every page (static-page.logic.test.ts) and every v8 frame draws it.

2026-11-29 (orchestrator decision, D3): mobile/tailwind.config.js joins the Files line for the phone twins of the three new report colour tokens and two shadows the plan names (report-colours.logic.test.ts:13 requires a twin per --color-report-* key); no phone page changes.

2026-11-29 Group C tokens red (lane BL-MCWEB474): report-colours.logic.test.ts gains the map entries band, wordmark and amber-hi (the landing artifact's values, landing-v11/src.html:64, :67) and a case for the two shadows (--shadow-report-small = --sh-1 :70, --shadow-report-deep = --sh-3 :72) with their single-shadow phone twins and the contrast of the new colours; staged alone; refused attempt red-tokens.out.

2026-11-29 Group C tokens (lane BL-MCWEB474; orchestrator decision D3): globals.css gains --color-report-band #ebe5da, --color-report-wordmark #b45309, --color-report-amber-hi #fbbf24 and --shadow-report-small (--sh-1), --shadow-report-deep (--sh-3), the landing artifact's values (landing-v11/src.html:64, :67, :70, :72); their twins join mobile/tailwind.config.js (colors and boxShadow blocks only; no phone page uses them). Group A's stand-in hover:bg-report-amber/90 on the sign-in and accept-terms primary buttons becomes hover:bg-report-amber-hi (Small Pages v8 login.html:127 .btn.p:hover, landing-v11 src.html:100). Phone typecheck clean; emit-mobile-surfaces --check ok.

2026-11-29 Group C red (lane BL-MCWEB474): T7 in web-landing.ui.test.tsx (top bar, N1 icons, N3 sub line, the four trial terms, the two-level figure and the band, N4 pill and option rows, one frame with no View report drawn, the offer line; planted: a second sample region, an unknown icon), T11 the favicon row in host-policy.logic.test.ts, T13 the shared footer pin in site-footer.logic.test.ts (hashes taken at 8be0a902a, before the Group C edit), with the landing ui pins moved by the new spans; staged alone with the implementation set aside; refused attempt red-groupC.out.

2026-11-29 (operator ruling RR-0566, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md, last section): src/lib/surfaces/web/theme.generated.json joins the Files line, the generated web theme of src/app/globals.css (scripts/surfaces/emit-web-theme.mjs; surface-conformance.logic.test.ts C-11 requires it fresh after the D3 tokens). Operator, verbatim: "yes the lane can't commit it. - My recommendation: yes. It is the same kind of edit as adding mobile/tailwind.config.js under D-95, which went through without a refusal."

2026-11-29 Group C (lane BL-MCWEB474): the landing to landing-v11 per PLAN-474-v1 section 3 (top bar, lockup with the house mark, headline, the N3 sub line, the arrow on the main button, the four trial terms, the fine print, one frame for the demo and the sample with the shared View report not drawn there, the split uses section, the figures band and sheet in two levels, numbered steps with the N4 pill and option rows, the offer line, ticks), the two-tone wordmark on every page, staticIcons.tsx (N1), the favicon and its host row /icon.svg, theme.generated.json regenerated (RR-0566). Not built and recorded (D14): the frame bar label, the trial box ring and filled button, the landing footer's wordmark, Pricing link and band.

2026-11-29 Group D1 red (lane BL-MCWEB474): src/tests/account-deletion.infra.test.ts (T9 lib part: the closed outcomes, the Stripe marker, one cancel per account, no Stripe call on a keep of a kept account, one window constant and the four typed comparisons with a planted 29, no client importer) and src/tests/property/account-deletion-window.property.test.ts (fast-check: open below 30 days, closed at 30 and above) staged alone with the move set aside; refused attempt red-d1.out.

2026-11-29 Group D1 (lane BL-MCWEB474): the pure move. NEW src/lib/auth/account-deletion.ts holds requestAccountDeletion and keepAccount, the two routes' bodies moved unchanged (same statements, order, log tags, the KNOWN GAP note, the rule not to clear cancel_at_period_end), DELETION_WINDOW_DAYS, daysElapsedSince and windowExpired (exactly the old daysElapsed >= 30); the routes keep their auth, try/catch and responses, every outcome mapped to the same status and body; the reactivate route keeps PROFILE_SELECT_SQL and runs it through the inTxn callback (CLOSED_INTERPOLATED_SET unchanged). The entitlement route and maxbld-account.ts read the one constant. src-sql-ledger.json regenerated; the descriptor and census evidence lines that cite the two routes by line remapped by their cited text to the new route or lib lines (contract_user_profile_delete, contract_user_profile_reactivate, shell_app_root, contract_parcels_entitlement, mobile_parcel_account, census contracts.json and mobile-product.json); the surface registry regenerated. Departure D17: the non-null pin of src/tests/non-null-assertion-comment.logic.test.ts is a ceiling whose header says only task-441 edits the list; the route now holds 0 of its 1 and the new file holds none, so the pin is not edited.

2026-11-29 Group D2 red (lane BL-MCWEB474): src/tests/maxbld-account-actions.infra.test.ts (g)-(l) (T9 actions part: no session or a non-uuid id does nothing and goes to /login; no argument; delete calls the lib once then signs out scope local only after success then lands on /account/deleted; a thrown or no-profile delete signs nobody out and returns DELETE_FAILED; keep passes the uid alone and lands on /account, past the window too; a thrown keep or no row returns KEEP_FAILED; logError carries { uid, stage } only; redirects last outside try; next.config sets no serverActions.allowedOrigins and no auth cookie is SameSite none) staged alone with the actions unbuilt; refused attempt red-d2.out.

2026-11-29 Group D2 (lane BL-MCWEB474): maxbldDeleteAccountAction and maxbldKeepAccountAction in src/lib/supabase/maxbld-actions.ts, no argument; the uid from the server client's getUser() with isUuid, else /login; delete calls requestAccountDeletion, then the existing signOutHere (scope local, the file's one sign-out call), then /account/deleted (a failed sign-out with the session present goes to /account?error=SIGN_OUT, the page's existing line); no_profile or a throw: DELETE_FAILED, no sign-out; keep calls keepAccount(uid) and lands on /account for kept, not deleted and past the window; not_found or a throw: KEEP_FAILED; logError '[maxbld/delete-account]' / '[maxbld/keep-account]' with { uid, stage } only; each redirect last, outside any try.

2026-11-29 Group D3 red (lane BL-MCWEB474): T10 in src/tests/surfaces/web-account.logic.test.ts (the Delete link in the six states but pending deletion; Keep with days left or no date; past the window the date and Log out only, planted Keep caught; KEEP_FAILED draws the keep-failed sentence; no plans link while pending; card 8's exclusion flipped to require the delete words byte for byte; new section (i) the web_account_delete page, its states, words, the 30 days equal to the constant, readAccountDelete, the two mounts), static-web-binding.ui.test.tsx (the two acts, actDanger and the amber Keep, the g3 goldens; the plant moved to 'reactivate'), static-page.logic.test.ts (the act enum pin; the task-468 plant 'an act outside the four' moved to 'reactivate'), T11 host-policy.logic.test.ts (the two rows, no API row, planted missing row); staged alone with the pages unbuilt; refused attempt red-d3.out.

2026-11-29 Group D3 (lane BL-MCWEB474): the act list gains delete_account and keep_account (schema enum, ACT_ACTIONS, SUBMIT_ACTIONS through ACT_ACTIONS, StaticActions); Delete draws with the new actDanger key (the outlined row, text-report-no), Keep with the plan button's amber action key. web_account: the Delete account link (/account/delete) in its own section after Log out in the six states but pending deletion; the pending-deletion state draws opening.deleted.title and Keep (opening.deleted.keep) while days remain or the stored date is unreadable (windowExpired of the one home), else account.title, the date line and Log out only; KEEP_FAILED (a new closed code, neutral line elsewhere) draws account.keep_failed "We couldn't keep your account. Try again." above Keep. NEW surface web_account_delete S-102 (descriptor, content in the phone's words byte for byte, page rows static, error, unauthorized; census entry; converted manifest; bindings mounts), mounts (static)/account/delete/page.tsx (session first, a pending person sent to /account, Delete posts maxbldDeleteAccountAction) and (static)/account/deleted/page.tsx (the public page after Delete, no read); host rows /account/delete (authenticated) and /account/deleted (public) in host-policy.ts (owner y at push); goldens regenerated (10 web); registry and review queue regenerated; count pins moved (surface-conformance, surface-validate, admin-media goldens, maxbld-web-pages walk).

2026-11-29 (orchestrator decision D-97 under the six criteria, ~/Buildo-scratch/DECISIONS-PREAPPROVED-20261108.md, last section; precedents D-95, D-96, RR-0566): mobile/__tests__/fixtures/surfaces/mobile_parcel_account.goldens.json joins both Files lines, the generated phone copy of the mobile_parcel_account goldens (scripts/surfaces/emit-mobile-surfaces.mjs; one hash line per golden). Reason: D1 (c3df174d0) moved the evidence lines of mobile_parcel_account.descriptor.json and the goldens store that descriptor's hash (scripts/surfaces/screen-checks.mjs:295), so surface-conformance C-1 and surface-validate FE-13 were red from c3df174d0.

2026-11-29 Group D4 (lane BL-MCWEB474): tests/e2e/scenarios.json, the web delete_account step re-owned from MF-52 to MF-100 with route /account/delete; it still waits on the MF-79 second pass (the signed-in browser journey), as the account step does. No red test: the catalogue lock (src/tests/mctest/catalogue.infra.test.ts:49) already requires every owner to be a queue row, and MF-100 is one.

2026-11-29 Group E (lane BL-MCWEB474): dated notes, prior text kept: Spec 126 §11b.3 (fe.53: the rows read are web_landing, web_login, terms and web_subscribe*, the §11b.7 amendments read are the W3 note of MF-86 and the two W8 notes of MF-52; one Daylight table, look retired, the new surface), §11b.4 (no new library; the tokens with their phone twins, D-95; Inter through next/font; the inline icon list) and §11b.7 (web account delete: the link, Keep, the two pages); Spec 117 §3.4 (RR-0546 verbatim: Daylight, no toggle), §4.1 (Inter 400, 600, 700, 800 on the MaxBLD web) and §6.1 (the web search palette is Daylight); Spec 128 §4 (the closed-list changes: look removed, the two acts, the emphasis and visual roles, the icon list, KEEP_FAILED, the closed state name unauthorized); Spec 96 §10 (the web path, the window constant's home); Spec 95 Steps 3a and 3b (the one home and the web actions; the plan's §6.3 and §6.4 are not headings of Spec 95, so the note sits under Steps 3a and 3b). Queue: dated notes on MF-76, MF-52, MF-86 and MF-92; the MF-100 status line replaced. StaticBinding header note for the two acts. Generators: the system map regenerated (npm run system-map; its drift test system-map.infra.test.ts); Spec 136 handbook, the surface registry and the 127 reports and the rule-lists page checked current by their own --check.

2026-11-29 output review round 1 (lane BL-MCWEB474): context-r3.md; the code-review lens on 8 lens-input chunks of the whole task diff, 41 findings (3 HIGH, 10 MED, 22 LOW, 5 NIT), outputs and inputs in docs/reports/lanes/2026-11-29/BL-MCWEB474 with TASK and FINDINGS.md. Grounder owed.

2026-11-29 round-1 fix (lane BL-MCWEB474; grounder Cairn-Ground-O474 FIXES.md Groups 1 and 2, the MEDs p3#1, p3#2, g474#2): the reactivate contract's response citation reads reactivate/route.ts:37, :60 (the response return at HEAD; was :172) in contract_user_profile_reactivate.descriptor.json and its census row in census/contracts.json; the keep write is cited at src/lib/auth/account-deletion.ts:295-302 (the UPDATE user_profiles SET account_deleted_at = NULL of keepAccount; was :85, the delete write) in shell_app_root.descriptor.json and its census row in census/mobile-product.json. Red: the descriptors alone, generate-surface-registry --check named both as descriptor drift (red-r1fix.out); green: the census rows, --write, the check clean (181 rows); current-checks green.

2026-11-29 g474#1 and D22 (lane BL-MCWEB474; RR-0567, operator, verbatim: "follo-up card approved for card 9, 2. same follow up card - add it 3 3. add this to the follow card as well 4. yes add it - approved", MORNING-DECISIONS.md:2932): a dated note in Spec 126 §11b.7 records that the landing's sample frame bar (landing-v11/src.html:138, :429-435), the marked trial box (:316, :521-523), the landing footer band with wordmark and Pricing (:331-336, :536-546) and the red Delete account link (small-pages-v8/account.html:130, :282) are NOT built by card 9 and are owed to task-479, gaps not accepted differences; a dated note in Spec 117 scopes the Daylight note: the web is done by card 9, the phone's remaining pages are owed to task-479 (RR-0545, RR-0546 unchanged).

2026-11-29 output review round 2 (lane BL-MCWEB474): context-r4.md; the code-review lens on 9 lens-input chunks of the whole task diff at f353836bf, under the round-1 names; 39 findings (2 HIGH, 3 MED, 23 LOW, 11 NIT) in docs/reports/lanes/2026-11-29/BL-MCWEB474/FINDINGS.md. Grounder owed (round 2).

2026-11-29 (lane BL-MCWEB474, on the orchestrator's word): the Review round 2 line is taken out of the Final Summary and moves into the closing commit, because the close numbers the current round as 1 plus the Review round lines already in HEAD's Final Summary (scripts/hooks/check-lane-close.mjs:285-287); with the round 2 line committed before the close, the close asked for a round 3 line, which would mislabel the record.

2026-11-29 (orchestrator decision D-98 under the six criteria, ~/Buildo-scratch/DECISIONS-PREAPPROVED-20261108.md, last section): the card goes back to RUNNING for a test-only fix. The push-station suite on 9415f2870 failed at the phone tests, 2 of 1121 (~/Buildo-scratch/push-station/runs/9415f2870-20261129-122217/mobile-tests.log): mobile/__tests__/accountScreens.golden.test.ts reads DELETION_WINDOW_DAYS from src/app/api/parcels/entitlement/route.ts, which D1 (c3df174d0) moved to src/lib/auth/account-deletion.ts; mobile/__tests__/reportScreens.golden.test.ts pins 35 report token names in mobile/tailwind.config.js, and D-95 added five (40). Both test files join both Files lines.

2026-11-29 D-98 test-only fix (lane BL-MCWEB474): mobile/__tests__/accountScreens.golden.test.ts reads DELETION_WINDOW_DAYS from src/lib/auth/account-deletion.ts (the same regex with export allowed) and asserts the value is defined; mobile/__tests__/reportScreens.golden.test.ts pins 40 report colour keys, naming the five D-95 added (report-band, report-wordmark, report-amber-hi, report-small, report-deep). Searched mobile/__tests__ and src/tests for other readers of the moved constant, of entitlement/route.ts and of tailwind.config.js counts: none other stale (the web suite passed at the station). Phone suite npm run test:ci in mobile: 70 of 70 suites, 1121 of 1121 tests (was 2 failed); phone typecheck rc=0.

2026-11-29 output review round 3 (lane BL-MCWEB474; D-98): context-r5.md; the code-review lens on 9 lens-input chunks of the whole task diff at 2ad688a01 under the same names; 43 findings (3 HIGH, 10 MED, 20 LOW, 10 NIT) in docs/reports/lanes/2026-11-29/BL-MCWEB474/FINDINGS.md. Grounder owed (round 3).

2026-11-29 round 3 ruled (grounder Cairn-Ground-O474): 29 CONFIRMED (1 MED, 11 LOW, 17 NIT), 14 REJECTED; GROUNDER.md and TRIAGE.md recorded byte for byte; check-lane-close --outcomes: checked 29 ids. out-code-review-p1#1 (MED, the MF-100 queue row FE line form read by mcbylaws-queue-check.mjs:178) takes ruling:RR-0385 and is fixed by the orchestrator in the board commit that flips MF-100 to DONE.

2026-11-29 (operator ruling RR-0571, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2949, verbatim: "yes to both - let me walk it"; orchestrator decision D-99, ~/Buildo-scratch/DECISIONS-PREAPPROVED-20261108.md:548): the card goes back to RUNNING. The push-station web suite on 8ab228430 failed 3 of 29877: surface-registry.infra R-13 (src/components/surfaces/web/staticIcons.tsx owned by no surface), report-no-maths FE-05 (five hits in StaticBinding.tsx brandOf, twoLevels, optionRows) and the mcfront-proof canary b control (its no-maths lock). scripts/surfaces/platform_shared/F14/surfaces/binding_web_static.descriptor.json joins both Files lines (D-99); a fourth round is approved and the three-row cap of the landing option rows moves to the server (RR-0571; Spec 126 section 5.3).

2026-11-29 R-13 fix (lane BL-MCWEB474; RR-0571, D-99): binding_web_static owns src/components/surfaces/web/staticIcons.tsx by declaration (identity.owns.components in its descriptor and its census row in census/web-product.json, a dated sentence in its notes); the surface registry regenerated (11 unowned components, the pinned set of surface-registry.infra.test.ts:213, which is not edited). The ownership walk run in memory over the six census shards: 11 unowned, staticIcons.tsx owned.

2026-11-29 FE-05 red (lane BL-MCWEB474): the server cap pin in src/tests/surfaces/web-landing.logic.test.ts (optionsView keeps at most three summary items, planted six cut to three; readLanding sends report.options) staged alone with the implementation set aside; refused attempt red-fe05.out.

2026-11-29 FE-05 fix (lane BL-MCWEB474; RR-0571; Spec 126 §5.3): StaticBinding.tsx holds no arithmetic and no literal but 0 and 1: brandOf splits at the edges of the two-tone word with lookarounds and destructures the anchored match; twoLevels uses the file's one-slot check (indexOf, lastIndexOf; the :528 precedent); optionRows takes rows.at(-1) and draws the rows it receives; the three-row cap is the server's (maxbld-landing.ts LANDING_OPTION_ROWS, optionsView, sent as report.options; StaticReport gains options; the tree's options key reads derived options). The two web_landing goldens regenerated (that key only). The no-maths scan's own scanModules run in memory: 18 modules, 0 findings. The drawn wordmark, figure and rows are pinned by static-web-binding.ui.test.tsx:193 and web-landing.ui.test.tsx:184 (Max + BLD in report-wordmark), web-landing.ui.test.tsx figure case (value and label spans) and the N4 case (three option rows); the server cap by the new web-landing.logic.test.ts case.

2026-11-30 (lane BL-MCWEB474): the operator walk of 2026-11-30 on f7d26ddc9 FAILED (the landing and the small pages do not match the Lot Intelligence artifact and Small Pages v8); rulings RR-0581 to RR-0589 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md); findings ~/Buildo-scratch/lanes-20261130/web-walk-474/WALK-FINDINGS-20261130.md with REVIEW-A-signin-family.md and REVIEW-B-help-terms-plans.md beside it. The walk fix plan v1 is added under the Implementation Plan (also ~/Buildo-scratch/lanes-20261130/web-walk-474/lane/FIX-PLAN-v1.md); six paths join both Files lines (the plan's RR-0570 list).

2026-11-30 (lane BL-MCWEB474): RR-0591 (terms box on Create account only, option A) and RR-0590 (help form drawn, Send switched off with one line, wording proposed for the operator) added under the walk fix plan as a dated addition. The plan lens stage (rule-lists.mjs plan-prep review) refused before writing any file: task-474 is RUNNING, not LATER or WAITS.

2026-11-30 walk fix step 1 red (lane BL-MCWEB474; RR-0583, RR-0593): static-web-binding.ui.test.tsx (s1) pins the shared parts: the one header bar first and full width with text-link wordmark and nav (44 px, focus-visible), the footer outside the column in the v8 .wfoot order (legal, links 13/18, copyright; its links stay Buttons, footerNode.ts unchanged), the column width from the content (608, 768 with Contents, the whole container on the landing and plans, 480 with the mark) and the v8 type scale; staged alone with the change set aside; refused attempt red-step1.out.

2026-11-30 walk fix step 1 (lane BL-MCWEB474; RR-0583, RR-0593): StaticBinding.tsx draws the one header bar (full width, 64 px, sticky, white .95 with hairline; wordmark 800 24/28 and nav 500 15/20 as text links, 44 px, focus-visible; the landing's small Start free trial stays a button) from the page's first hero, the content in one container (artifact .c: max 1224, gutter 32/16) with the column width read from the content (608; 768 with Contents; the whole container on the landing and plans; 480 with the mark), and the footer in a full-width band (v8 .wfoot: page colour with a hairline; the landing on the band colour) in the order legal, links (13/18, still the shared builder's Buttons; footerNode.ts unchanged), copyright (the 28 footer rows of static-page.json reordered); prose links are underlined text links (v8 .link); the type scale is v8 (h1 28/34, h2 18/24, body 16/24). bindings.json dated note. 28 web goldens regenerated.

2026-11-30 (lane BL-MCWEB474): RR-0594 added under the walk fix plan as a dated addition; src/app/auth/callback/route.ts and src/tests/parcel-checkout.infra.test.ts join both Files lines.

2026-11-30 walk fix step 2a red (lane BL-MCWEB474): web-landing.ui.test.tsx pins the bar on a phone (the in-page links hide at 640, 56 px) and the hero (spans inherit the line size so possible! is headline size; h1 800 64/68, 44/48 on a phone; the main button and the facts in one grid; centred facts with dots), values from landing-v11/src.html :96-135 and :352-367; staged alone with the change set aside; refused attempt red-step2a.out.

2026-11-30 walk fix step 2a (lane BL-MCWEB474): the bar on a phone (in-page links hidden at 640, 56 px, the small button .btn.p.sm) and the hero to landing-v11/src.html values (lockup 700 28/32; h1 800 64/68 -.038em, 12ch at 1080, 44/48 at 640, 38/42 at 360; sub 20/32, 17/27 on a phone; the main button 52 px 700 17/24 with its shadow and the trial facts in one inline grid, the facts centred 500 14/20 with a dot between them and the Then line on its own row; fine print 15/22 under a hairline; the copy column sticky at 88 px above 1080; on a phone the sample comes under the button and the fine print after it). A Text span now inherits the font of its line (Mantine Text set 16 px on every span: why possible! and the sub line were small). The landing goldens regenerated.

2026-11-30 walk fix step 2b (RR-0581, RR-0593): the sample frame still parts (frame bar with the house mark, Sample report, Report ready and the Skip pill to /#sample; the progress hairline; the demo area of the artifact height 562/550/510 that scrolls; the rounded inset stage; the caption under the card) and Know the lot (section 96/64, 5fr/7fr gap 64, h2 700 40/48, lede 19/30, uses rows 180 px), values from landing-v11/src.html :115-117, :136-154, :256-262, phone :338-394. Three hero roles join the closed list (frame, status, skip; skip is a link role) with three content keys (sample.bar, sample.status, sample.skip, drawn by src.html:432-433). The animation is not built (held).

2026-11-30 walk fix step 2c (RR-0581): the trust sheet to the artifact (landing-v11/src.html:264-273, phone :343-345, :370-373, :390): a 20-column sheet (heading 10, big figures 5, the five citywide figures 4 in one row), each cell a big number over a small grey label; citywideTexts splits each MF-62 template at its slot on the server into checked.citywide.<key> (the value) and checked.citywide.<key>.label (the rest); what-we-checked.ts and checked-text.json unedited.

2026-11-30 walk fix step 2d (RR-0581): the steps to the artifact (landing-v11/src.html:275-302, phone :376-377): section 96/64; three columns gap 32 (one of 560 at 1080); each step's picture in its framed panel (.vis 248/228) above the number (now on the title), title 22/30 and text 16/26 34ch; the search pill with its caret; the option rows as .gl/.gi (72 px thumbnail with the house mark, label 12/16 amber ink, name 14/19, max line 13/18). Not in this step: the step 3 alert card (its 'Now up to N sq ft' figure has no engine source in the artifact, sBig ILLUSTRATIVE W-1: needs a ruling); the option rows' label and name read 'not yet estimated' because the committed synthetic sample (web_landing.sample.json) carries no option label or title values (data, not layout).

2026-11-30 step 2d follow-up: the trust sheet and the steps list start at the content edge (ps-0, list-none; the picture showed a 20 px list indent).

2026-11-30 walk fix step 3A (RR-0599 item 4): the steps drawn as the artifact markup (landing-v11/src.html:275-310, :500-511): heading on one line (max-width none, :276); each step stretches its column; the built step picture out; step 3 the alert card (.acard: bell + sample address, New, one option row, Approved nearby pill) without the 'Now up to N sq ft' line (no engine source; ruling owed); 'Report' amber ink with a small TM (index.html .bpr-r/.bpr-tm).

2026-11-30 step 3A follow-up: each step label takes the full column width (step 1's panel was 259 of 365 in the 1440 picture). Correction to the step 3A note and commit d4c18831e's message: by RR-0601 the alert card DOES draw 'Can you build bigger? Now up to <b>N sq ft</b>', N the largest sized option of the committed sample (sample_bigger, server); the nearby pill reads 'Approved nearby' (the artifact's '· 12 Sample Ave' is a typed number, FE-05; it waits on the sample regeneration, RR-0602).

2026-11-30 walk fix step 3B (RR-0599 items 5, 6, 8; RR-0600 item 9): the landing plans as the artifact (src.html:311-329, :378-379): section 96 + hairline, heading 800 56/60 14ch, four equal cards (ring on the trial, amber vs outlined buttons at the bottom), price and / month on one line with the tax under, ticks over a hairline with the value and unit word in ink 600. Landing-only class set; the plans page unchanged.

2026-11-30 step 3B follow-up (the 1440 picture): the cards stretched to one height (items-stretch; Mantine Group centred them), the heading balanced (.h2 text-wrap balance), the close hairline the full width (.final border-top on the full-width section).

2026-11-30 walk fix step 3C (RR-0599 item 7): the landing footer laid out as the artifact (src.html:331-336, :539-545): top row wordmark left, Pricing and the footer links right; legal (72ch); copyright; 14/22, 48/64, on the band. The one shared footer section and texts unchanged (footerNode.ts unedited, T3): the wordmark and Pricing are the bar's own parts. The artifact's short words Terms / Privacy are not drawn (the shared footer texts read Terms of Service / Privacy Policy on every page, T3): a ruling is owed.

2026-11-30 step 3C follow-up (the 1440 picture): each footer link centres its words in its 44 px (src.html:335 .ln a inline-flex, align-items center).

2026-11-30 (RR-0602, RR-0603; ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md): scripts/surfaces/report-page-capture.ts joins both Files lines. Its captureLandingSample carries and applies the landing sample's own illustrative values (a landing-only source field in web_landing.sample.json) after buildPage; capturePages and the real report page goldens are unchanged. Its tests (src/tests/surfaces/web-landing.logic.test.ts, report-page.logic.test.ts) are already under src/tests/surfaces/.

2026-11-30 session 6 step 1 (RR-0602, RR-0603): the landing sample reads as the artifact (landing-v11/index.html:36-48, :636-644). web_landing.sample.json carries a landing-only illustrative field (option labels Option 1-3, the artifact's names, the alert figure 3,122, the nearby 12 Sample Ave); its response fixture gives the artifact's max build values (Option 2 1,650, Option 3 4,137; Option 1 not evaluated, the contract's not_evaluated list). captureLandingSample applies the field after buildPage (applyIllustrative); capturePages is untouched and a test proves every real page golden rebuilds byte for byte. The nearby pill reads 'Approved nearby · {value}' with sample_nearby from the sample.

2026-11-30 session 7 (RR-0601; orchestrator answer 3 on session 6's decisions): src/components/surfaces/web/LandingSampleAnimation.tsx (the one animation file) and src/components/surfaces/web/landing-sample.css (its styles) join both Files lines for step D, the landing sample box as the artifact plays it.

2026-11-30 session 7 step D (a) (RR-0601, RR-0603): the landing sample box as the artifact draws it. The hero demo part is LandingSampleAnimation (src/components/surfaces/web/LandingSampleAnimation.tsx, styles landing-sample.css imported by globals.css) in the frame area: the stage (scene svg slot, MaxBLD mark) and the checklist box below it fed by the demo lines; the still loading lines in the stage are gone. FE-05 scan: EXEMPT of exactly that path, applied to the walk and the modules, sandbox-locked; FE-05 row dated note in Spec 135, Spec 136 regenerated (orchestrator answers 3 and 4, inside RR-0601). C-8 names the component; binding_web_static owns it (R-13).

Session 8 (2026-11-30) step D (b) RR-0604: red tests first (web-landing.ui step D (b) block: the scene engine plays the sample box; option rows from the sample; seek 0/5 s/8.5 s/11.7 s/end; status and progress fill), then the engine port.

2026-11-30 session 9 (RR-0608, RR-0609; orchestrator brief, step 1): src/components/surfaces/web/sampleScene.ts joins both Files lines. It is the one web scene engine (the artifact engine moved out of LandingSampleAnimation.tsx unchanged), a neutral module the landing sample uses now and the web loading animation (task-481) imports later; LandingSampleAnimation.tsx becomes the thin wrapper (markup, useEffect).

2026-11-30 session 9 step 1 (RR-0608, RR-0609): the split, mechanical. The scene engine (TIMING to startSample, with sceneOptionsOf and the scene types) moves unchanged from LandingSampleAnimation.tsx into src/components/surfaces/web/sampleScene.ts (no React); LandingSampleAnimation.tsx keeps the markup, the facts and the useEffect start. The FE-05 EXEMPT list names exactly sampleScene.ts; a test locks the wrapper at zero findings. binding_web_static owns sampleScene.ts (R-13); the Spec 135 FE-05 note names it and Spec 136 is regenerated.

2026-11-30 session 9 step 2 (RR-0602, RR-0604, RR-0609): the full sample. web_landing.sample.json's illustrative field now holds the eight options in the operator's order (o1 to o8; o4 to o8 are sections cloned from a built option of the same shape, every cloned value refilled), section fills (summary heading, address, lot facts, footer), fills shared by every option, and drop: soon (no coming-soon section). applyIllustrative rebuilds the summary items from the eight option sections and refuses any part left pending, a cloned value left unfilled, or a key that names no part. The alert card's option is named by the sample (o2, as the artifact). capturePages and the real report goldens are unchanged.

2026-11-30 session 9 step 4 (first part, pulled forward because the Option 8 window broke on 3201 after step 2: no drawing, the count read NaN): Option 8's drawing is the Processing demo's six-unit houseplex (small-pages-v8/what-we-checked-demo.html:541-546), added to sampleScene.ts specsAll as index 8 with outs that lift Option 7's pieces, and its turntable stop 100 (the demo's THETA_ALL for the houseplex). The rest of step 4 (one commit per engine difference) is left.

2026-11-30 session 10 step A (RR-0604 (2), RR-0608): the ending. The fold builds the report top, the cover of the artifact (landing-v11/index.html:557: the MaxBLD mark, The Building Possibilities Report lockup with its icon and small TM, the address, a cell per option with its picture), its card rising and the cells dealt (index.html:1257-1296); the pictures are the engine's own drawings (thumbSVG, sampleScene.ts) at each option's report angle in one shared frame. At the end the report view (index.html:1333-1365): the cover settles as the top of the full sample, whose own title, address and summary give way to it; Scroll the sample under the frame. The frame bar link is Skip while playing and Replay after (index.html:1343), still a link to /#sample without the script. startSample exposes replay and takes onReady for task-481.

2026-11-30 session 10, RR-0612 item 6 ("change to 8 house types"): the landing sample's last checklist line reads 196 by-law checks across 8 house types (sampleScene.ts LOT_STEPS; prior 5, the artifact's shared/sample-lot.mjs HOUSE_TYPES, index.html:43). The sample only; the real report's line and its producer are unchanged.

2026-11-30 session 10 step B (RR-0604 (2), RR-0608): the option pictures everywhere the artifact has them: the step 2 option rows and the alert card row (an empty slot naming the option before the house mark; the script fills it and the mark gives way) and each option card of the sample report (a picture layer in its picture box, landing only), all drawn by the engine's thumbSVG (fillThumbs in sampleScene.ts). No image files: the artifact draws these pictures inline.

2026-11-30 session 10 step C, 390 fix 1: one ellipsis on a working checklist line. The server's verbs already end with an ellipsis; the engine added a second (Loading the lot……, seen at every width). It now adds one only when the verb has none.

2026-11-30 session 10 step C, 390 fix 2: the frame is 640 tall on a phone as the artifact (the demo area 582, 542 at 360: the narrow checklist box of five 40 px rows); it was 608.

2026-11-30 session 11 step 1: the option pictures in the artifact's report-model look (index.html:505 symbols, shared/iso-model.mjs): lot outline #d98a00 at 1.3 (was #e08a00 at 1.5), the whiter card palette, lane strips #ece6da, sage trees; the gradient and blur move to an always-drawn 0x0 svg (the stage svg is hidden in the report view, which left the trees hollow).

2026-11-30 session 11 step 2 (C3): the frame bar label reads Sample on a phone (index.html:473 .fb-x hidden at <=640). One content key still; the binding splits the resolved text after the first word (a narrowTail prop, the brandOf/tmOf pattern), the tail span hidden at <=640. No new component and no new content key.

2026-11-30 session 11 step 3 (C5): reduced motion is the calm view as the artifact (index.html:1376-1387): the end drawn settled (allDone), the report view without its settle animation, the .calm class, no Skip or Replay; play under reduced motion stays calm; a change to reduced motion goes calm. Prior: toEnd at once.

2026-11-30 session 11 step 4 (C4, RR-0609), difference 1: Option 2 is the Processing demo's drawing (what-we-checked-demo.html:537-542: three floors stay, a fourth storey grows, a flat lid roofF2 drops; Option 3 lifts both). Prior: the landing v11 drawing.

2026-11-30 session 12 step 5a (RR-0582, RR-0583): the sign-in shell as Small Pages v8 login.html draws it: the 430 column (48 top, 16 sides, 32 bottom, 24 between groups), the wordmark block (24/28 800, BLD in the wordmark amber, tagline 12/16 600 .14em uppercase), the h1 22/28, the small footer (13/18, links in one row 16 apart, copyright on its own line). Prior: a 400 column, sentence-case tagline, 28/34 h1, footer links and copyright in one row.

2026-11-30 session 12 step 5b (RR-0582): the Log in form as login.html frame 1 draws it: the head group, labels 600 14/20 t2, fields 12/16 inside with grey placeholders (you@example.com from a new content key field.email.placeholder; the password placeholder is the box's own label text, as every frame draws it), Show and Forgot password? as underlined links, the amber button's shadow, or between hairlines, Google white bordered with the small shadow, the Create account link bold and underlined. Apple stays off the web (RR-0586). Prior: plain labels, no placeholders, plain links, flat buttons, a bare or.

2026-11-30 session 12 step 5c (RR-0582, RR-0586, RR-0605 item 5): Create account as create-account.html frame 1 draws it: the name placeholder (new key field.name.placeholder "Your name or team"), the hint 13/18, and the terms box between the hint and the button (the TermsAcceptClient box pattern, styled as .form .sw); Create account stays enabled and, unticked, says "Tick the box to continue." (terms.required) and sends nothing. The box gates the sign-up on the page only; the terms record is still written by the terms step after the confirm link (no server change; reported).

2026-11-30 session 12 step 5c fix (by the pictures): the terms box links are plain inline links so the sentence wraps as drawn (create-account.html:269); prior: 44 high link blocks split it over three lines.

2026-11-30 session 12 step 5d (RR-0582): Reset your password frame 1: Back to log in is the text button inside the form under Send reset link (reset-password.html:268, .btn.g). Prior: a 14 plain link under the form. The sent, saved and expired states and the set-password page are not changed this session: they need a live action or a recovery session to picture (no database).

Session 13 step 1 (2026-11-30; RR-0586, WALK-FINDINGS-20261130.md:10): Help as Small Pages v8 help.html:316-336 draws it: the lead sentence help.intro removed; Common questions (four hairline row links /help#figures, #variance, #reports-counted, #cancel); Contact us form (Topic native select name subject: General, Wrong address or lot, Billing; Your email + hint; Message textarea name body; Send message; We reply by email.). New part, named reason RR-0586: prose roles question, select, option, email, message, placeholder, hint, send; mapping.web.STATIC + NativeSelect, TextInput, Textarea (touch_targets lg). Send as built before: with the inbox the form is a mail link (get to mailto:<inbox>); no inbox: drawn, Send disabled; nothing posted to a server.

Session 13 step 1 fix (seen in the 1440 pair): the Topic chevron is the icon list's one down chevron (help.html .chev), and the Common questions and Contact us headings sit on the .section gap (no mt-4).

Session 14 step 1 (2026-11-30; RR-0582, RR-0533 Small Pages v8 terms-privacy.html:262-266): Terms and Privacy as drawn: the titles Terms of Service and Privacy Policy (prior MaxBLD Terms of Service, MaxBLD Privacy Policy; the document titles follow, staticTitle); the Contents label is the small-caps section label (.sec-h 12/16 600 .06em soft; prior an 18/24 700 h2); the entries are one ordered list (.toc: the list draws the number, grey t2) of plain ink links (400, no underline, underline on hover, 44 px rows; prior 600 underlined links with the number in the text). An entry stays its section's heading key (FE-61 T8); the binding draws the heading without its leading number, which must equal the entry's place (throws otherwise). The legal wording is unchanged; the Privacy entries 2, 3 and 4 read Payment handled by Stripe, How to delete your data, Asking for your data where the mock draws Payments (Stripe), Deleting your data, Seeing your data (the mock body is placeholder text; reported, not changed).

Session 15 step 0 (2026-11-30; RR-0589 item 2, operator "2. No" to Send opening the person's email, MORNING-DECISIONS.md:3039-3041): the Help form's Send never opens the person's email, with or without the support inbox: the form carries no mail read (no action, no method) and Send is a disabled submit (native disabled state) until the server send exists (task-476). No wording beside it (not ruled). Corrects session 13, which built the form as a mail link when the inbox is set. The six older topic mail links stay as built and hidden.

Session 15 step 1 (2026-11-30; RR-0586 item 2, RR-0594): Plans reachable signed out. /subscribe is a public host row (success and cancel stay authenticated); web_plans gains the state static (signed out): the first-plan page with the header Log in (nav.sign_in, /login; plans.html:262); readPlans takes uid null: no status row or plan key read, ?error= ignored, trial, allowances, prices and price ids read as for a first plan, degraded when both price ids are unset or their read throws; the page no longer redirects signed out. A signed-out plan button goes to /signup?redirect=/subscribe (orchestrator reading of the plan line and RR-0587, recorded as a reading): built as choosePlan's NOT_SIGNED_IN redirect (the button still posts; a signed-out post creates nothing, parcel-checkout.infra no-uid row) because the static link pattern refuses a path in a query value; departure from the plan's word link, same landing page. No line stating a charge for extra reports.

Session 15 step 1 fix (seen in the 1440 pair on 3201, where both price ids are unset): signed out, the degraded plans page draws the header Log in (nav.sign_in, /login), never Account; the signed-out branch swaps the one header nav part (signedOut shape); signed in keeps Account.

Session 15 RR-0620 item 2 (2026-11-30; operator "1 yes 2. yes 3 yes", item 2 read by the orchestrator as: the six older Help topic mail links come off): web_help's help section is the title alone (the six mailto parts and their help.mailto.* content go); the prefill no longer writes a mail body (no mail link), it picks the Topic option and fills the message; the lot-map and search help links land on /help with the topic picked in the form's Topic select (wrong-lot is an option). The mailto role, its support_inbox read and the migration 314 setting stay in the contract unused by any page (removal not asked). RR-0620 item 3: Privacy contents keep the legal headings as built.

Session 16 step 1 (2026-11-30; RR-0622/RR-0623 the price ids set on the local test stack): the plans boxes drawn as Small Pages v8 plans.html frames 1 and 2 (four across from 900 px, the 1120 screen with its 24 gap and 48 padding, white 20 px cards with the soft shadow and 16 padding, the price and its per one 28/34 line, the tax 13/18, the note under a name is that line, 14 px ticks, one amber action per screen, the foot lines and the sample link 13/18). New content: plans.trial.extra and plans.trial.email (plans.html:265) and plans.help "Questions? Help & Support" (plans.html:269), drawn with the existing whole-text link pattern of error.help. Not built: the two extra-report lines (no stored overage price read) and the business line (no value read).

Session 17 step 0 (2026-11-30; the orchestrator's look at the 1b-plans pair; RR-0589, MORNING-DECISIONS.md:3039-3041 "We are removing the Extra reports need a paid plan and you can set the montly limit"): the trial box's tick "Extra reports need a paid plan" comes off web_plans (static, empty; the part and its content key plans.trial.extra). No web content file carries either ruled sentence (new test over every scripts/surfaces/**/web_*.content.json). The missing "$0.99" extra-report lines (the boxes' "Extra reports $0.99 each" ticks and the "If you go over ..." foot) stay out by the same ruling: recorded, not added. The plans title and lead 8 apart as plans.html:68 .head draws them (the lead -mt-2 in the 16 gap section; scoped to the plans section, the held error pages and terms keep 16). "Questions? Help & Support" stays one whole link: drawing plain "Questions? " then the link needs a new part role (text then link on one line) in the page table contract; no existing role does it, so it is left and reported.

Session 17 step 1 (2026-11-30; RR-0622/RR-0623 persona sign-in on the local test stack): Plans signed in as mctest-noplan (frame 1 First plan) and mctest-cancelled (frame 2 Had a plan before), pictured at 1440 and true 390 (~/Buildo-scratch/lanes-20261130/web-walk-474/lane/step14/1a-*, 1b-*). Fixed: below 900 px the plans screen pads 24 top and 32 bottom as plans.html:62 .screen draws it (48 from 900, :247); prior 48 at every width. Frame 2 draws no "See a sample report" link: the partial (had a plan) state drops it. Kept by a later ruling: "Cancel any time in Account > Manage plan." in frame 2 (RR-0553 approved it as the plans pages' second foot line; frame 2 omits it). Still differs: the ruled-out extra-report lines (RR-0589), the business line (no value read), "Questions? " not split from its link (needs a new part role), the 44 px hit area of the two small links (fe 44 px rule) spaces them wider than the 13/18 lines of the frame, the footer spacing (footerNode.ts, not edited), the header shows Account when signed in (frame drawn signed out).

Session 17 step 2a (2026-11-30): the page after purchase pictured signed in as mctest-trial (hit, Small Pages v8 checkout-return.html frame 1) and mctest-paid (static, frame 2) at 1440 and true 390 (step14/2a-*, 2b-*). Fixed: the focus column centred with the 32 gap (:147-152 .screen.focus; prior left-aligned, 24 gap); the mark the 56 px pale green circle, centred (:152, :225 .ok-mark; prior a bare 36 px glyph, left); the trial lead 8 under the title (:68 .head). Departures by ruling: no Go to Lookup button and the operator's app line in place of "Using the app? Log in with the same account." (RR-0541 Page after purchase A). Still differs: the trial frame's lead and small lines ("You have 10 reports until ...", "Billing starts ...") against the built three 16/24 lines; the paid frame's label and value rows with rules against the built list "Plan: Basic" (both need new content or a rows part; not built here); the header's Lookup and Tracked Lots links (held shared header, task-480).

Session 17 step 2b (2026-11-30): the checkout cancel page pictured signed in as mctest-paid beside Small Pages v8 checkout-return.html frame 3 Cancelled (step14/2c-*). Fixed: the centred focus column (prior the left 608 column), the lead 8 under the title, Back to plans centred. Still differs: the frame draws Back to plans as the full-width amber button (a prose link is the text link, walk fix step 1; a button needs a new prose part role) and a "Questions? Help & Support" line (no cancel content string; not added); the header's Lookup and Tracked Lots links (held, task-480).

Session 18 step Q2a (2026-11-30; RR-0629 Q2 "build now", the new part Small Pages v8 checkout-return.html frame 3 Cancelled draws, :293 .btn.p): the cancel page's Back to plans becomes the full-width amber button. New prose role primary (a same-origin link drawn as the plan button's amber primary, L.planBtnP), registered in static-page.schema.json (the prose roles and the href roles, dated note), the descriptor and census notes, the 127 reports; no new component (Button, already listed). The binding refuses a second amber action on one screen (a primary, or a primary beside Keep my account; v8 :125 "primary (amber, once per app screen)"). Tests first: red-s18-a.out, green-s18-a.out in the lane dir.

Session 18 step Q2b (2026-11-30; RR-0629 Q2 "build now", the new part Small Pages v8 checkout-return.html frame 2 Your plan has started draws, :265 dl.rows, :180-185 .rows): the page after purchase for a paid plan (static) draws Plan, Reports this month and Next billing date as label-and-value rows with rules. New prose role fact (a content label and the stored read it names, one ruled dt/dd row; consecutive facts are one dl), registered in static-page.schema.json (prose roles; a fact requires its value; dated note), the descriptor and census notes, the 127 reports; no new component (Stack, Group, Text are listed). Values are the reads the page already makes (plan_name, reports_limit, next_billing); a row whose read is not stored is left out by keepValued, never invented. The frame draws no price row, so none is added (plan_price stays on the trial page). Content: plan.name "Plan", plan.reports "Reports this month", plan.next "Next billing date" (prior "Label: {value}" lines). Tests first: red-s18-b.out, green-s18-b.out in the lane dir.

Session 18 step 3 (2026-11-30): the Account pairs (step15/3*) beside Small Pages v8 account.html frames 6, 7, 5 and delete-account.html frames 6, 3. Fixed: Log out is the v8 text button (btn g: ink 600 16/24, underlined, no padding, at the left; prior the subtle grey button set in by its padding). Tests first: red-s18-c.out, green-s18-c.out in the lane dir.

Session 19 step 1 (2026-11-30): the focus column gaps (Small Pages v8 checkout-return.html:147 .screen.focus gap 32 between the groups, :68 .head gap 8, :79 .small 13/18 t3). A focus section (one with the mark, or a FOCUS_SECTIONS id: the page after purchase and the cancel page) has the 32 gap (prior the 16 prose gap); the paragraphs right after the title are the head, each 8 under the one before (-mt-6; prior -mt-2 in the 16 gap, session 17 pins updated with dated notes); a paragraph that closes the section (the app line) is the small line, 32 below. Plans and the other prose pages keep the 16 gap. No new part. Tests first: red-s19-a.out, green-s19-a.out in the lane dir.

Session 19 step 2 (2026-11-30): the Account page beside Small Pages v8 account.html frame 6 (:398-417). Email and Plan are fact rows (dl.rows :180-185; the fact role of RR-0629 Q2; content account.email "Email", account.plan_name "Plan", prior "Email: {value}" and "Plan: {value}" paragraphs); the Profile and Plan headings are the small-caps section label (h2.sec-h :82) in the 12 gap section (.section :66; prior the 18/24 bold heading in the 16 gap); Delete account is the error red text link (a.btn.d :130-131; prior the ink underlined prose link). Reports used and Current period ends stay the served sentences (server values are whole sentences; maxbld-account reads unchanged this session). No new part. Tests first: red-s19-b.out, green-s19-b.out in the lane dir.

Session 19 step 3 (2026-11-30): pending deletion beside Small Pages v8 delete-account.html frame 6 (:331 .btns, :138 gap 12): Keep my account and Log out are one group, so the unauthorized state's Log out joins the account section (prior its own session section) and the action right after Keep pulls up 4 (16 gap less 4 = 12; prior about 48). Not served for mctest-deleted: "It's set to be deleted on {date}." (deleted_line) is filled only from user_profiles.account_deleted_at (src/lib/surfaces/maxbld-account.ts:133 the read, :137 deletedAt, :175 deleted_line only when deletedAt is set); the persona is pending deletion through its entitlement status cancelled_pending_deletion (accountStateOf :85) and the seeder writes no account_deleted_at (scripts/mctest/seed-personas.mjs:144 inserts user_id and trade_slug only), so keepValued leaves the line out. No database write. Tests first: red-s19-c.out, green-s19-c.out in the lane dir.

Session 20 (2026-11-30): handover to the output review. (1) wf2/board e20b5974f merged into the lane branch (git merge --no-ff, through the real hooks): three conflicts, each resolved as the merge commit says (the queue's Next free id line keeps the board's MF-104 with a dated MF-100 note; 127-surface-registry.md and rule-lists-by-kind.md regenerated by their generators, not hand-merged); the related run then caught one stale pin of this lane (surface-conformance S-sbind 667 -> 669 strings, sessions 17-19 content moves; measured with surface-validate --check). (2) The specs commit: three dated notes for the walk-fix departures that change what a spec says: Spec 126 section 11b.3 (Help Send off until task-476, the six Help mail links off, the ruled extra-report sentences off every web page, the landing sample's 8 house types; RR-0586, RR-0589, RR-0620, RR-0612 item 6), Spec 126 section 11b.7 (W3 /subscribe public signed out, a signed-out plan button to /signup?redirect=/subscribe; RR-0586 item 2, RR-0594), Spec 128 (the ten new prose roles question, select, option, email, message, placeholder, hint, send, primary, fact; RR-0586 item 1, RR-0629 Q2). The landing sample engine's moves were already noted in the Spec 135 FE-05 row (sessions 7 and 9; RR-0601, RR-0603, RR-0608, RR-0609).

Departures (the whole list, D1 to D56, is in the lane report docs/reports/lanes/2026-11-29/BL-MCWEB474/REPORT.md and ~/Buildo-scratch/lanes-20261129/BL-MCWEB474/REPORT.md; the walk sessions 14 to 19 add): /subscribe public with success and cancel authenticated (RR-0594); the signed-out plan button posts and lands on /signup?redirect=/subscribe (SIGNUP_TO_PLANS; the plan's line, an orchestrator reading, not a ruling); Help Send a disabled submit with no action (RR-0589 item 2, RR-0620 item 1; what Send says beside it is not ruled, so nothing); the six Help mail links off, the mailto role and inbox read kept in the contract unused (RR-0620 item 2); the trial tick "Extra reports need a paid plan" off (RR-0589 item 1); prose roles primary and fact (RR-0629 Q2); LABEL_SECTIONS, FOCUS_SECTIONS and DANGER_HREFS are id/href lists in StaticBinding (the LEAD_SECTIONS pattern); the unauthorized state's Log out joins the account section; the app line after purchase is the 13/18 small line.

States not pictured, and why: set password (needs a password-recovery session from a reset email; no database write and no mail in this lane); link sent, password saved and link expired (each needs a live reset action or an expired token from the auth server; same reason; their v8 frames draw Resend, which is task-476); the terms step (/terms-accept: RR-0588 removes the separate page and RR-0586 item 4 says "draw first", so it is held, not restyled; every persona still passes through it after sign-in by design, src/lib/auth/maxbld-after-sign-in.ts:10). Also not served for a picture: the deletion date line for mctest-deleted (the seeder writes no user_profiles.account_deleted_at; a McTest seeder change) and the billing buttons for mctest-paid and mctest-pastdue (no stripe_customer_id seeded): data, not page code.

Acceptance criteria, as proven at this handover: #3 proven by src/tests/account-deletion.infra.test.ts, src/tests/maxbld-account-actions.infra.test.ts (g)-(l), src/tests/property/account-deletion-window.property.test.ts and src/tests/surfaces/web-account.logic.test.ts (red then green in the lane dir red-d1/d2/d3, green-d1/d2/d3). #1 unchecked: open differences remain against the artifact (Option 1's "Not yet evaluated" line, D39, owed a ruling; the landing footer's "Terms"/"Privacy" wording, D36, waits on a ruling). #2 unchecked: no MaxBLD web page draws dark (src/tests/surfaces/web-daylight.logic.test.ts) but the not-found and refused pages and the terms step have no approved design yet (RR-0586 item 4, "draw first"), and the web search page is task-480's (RR-0587). #4 unchecked: the restyle changed words and links by ruling (Help lead and mail links, plan buttons signed out, Account rows), so "same words, same links" no longer holds as written; the goldens are re-stamped by the repo builder and their review is this output round.

Session 22 (2026-11-30), output review round r6 fix-now list of the grounder (Cairn-Ground-O474-R6; GROUNDER.md and TRIAGE.md in docs/reports/lanes/2026-11-29/BL-MCWEB474/), applied in place, no line moved: p10#1 surface-validate.logic.test.ts:106 S-sbind 667 -> 669 strings (dated note on the line); p9#1, p9#2 static-page.logic.test.ts:65-67 plants on the footer sections[4] (parts[0] role, parts[1] href deleted, parts[1] href //evil.com); p3#1, p4#4 web_account_delete sharing evidence = src/app/(maxbld)/parcel-tool/(static)/account/delete/page.tsx in census web-product.json:8067 and the descriptor :217 (3 goldens' fingerprint and the 127 registry regenerated by their generators); p1#2 MCFRONTEND-QUEUE.md:710 FE rows owned line in the DECL form; p10#3, p10#5 static-web-binding.ui.test.tsx :549 literal Group, :336 title; p10#6 web-landing.logic.test.ts:540 title; p11#4 web-subscribe.ui.test.tsx:180 non-empty guard; p11#7 web-landing.ui.test.tsx:296 comment. Piled and rejected ids not touched; p4#1 ruling RR-0586 with departure D57 (the four Help question answers owed, MF-46).

Session 24 (2026-11-30), output review round 2 of the pair (lane round r7, grounder Cairn-Ground-O474-R2; GROUNDER.md and TRIAGE.md in docs/reports/lanes/2026-11-29/BL-MCWEB474/): the one fix ordered, test only, no line moved: p11#1 (MED) src/tests/surfaces/web-landing.ui.test.tsx:821 expect(defs).not.toBeNull() after the const defs statement, so the three defs pins cannot pass on undefined when svg.lsa-defs is missing; proven red with the svg's class changed locally in LandingSampleAnimation.tsx:54 (undone by hand), green as built. Piled, ruled (p4#2 RR-0586) and rejected ids not touched.

Dated note 2026-11-30 (M-246, prior text kept; RR-0586 · task-474 · Backlog; operator, verbatim: "Let's remove teh extra report cost - because we can't charge for that now.  1. build now - add the server later 2. yes 3. Leave it off 4. draw first 5. build it")

Criteria closed with exceptions (RR-0642)
Operator, 2026-11-30, verbatim (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md, ## RR-0642): "approved Three acceptance criteria are unticked and need you: two wording rulings, the held pages (not-found, refused, terms step), and the "same words and links" criterion that your rulings changed. The close check hasn't reached them yet, so I don't know whether it will refuse on them." Criteria #1, #2 and #4 are ticked with these exceptions, approved as they stand:
- #1 exception (RR-0642): the landing footer wording stays "Terms of Service" / "Privacy Policy" (D36) and Option 1 draws no max line (D39), both approved as built.
- #2 exception (RR-0642): the not-found and refused pages and the terms step are NOT in Daylight yet and stay held for later work (RR-0586 item 4, "draw first"); the web search page is task-480's (RR-0587).
- #4 exception (RR-0642): words and links are unchanged except where the operator ruled (RR-0586, RR-0589, RR-0620, RR-0629).

Session 26 (2026-11-30): the station on 9f09ffd89 failed 4 tests in 4 files (8 failed suites = the 4 files and their 4 describe blocks). Test-only cures, committed: contract-binding.logic.test.ts:42 non_display_keys pin 85 -> 88 (topics d96d83332; place, rightSectionPointerEvents 2b855f38c); web-subscribe.logic.test.ts:206 the trial box after a missing Basic amount (29139c13c made plans.trial.card a tick and added plans.trial.email), the Then line's absence pinned by content. Not cured, needs a non-test change (operator): report-no-maths.logic.test.ts:234 FE-05, 8 maths findings in the listed binding module src/components/surfaces/web/StaticBinding.tsx (:494 15ce7cb90; :504, :531 71a6ad4e1; :540 da6ab4b38; :1028-1029 15ce7cb90); mcfront-proof.infra.test.ts:176 canary b control is red only through that same no-maths lock in its copy. Status stays RUNNING.

Session 27 (dated 2026-11-30; RR-0647, operator "go and yes for the 3rd round"): the FE-05 no-maths fix in src/components/surfaces/web/StaticBinding.tsx, session 26's smallest cure, cures the station fail on 9f09ffd89 (report-no-maths.logic.test.ts:234; mcfront-proof.infra.test.ts:176 canary b control through the same lock). Rewrites: the Contents entry is pushed first and its place is toc.children.length; headLine reads slice(0, i).findLast(not a paragraph); the last part is slice(i).length === 1; the part before is slice(0, i).at(-1); the Contents number is compared as written, as a string, by array destructuring (named regex groups fail typecheck at the ES2017 target, TS1503). The lock's own scan (repeated read-only on the 8 projection files and the 18 bindings.json modules): 8 findings before, 0 after. Drawing unchanged: every generator --check, surface-validate --check and seed-report-v2 --check rc 0, no golden, descriptor or generated file changed. Next: the station on the new tip, then the whole-range output review (third pass, RR-0647).

## References
- decision:RR-0545 RR-0546 ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md
- docs/reports/reviews/task-474/GROUNDER-PLAN.md
- docs/reports/reviews/task-474/TRIAGE-PLAN.md
- docs/reports/reviews/task-474/seat-integration-1.md
- docs/reports/reviews/task-474/seat-reality-check-1.md
- docs/reports/reviews/task-474/seat-regression-1.md
- compliance:eng-all docs/specs/00_engineering_standards.md
- compliance:surface-136 docs/specs/02-web-admin/136_mcfrontend_handbook.md
- compliance:step-132 docs/specs/01-pipeline/132_step_standard_handbook.md
- compliance:mobile-90 docs/specs/03-mobile/90_mobile_engineering_protocol.md
- compliance:mobile-98 docs/specs/03-mobile/98_mobile_testing_protocol.md
- compliance:mobile-99 docs/specs/03-mobile/99_mobile_state_architecture.md
- compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
- compliance:inc-1-2 backlog/docs/increments/doc-3 - Increment-1-2-requirements.md
- compliance:ms-1-2 backlog/milestones/m-2 - increment-1·c-launch-shared-parts-[1-2].md
- docs/reports/lanes/2026-11-29/BL-MCWEB474/REPORT.md
- docs/reports/lanes/2026-11-29/BL-MCWEB474/GROUNDER.md
- docs/reports/lanes/2026-11-29/BL-MCWEB474/TRIAGE.md
- docs/reports/lanes/2026-11-29/BL-MCWEB474/FINDINGS.md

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
- RR-0487 task-465 search box mock approved — "465 Mock  approved" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2543)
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
- RR-0499 the MaxBLD app lives inside the one project (A); search page not converted to table rows; Expo upgrade yes
- RR-0500 saving a lot builds now with McApp
- RR-0501 Increment 1-C plan approved: McApp four cards first, then McWeb three with wiring; polish and later items to the last increment
- RR-0502 review skip list: add the generated phone picture copies (card 465 blocker)
- RR-0503 card 313 front door: no-plan user reaches search and sees the notice (1 A); start-up screen differences accepted (3 A)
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
- RR-0517 Mock v2: search page, suggestions and no-report accepted; loading keeps the approved animation, the wheel of checks and the late button — "that's not the approved animation- did you just make that up - look at previosu artifacts" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2681)
- RR-0014 McSTORAGE-RULINGS.md:5
- RR-0159 Push 6 recapture; 1·A panel scope
- RR-0518 Loading animation stops on the cover with the live button, builds all options as a fixed set, button timing kept
- RR-0519 Loading animation: counter never lands on a made-up number, real sizes on the cover; one animation for every lot — "Just one animation" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2693)
- RR-0520 McApp card 1: the start-up page and the front-door gate approved as new components
- RR-0521 The three sign-in navigation fixes move from McApp card 1 to McApp card 2
- RR-0522 Lane guard accepts Fable for the planner
- RR-0523 McApp card 2: no-plan page at the front door; delete by a second screen; no plan name; Q1 and Q3 to be mocked — "for q2 it belongs at the front door - why make them search first" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2710)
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
- RR-0534 W7 A; the animation's end cover is the approved report's own top with the landing-page icon — "the covr the animation ends on is not the report we agreed on - this is very ugly" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2756)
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
- RR-0545 the landing page is the MaxBLD Lot Intelligence artifact in Daylight — "Regarding the McWeb line-up ensure that we are using the MaxBLD Lot Intelligence aritfact in teh Daylight mode - this is the key approved landing page" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2819)
- RR-0546 McWeb card 9 with web account delete approved; card 8 form button approved; every web and app page is Daylight — "1 yes and add teh account delete 2. approved 3. when the push completed. All web is done in Daylight.  Every web or app page is in Dayligtht - no confusion" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2824)
- RR-0547 the form button on the web Account page approved; card 9 approved — "1. approved - form button on web Account page 2. approved 3. done." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2830)
- RR-0548 McWeb card 9 answers Q1 B Q2 B Q3 A — "Q1b Q2B Q3A" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2835)
- RR-0163 Answer ONE-2
- RR-0549 McWeb card 9 five new parts approved — "1-5 the with examples are much better. They are all approved" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2840)
- RR-0550 generated 127 surface reports exempt from the output review
- RR-0551 cut McWeb card 8 lane now on card 7 unfolded branch
- RR-0552 task-475 also adds a review-table row for the step scorecard reports
- Card 8 wording on the plans pages approved: Go to Account; Cancel any time in Account > Manage plan.
- All of card 8's new Account-page wording approved
- RR-0555 store on first open: record-table choice A, task-265 creates the empty record table now
- RR-0164 Answer ONE-4
- RR-0165 Answer ONE-5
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
- RR-0180 Web recent-search chips — "3. This can stay defferred for now" (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:789)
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
m-2 Increment 1·C Launch-shared parts [1-2]

### Description

Launch-shared (1-2): report page, search, public route parts

### Problems
- Customer report returns nothing (page:null until MB-44) (~/Buildo-scratch/plan-gen/out/finalplan.json:159) "Customer report returns nothing (page:null until MB-44)"
- All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design (~/Buildo-scratch/plan-gen/out/finalplan.json:166) "All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design"
- Search defects (E/W wrong lot, units, ranges): search page, not a scenario (~/Buildo-scratch/plan-gen/out/finalplan.json:173) "Search defects (E/W wrong lot, units, ranges): search page, not a scenario"

### Project objectives
- Objective: finish a completed project, a database that works and is ready (operator 2026-11-17) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:652) "our objective is to finish a completed project ie a database that works and is ready"
- The database exists to service the designed report, details and search page (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:635) "the database is created to service the existing report and details as clairfied in the McFrontend. This includes the search page"
- A task that serves neither a designed element nor a supporting function is most likely not relevant (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:635) "If the ultimate numbers are not servicing this... or a supporting function the task most likely is not relevant or feeds old code"
- Five principles, keep it simple, no scope creep (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:3) "standardization, observability, scalability, accuracy, understandability; keep it simple; no scope creep"
- One plan only (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:652) "we need one plan - we can only execute one plan"

### Increment objectives
- Launch-shared work (search fixes, billing, account, tracked lots, landing, lawyer check, McTest harness) has its own home (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:37) "LAUNCH-SHARED home: work that serves the finished product but no single scenario"
- What the customer sees: the report page parts every scenario shares (~/Buildo-scratch/lanes-20261117/req-elements/elements-by-inc.json:3579) "Report page parts shared by every scenario (header, lot facts, lot-size box, ads, footer)"
- The launch list is MCFRONTEND-QUEUE.md line 498 (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:37) "McFrontend launch list MCFRONTEND-QUEUE.md:498"
- Tracked lots (MF-51) and alert delivery (MF-59) are on the launch list (origin:.cursor/MCFRONTEND-QUEUE.md:498) "MF-51 and MF-59 live"

### Deliverable
- Done means the scenario works for a customer on a real lot on the real page (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:11) "An increment is done only when, on a real lot on the real page"
- The nine parts: engine rows, storage as ruled, page section and binding, display text, public route, cost line, CoA per option, search hand-off, measured check (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:11) "(1) engine rows right (answer key); (2) stored as ruled"
- Measured population: the designed element is populated, counted on the admin/tester page (~/Buildo-scratch/lanes-20261117/replan/SCENARIO-SLICES.md:44) "P12 Measured population"
- Measurable check: LS.9: McTest lot sweep: L3a (fields the screen shows) now, L3b (stored headline value or closed not_evalua (~/Buildo-scratch/plan-gen/out/finalplan.json:104) "McTest lot sweep: L3a (fields the screen shows) now, L3b (stored headline value or closed not_evalua"
- Measurable check: LS.12: Web live switch: flip MAXBLD_WEB_LIVE and the W4 live lookup together at launch, after MB-44 (gap S1 (~/Buildo-scratch/plan-gen/out/finalplan.json:144) "Web live switch: flip MAXBLD_WEB_LIVE and the W4 live lookup together at launch, after MB-44 (gap S1"
- Problem closed at the end of this group: Customer report returns nothing (page:null until MB-44) (~/Buildo-scratch/plan-gen/out/finalplan.json:159) "Customer report returns nothing (page:null until MB-44)"
- Problem closed at the end of this group: All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design (~/Buildo-scratch/plan-gen/out/finalplan.json:166) "All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design"
- Problem closed at the end of this group: Search defects (E/W wrong lot, units, ranges): search page, not a scenario (~/Buildo-scratch/plan-gen/out/finalplan.json:173) "Search defects (E/W wrong lot, units, ranges): search page, not a scenario"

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
- Spec 126 MaxBLD surface standard: origin:docs/specs/02-web-admin/126_maxbld_surface_standard.md (report bindings and display text rules)
- Spec 135 McFrontend decisions register: origin:docs/specs/02-web-admin/135_mcfrontend_decisions_register.md (FE rules for report elements)
- Spec 136 McFrontend handbook: origin:docs/specs/02-web-admin/136_mcfrontend_handbook.md (front-end handbook)
- MCFRONTEND-QUEUE.md (launch list at line 498): origin:.cursor/MCFRONTEND-QUEUE.md (front-end rows and launch list)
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
- gap-register REGISTER.md and SITTING.md: ~/Buildo-scratch/lanes-20261117/gap-register/SITTING.md (gap questions Q1-Q12)
- SEARCH-AVAILABILITY.md (search design availability): ~/Buildo-scratch/lanes-20261117/avail-search/SEARCH-AVAILABILITY.md (search surfaces and what they need)
- Spec 89 parcel cost model tool (search): origin:docs/specs/02-web-admin/89_parcel_cost_model_tool.md (search parser rules)
- Spec 100 mobile parcel cost tool: origin:docs/specs/03-mobile/100_mobile_parcel_cost_tool.md (mobile payload tiers)

### Rulings
- Increment order is 7 semi, 8 sixplex, 9 merged measure, 10 McProof (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:342) "7 is semit detached 8 is sixplex and 9 merger and 10 is McProof"
- Launch means users on the live customer report, not tester preview (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:568) "LAUNCH = users on the live report"
- McStorage ST-1..ST-8 approved as ruled (headline record per lot and option; detail on demand) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:5) "ST- all y"
- Colour ruling D-1 (2026-11-14): the built report must look like the Daylight B mock; this is a colour ruling, not a whole-layout approval (~/Buildo-scratch/mcfrontend/MF-83/plan.md:219) "the built report must look like the Daylight B mock"
- Earlier approval: dark mock v21 (2026-11-10); superseded for colour, summary, gallery, lot views and See details sheets by the later theme and rulings (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:866) "2026-11-10 mock v21: APPROVED (operator, verbatim)"
- Theme ruled: Daylight B (light) with the summary at the top (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1094) "RULING: report theme = B Daylight model (with the options-at-a-glance summary)"
- Report base confirmed by the operator: the published Report Theme B · Daylight model + the later rulings (CHANGES.md); identity of the published page vs pub/B.html being checked (REPORT-DELTA) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:665) "I have the artifact Report Theme b - Daylight  model"
- Page-level rulings after the brief (theme, brand, summary, units switch, one lot-size box, one disclaimer) are in CHANGES.md (~/Buildo-scratch/lanes-20261117/req-rulings/CHANGES.md:1) "Report element rulings after the layout brief"
- Theme: Daylight B (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1094) "RULING: report theme = B Daylight model"
- Status word for a number with no stored row: Not yet estimated (amends the earlier label) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:592) "amend M-367 label to"
- One short disclaimer everywhere (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1073) "2 one disclaimer everywhere: yes"
- Open question 34 (ONE-SITTING.md): Storage D1 and D2 with gap Q12: name the wait a user may have on See details and after typing the house in (only (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:64) "Storage D1 and D2 with gap Q12: name the wait a user may have on See details and after typing the house in (only"
- Open question 35 (ONE-SITTING.md): Gap Q2 (LS.11): W5 (choose your parcel) on the web: (b) defer until the web has a map ruling and keep the web live switc (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:65) "Gap Q2 (LS.11): W5 (choose your parcel) on the web: (b) defer until the web has a map ruling and keep the web live switc"
- Open question 5 (ONE-SITTING.md): MB-44 order and the three dated notes W needs (RESOLVE R10, R11, R12), plus wiring What-we-checked into the route (gap Q (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:15) "MB-44 order and the three dated notes W needs (RESOLVE R10, R11, R12), plus wiring What-we-checked into the route (gap Q"

### Register rulings of this group (operator words)
- RR-0012 2026-11-15: Increment order is 7 semi, 8 sixplex, 9 merged measure, 10 McProof (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:342) "7 is semit detached 8 is sixplex and 9 merger and 10 is McProof"
- RR-0014 undated: McStorage ST-1..ST-8 approved as ruled (headline record per lot and option; detail on demand) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:5) "ST- all y"
- RR-0137 2026-11-18: For increments 1b-10: all tasks present to fulfil each increment's objectives and deliverables (rulings most relevant, McStorage policy, compliance, project objectives; ensure relevancy); tasks optimised holistically, then within each increment, updated in the plan (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:729) "ensure all tasks are present to fufill the increments objectives and deliverables"
- RR-0144 2026-11-18: Stored lot records are purged after 90 days unopened (operator answer PRG-1 a); tracked lots are never purged while tracked (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "PRG-1 a (purge after 90 days unopened)"
- RR-0145 2026-11-18: Tracked lots are refreshed in the background when the stamp moves (operator answer TRK-1 a) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "TRK-1 a (background refresh of tracked lots when the stamp moves)"
- RR-0154 2026-11-18: When a task completes the next ready task starts at once; a task blocked on an operator question goes to the answer page and work moves to the next unblocked task; nothing waits idle. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:754) "it should pull the next task as something completes or move to the next task if a question remains"
- RR-0170 2026-11-18: W5 (choose your parcel) on the web: deferred; the web live switch stays off (ONE-35 b) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "ONE-35 b"
- RR-0174 2026-11-18: Loading screen: the animation always runs its full set length (report_check_min_ms = 35,000 ms, default and maximum); the button to open the report shows when the lot's numbers are ready, at any time after the animation completes. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:779) "the animation still needs to be complete.. the button shows when its ready - anytime after the animation completes"
- RR-0176 2026-11-18: Loading screen: the animation keeps its own length (23 s today, may change later) and always runs to completion; the button to open the report shows only when the report AND See details are loaded, however long that takes (no 35 s cap); the 35,000 ms setting change (LOAD.3) is not needed now. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:785) "yes that is correct"
- RR-0180 2026-11-18: Web recent-search chips (E.6) stay deferred. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:789) "3. This can stay defferred for now"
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
- BYL: McBylaws process: by-law step conversion; queue row first; no code names a zone, scenario or regulation id (M-61) (origin:.cursor/MCBYLAWS-QUEUE.md:100)
- STO: McStorage rulings ST-1..ST-8: headline record per (parcel, option); detail on demand; long form for bounded cohorts only (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:130)
- DN: A ruling enters its row as a verbatim dated note, prior text kept (M-246; Spec 137 rule 10) (origin:docs/specs/00-architecture/137_mcqueue.md:109)
- REN: Relay check: a claim that nothing covers it is checked by a grep of the full record and the search is quoted (~/Buildo-scratch/panel-tools/PROTOCOL.md:48)
- RH: Rehearse every DB job on the local test stack, with the real hooks, before the go (MCINC-7; Spec 137 rule 9) (origin:docs/specs/00-architecture/08_agents.md:495)
- GO: Operator-typed GO on dev, one DB job at a time (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:84)
- ID: Claim every MF, FE, MB, migration, prereg round, D and M number in the ID ledger before use (MCINC-8) (origin:docs/specs/00-architecture/08_agents.md:496)
- AV3: McDonald's Airtight V3: the step standard (Spec 122/124/132 path); no exception paths; calcs as data, switches, tests first (origin:docs/specs/01-pipeline/124_step_standard_policy.md:250)
- FIT: Design-fit gate: every stored or built value maps to a designed McFrontend element or a named supporting function; every designed number bound, served, populated (~/Buildo-scratch/panel-tools/PROTOCOL.md:25)

### Documents
- Requirements: backlog/docs/increments/doc-3 - Increment-1-2-requirements.md
- McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-3 - Increment-1-2-requirements.md#L20) and docs/reports/plan-import/raw/2026-11-19/elements-by-inc.json#1-2
- McStorage policy for this increment: none in the snapshot (2026-11-19): doc-16 section 5 has no row for group 1-2; docs/reports/plan-import/raw/2026-11-19/storage-by-group.json has no key 1-2: none in the snapshot (2026-11-19)

## Document sections
Cap: 120 KB in total, 12 KB per block (document blocks below; an omitted block costs its notice against the total); a block that would pass the total is listed as omitted. Sections named in a link (#L<n>-<m> or a section title) are read; with none named, the first 12 KB.

### Requirements: backlog/docs/increments/doc-3 - Increment-1-2-requirements.md (not readable: ENOENT; read it at Requirements: backlog/docs/increments/doc-3 - Increment-1-2-requirements.md)

### McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-3 - Increment-1-2-requirements.md (not readable: ENOENT; read it at McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-3 - Increment-1-2-requirements.md)

### McStorage policy for this increment: none in the snapshot (2026-11-19): doc-16 section 5 has no row for group 1-2; docs/reports/plan-import/raw/2026-11-19/storage-by-group.json has no key 1-2: none in the snapshot (2026-11-19) (not readable: ENOENT; read it at McStorage policy for this increment: none in the snapshot (2026-11-19): doc-16 section 5 has no row for group 1-2; docs/reports/plan-import/raw/2026-11-19/storage-by-group.json has no key 1-2: none in the snapshot (2026-11-19))

## Decisions naming this task
- RR-0385 McFix Final plan: Opus plans and builds, engineering seat, two rounds, validation without the operator, unbuilt gates withdrawn, tests are the focus (names RR-0385) — "proceed. Are there any more questions - Label all realted tasks McFix Final. Ensure the previously mentioned tasks outside this plan are either updated or deleted or kept" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:1915)
- RR-0487 task-465 search box mock approved (names RR-0487) — "465 Mock  approved" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2543)
- RR-0517 Mock v2: search page, suggestions and no-report accepted; loading keeps the approved animation, the wheel of checks and the late button (names RR-0517) — "that's not the approved animation- did you just make that up - look at previosu artifacts" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2681)
- RR-0519 Loading animation: counter never lands on a made-up number, real sizes on the cover; one animation for every lot (names RR-0519) — "Just one animation" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2693)
- RR-0523 McApp card 2: no-plan page at the front door; delete by a second screen; no plan name; Q1 and Q3 to be mocked (names RR-0523) — "for q2 it belongs at the front door - why make them search first" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2710)
- RR-0533 Card 3: the earlier Tracked Lots mock is the design; the cut-down sketch is rejected (names RR-0533) — "this new version is missing most of the key items" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2752)
- RR-0534 W7 A; the animation's end cover is the approved report's own top with the landing-page icon (names RR-0534) — "the covr the animation ends on is not the report we agreed on - this is very ugly" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2756)
- RR-0541 McWeb card 7: existing Stripe prices; Daylight; page after purchase A; new parts approved (names RR-0541) — "Sorry, use the existing stripe prices.  All the mocks are approved. Daylight only.  Page after purchase A. New parts. Approved" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2791)
- RR-0544 answers on card 7, card 4, card 8, store on first open; larger cards (names RR-0544) — "1a 2 a - sotre on first open - just ensure this hasnt bee n built already Card 4 1a 2 yes 3 a Card 8 1A 2. a 3.b we also creating larger cards/tasks. This works better with out process so keep that in mind. 4a what are the major tasks remaining in McApp and McWeb? Let's me see the line-up per lane and the dependencies" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2809)
- RR-0545 the landing page is the MaxBLD Lot Intelligence artifact in Daylight (names RR-0545) — "Regarding the McWeb line-up ensure that we are using the MaxBLD Lot Intelligence aritfact in teh Daylight mode - this is the key approved landing page" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2819)
- RR-0546 McWeb card 9 with web account delete approved; card 8 form button approved; every web and app page is Daylight (names RR-0546) — "1 yes and add teh account delete 2. approved 3. when the push completed. All web is done in Daylight.  Every web or app page is in Dayligtht - no confusion" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2824)
- RR-0547 the form button on the web Account page approved; card 9 approved (names RR-0547) — "1. approved - form button on web Account page 2. approved 3. done." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2830)
- RR-0548 McWeb card 9 answers Q1 B Q2 B Q3 A (names task-474, RR-0548) — "Q1b Q2B Q3A" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2835)
- RR-0549 McWeb card 9 five new parts approved (names task-474, RR-0549) — "1-5 the with examples are much better. They are all approved" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2840)
- RR-0180 Web recent-search chips (names RR-0180) — "3. This can stay defferred for now" (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:789)

## Prior reviews and lane reports
### task-474 (this task)
- docs/reports/reviews/task-474/FINDINGS-PLAN.md
- docs/reports/reviews/task-474/FOLD-CHECK.md
- docs/reports/reviews/task-474/GROUNDER-PLAN.md
- docs/reports/reviews/task-474/QUESTIONS-RULED.md
- docs/reports/reviews/task-474/TRIAGE-PLAN.md
- docs/reports/reviews/task-474/seat-integration-1.md
- docs/reports/reviews/task-474/seat-reality-check-1.md
- docs/reports/reviews/task-474/seat-regression-1.md
- docs/reports/lanes/2026-11-28/BL-MCWEB466/REPORT.md (lane report naming task-474)
- docs/reports/lanes/2026-11-29/BL-MCAPP467/REPORT.md (lane report naming task-474)
- docs/reports/lanes/2026-11-29/BL-MCWEB474/REPORT.md (lane report naming task-474)
### task-466 (dependency)
- docs/reports/reviews/task-466/FINDINGS-PLAN.md
- docs/reports/reviews/task-466/FOLD-CHECK.md
- docs/reports/reviews/task-466/GROUNDER-PLAN.md
- docs/reports/reviews/task-466/QUESTIONS-RULED.md
- docs/reports/reviews/task-466/TRIAGE-PLAN.md
- docs/reports/reviews/task-466/seat-integration-1.md
- docs/reports/reviews/task-466/seat-reality-check-1.md
- docs/reports/reviews/task-466/seat-regression-1.md
- docs/reports/lanes/2026-11-28/BL-MCAPP269/REPORT.md (lane report naming task-466)
- docs/reports/lanes/2026-11-28/BL-MCFIX475/REPORT.md (lane report naming task-466)
- docs/reports/lanes/2026-11-28/BL-MCWEB466/REPORT.md (lane report naming task-466)
- docs/reports/lanes/2026-11-28/BL-MCWEB468/REPORT.md (lane report naming task-466)
- docs/reports/lanes/2026-11-29/BL-MCFIX478/REPORT.md (lane report naming task-466)
### task-468 (dependency)
- docs/reports/reviews/task-468/FINDINGS-PLAN.md
- docs/reports/reviews/task-468/FOLD-CHECK.md
- docs/reports/reviews/task-468/GROUNDER-PLAN.md
- docs/reports/reviews/task-468/QUESTIONS-RULED.md
- docs/reports/reviews/task-468/TRIAGE-PLAN.md
- docs/reports/reviews/task-468/seat-integration-1.md
- docs/reports/reviews/task-468/seat-reality-check-1.md
- docs/reports/reviews/task-468/seat-regression-1.md
- docs/reports/lanes/2026-11-26/BL-MCAPP271/REPORT.md (lane report naming task-468)
- docs/reports/lanes/2026-11-28/BL-MCWEB466/REPORT.md (lane report naming task-468)
- docs/reports/lanes/2026-11-28/BL-MCWEB468/REPORT.md (lane report naming task-468)
- docs/reports/lanes/2026-11-29/BL-MCFIX478/REPORT.md (lane report naming task-468)
- docs/reports/lanes/2026-11-29/BL-MCWEB474/REPORT.md (lane report naming task-468)

## Dependencies
- task-466 McWeb: plans, success and cancel pages (MF-86): the page after purchase directs people to the app; the landing plan boxes get their prices · status: DONE
  final summary: Landed (wf2/mcweb466, worktree ~/Buildo-wt-mcweb466):
- The plans page web_plans (S-098), the page after purchase web_checkout_success (S-099) and the cancel page web_checkout_cancel (S-100). All three are Daylight (look daylight, RR-0541, RR-0546). The page after purchase is A: the line "Open the MaxBLD app on your phone and log in with the same account.", with no Lookup button.
- Checkout now returns to /subscribe/success and /subscribe/cancel. Three host-table rows were added in host-policy.ts.
- The search page sends a signed-in person with no plan to /subscribe.
- The four landing plan boxes show the saved prices.
- Migration 336 adds the two plan display amounts. The operator ran it on dev (2026-11-28 09:47, c1-c3 PASS).
- The admin save refuses an amount that does not match the Stripe price.
- The static page contract gained the plan action, the link and mark prose roles, a server value on prose, and look daylight (Spec 135 FE-59).
- Pre-approved decisions D-88, D-89 and D-91.
- Output round 1 test-only fix in 679e5813b. The station passed on ab064edf5.

Departures from the plan:
1. The check mark is an aria-hidden Mantine Text with a content-key glyph, not an inline SVG (C-8).
2. The plan key travels on the one submit Button (name plan, value basic or pro), not on a hidden input.
3. The read names are basic_reports and pro_reports instead of plan_reports. The success page reads reports_limit, period_end, plan_price, plan_name and next_billing.
4. Some page words changed (see the walk list below).
5. The 14 goldens were written by the repo builder buildGoldens, because no STATIC web capture tool exists.

Owed to the operator:
- The owner's y for src/lib/auth/host-policy.ts at the push.
- The walk.
- Reading the page words, which have no drawn source:
  - "Start your {1 month} free trial" (the mock says "Start your free month");
  - "Plans are not available" and its body;
  - "Your account is being deleted" and its body;
  - "This takes a moment after checkout.";
  - the "No active plan" body and "See the plans".
- For the walk: the success tab title is the same in every state (p4#7), and the plans error title needs the trial length (p3#4).
- Saving each plan's Stripe amount in admin group "MaxBLD Stripe".
- The plan boxes stay two across until card 9 (task-474).
- DONE after the push.

Review round 1: 3 fixed, 0 task, 0 ruling, 0 wontfix, 22 pile; grounder docs/reports/lanes/2026-11-28/BL-MCWEB466/GROUNDER.md; triage docs/reports/lanes/2026-11-28/BL-MCWEB466/TRIAGE.md
- task-468 McWeb: web sign-out and the web Account page (W8), wired · status: DONE
  final summary: Landed (wf2/mcweb468, worktree ~/Buildo-wt-mcweb468):
- Web sign-out: a form-button Log out ends this browser's session only (scope local), then lands on /login; a failed sign-out lands on /account?error=SIGN_OUT (Spec 13 note).
- The web Account page web_account (S-101, W8) at maxbld.ca /account, Daylight, seven states (hit, partial, miss, empty, degraded, unauthorized, error). It shows Profile (email), Plan (plan name, reports used, reset date, deletion date), Manage plan, Payment methods, Invoices, See the plans and Log out, read from the stored rows (usage, profile, card 7's plan key). One authenticated host-table row in host-policy.ts.
- The Customer Portal opens on a closed flow (home or Stripe's card update) and returns to /account (Spec 20 notes).
- The static action part grows by the closed act key: Log out, Manage plan, Payment methods, Invoices as form buttons (Spec 135 FE-60, Spec 128 note).
- A MaxBLD sign-in lands on Account while the web lookup is off (MAXBLD_POST_LOGIN /account); McTest rows.
- Card 7's pages reach Account (B5 part 2): the header Account link on the plans, success and cancel pages, "Go to Account" on plans hit, "Cancel any time in Account > Manage plan." on plans empty and partial.
- Pre-approved decisions: D-93 (src/tests/surfaces/web-subscribe.logic.test.ts joins the Files line for B5 part 2) and D-94 (src/tests/surfaces/web-subscribe.ui.test.tsx joins it; its decode helper reverses React's whole escape table, the station fail of 563b8019e).
- Output round 1 test-only fix 4e205f29d (the hostile ?error= array row). Station passed on 99a5a57d6.

Departures from the plan:
1. Commit 0 order: the prereg first, then the FE-60 row alone.
2. The count, reset and deletion lines are filled from the phone content files themselves; plan names reuse card 7's plans.<key>.name.
3. Try again on the degraded state is a prose link to /account (the retry role is a client callback).
4. Payment-failed state: one Payment methods button under the banner; the plan rows keep Manage plan and Invoices.
5. Fixtures inline (card 7 pattern).
6. The session read lives in maxbld-account.ts, so the (static) mount imports no gate module.
7. The 375 px render check is the 44 px size check on every control.
8. Card 7's readPlanKey is reused, no new plan_key SELECT.
9. The return-address commit is not the last work commit (B5 part 2 came after it).

Owed to the operator:
- The owner's y at the push for src/lib/auth/host-policy.ts (protected), and for the queue file, the prereg and the panel record.
- The walk on a non-dev stack: the Cache-Control of /account after Log out, and the phone staying signed in.
- Stripe: the saved portal configuration needs the payment-method update feature on (else Payment methods shows the neutral line).
- Reading the strings shown on the Account page that are shared with the phone or the built pages and not on the RR-0553/RR-0554 list: "Log out", "Try again", "This account has no active plan yet.", "We couldn't load your plan.", "Help & Support", "Terms of Service", "Privacy Policy", the legal estimate line, "MaxBLD", and the phone templates "{used} of {limit} reports used", "Your count resets on {date}.", "It's set to be deleted on {date}.".
- Two Daylight defects reported for McWeb card 9 (task-474): the dead zinc classes at src/components/surfaces/web/StaticBinding.tsx:158-159, and the parcel-tool layout forcing dark at src/app/(maxbld)/parcel-tool/layout.tsx:15-16. Web delete account is card 9's.
- DONE after the push.

Review round 1: 1 fixed, 0 task, 0 ruling, 0 wontfix, 11 pile; grounder docs/reports/lanes/2026-11-28/BL-MCWEB468/GROUNDER.md; triage docs/reports/lanes/2026-11-28/BL-MCWEB468/TRIAGE.md
out-code-review-p5#1 MED fixed 4e205f29d
