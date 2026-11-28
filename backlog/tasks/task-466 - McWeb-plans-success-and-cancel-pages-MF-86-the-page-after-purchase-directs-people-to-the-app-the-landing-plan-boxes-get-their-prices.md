---
id: TASK-466
title: >-
  McWeb: plans, success and cancel pages (MF-86): the page after purchase
  directs people to the app; the landing plan boxes get their prices
status: LATER
assignee: []
created_date: '2026-11-25T19:41:00Z'
updated_date: '2026-11-28T13:45:00Z'
labels:
  - McWeb
milestone: m-2
dependencies: []
type: build
ordinal: 160210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Opened by the operator's ruling RR-0498 item 5 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2593, verbatim '5. y') and RR-0496 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2583, verbatim 'Check-out/Account pages. Directing people to use the app after purchasing.'). Queue row MF-86 (.cursor/MCFRONTEND-QUEUE.md) had no board card. Contents: the plans page, the success page (now use the app) and the cancel page; the landing page's four plan boxes show their prices once the Stripe price ids exist (task-71, task-72; the ids are the operator's to supply). Not planned yet: no plan, no Files line.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 The plans, success and cancel pages exist as designed in the approved small-pages mocks
- [ ] #2 The success page directs the buyer to the app
- [ ] #3 The landing plan boxes show prices
<!-- AC:END -->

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
PLAN-466-v1 (planner Cairn-Plan-466, 2026-11-28; full text: ~/Buildo-scratch/lanes-20261128/mcweb-466/PLAN-466-v1.md).
Operator answers, RR-0541 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2791, verbatim "Sorry, use the existing stripe prices.  All the mocks are approved. Daylight only.  Page after purchase A. New parts. Approved"), replacing RR-0540 item 1: Q1 the existing Stripe sandbox prices are used, no new price (the page shows the saved amounts); Q2 A, the three new pages are Daylight (the page key look, value daylight, is built); Q3 A, the page after purchase directs to the app with the line "Open the MaxBLD app on your phone and log in with the same account." and no Lookup button until the web tool is live, the same line on "You already have a plan"; Q4 the plan button, the prose link button, the green check mark and the Daylight look value are approved. Where the text below says "Q1", "Q2", "Q3", "Q4" or "Only if Q2 is A", read it with these answers.

## 1. RULES QUOTED
MD = ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md. Q = /Users/brettpreston_macmini/Buildo-wt-board/.cursor/MCFRONTEND-QUEUE.md. HB = docs/specs/02-web-admin/136_mcfrontend_handbook.md.

- RR-0496, MD:2583, operator verbatim: "We need the McWeb pages - landing page (Includes pricing) - this is completed, signin/signout, Check-out/Account pages. Directing people to use the app after purchasing.  later stage is using the app on the computer."
- RR-0498 item 5, MD:2593 "5. y" (open this card); item 6 "6. I know but I'm glad we found it" (the landing boxes show no prices until the ids exist).
- RR-0501, MD:2608: "for McWeb also need to include wiring here"; card 7 is task-466.
- RR-0531, MD:2742-2744: "reco accepted"; card 7 waits until checkout is through its review.
- RR-0533, MD:2752: "What happened to the old arifact with the saved lots - this new version is missing most of the key items". The Small Pages v8 mock is the starting design; no cut-down version.
- RR-0529, MD:2734 "\"1a 2a 3a 4a\","; MD:2736 and ~/Buildo-scratch/lanes-20261126/mcweb-71/STRIPE-IDS.md:8 "Let's just stick with this we can change it later"; :15 "These were made in teh sanbox.  YEs to the second product being basic."
- RR-0454, MD:2352-2353: "(3) ... the top-up or upgrade offer of RR-0443 waits for the buying work. (4) The way to sign up of RR-0312 waits for the buying work." RR-0443, MD:2283-2285. RR-0523, MD:2710, Q2: "it belongs at the front door - why make them search first".
- MF-86 row, Q:642-649. Q:645 verbatim: "D-1 to D5 just to be clear they are to be built as per McFrontend protociols - schema's no code as with all pages. ... Approved as long as they are complaint and you can show that. Approved." (D-1 a, D-2 a, D-4 a, D-5 a). Q:644 "D-3 c".
- D-3 c in full, ~/Buildo-scratch/mcfrontend/MF-86/plan.md:157-158: the price shows from a DB setting saved with the Stripe price ids; "no live Stripe read on the page. A check compares the stored amount with the Stripe Price and fails loudly on a mismatch. ... if 322 is already rehearsed when this is built, it becomes its own migration with a claimed number."
- MF-47 row, Q:351: "Basic $9.99 a month for 10 reports, Pro $14.99 a month for 25". Q:352 names as OUT of MF-47: "the plans, success and cancel pages ... the landing's second plan number".
- MF-47 DECISIONS (~/Buildo-scratch/mcfrontend/MF-47/DECISIONS.md, "Ruled 2026-11-14"): "Trial 10 on both plans (one setting)"; "No purchase in the app: D-11". I confirmed the text; I did not re-count the line number :69 the frame check gives.
- Small Pages DECISIONS (~/Buildo-scratch/mcfrontend/small-pages-v8/DECISIONS.md): :10 the trial-email line shows only with Stripe's trial-ending email on; :77 and :143 business address and phone are the operator's to supply; :101 "Checkout cancelled names no trial".
- Q:146, operator verbatim: "Just looking at the small pages - love it! Let's go with modern." (Daylight is the product standard).
- Handbook section 2, read whole (HB:32-206). Rules this card rests on: fe.05, fe.18, fe.31 ("a new library, component kind or binding is an operator ruling first; an element in a Stitch export or scratch mock with no source is left out"), fe.36, fe.37 (one {value} slot; a failed read leaves its part out), fe.47, fe.48, fe.50 ("Checkout and billing are Stripe-hosted"), fe.54, fe.56, fe.57 (44 px).
- Spec 126 §11b.7 W3, docs/specs/02-web-admin/126_maxbld_surface_standard.md:1072: routes `/subscribe`, `/subscribe/success`, `/subscribe/cancel`.

## 2. FACTS FOUND
- F1. **No display amount exists anywhere.** Migration 322 inserts the id settings only (migrations/322_mf47_checkout_plans.sql:60-70). src/lib/admin/text-settings.json:5-18 holds three keys, all ids. src/lib/stripe/parcel-plans.ts:19-29 reads ids only. D-3 c said the key would go into migration 322; it did not, and 322 is applied on dev (task-71 plan F2).
- F2. **The built landing shows no price.** Its pricing section has no price, per or tax part and Pro has no allowance tick (scripts/surfaces/_schema/static-page.json, pages.web_landing, section `pricing`). web_landing.content.json has no price key. src/lib/surfaces/maxbld-landing.ts:21-23 says the prices, the post-trial line, the trial length and the Pro allowance are "Owed". The plans kind already has the roles price, per and tax (static-page.schema.json $defs.plans) and the binding draws them (src/components/surfaces/web/StaticBinding.tsx, plansNode).
- F3. **Prices, by source:**

| Source | Basic | Pro |
|---|---|---|
| Mock | $9.99 (plans.html:266, :279; trial "Then Basic, $9.99" :265; checkout-return.html:265) | $14.99 (plans.html:267, :280) |
| Ruling 2026-11-12 (Q:351) | $9.99, 10 reports | $14.99, 25 reports |
| Stripe sandbox (STRIPE-IDS.md) | price_1Ug7j7Dtu1H04835XVKStWAG, "amount not shown in his paste" (:9) | price_1Ug7k8Dtu1H04835QqR19IT5, "$9.99 per month as shown" (:3-4) |
| Built landing | none | none |

- F4. The checkout returns to the search page today: `success_url` and `cancel_url` are both `${base}/parcel-tool` (src/lib/stripe/parcel-checkout.ts:251-252), pinned by src/tests/parcel-checkout.infra.test.ts:218-219.
- F5. No page imports the two server actions (src/app/(maxbld)/parcel-tool/subscribe/actions.ts:9-10). The closed codes are the nine of `CheckoutErrorCode` (parcel-checkout.ts:45-54).
- F6. The trial goes to a first-time buyer on either plan (parcel-checkout.ts:232), so "Choose Pro" also starts with the free month.
- F7. The host table has no row for the three paths (src/lib/auth/host-policy.ts:39-59). A MaxBLD page is served only on Host maxbld.ca; the internal prefix is a 404 on every other host (src/middleware.ts:44-48, host-policy.ts:118). host-policy.ts is a protected path (mcbylaws/protected-paths.json, dated note 2026-11-11).
- F8. A plain web page is a page-table row, a content file, a descriptor and a mount that calls the one binding (src/app/(maxbld)/parcel-tool/(static)/help/page.tsx; src/lib/surfaces/maxbld-static.ts:17-23, :46-49).
- F9. Limits of the built binding:
  - prose roles are title, heading, paragraph, item, retry, mailto: no link and no form button (static-page.schema.json $defs.prose);
  - prose parts do not carry a server value (proseNode uses `txt`, not `textNode`; StaticBinding.tsx:135-138);
  - the only action is `retry` (`handler`);
  - plansNode throws when a price lacks its per and tax, or the reverse, so a failed price read must drop all three together;
  - the layout table is dark: `screen: 'min-h-screen w-full bg-zinc-950'` (StaticBinding.tsx:78), under a layout forced dark (src/app/(maxbld)/parcel-tool/layout.tsx).
  - The Daylight colours already exist as tokens (src/app/globals.css:88-107, `--color-report-*`).
- F10. Surface state names are a closed list of 14 (scripts/surfaces/_schema/surface.schema.json, properties.states: loading, empty, hit, miss, ambiguous, partial, degraded, error, offline, schema_drift, unauthorized, rate_limited, redirect, static). The golden builder keys the page table by that name (src/tests/surfaces/surface-goldens.ts:105-116).
- F11. A signed-in person with no plan sees only a notice on the web search page (src/app/(maxbld)/parcel-tool/page.tsx; `WEB_UNAUTHORIZED_SITUATION`, src/lib/surfaces/maxbld-web.ts:34-37). The sign-up page drops `?plan=` (src/app/(maxbld)/parcel-tool/signup/page.tsx reads `redirect` only), so the landing's "Choose Basic" ends at that notice.
- F12. The web lookup is off: `MAXBLD_WEB_LIVE: boolean = false` (maxbld-web.ts:19). There is no `/account`, `/tracked-lots`, `/contact`, `/sample-report`, `/lookup` or `/plans` path (host-policy.ts:39-59).
- F13. The served entitlement read gives status, reportsLimit and resetsOnDisplay but no plan key (src/lib/entitlements/index.ts:617-668). `ACTIVE_SUBSCRIPTION_STATUSES` is trial, active, past_due, admin_managed (:75-77).
- F14. The admin card draws every key of text-settings.json by itself (src/features/admin-controls/components/GlobalConfigCard.tsx:233). Two tests pin "three": src/tests/control-panel-text-var.logic.test.ts:88 and src/tests/control-panel.ui.test.tsx:349.
- F15. No prereg for MF-86 exists (the folder holds prereg-MF-47-1, MF-76-1, MF-76-2, MF-87-1), so the next is prereg-MF-86-1.json. docs/reports/panels/MF-86.json does not exist. The last claimed round is round-207, the last migration claim mig-334, the last surface ref S-097 (~/Buildo-scratch/ids).
- F16. McTest has the journey row `checkout`, route `/subscribe`, "waits_on": "MF-47 (not built)" (tests/e2e/scenarios.json:321-326).
- F17. The MF-76 landing commit c17da2b7b shows which generated and pinned files a new static page moves (the two 127 reports, the system map, census/web-product.json, surface-rule-map.json, src-sql-ledger.json, the pins in admin-media.golden, surface-conformance, surface-validate). The Files line follows it.
- F18. The old Buildo pages `web_subscribe*` and src/app/subscribe/* are not touched.

## 3. THE FRAMES, EVERY ELEMENT AND STATE
"New part" means it needs Q4. "D-n" is the 2026-11-15 ruling on the MF-86 plan.

Frame 6, Plans (plans.html:260-308). The frame check is right that it is dated in part; the detail is below.

| Element or state | Verdict |
|---|---|
| State 1 First plan; title "Choose your plan" | Built as mocked |
| Lead "Start with {1 month} free. Cancel any time." | Built; the length from `parcel_tool_trial_months` |
| Header wordmark | Built |
| Header "Log in" | Changed: the page is signed-in only (MF-86 plan section 1, approved Q:645), so no Log in link; Sign out comes with card 8 (task-468) |
| Free trial box: name, "{1 month} free", "{10} reports", "Card required, no charge today", "Start free trial" | Built; the button starts checkout on Basic (new part: `action`, ruled D-1 a) |
| "Then Basic, {price} / month, CAD, plus HST. Cancel any time." | Built; the price from the saved Basic amount; left out with it |
| "Extra reports need a paid plan" | Not built: overage row (Q:352) |
| "We'll email you before your trial ends." | Not built here: shows only once Stripe's trial-ending email is confirmed on (Small Pages DECISIONS :10); launch list |
| Basic box: name, price, "/ month", "CAD, plus HST", "Up to {10} reports a month", "Choose Basic" | Built; price from the saved amount, never typed |
| Pro box: the same with {25} | Built; the price is whatever is saved (Q1) |
| "Extra reports {$0.99} each, billed monthly" (both boxes) and the foot paragraph on $0.99 and the monthly limit | Not built: overage row |
| Enterprise box: "Call for a quote", "Contact us" | Built; the link is `/help#topic=enterprise` as the landing has it (no `/contact` path) |
| Foot "All plans include Tracked Lots and alerts ... Unused reports don't carry over." | Built |
| "Cancel any time in Account > Manage plan." | Not built: card 8 |
| "See a sample report" | Built as a link to `/#sample` (new part: prose `link`); the frame's own note says "no sample report", so he can strike it at the walk |
| "Questions? Help & Support" | Changed: the footer's Help & Support link serves it |
| "MaxBLD · {business address} · {phone}" | Not built: no values and no setting (DECISIONS :77, :143); launch list |
| Footer: legal line, Terms, Privacy, Help | Built, the shared footer |
| "© MaxBLD" | UNVERIFIED whether the shared footer draws it; the builder matches footerNode.ts |
| State 2 Had a plan before: no trial box, lead "Card required on Stripe's secure page. Cancel any time.", Basic first | Built |
| State 3 Checkout did not open: title "Start your free {month}", the error line, "Try again", "Still stuck? Help & Support" | Built; "Try again" is a link back to the plans (prose `link`); the error line is a paragraph |
| State 4 Already has a plan: title "You already have a plan" | Built |
| State 4 "Manage it in Account." and "Go to Account" | Not built: no web Account yet; card 8 adds them. The page shows the use-the-app line (Q3) |
| State 4 header Lookup, Tracked Lots, Account | Not built: Lookup is off (F12), Tracked Lots is MF-51, Account is card 8 |
| Not in the mock: plans cannot be shown (no price id set, a Stripe set-up code, a failed read) | Built: one plain line and the footer's Help link (fe.54; MF-86 plan section 1) |
| Not in the mock: account pending deletion | Built: one plain line (same source) |
| The Daylight look | Q2 |

Frame 7, Checkout return (checkout-return.html:260-294). The frame check calls it current; RR-0496 and F12 change the main button.

| Element or state | Verdict |
|---|---|
| State 1 Trial started: green check mark | Built (new part: prose `mark`, Q4) |
| Title "Your trial has started" | Built |
| "You have {10} reports until {11 Dec 2026}." | Changed: two lines, one value each (fe.37 allows one slot); wording shown to him at the walk |
| "Billing starts {date} at {$9.99} + HST." | Changed the same way; the price line is left out when no amount is saved |
| "Go to Lookup" button | Q3 |
| "Using the app? Log in with the same account." | Built; becomes the main line (RR-0496, Q3) |
| Header Lookup, Tracked Lots, Account | Not built, as frame 6 state 4 |
| State 2 Plan has started: check mark, title | Built |
| Rows Plan {Basic}, Reports this month {10}, Next billing date {date} | Built as three list lines with one value each |
| State 3 Cancelled: "Checkout cancelled", "No charge was made. Come back when you're ready.", "Back to plans", "Questions? Help & Support" | Built; "Back to plans" goes to `/subscribe` (Spec 126 W3), not `/plans`; the Help link is the footer's |
| Not in the mock: confirming (the webhook has not arrived) | Built: "we are confirming your plan" and a "Check again" link to the same page (D-2 a) |
| Not in the mock: no active plan on return | Built: one line and a link to the plans |

Closed state names (F10):
- web_plans: empty (first plan), partial (had a plan before), error (checkout did not open), hit (already has a plan), degraded (cannot show plans), unauthorized (pending deletion).
- web_checkout_success: hit (trial), static (plan started), loading (confirming), miss (no active plan).
- web_checkout_cancel: static.

## 4. THE CHANGE, IN BUILD ORDER
Every code commit carries `Task: task-466` and `McFrontend-Task: MF-86`.

Commit 0, alone: prereg-MF-86-1.json and docs/reports/panels/MF-86.json. Rules listed are RULED rows only: FE-05, FE-18, FE-31, FE-36, FE-37, FE-54. Zero by-law moves; totals copied from the newest prereg at build time. The round id is claimed by the lane with mkdir (next free after round-207), never taken from this plan.

B1. The saved price (D-3 c).
- NEW migration `migrations/<N>_maxbld_plan_display_prices.sql`, number claimed with mkdir ~/Buildo-scratch/ids/mig-N (next free after mig-334). It inserts two rows, `parcel_tool_price_display_basic` and `parcel_tool_price_display_pro`, as JSON string '""', ON CONFLICT DO NOTHING, with a commented DOWN. Reason: F1 and the ruling's own words.
- src/lib/admin/text-settings.json: the two keys with the pattern `^[0-9]{1,4}\.[0-9]{2}$`. The admin card draws them with no UI change (F14). No new kind of setting.
- src/lib/admin/control-panel.ts, inside the existing transaction: an amount is refused unless its plan's price id is set; a save that changes a price id without its amount in the same save is refused. Refusals use the existing `ConfigValueRefusedError` (a 400).
- src/app/api/admin/control-panel/configs/route.ts, the ruled check: before the audit write, for each amount in the payload, one `stripe.prices.retrieve` of that plan's id, outside any lock. The save is refused with 400 naming the key unless the price is active, CAD, monthly and the same amount. Stripe not configured or unreachable is also a 400 "could not be checked"; nothing is saved.
- src/lib/stripe/parcel-plans.ts: NEW function `readPlanDisplayPrices(db)`. It returns each plan's amount as server text ("$9.99", Intl en-CA CAD), or nothing for an unset or malformed value. One read; no Stripe call on any page.

B2. The binding and schema, each a closed-list growth with a Spec 128 §4 dated note and a register row:
- plans role `action`: a form with one hidden closed plan key and a Mantine Button, bound to a function the mount passes in `actions` (the `retry` pattern). Ruled D-1 a.
- prose role `link`: the existing `linkNode`, a Mantine Button as the Next Link. Reason: F9; three pages need a link outside the header, a plan box or the footer.
- prose role `mark`: one decorative inline SVG, aria-hidden. Reason: frame 7 states 1 and 2; the web has no icon library.
- prose parts carry `value` like the landing kinds (`textNode`). No new role.
- page key `look`, closed to `daylight`: a second class table built from the existing report-* tokens. Only if Q2 is A.
- src/lib/surfaces/maxbld-static.ts: NEW helper that drops a per and tax with their dropped price, and a whole box whose plan has no price id (F9).
- No new component file, library or dependency; no policy-ledger row (the new-component check does not cover these paths, task-71 plan F11).

B3. The pages.
- NEW under scripts/surfaces/parcel_product/F06/surfaces/: `web_plans`, `web_checkout_success`, `web_checkout_cancel`, each a descriptor and a content file. Surface refs claimed at build (next after S-097). Each descriptor declares guards.session authenticated with its `auth_class_parity` check and web target only. The exception list only shrinks and is not edited.
- static-page.json: the 11 page states of section 3. bindings.json: three mounts. converted-surfaces.json: three ids. maxbld-static.ts: three content entries.
- NEW src/lib/surfaces/maxbld-subscribe.ts: the declared reads, the state choice and the one closed code-to-state table.
  - Reads: trial months, the three allowances through `readReportLimits`, the two price ids, the two display prices, `readParcelToolUsage`, and one new SELECT of `plan_key` for the Plan line.
  - Status to state: no row empty; expired partial; trial, active, past_due, admin_managed hit; cancelled_pending_deletion unauthorized; a throw, an unknown status or both ids unset degraded.
  - Code to state: TRY_AGAIN and UNEXPECTED error; ALREADY_SUBSCRIBED hit; ACCOUNT_PENDING_DELETION unauthorized; INVALID_PLAN and the three STRIPE_ codes degraded; NOT_SIGNED_IN to `/login?redirect=/subscribe`.
  - `?error=` is used only when it is one of the nine codes; nothing is echoed.
  - Success: trial hit; active, admin_managed, past_due static; no row loading; expired, pending deletion or a failed read miss.
- NEW mounts: src/app/(maxbld)/parcel-tool/subscribe/page.tsx, success/page.tsx, cancel/page.tsx. Each is force-dynamic and gates on `sessionUid()` first.
- actions.ts: NEW `choosePlan(formData)`. It calls `startParcelCheckout` and on a returned code redirects to `/subscribe?error=<CODE>`, redirect last and outside any try/catch.
- host-policy.ts: three authenticated rows to the internal paths (protected path, owner y).

B4. The landing prices (acceptance 3). web_landing page rows: price, per and tax on Basic and Pro; the Pro tick; the trial box's length and "Then Basic" line. Content: the new keys ("/ month", "CAD, plus HST" and the two lines). maxbld-landing.ts: the reads `price_basic`, `price_pro`, `pro_reports`, `trial_length` join `LANDING_READS`. A missing amount leaves that box without its three price lines, never a 500.

B5. Wiring (RR-0501).
- The search mount sends a signed-in person with no plan to `/subscribe` (RR-0454 item 4, RR-0523 Q2). Every sign-up and landing link then ends at the plans with no change to the sign-up page.
- Last commit of the lane: the two return addresses in parcel-checkout.ts:251-252 become `${base}/subscribe/success` and `${base}/subscribe/cancel`, so the address changes only once the pages exist.

B6. Docs and rows: dated notes in Spec 126 (§11b.3 row, W3), Spec 128 §4, a Spec 135 register row, Spec 20, Spec 86; the regenerated handbook, the two 127 reports and the system map; queue rows MF-86, MF-76 and MF-47; the McTest `checkout` row (owner and waits text, still waits).

New strings: about 35 content keys across the three new content files and about 6 on the landing. They are drafted from the mock's words; the three changed sentences of frame 7 and the Q3 line are shown to him before the push.

## 5. TESTS FIRST
Each is red on the lane's cut tip before its code. The lane runs only the related tests through the commit hook; the full suite runs only through the push station.

- T1 NEW src/tests/migration-maxbld-plan-display-prices.infra.test.ts: the two rows as JSON strings, absent from the seed, DOWN present. Red: no file.
- T2 src/tests/control-panel-text-var.logic.test.ts: the group has five keys; an amount is refused without its id; an id change without its amount is refused; "9.9", "9.999" and "$9.99" are refused. Red: :88 pins three.
- T3 src/tests/control-panel.api.infra.test.ts: with a faked Stripe, a matching price saves; a different amount, currency or interval, an inactive price, and Stripe not configured each give 400 naming the key, with no audit row and no UPDATE. Red: no check.
- T3b src/tests/control-panel.ui.test.tsx: five inputs. Red: :349.
- T3c src/tests/db/text-settings.db.test.ts (the db command, test container only): a saved amount is read back as "$9.99"; rows restored after.
- T4 src/tests/surfaces/static-page.logic.test.ts: the new pages validate. Planted: `action` with a free-text key, `action` outside plans, `link` without an href, a number in a part, an unknown `look`. Red: unknown roles.
- T5 src/tests/surfaces/static-web-binding.ui.test.tsx: `action` renders a form with one hidden key and a button, no onClick; `link` is a real link; the mark is aria-hidden; a prose value fills its one slot; every control is 44 px. Planted: a link drawn for an action.
- T6 NEW src/tests/surfaces/web-subscribe.logic.test.ts:
  - the state for each of the six statuses and no row;
  - the code table is total over the nine codes;
  - an unknown `?error=` falls to the stored state and echoes nothing;
  - a throwing read gives degraded or miss, never an offer;
  - a missing amount drops price, per and tax together and keeps the box;
  - a plan with no id loses its box; both unset is degraded;
  - each mount exports force-dynamic;
  - no mobile target and no purchase link in the app.
  - Planted: one code dropped; a failed read falling to the offer.
- T7 NEW src/tests/choose-plan-action.infra.test.ts: the closed key reaches the lib; a code redirects to `/subscribe?error=CODE`; an unknown key gives INVALID_PLAN; the redirect is outside try/catch.
- T8 src/tests/host-policy.logic.test.ts: three rows, authenticated; refused on other hosts; Buildo's `/subscribe` unchanged.
- T9 goldens, src/tests/fixtures/surfaces/: 11 new, one per state; web_landing static and degraded move. Pins move red first in surface-conformance, surface-validate and admin-media.golden; render-smoke covers the new pages.
- T10 src/tests/surfaces/web-landing.logic.test.ts and web-landing.ui.test.tsx: prices from the faked read; none typed in the table or content. Planted: a digit in a price content key.
- T11 src/tests/maxbld-web-pages.logic.test.ts: a not-entitled signed-in user is redirected to `/subscribe`; an entitled one is not.
- T12 src/tests/parcel-checkout.infra.test.ts:218-219: the two new return addresses. Red until the last commit.

Red logs go in docs/reports/reviews/task-466/.

## 6. SECURITY, MONEY AND FAILURE PATHS
- Hosted checkout only (fe.50): the page posts a closed plan key; card data never touches the site.
- Stripe return: the success page reads nothing from the URL, no session id is put in the return address, and the state comes from the stored status only. Opening `/subscribe/success` by hand shows the stored truth.
- Webhook not yet arrived: the confirming state, never "started" before the row exists. A second purchase in that window is refused by the existing Stripe subscription check (parcel-checkout.ts:203-210).
- Signed-out visitor, or a session that expired at Stripe: the middleware sends them to `/login?redirect=<path>`. The safe-redirect guard keeps a host-table path, so the three rows are enough.
- Cancelled checkout: a static page, nothing written.
- Double click: two Stripe sessions can exist. This is the accepted residual of MF-66, unchanged.
- `?error=`: closed list, never echoed, never a redirect target.
- Pages are per user and never cached.
- Admin save: admin session and origin check unchanged. The Stripe read is outside the transaction and a mismatch saves nothing. The audit row keeps keys only.
- A page never 500s on a failed read; it leaves the part out, or shows degraded or miss.
- No personal data added. The uid comes from the session cookie only.

## 7. DB IMPACT
One small migration: two `logic_variables` rows (section 4 B1). No table or column change, no backfill, `schema.ts` not moved.

It is a DB job: rehearsal on the test stack, then the operator's typed GO on dev; the lane runs no migration. The build and the push do not wait on it. Until the rows exist the admin card shows its "missing from this database" line for the two keys, and the pages show no price.

The new SQL (one SELECT in maxbld-subscribe.ts, the reads in parcel-plans.ts and control-panel.ts) moves scripts/steps/_schema/src-sql-ledger.json, rewritten with the generator before the commit that stages them.

## 8. OPERATOR STEPS AND WALK
1. Answer Q1 to Q4.
2. Owner y at the push (host-policy.ts, the queue file, the prereg, the panel record).
3. The DB job for the migration: rehearsal, then his typed GO.
4. Task-71's own steps if not yet done: the sandbox keys into the app's environment by his hand, and the two price ids saved.
5. In the admin, group "MaxBLD Stripe": type each plan's amount (for example 9.99) and save. A wrong amount is refused with the reason. Wait one minute.
6. Walk on a browser pointed at the MaxBLD host with the sandbox:
   - the landing shows the two prices;
   - a new sign-up lands on the plans;
   - "Start free trial" opens Stripe; pay with the test card; the return shows confirming or "Your trial has started" and the use-the-app line;
   - log in on the phone with the same account;
   - back out of a second checkout to see "Checkout cancelled";
   - open the plans again to see "You already have a plan".
7. He reads the changed sentences (frame 7 lines, the Q3 line) before the push.

## 9. NOT BUILT HERE, AND WHERE IT GOES
- Overage lines ($0.99, the monthly limit, "Extra reports need a paid plan"): the overage row (Q:352).
- Account links, "Manage plan", the portal button, Sign out: card 8, task-468.
- Web Tracked Lots: MF-51. A working web Lookup: the row that flips `MAXBLD_WEB_LIVE`.
- The trial-ending email line, business address and phone, the Stripe Tax registration behind "plus HST", live price ids, app store links: the launch list (MF-58, MF-72, going-live cards 287, 16, 15).
- The automated Stripe drill and the browser journey: McTest (MF-79, MF-81).
- Open checkout pages on account delete: MF-66.
- A restyle of the landing, Help, Terms and Privacy to Daylight: its own card, not opened here.
- In-app purchase: MF-70. Annual plans and Stripe's Pricing Table: struck, no ruling asks for them.

## 10. RISKS
1. "CAD, plus HST" shows beside a price while `stripe_tax_enabled` is 0, so no HST is charged in the sandbox. The binding requires the tax line with every price. A launch gate, not fixed here.
2. A buyer with no stored row but a past Stripe subscription sees the trial offer and gets no trial at Stripe. No Stripe call is made on the page.
3. The Daylight classes sit under a forced-dark Mantine provider; the report page already does this, but the buttons' look is unproven until rendered.
4. The pins (converted count, golden count, string count) are not measured here; each moves red first at build.
5. The board commits by itself; the lane is cut from the tip at launch and re-reads every cited line.
6. Size L: about three to four lane-days.

Files: scripts/analysis/bylaw-validation/coa-expected/prereg-MF-86-1.json, docs/reports/panels/MF-86.json, scripts/surfaces/_schema/static-page.json, scripts/surfaces/_schema/static-page.schema.json, scripts/surfaces/_schema/bindings.json, scripts/surfaces/_schema/converted-surfaces.json, scripts/surfaces/_schema/census/web-product.json, scripts/surfaces/_schema/surface-rule-map.json, scripts/surfaces/parcel_product/F06/surfaces/, src/components/surfaces/web/StaticBinding.tsx, src/lib/surfaces/maxbld-static.ts, src/lib/surfaces/maxbld-landing.ts, src/lib/surfaces/maxbld-subscribe.ts, src/lib/stripe/parcel-plans.ts, src/lib/stripe/parcel-checkout.ts, src/app/(maxbld)/parcel-tool/subscribe/, src/app/(maxbld)/parcel-tool/page.tsx, src/lib/auth/host-policy.ts, src/app/globals.css, src/lib/admin/text-settings.json, src/lib/admin/control-panel.ts, src/app/api/admin/control-panel/configs/route.ts, migrations/, scripts/steps/_schema/src-sql-ledger.json, tests/e2e/scenarios.json, src/tests/surfaces/static-page.logic.test.ts, src/tests/surfaces/static-web-binding.ui.test.tsx, src/tests/surfaces/surface-conformance.logic.test.ts, src/tests/surfaces/surface-validate.logic.test.ts, src/tests/surfaces/admin-media.golden.test.ts, src/tests/surfaces/render-smoke.logic.test.ts, src/tests/surfaces/web-landing.logic.test.ts, src/tests/surfaces/web-landing.ui.test.tsx, src/tests/surfaces/web-landing-fixture.ts, src/tests/surfaces/surface-goldens.ts, src/tests/surfaces/web-subscribe.logic.test.ts, src/tests/surfaces/web-subscribe.ui.test.tsx, src/tests/fixtures/surfaces/, src/tests/choose-plan-action.infra.test.ts, src/tests/host-policy.logic.test.ts, src/tests/parcel-checkout.infra.test.ts, src/tests/maxbld-web-pages.logic.test.ts, src/tests/control-panel-text-var.logic.test.ts, src/tests/control-panel.api.infra.test.ts, src/tests/control-panel.ui.test.tsx, src/tests/migration-maxbld-plan-display-prices.infra.test.ts, src/tests/db/text-settings.db.test.ts, docs/specs/02-web-admin/126_maxbld_surface_standard.md, docs/specs/02-web-admin/128_surface_standard_policy.md, docs/specs/02-web-admin/135_mcfrontend_decisions_register.md, docs/specs/02-web-admin/136_mcfrontend_handbook.md, docs/specs/02-web-admin/20_stripe_web_checkout.md, docs/specs/02-web-admin/86_control_panel.md, docs/specs/00-architecture/00_system_map.md, docs/reports/generated/127-surface-registry.md, docs/reports/generated/127-surface-review-queue.md, .cursor/MCFRONTEND-QUEUE.md

Resolver, run on that line (`node scripts/analysis/rule-lists.mjs resolve --files "..." --type build --letter 1-2`): lists surface-136, eng-all, step-132, plan-protocol, inc-1-2, ms-1-2; "unmatched": []; no error.

Notes on the line:
- `migrations/` is a directory entry because the number is claimed at build.
- src/app/globals.css and src/tests/surfaces/web-subscribe.ui.test.tsx are on the line but are touched only if needed (Daylight classes; a page-level render test beyond T5).
- A generated file that moves outside the line stops the lane.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
2026-11-25 (RR-0501, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2608): McWeb card 2 of 3; includes the wiring of its pages.

Dated note 2026-11-28 (M-246, prior text kept; RR-0541 · task-466 · Backlog; operator, verbatim: "Sorry, use the existing stripe prices.  All the mocks are approved. Daylight only.  Page after purchase A. New parts. Approved")
<!-- SECTION:NOTES:END -->
