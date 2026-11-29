# Review context for task-466 (no plan id) written 2026-11-29 by backlog-brief.mjs (round 3)

## Task
task-466 McWeb: plans, success and cancel pages (MF-86): the page after purchase directs people to the app; the landing plan boxes get their prices
status: RUNNING · milestone: m-2 · assignee: @lane-BL-MCWEB466 · labels: McWeb

## Description
Opened by the operator's ruling RR-0498 item 5 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2593, verbatim '5. y') and RR-0496 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2583, verbatim 'Check-out/Account pages. Directing people to use the app after purchasing.'). Queue row MF-86 (.cursor/MCFRONTEND-QUEUE.md) had no board card. Contents: the plans page, the success page (now use the app) and the cancel page; the landing page's four plan boxes show their prices once the Stripe price ids exist (task-71, task-72; the ids are the operator's to supply). Not planned yet: no plan, no Files line.

## Acceptance criteria
- #1 The plans, success and cancel pages exist as designed in the approved small-pages mocks
- #2 The success page directs the buyer to the app
- #3 The landing plan boxes show prices

## Implementation Plan
PLAN-466-v1 (planner Cairn-Plan-466, 2026-11-28; full text: ~/Buildo-scratch/lanes-20261128/mcweb-466/PLAN-466-v1.md).
Operator answers, RR-0541 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2791, verbatim "Sorry, use the existing stripe prices.  All the mocks are approved. Daylight only.  Page after purchase A. New parts. Approved"), replacing RR-0540 item 1: Q1 the existing Stripe sandbox prices are used, no new price (the page shows the saved amounts); Q2 A, the three new pages are Daylight (the page key look, value daylight, is built); Q3 A, the page after purchase directs to the app with the line "Open the MaxBLD app on your phone and log in with the same account." and no Lookup button until the web tool is live, the same line on "You already have a plan"; Q4 the plan button, the prose link button, the green check mark and the Daylight look value are approved. Where the text below says "Q1", "Q2", "Q3", "Q4" or "Only if Q2 is A", read it with these answers.

#### 1. RULES QUOTED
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

#### 2. FACTS FOUND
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
- F15. No prereg for MF-86 exists (the folder holds prereg-MF-47-1, MF-76-1, MF-76-2, MF-87-1), so the next is prereg-MF-86-1.json. docs/reports/panels/MF-86.json does not exist. When this plan was written the last claimed round was round-207, the last migration claim mig-334 and the last surface ref S-097 (~/Buildo-scratch/ids); round-208 and mig-335 have been claimed since, so none of these is relied on.
- F16. McTest has the journey row `checkout`, route `/subscribe`, "waits_on": "MF-47 (not built)" (tests/e2e/scenarios.json:321-326).
- F17. The MF-76 landing commit c17da2b7b shows which generated and pinned files a new static page moves (the two 127 reports, the system map, census/web-product.json, surface-rule-map.json, src-sql-ledger.json, the pins in admin-media.golden, surface-conformance, surface-validate). The Files line follows it.
- F18. The old Buildo pages `web_subscribe*` and src/app/subscribe/* are not touched.

#### 3. THE FRAMES, EVERY ELEMENT AND STATE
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
| "© MaxBLD" | Not built: the shared footer draws none (no © in footerNode.ts or any F06 content file; the built Help page has none); the new goldens hold the shared footer as it is |
| State 2 Had a plan before: no trial box, lead "Card required on Stripe's secure page. Cancel any time.", Basic first | Built |
| State 3 Checkout did not open: title "Start your free {month}", the error line, "Try again", "Still stuck? Help & Support" | Built; "Try again" is a link back to the plans (prose `link`); the error line is a paragraph |
| State 4 Already has a plan: title "You already have a plan" | Built |
| State 4 "Manage it in Account." and "Go to Account" | Not built: no web Account yet; card 8 adds them. The page shows the ruled line verbatim, "Open the MaxBLD app on your phone and log in with the same account." (RR-0541 Q3, MD:2791), with no button and no link |
| State 4 header Lookup, Tracked Lots, Account | Not built: Lookup is off (F12), Tracked Lots is MF-51, Account is card 8 |
| Not in the mock: plans cannot be shown (no price id set, a Stripe set-up code, a failed read) | Built: one plain line and the footer's Help link (fe.54; MF-86 plan section 1) |
| Not in the mock: account pending deletion | Built: one plain line (same source) |
| The Daylight look | Q2 |

Frame 7, Checkout return (checkout-return.html:260-294). The frame check calls it current; RR-0496 and F12 change the main button.

| Element or state | Verdict |
|---|---|
| State 1 Trial started: green check mark | Built (new part: prose `mark`, Q4) |
| Title "Your trial has started" | Built |
| "You have {10} reports until {11 Dec 2026}." | Changed: the mock sentence has two slots and fe.37 (HB:142) allows one {value} slot per part, so it becomes two lines with one server-formatted value each (proposed words, shown to him at the walk): "You have {10} reports in your free trial." and "Your free trial ends on {11 Dec 2026}."; the number is the allowance of the row (reportsLimit of readParcelToolUsage) and the date is its resetsOnDisplay (formatDateDmyFixed, a Toronto calendar date, null when unreadable); a part with no value is left out and never prints a bare {date} or Invalid |
| "Billing starts {date} at {$9.99} + HST." | Changed the same way (proposed words): "After that you pay {$9.99} + HST a month.", the amount of the plan on the row; the line is left out when no amount is saved, so a billing date is never shown without its figure (the trial end date above is that same date, and Stripe's own page showed the amount before the card was entered) |
| "Go to Lookup" button | Q3 |
| "Open the MaxBLD app on your phone and log in with the same account." | Built verbatim as the main line of both success states and of "You already have a plan" (RR-0541 Q3, MD:2791: the operator's own words, set as given and not re-drafted); the mock's "Using the app? Log in with the same account." is struck |
| Header Lookup, Tracked Lots, Account | Not built, as frame 6 state 4 |
| State 2 Plan has started: check mark, title | Built |
| Rows Plan {Basic}, Reports this month {10}, Next billing date {date} | Built as three list lines with one value each. Plan is the plan key of the row (one new SELECT). "Reports this month {10}" is the plan's allowance (reportsLimit), as the mock shows 10 beside a Basic allowance of 10 on a fresh plan, never the used count. "Next billing date" is resetsOnDisplay and is left out when it has no value, and always for admin_managed (no Stripe subscription, so nothing bills). past_due and admin_managed take this state with no extra copy: past-due holders see nothing more on these pages (MF-86 plan D-4 a, approved at Q:645) |
| State 3 Cancelled: "Checkout cancelled", "No charge was made. Come back when you're ready.", "Back to plans", "Questions? Help & Support" | Built; "Back to plans" goes to `/subscribe` (Spec 126 W3), not `/plans`; the Help link is the footer's |
| Not in the mock: confirming (the webhook has not arrived) | Built: "we are confirming your plan" and a "Check again" link to the same page (D-2 a) |
| Not in the mock: no active plan on return | Built: one line and a link to the plans |

Closed state names (F10):
- web_plans: empty (first plan), partial (had a plan before), error (checkout did not open), hit (already has a plan), degraded (cannot show plans), unauthorized (pending deletion).
- web_checkout_success: hit (trial), static (plan started), loading (confirming), miss (no active plan).
- web_checkout_cancel: static.

#### 4. THE CHANGE, IN BUILD ORDER
Every code commit carries `Task: task-466` and `McFrontend-Task: MF-86`.

Commit 0, alone: prereg-MF-86-1.json and docs/reports/panels/MF-86.json. Rules listed are RULED rows only: FE-05, FE-18, FE-31, FE-36, FE-37, FE-54. Zero by-law moves; totals copied from the newest prereg at build time. The round id is claimed by the lane with mkdir at build (the next free then; the ledger already holds round-208 on 2026-11-28), never taken from this plan. Commit 0 also records the board status of task-71 (the RR-0531 precondition, section 8 step 4).

B1. The saved price (D-3 c).
- NEW migration `migrations/<N>_maxbld_plan_display_prices.sql`, number claimed with mkdir ~/Buildo-scratch/ids/mig-N at build, the next free number then (the ledger holds mig-335, task-269's, and task-265's plan proposes 336 without a claim, so no number is named or taken from this plan). It inserts two rows, `parcel_tool_price_display_basic` and `parcel_tool_price_display_pro`, in the form of migration 322 (:60-70): variable_value 0 and variable_value_json '""'::jsonb, ON CONFLICT DO NOTHING, no seeded default (the amounts are what the operator saves with the ids and the check proves; a seeded 14.99 would sit beside the sandbox Pro price pasted at $9.99, RR-0541 Q1), and a comment-only DOWN block (migrate.js runs every uncommented line, 322 :75). Reason: F1 and the ruling's own words.
- src/lib/admin/text-settings.json: the two keys with the pattern `^[0-9]{1,4}\.[0-9]{2}$`. The admin card draws them with no UI change (F14). No new kind of setting. The file's $comment, which names the two plan price ids and the portal id, is amended to name the two amounts.
- src/lib/admin/control-panel.ts, inside the existing transaction: an amount is refused unless its plan's price id is set (the stored id, or the id carried in the same save); a blank amount is a clear and is always allowed. An id-only save is never refused and never calls Stripe, so task-71's own step 4 (paste the two ids before any amount exists) works with Stripe down and with the amount rows missing. A save that changes an id while a non-blank amount is stored for that plan must carry the amount again in the same save, so an id and an amount are always checked as a pair and an amount is never left beside an id whose Stripe price it was not checked against. Refusals use the existing `ConfigValueRefusedError` (a 400).
- src/app/api/admin/control-panel/configs/route.ts, the ruled check (D-3 c: "A check compares the stored amount with the Stripe Price and fails loudly on a mismatch"). Where it runs: at the admin save, the one moment a stored amount is entered, because D-3 c bars a live Stripe read on the page; a scheduled check, a read-time check or a check command would be a tool nobody named (124a appendix :988). Task-71's plan struck a Stripe lookup on save because nothing then named one; D-3 c names the check now. Order in the route: verifyAdminAuth first as today (it refuses the shared non-session sentinels, so a sentinel caller never reaches Stripe), Zod, the text check, then this check, then the audit write, then applyConfigUpdate in its own transaction (unchanged). Before the audit write, for each non-blank amount in the payload, one `stripe.prices.retrieve` (getStripeClient of src/lib/stripe/client.ts) of that plan's id, the payload's id when the same save carries one, else the stored id from the existing readPlanPriceIds, outside any lock; any new SQL in the route is entered in the SQL ledger (section 7). The save is refused with 400 naming the key and the amount Stripe holds, unless the price is active, CAD, monthly and the same amount. A Stripe error (not configured, unreachable, or timed out at the Stripe SDK's own 80 s default; no new constant, fe.47) is caught in the route and rethrown as ConfigValueRefusedError, because the route's catch maps only that class, so it is also a 400 "could not be checked" with nothing saved; each such catch logs with logError. Only an amount save needs Stripe: with Stripe down an amount save is refused and tried again later, an id-only save and a clear still work. The check runs at save only; a later edit of the price in Stripe is not seen until the amount is saved again and the page keeps showing the saved amount (D-3 c: no live Stripe read on the page); the walk compares the page with the Stripe dashboard (section 8 step 6), and the live ids and amounts are saved together at launch, which runs the check on them.
- src/lib/stripe/parcel-plans.ts: NEW function `readPlanDisplayPrices(db)`. It returns each plan's amount as server text ("$9.99", Intl en-CA CAD), or nothing for an unset or malformed value. One read; no Stripe call on any page. The amount text is made by one pure function (parse and format, en-CA CAD) with a fast-check property test (a valid amount round-trips, a malformed value gives nothing; Spec 00_engineering_standards 12.12); a failed read logs with logError and leaves the part out.

B2. The binding and schema, each a closed-list growth with a Spec 128 §4 dated note and a register row:
- plans role `action`: a form with one hidden closed plan key and a Mantine Button, bound to a function the mount passes in `actions` (the `retry` pattern). Ruled D-1 a.
- prose role `link`: the existing `linkNode`, a Mantine Button as the Next Link. Reason: F9; three pages need a link outside the header, a plan box or the footer.
- prose role `mark`: one decorative inline SVG, aria-hidden. Reason: frame 7 states 1 and 2; the web has no icon library.
- prose parts carry `value` like the landing kinds (`textNode`). No new role and no new source: this is fe.37's own one {value} slot on a STATIC page (HB:142), the page table names each part's read as the landing does, and it extends the one prose value that exists today (the mailto support inbox, the value mechanism of MF-76, static-page.schema.json :5), which the Spec 128 section 4 dated note names as the F9 limit it lifts. A prose value is always one server-formatted string in one {value} slot, never a bare number (FE-05: a number fails the schema; T4 plants one).
- page key `look`, closed to `daylight`: a second class table built from the existing report-* tokens (RR-0541 Q2 is A, so it is built). The daylight table replaces the dark table whole for a page that carries it, the screen class included (bg-report-page and text-report-ink in place of bg-zinc-950), and sets explicit button colours, because Mantine's forced-dark scheme gives light default text; a page with no look renders byte-identically to today. The precedents under the dark layout are a Daylight card on a dark screen (the landing sample, StaticBinding.tsx:109) and the admin report preview; the report route page ([parcelId]/page.tsx) is a stub and no precedent.
- src/lib/surfaces/maxbld-static.ts: NEW helper that drops a per and tax with their dropped price, and a whole box whose plan has no price id (F9).
- No new component file, library or dependency; no policy-ledger row (the new-component check does not cover these paths, task-71 plan F11).

B3. The pages.
- NEW under scripts/surfaces/parcel_product/F06/surfaces/: `web_plans`, `web_checkout_success`, `web_checkout_cancel`, each a descriptor and a content file. Surface refs claimed at build (next after S-097). Each descriptor declares guards.session authenticated with its `auth_class_parity` check and web target only. The exception list only shrinks and is not edited.
- static-page.json: the 11 page states of section 3, each prose or plans part with a value names its read in the page table (fe.37: a read declared in the page table and in maxbld-subscribe.ts; T6 checks the two lists agree). bindings.json: three mounts. converted-surfaces.json: three ids. maxbld-static.ts: three content entries.
- NEW src/lib/surfaces/maxbld-subscribe.ts: the declared reads, the state choice and the one closed code-to-state table.
  - Reads: trial months read within the registry bounds (1 to 12, registry :1034; parcel-checkout.ts:113 reads it bounded), a value out of range leaving the trial parts out, the three allowances through `readReportLimits`, the two price ids, the two display prices, `readParcelToolUsage`, and one new SELECT of `plan_key` for the Plan line.
  - Status to state: no row empty; expired partial; trial, active, past_due, admin_managed hit; cancelled_pending_deletion unauthorized; a throw, an unknown status or both ids unset degraded.
  - Code to state, stored status first: a stored plan holder (trial, active, past_due, admin_managed) always gets hit and a stored cancelled_pending_deletion always gets unauthorized, whatever ?error= says; the code picks the state only for a person with no row or an expired row: TRY_AGAIN and UNEXPECTED error; ALREADY_SUBSCRIBED hit (Stripe holds a live subscription the webhook has not stored yet, parcel-checkout.ts:203-210); ACCOUNT_PENDING_DELETION unauthorized (account_deleted_at is not an entitlements status, :144); INVALID_PLAN and the three STRIPE_ codes degraded; NOT_SIGNED_IN to `/login?redirect=/subscribe`. The two plain lines (hit, unauthorized) carry no action, so a crafted link shows a person with no plan one line and changes nothing: an accepted residual.
  - `?error=` is used only when it is one of the nine codes; nothing is echoed.
  - Success: trial hit; active, admin_managed, past_due static; no row loading; expired, pending deletion or a failed read miss.
- NEW mounts: src/app/(maxbld)/parcel-tool/subscribe/page.tsx, success/page.tsx, cancel/page.tsx. Each is force-dynamic and gates on `sessionUid()` first.
- actions.ts: NEW `choosePlan(formData)`. It calls `startParcelCheckout` and on a returned code redirects to `/subscribe?error=<CODE>`, redirect last and outside any try/catch. The framework's server-action origin check applies (MF-86 plan section 2 item 1); the action reads the closed plan key only, never the Host. Every new read catch on the three pages logs with logError.
- host-policy.ts: three authenticated rows to the internal paths (protected path, owner y).

B4. The landing prices (acceptance 3). web_landing page rows: price, per and tax on Basic and Pro; the Pro tick; the trial box's length and "Then Basic" line. The fourth box, Enterprise, is a quote box with no price part by design (Call for a quote). Content: the new keys ("/ month", "CAD, plus HST" and the two lines). maxbld-landing.ts: the reads `price_basic`, `price_pro`, `pro_reports`, `trial_length` join `LANDING_READS`. A missing amount leaves that box without its three price lines, never a 500.

B5. Wiring (RR-0501).
- The search mount sends a signed-in person with no plan to `/subscribe`. The rulings, each cited: RR-0312 (b, MD:1216-1218) asked for a no-plan page with a way to sign up; RR-0454 item 4 (MD:2352-2353) put it off until the buying work, which is this card, so the plans page is that way; RR-0523 Q2 (MD:2710: it belongs at the front door - why make them search first) is the nearest ruling for where; RR-0503 item 1 A (MD:2617: the notice on search) covered the time before this card. The redirect covers every not-entitled case of requireParcelToolPage, the dev sentinel included (it is not a uuid, so it is never entitled, require-parcel-tool-page.ts:49-52); /subscribe does not call the entitlement gate and its hit state is a page, not a redirect, so there is no loop. WEB_UNAUTHORIZED_SITUATION, its goldens and search-web-binding.ui.test.tsx:93-97 stay (the web unauthorized state of the search surface is still the parity target of the phone's no-plan screen), reachable by a direct render only, no longer from the page mount. The terms step (gate step 4) runs for entitled people only, so a no-plan person reaches /subscribe before the terms page, as the MF-86 plan has it. [parcelId]/page.tsx also calls the gate but is notFound while MAXBLD_WEB_LIVE is false, so it needs no redirect. Every sign-up and landing link then ends at the plans with no change to the sign-up page; the plan chosen on the landing is not carried through sign-up (the plans page shows both boxes, and no ruling or mock draws a preselect).
- Last commit of the lane: the two return addresses in parcel-checkout.ts:251-252 become `${base}/subscribe/success` and `${base}/subscribe/cancel`, so the address changes only once the pages exist.

B6. Docs and rows: dated notes in Spec 126 (§11b.3 row, W3), Spec 128 §4, a Spec 135 register row, Spec 20, Spec 86; the regenerated handbook, the two 127 reports and the system map; queue rows MF-86, MF-76 and MF-47; the McTest `checkout` row (owner and waits text, still waits).

New strings: about 35 content keys across the three new content files and about 6 on the landing. They are drafted from the mock's words; the changed sentences of frame 7 are shown to him before the push; the Q3 line is not re-shown, it is his own wording set verbatim.

#### 5. TESTS FIRST
Each is red on the lane's cut tip before its code. The lane runs only the related tests through the commit hook; the full suite runs only through the push station.

- T1 NEW src/tests/migration-maxbld-plan-display-prices.infra.test.ts: the two rows in the 322 form (variable_value 0, variable_value_json '""'::jsonb), absent from the seed, ON CONFLICT DO NOTHING, a comment-only DOWN present, copying migration-322-plan-checkout.infra.test.ts:84-86; the registry doc is current. Red: no file.
- T2 src/tests/control-panel-text-var.logic.test.ts: the group has five keys; an amount is refused without its id (stored or in the same save); a blank amount is accepted as a clear; an id-only save is accepted with no amount rows; an id change while an amount is stored, without the amount, is refused; a fast-check property: a valid amount round-trips through parse and format and a malformed one gives nothing; "9.9", "9.999" and "$9.99" are refused. Red: :88 pins three.
- T3 src/tests/control-panel.api.infra.test.ts: with a faked Stripe (vi.mock of @/lib/stripe/client; the file mocks db, logger, verify-admin and admin-audit but not Stripe, :16-51), a matching price saves; a different amount, currency or interval, an inactive price, and Stripe not configured each give 400 naming the key, with no audit row and no UPDATE. a Stripe error (not configured, a network failure, a timeout) is a 400 could not be checked with nothing saved; an id-only save and a clear never call Stripe and succeed while Stripe rejects; a blank amount beside a real one retrieves only the real one; an id change with a stored amount and no amount in the save is refused; the payload's id, not the stored one, is retrieved when both are in the save; a shared-sentinel caller is refused before any Stripe call. Red: no check.
- T3b src/tests/control-panel.ui.test.tsx: five inputs. Red: :349.
- T3c src/tests/db/text-settings.db.test.ts (the db command, test container only): a saved amount is read back as "$9.99"; rows restored after.
- T4 src/tests/surfaces/static-page.logic.test.ts: the new pages validate. Planted: `action` with a free-text key, `action` outside plans, `link` without an href, a number in a part, an unknown `look`. Red: unknown roles.
- T5 src/tests/surfaces/static-web-binding.ui.test.tsx: `action` renders a form with one hidden key and a button, no onClick; `link` is a real link; the mark is aria-hidden; a prose value fills its one slot; every control is 44 px; a page with look daylight draws the report tokens on its screen and no bare Mantine text colour inside it; a page with no look renders byte-identically to today. Planted: a link drawn for an action; a daylight page drawn with bg-zinc-950.
- T6 NEW src/tests/surfaces/web-subscribe.logic.test.ts:
  - the state for each of the six statuses and no row; a trial row with no date value drops the end-date line, admin_managed drops Next billing date, past_due reads as the plan-started state;
  - the code table is total over the nine codes;
  - an unknown `?error=` falls to the stored state and echoes nothing; a stored holder with ?error=ACCOUNT_PENDING_DELETION still reads hit, and stored pending deletion with ?error=TRY_AGAIN still reads unauthorized;
  - a throwing read gives degraded or miss, never an offer;
  - a missing amount drops price, per and tax together and keeps the box;
  - a plan with no id loses its box; both unset is degraded;
  - each mount exports force-dynamic;
  - no mobile target and no purchase link in the app.
  - Planted: one code dropped; a failed read falling to the offer.
- T7 NEW src/tests/choose-plan-action.infra.test.ts: the closed key reaches the lib; a code redirects to `/subscribe?error=CODE`; an unknown key gives INVALID_PLAN; the redirect is outside try/catch.
- T8 src/tests/host-policy.logic.test.ts: three rows, authenticated; refused on other hosts; Buildo's `/subscribe` unchanged. The entries '/subscribe' and '/subscribe/success' leave NOT_MAXBLD (host-policy.logic.test.ts:43-44) with a dated comment, as MF-76 did for '/'; '/subscribe/cancel' is added to the MaxBLD cases; the OTHER_HOSTS case keeps Buildo's /subscribe pinned.
- T9 goldens, src/tests/fixtures/surfaces/: 11 new, one per state; web_landing static and degraded move; the web_help, web_terms and web_privacy goldens stay byte-identical. Pins move red first (the list of c17da2b7b, lines as read on 2026-11-28): surface-conformance.logic.test.ts:233-247 (converted, in-scope and string counts), surface-validate.logic.test.ts:81-92 (string count), admin-media.golden.test.ts:36 and :73 (golden count and converted list), contract-binding.logic.test.ts (non_display_keys, if the action or link props move it), static-page.logic.test.ts (page count, mount list), maxbld-web-pages.logic.test.ts (the mount list); render-smoke covers the new pages.
- T10 src/tests/surfaces/web-landing.logic.test.ts and web-landing.ui.test.tsx: prices from the faked read; none typed in the table or content. Planted: a digit in a price content key.
- T11 src/tests/maxbld-web-pages.logic.test.ts: a not-entitled signed-in user is redirected to `/subscribe`; an entitled one is not. The case at :124-128 (auth.dev = true, expecting WEB_UNAUTHORIZED_SITUATION) moves to a redirect under the dev sentinel, with a dated comment; a uuid not-entitled case is added; search-web-binding.ui.test.tsx:93-97 stays green.
- T12 src/tests/parcel-checkout.infra.test.ts:218-219: the two new return addresses. Red until the last commit. The regression tests (stripe-webhook-resubscriber.regression.test.ts) are untouched.
- T13 NEW src/tests/subscribe.security.test.ts (Spec 00_engineering_standards 5.2: auth-guarded, externally reachable): the three paths signed out go to /login?redirect=; a session that expired at Stripe does the same on return; hostile ?error= values (script text, very long, encoded, a line break, a known code in another case) fall to the stored state and are never echoed; only the closed plan key reaches the lib. Red: no file.
- T14 src/tests/surfaces/web-subscribe.ui.test.tsx, written (not optional): one render of each of the 11 states through the real binding, the Daylight screen and button assertions of T5 on a page, 44 px controls. Red: no file.

Red logs go in docs/reports/reviews/task-466/.

#### 6. SECURITY, MONEY AND FAILURE PATHS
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

#### 7. DB IMPACT
One small migration: two `logic_variables` rows (section 4 B1). No table or column change, no backfill, `schema.ts` not moved.

It is a DB job: rehearsal on the test stack, then the operator's typed GO on dev; the lane runs no migration. The build and the push do not wait on it. Until the rows exist the admin card shows its "missing from this database" line for the two keys, and the pages show no price.

The new SQL (one SELECT in maxbld-subscribe.ts, the amount reads in parcel-plans.ts and control-panel.ts, and any read the configs route adds; the stored ids come from the existing readPlanPriceIds) moves scripts/steps/_schema/src-sql-ledger.json, rewritten with the generator before the commit that stages them. The new migration also makes docs/reference/logic-variables-registry.md stale (scripts/generate-logic-vars-docs.mjs reads migrations/*.sql and src/tests/logic-vars-registry.infra.test.ts runs it with --check), so the registry is regenerated with npm run logic-vars-docs in the same commit.

#### 8. OPERATOR STEPS AND WALK
1. Q1 to Q4 are ruled at RR-0541 (MD:2791); nothing is asked again.
2. Owner y at the push (host-policy.ts, the queue file, the prereg, the panel record).
3. The DB job for the migration: rehearsal, then his typed GO.
4. Precondition (RR-0531, MD:2742-2744): checkout is through its review. At the board head of 2026-11-28 task-71 is BUILT with its close review round on the board; the lane re-reads that status at launch and commit 0 records it. Task-71's own steps if not yet done: the sandbox keys into the app's environment by his hand, and the two price ids saved with no amount (the amount rows may not exist yet; the admin save takes the ids alone, with or without Stripe). The live price ids are pasted only when stripe_tax_enabled is 1 (risk 1).
5. In the admin, group "MaxBLD Stripe": type each plan's amount and save. A wrong amount is refused with the reason and the amount Stripe holds, so the Basic amount, never shown to us, is learned from that refusal or the dashboard. The Basic and Pro amounts are whatever the sandbox holds (RR-0541 Q1, 2026-11-28, supersedes the $14.99 of the 2026-11-12 ruling for the sandbox): the sandbox Pro price was pasted at $9.99, so the two boxes may show one price until he changes a sandbox price or goes live with real prices; that choice is an open operator question (QUESTIONS-RULED.md Q1) and either answer changes data, not code, and no cross-field rule is added. Wait one minute.
6. Walk on a browser pointed at the MaxBLD host with the sandbox:
   - the landing shows the two prices, each equal to the price in the Stripe dashboard;
   - a new sign-up lands on the plans;
   - "Start free trial" opens Stripe; pay with the test card; the return shows confirming or "Your trial has started" and the use-the-app line;
   - log in on the phone with the same account;
   - back out of a second checkout to see "Checkout cancelled";
   - open the plans again to see "You already have a plan".
7. He reads the changed sentences (the frame 7 lines of section 3) before the push; the Q3 line is his own wording and is not re-read.

#### 9. NOT BUILT HERE, AND WHERE IT GOES
- Overage lines ($0.99, the monthly limit, "Extra reports need a paid plan"): the overage row, not built here. Q:352 (dated 2026-11-14, operator-accepted) lists as OUT, named and not decided: "the overage row (extras band, reporter and its telemetry, consent page, cap write"; parcel_tool_overage_enabled ships 0, dark, a hard stop at the allowance (logic-variables-registry.md :1030), so the lines would promise a charge nothing makes, and $0.99 has no setting to bind (FE-18: never typed).
- Mock delta against acceptance #1 ("as designed"), each dropped element with its ruling: the trial-ending line shows only with Stripe's trial-ending email on (Small Pages DECISIONS :10; until then no page shows it, the MF-47 Stitch-no-source ruling of 2026-11-11); business address and phone are the operator's to supply (DECISIONS :77, :143); "Cancel any time in Account > Manage plan." waits for card 8 (task-468); the header Log in link goes because the page is signed-in only (the MF-86 plan, approved at Q:645, D-1 to D-5); "© MaxBLD" is drawn by no built page (section 3, frame 6).
- Account links, "Manage plan", the portal button, Sign out: card 8, task-468. Until card 8 lands these pages carry no cancel path of their own: "Cancel any time" is the approved mock's wording (RR-0541: all the mocks are approved) and card 8 follows in the same McWeb set (RR-0501); the pages run on the sandbox ids until live ids are pasted, so the operator decides at that step whether card 8 comes first.
- Web Tracked Lots: MF-51. A working web Lookup: the row that flips `MAXBLD_WEB_LIVE`.
- The trial-ending email line, business address and phone, the Stripe Tax registration behind "plus HST", live price ids, app store links: the launch list (MF-58, MF-72, going-live cards 287, 16, 15).
- The automated Stripe drill and the browser journey: McTest (MF-79, MF-81).
- Open checkout pages on account delete: MF-66.
- A restyle of the landing, Help, Terms and Privacy to Daylight: its own card, not opened here.
- In-app purchase: MF-70. Annual plans and Stripe's Pricing Table: struck, no ruling asks for them.

#### 10. RISKS
1. "CAD, plus HST" shows beside a price while `stripe_tax_enabled` is 0, so no HST is charged in the sandbox. The binding requires the tax line with every price. A launch gate, not fixed here and held by no other card today (a search of backlog/tasks finds no card naming Stripe Tax or stripe_tax_enabled; Q:352 lists the registrations as an open operator value): the page text is true only with Stripe Tax on, so the live price ids are not pasted while stripe_tax_enabled is 0 (section 8 step 4).
2. A buyer with no stored row but a past Stripe subscription sees the trial offer and gets no trial at Stripe. No Stripe call is made on the page.
3. The Daylight classes sit under a forced-dark Mantine provider; the nearest precedent is the landing sample (a Daylight card on a dark screen, StaticBinding.tsx:109), not the report route page, which is a stub; the look is proven by the written render test T14, which asserts the report tokens on the screen and no bare Mantine text colour inside it.
4. The pins (converted count, golden count, string count) are not measured here; each moves red first at build.
5. The board commits by itself; the lane is cut from the tip at launch and re-reads every cited line.
6. Size L: about three to four lane-days (GUESS, no measured basis; the nearest comparable card is the MF-76 landing, c17da2b7b).
7. The sandbox may show Basic and Pro at one price (Pro $9.99 as pasted; Basic never shown): the page shows what Stripe holds, no cross-field rule exists and none is added (no ruling names one), and which sandbox price to use is an open operator question (QUESTIONS-RULED.md Q1) whose answer changes data, not code; the mock's $9.99 and $14.99 are typed in no code and no test (fixtures hold the test amounts).

Files: scripts/analysis/bylaw-validation/coa-expected/prereg-MF-86-1.json, docs/reports/panels/MF-86.json, scripts/surfaces/_schema/static-page.json, scripts/surfaces/_schema/static-page.schema.json, scripts/surfaces/_schema/bindings.json, scripts/surfaces/_schema/converted-surfaces.json, scripts/surfaces/_schema/census/web-product.json, scripts/surfaces/_schema/surface-rule-map.json, scripts/surfaces/parcel_product/F06/surfaces/, src/components/surfaces/web/StaticBinding.tsx, src/lib/surfaces/maxbld-static.ts, src/lib/surfaces/maxbld-landing.ts, src/lib/surfaces/maxbld-subscribe.ts, src/lib/stripe/parcel-plans.ts, src/lib/stripe/parcel-checkout.ts, src/app/(maxbld)/parcel-tool/subscribe/, src/app/(maxbld)/parcel-tool/page.tsx, src/lib/auth/host-policy.ts, src/app/globals.css, src/lib/admin/text-settings.json, src/lib/admin/control-panel.ts, src/app/api/admin/control-panel/configs/route.ts, migrations/, scripts/steps/_schema/src-sql-ledger.json, tests/e2e/scenarios.json, src/tests/surfaces/static-page.logic.test.ts, src/tests/surfaces/static-web-binding.ui.test.tsx, src/tests/surfaces/surface-conformance.logic.test.ts, src/tests/surfaces/surface-validate.logic.test.ts, src/tests/surfaces/admin-media.golden.test.ts, src/tests/surfaces/render-smoke.logic.test.ts, src/tests/surfaces/web-landing.logic.test.ts, src/tests/surfaces/web-landing.ui.test.tsx, src/tests/surfaces/web-landing-fixture.ts, src/tests/surfaces/surface-goldens.ts, src/tests/surfaces/web-subscribe.logic.test.ts, src/tests/surfaces/web-subscribe.ui.test.tsx, src/tests/surfaces/contract-binding.logic.test.ts, scripts/steps/_schema/consumer-registry.json, docs/reference/logic-variables-registry.md, src/tests/subscribe.security.test.ts, src/tests/fixtures/surfaces/, src/tests/choose-plan-action.infra.test.ts, src/tests/host-policy.logic.test.ts, src/tests/parcel-checkout.infra.test.ts, src/tests/maxbld-web-pages.logic.test.ts, src/tests/control-panel-text-var.logic.test.ts, src/tests/control-panel.api.infra.test.ts, src/tests/control-panel.ui.test.tsx, src/tests/migration-maxbld-plan-display-prices.infra.test.ts, src/tests/db/text-settings.db.test.ts, docs/specs/02-web-admin/126_maxbld_surface_standard.md, docs/specs/02-web-admin/128_surface_standard_policy.md, docs/specs/02-web-admin/135_mcfrontend_decisions_register.md, docs/specs/02-web-admin/136_mcfrontend_handbook.md, docs/specs/02-web-admin/20_stripe_web_checkout.md, docs/specs/02-web-admin/86_control_panel.md, docs/specs/00-architecture/00_system_map.md, docs/reports/generated/127-surface-registry.md, docs/reports/generated/127-surface-review-queue.md, .cursor/MCFRONTEND-QUEUE.md, docs/reports/generated/rule-lists-by-kind.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-86-2.json, docs/reports/2026-08-25-pilot1-assert-schema-assessment.md, docs/reports/2026-08-25-pilot2-load-ravines-assessment.md, docs/reports/2026-08-27-pilot3-link-massing-assessment.md, docs/reports/2026-08-28-pilot4-link-wsib-assessment.md, docs/reports/2026-08-29-pilot5-link-parcel-addresses-assessment.md, docs/reports/2026-08-29-pilot6-compute-centroids-assessment.md, docs/reports/2026-08-30-pilot7-link-parcels-assessment.md, docs/reports/2026-08-31-pilot8-refresh-snapshot-assessment.md, docs/reports/2026-09-04-pilot9-enrich-parcels-assessment.md, docs/reports/2026-09-11-batch1-i1-assert-global-coverage-assessment.md, docs/reports/2026-09-12-batch1-i2-assert-data-bounds-assessment.md, docs/reports/2026-09-14-batch1-i3-assert-engine-health-assessment.md, docs/reports/2026-09-16-batch2-i4-link-neighbourhoods-assessment.md, docs/reports/2026-09-16-batch2-i5-geocode-permits-assessment.md, docs/reports/2026-09-18-batch2-p1-1-assert-parcel-sanity-assessment.md, docs/reports/2026-09-18-batch2-p2-1-enrich-ravines-assessment.md, docs/reports/2026-09-20-batch2-p2-2-enrich-heritage-assessment.md, docs/reports/2026-09-21-batch2-p2-4-compute-parcel-cost-estimates-assessment.md, docs/reports/2026-09-23-batch2-p3-1-address-points-assessment.md, docs/reports/2026-09-24-batch2-p3-2-load-centreline-assessment.md, docs/reports/2026-09-24-batch2-p3-6-massing-assessment.md, docs/reports/2026-09-24-batch2-p3-7-parcels-assessment.md, docs/reports/2026-09-28-batch2-p3-8-neighbourhoods-assessment.md, docs/reports/2026-09-29-batch2-p3-5-load-wsib-assessment.md, docs/reports/2026-09-30-batch2-p3-10-enrich-centreline-assessment.md, docs/reports/2026-09-30-batch2-p3-4-load-heritage-assessment.md, docs/reports/2026-10-02-batch2-p3-3-load-zoning-assessment.md, docs/reports/2026-10-16-batch3-p1-2-load-bylaw-map-areas-assessment.md, docs/reports/2026-10-16-batch3-p1-3-link-parcel-abutments-assessment.md

Resolver, run on that line (`node scripts/analysis/rule-lists.mjs resolve --files "..." --type build --letter 1-2`): lists surface-136, eng-all, step-132, plan-protocol, inc-1-2, ms-1-2; "unmatched": []; no error.

Notes on the line:
- `migrations/` is a directory entry because the number is claimed at build.
- src/app/globals.css is on the line but is touched only if needed (new Daylight tokens; the report-* tokens already exist); src/tests/surfaces/web-subscribe.ui.test.tsx is written (T14); src/tests/surfaces/contract-binding.logic.test.ts and scripts/steps/_schema/consumer-registry.json are on the line for the same reason as globals.css, touched only if a pin or the generator output moves (the generator check runs in the full suite).
- A generated file that moves outside the line stops the lane.

Plan review round 1: 64 folded, 0 task, 0 ruling, 0 wontfix, 4 pile; grounder docs/reports/reviews/task-466/GROUNDER-PLAN.md; triage docs/reports/reviews/task-466/TRIAGE-PLAN.md
plan-compliance-inc-1-2#1 HIGH folded Built verbatim as th
plan-compliance-inc-1-2#2 MED folded the trial-ending lin
plan-compliance-inc-1-2#4 MED folded this is fe.37's own
plan-compliance-inc-1-2#5 MED folded The daylight table r
plan-compliance-inc-1-2#6 MED folded RR-0454 item 4 (MD:2
plan-compliance-inc-1-2#7 MED folded Precondition (RR-053
plan-compliance-ms-1-2#1 HIGH folded Built verbatim as th
plan-compliance-ms-1-2#2 MED folded the lines would prom
plan-compliance-ms-1-2#3 MED folded this is fe.37's own
plan-compliance-plan-protocol#1 HIGH folded Built verbatim as th
plan-compliance-plan-protocol#2 MED folded the lines would prom
plan-compliance-plan-protocol#3 MED folded Precondition (RR-053
plan-compliance-plan-protocol#7 MED folded The daylight table r
plan-compliance-step-132#1 MED folded the lines would prom
plan-compliance-step-132#2 MED folded the trial-ending lin
plan-compliance-step-132#3 MED folded the mock sentence ha
plan-compliance-surface-136#1 MED folded the lines would prom
plan-compliance-surface-136#2 HIGH folded Built verbatim as th
plan-compliance-surface-136#4 MED folded each prose or plans
plan-compliance-surface-136#5 MED folded Precondition (RR-053
plan-compliance-surface-136#6 MED folded The Basic and Pro am
plan-engineering-eng-all#1 MED folded T13 NEW src/tests/su
plan-engineering-eng-all#2 MED folded T14 src/tests/surfac
plan-error-paths#3 MED folded The check runs at sa
plan-error-paths#4 MED folded a stored plan holder
plan-security#1 MED folded a stored plan holder
plan-security#2 MED folded The check runs at sa
plan-security#4 MED folded an id and an amount
plan-ux#1 MED folded these pages carry no
plan-ux#3 MED folded RR-0454 item 4 (MD:2
plan-ux#4 MED folded a billing date is ne
plan-ux#6 MED folded The daylight table r
in#1 HIGH folded regenerated with npm
in#2 HIGH folded leave NOT_MAXBLD (ho
in#3 MED folded moves to a redirect
in#4 MED folded rethrown as ConfigVa
in#5 MED folded so no number is name
in#6 MED folded contract-binding.log
in#7 MED folded a Daylight card on a
rc#1 MED folded The Basic and Pro am
rc#2 MED folded its resetsOnDisplay
rc#3 MED folded is the plan's allowa
rc#4 MED folded always for admin_man
rc#5 MED folded held by no other car
rg#1 HIGH folded An id-only save is n
rg#2 MED folded Where it runs: at th
rg#3 MED folded the web_help, web_te
rg#4 MED folded A prose value is alw
rg#5 MED folded WEB_UNAUTHORIZED_SIT

## Implementation Notes
2026-11-25 (RR-0501, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2608): McWeb card 2 of 3; includes the wiring of its pages.

Dated note 2026-11-28 (M-246, prior text kept; RR-0541 · task-466 · Backlog; operator, verbatim: "Sorry, use the existing stripe prices.  All the mocks are approved. Daylight only.  Page after purchase A. New parts. Approved")

2026-11-28 taken on the board at lane launch (lane BL-MCWEB466, worktree /Users/brettpreston_macmini/Buildo-wt-mcweb466, branch wf2/mcweb466), RR-0240

2026-11-28 commit 0 (lane BL-MCWEB466): prereg-MF-86-1.json (round 209, claimed in ~/Buildo-scratch/ids/round-209; no by-law path, nothing moves; rules[] FE-05, FE-18, FE-31, FE-36, FE-37, FE-54; totals copied from prereg-MF-87-1.json, the newest prereg) and the panel record docs/reports/panels/MF-86.json, committed alone and first (.cursor/MCBYLAWS-QUEUE.md:109). Precondition RR-0531 (MD:2742-2744): task-71 is BUILT on the board (wf2/board 62d6e07c8) with its close review (docs/reports/lanes/2026-11-26/BL-MCWEB71/GROUNDER.md). Ids claimed: round-209, mig-336, S-098, S-099, S-100.

2026-11-28 B1 (lane BL-MCWEB466): migration 336 (claimed ~/Buildo-scratch/ids/mig-336) inserts parcel_tool_price_display_basic and _pro in the 322 form (0, '""'::jsonb, ON CONFLICT DO NOTHING, comment-only DOWN; no seeded amount); text-settings.json gains the two amount keys (amount_of names the plan price id); control-panel.ts checkAmountPairs (an amount needs its id; a blank amount is a clear; an id change with a stored amount carries the amount again); the configs route checks each non-blank amount with one stripe.prices.retrieve before the audit write (a Stripe error is a 400 could not be checked, nothing saved); parcel-plans.ts readPlanDisplayPrices, formatPlanAmount, planAmountCents, stripePriceMismatch. Tests T1, T2, T3, T3b, T3c red first (red-B1.out typecheck refusal for T2/T3c, red-B1b.out related run 28 failed for T1/T3/T3b). Spec 20 and Spec 86 dated notes; logic-variables registry and SQL ledger regenerated. Not run on any database: the DB job (test-stack rehearsal, then the operator typed GO on dev) is the orchestrator's.

2026-11-28 B2 (lane BL-MCWEB466): the static page contract grows by closed lists (static-page.schema.json): plans role action with the closed plan key basic | pro; prose roles link and mark; a server value on a prose title, heading, paragraph or item; the page key look closed to daylight. StaticBinding.tsx: the action is a Stack drawn as a form whose one submit Button carries name plan and the key to the mount's choosePlan (no click handler, no input element); the mark is an aria-hidden Text whose glyph is a content key (C-8 refuses an intrinsic svg, so no inline SVG: departure from the plan's wording); WEB_DAYLIGHT_LAYOUT replaces the dark table whole for a Daylight page; a page with no look draws as before. Spec 128 §4 dated note. Tests T4 and T5 red first (red-B2a.out typecheck refusal for T5, red-B2b.out related run 2 failed for T4). The Spec 135 row FE-59 is claimed and parked: it makes docs/reports/generated/rule-lists-by-kind.md stale, a path outside the Files line (reported to the orchestrator).

2026-11-28 (lane BL-MCWEB466; orchestrator pre-approved decision D-88, ~/Buildo-scratch/DECISIONS-PREAPPROVED-20261108.md, the D-85 form): the Files line gains docs/reports/generated/rule-lists-by-kind.md, the generated rule-list page that the plan's Spec 135 register row FE-59 makes stale through Spec 136 section 2; it is regenerated by its own tool (node scripts/analysis/rule-lists.mjs page --write) and never edited by hand.

2026-11-28 B2 (lane BL-MCWEB466, D-88): the parked register row is back in the B2 commit: Spec 135 row FE-59 (claimed ~/Buildo-scratch/ids/FE-59) and its next-free-id note (FE-60); Spec 136 and surface-rule-map.json regenerated by scripts/surfaces/generate-surface-handbook.mjs --write; docs/reports/generated/rule-lists-by-kind.md regenerated by scripts/analysis/rule-lists.mjs page --write (generated output only); the system map regenerated (npm run system-map) after the Spec 128 note.

2026-11-28 (lane BL-MCWEB466; orchestrator pre-approved decision D-89, ~/Buildo-scratch/DECISIONS-PREAPPROVED-20261108.md; the MF-76 prereg 2 form, 3f51060ac): the Files line gains scripts/analysis/bylaw-validation/coa-expected/prereg-MF-86-2.json, prereg 2 (round 210, claimed ~/Buildo-scratch/ids/round-210), whose rules gain FE-59, the register row the B2 commit lands; committed alone before the B2 commit; totals copied from prereg-MF-86-1.json.

2026-11-28 B2 lands after prereg 2 (0cd0d503a, D-89): the B2 notes above went into the prereg 2 commit with the Files line change; this commit carries the B2 work they describe.

2026-11-28 B3 (lane BL-MCWEB466): the three pages, each look daylight: web_plans S-098 (empty, partial, error, hit, degraded, unauthorized), web_checkout_success S-099 (hit, static, loading, miss), web_checkout_cancel S-100 (static): census rows, descriptors emitted by generate-surface-registry.mjs --emit-descriptors, content files, the page table, bindings.json mounts, converted-surfaces.json (expected_count 35 -> 38), STATIC_CONTENT entries, tidyPlans (per and tax go with a dropped price; a plan with no price id loses its box; keepValued keeps the look). src/lib/surfaces/maxbld-subscribe.ts: the declared reads, the state from the stored status first, the closed code table; the mounts under parcel-tool/subscribe (force-dynamic, the session first); choosePlan in actions.ts; host-policy.ts three authenticated rows (protected path: the owner's y at the push). 11 goldens written from the repo's golden builder (buildGoldens) by a one-shot lane script, no STATIC web capture tool existing; the plain pages' and landing goldens unchanged. Spec 126 §11b.7 W3 dated note; 127 reports and SQL ledger regenerated. Tests T6, T7, T8, T9 pins, T13, T14 red first (red-B3a.out typecheck refusal for T6, T7, T13, T14; red-B3b.out related run 18 failed for T8 and the T9 pins).

2026-11-28 B4 (lane BL-MCWEB466): the landing plan boxes show their prices (acceptance 3): web_landing page rows (static, degraded) gain price, per and tax on Basic and Pro, the Pro allowance tick, the trial box length and the Then Basic line; content keys plans.price, plans.per, plans.tax, plans.pro.tick, plans.trial.length, plans.trial.then (no digit typed); maxbld-landing.ts LANDING_READS gain pro_reports, trial_length, price_basic, price_pro (the readers of maxbld-subscribe.ts, logged under the landing tag), tidyPlans after keepValued (a missing amount leaves the box without its three price lines); the census row and its descriptor amended; the two landing goldens rewritten from the golden builder. T10 red first (red-B4.out: related run 5 failed).

2026-11-28 B5 wiring (lane BL-MCWEB466): the search mount src/app/(maxbld)/parcel-tool/page.tsx sends a signed-in person with no plan (the dev sentinel included) to /subscribe (PLANS_PATH); /subscribe does not call the gate, so there is no loop. WEB_UNAUTHORIZED_SITUATION and its goldens stay in maxbld-web.ts (the phone parity target), reachable by a direct render only. T11 red first (red-B5.out: related run 1 failed). The two return addresses move in the last work commit.

2026-11-28 last work commit (lane BL-MCWEB466): the checkout success_url and cancel_url move from /parcel-tool to /subscribe/success and /subscribe/cancel (parcel-checkout.ts), after the pages exist; Spec 20 dated note. Rows: MF-86 status line replaced (RUNNING; next the station suite, the output review, the grounder, the DB job of migration 336 and the operator steps) with a dated note; MF-76 and MF-47 dated notes; the McTest checkout step owner MF-86, still waits (MF-79 second pass, MF-81 drill). T12 red first (red-B6.out: related run 1 failed).

2026-11-28 F1 (lane BL-MCWEB466; station suite on 915e4e347 FAILED, ~/Buildo-scratch/push-station/fail/915e4e347fea1a96e3d594576861d31c3f68f65c.fail): §2.3 (00_engineering_standards.md:47) found 2 undocumented non-null assertions in src/lib/stripe/parcel-plans.ts above its ceiling 1 (non-null-assertion-comment.logic.test.ts, search-parser-guard.logic.test.ts). The one task-466 added (the amount pattern lookup) is replaced by a real guard: a missing text-settings declaration throws at load. The ceiling is not raised.

2026-11-28 (lane BL-MCWEB466; orchestrator pre-approved decision D-91, ~/Buildo-scratch/DECISIONS-PREAPPROVED-20261108.md; precedent 2fd17001d): the Files line gains the 29 step scorecard reports the station suite on 915e4e347 refused (step-conformance R-R, Rule 13), whose row 1 (migrations count) moves 316 -> 317 with migration 336; each refreshed by step-validate.mjs --step=<slug> --fast --write (no --all, no database), numstat 1/1 each. 13 other reports move more rows (older registry drift, not this card) and stay at HEAD (lane folder d91-left-at-head.txt).

Dated note 2026-11-28 (M-246, prior text kept; RR-0544 · task-466 · Backlog; operator, verbatim: "1a 2 a - sotre on first open - just ensure this hasnt bee n built already Card 4 1a 2 yes 3 a Card 8 1A 2. a 3.b we also creating larger cards/tasks. This works better with out process so keep that in mind. 4a what are the major tasks remaining in McApp and McWeb? Let's me see the line-up per lane and the dependencies")

Dated note 2026-11-28 (M-246, prior text kept; RR-0545 · task-466 · Backlog; operator, verbatim: "Regarding the McWeb line-up ensure that we are using the MaxBLD Lot Intelligence aritfact in teh Daylight mode - this is the key approved landing page")

Dated note 2026-11-28 (M-246, prior text kept; RR-0546 · task-466 · Backlog; operator, verbatim: "1 yes and add teh account delete 2. approved 3. when the push completed. All web is done in Daylight.  Every web or app page is in Dayligtht - no confusion")

Dated note 2026-11-28 (M-246, prior text kept; RR-0550 · task-466 · Backlog; operator, verbatim: "a")

2026-11-28 output review round 1 (lane BL-MCWEB466), what the reviewer must know. Departures from the plan, as built: (1) the check mark is an aria-hidden Mantine Text whose glyph is a content key, not an inline SVG (C-8 refuses an intrinsic element in a binding module, surface-conformance.logic.test.ts:591); (2) the plan key is not a hidden input: the action is a Stack drawn as a form whose one submit Button carries name=plan, value basic|pro (React posts the submitter in the FormData); (3) read names basic_reports and pro_reports replace plan_reports; the success page reads reports_limit, period_end, plan_price, plan_name and next_billing (PLANS_READS and SUCCESS_READS pinned against the page table); (4) changed words to show the operator before the push: "Start your {1 month} free trial", "Plans are not available", "Your account is being deleted", "We are confirming your plan" / "This takes a moment after checkout.", "No active plan"; the trial length is formatted with Intl unit month; (5) no STATIC web capture tool exists: the 14 goldens were written by the repo builder buildGoldens (src/tests/surfaces/surface-goldens.ts) from a one-shot lane script. Pre-approved decisions naming this card: D-88 (rule-lists-by-kind.md joins the Files line), D-89 (prereg-MF-86-2.json, FE-59), D-91 (the 29 step scorecard reports, row 1 migrations count 316 -> 317); D-93 and D-94 belong to task-468 (card 8) and are not in this range. Rulings: RR-0541 replaces RR-0540 item 1 (no new Stripe price; the existing sandbox prices; Daylight only; page after purchase A, a line sending people to the app; the four new parts approved); RR-0544, RR-0545, RR-0546 (every web and app page Daylight), RR-0550 (the generated 127-* reports are exempt from this review). Migration 336 ran on dev by the operator's typed GO (~/Buildo-scratch/dbjobs/MF86-336/dev/job.log, 2026-11-28 09:47: c1, c2, c3 PASS, "Done: 1 applied"). Owed (operator): the owner's y at the push for src/lib/auth/host-policy.ts (a protected path); saving each plan's amount in admin group "MaxBLD Stripe" (a wrong amount is refused naming what Stripe holds); the walk; reading the changed words; the open questions (sandbox price pair; Daylight restyle of the already-built dark pages). T3c (src/tests/db/text-settings.db.test.ts) runs only under test:db.

## References
- docs/reports/reviews/task-466/GROUNDER-PLAN.md
- docs/reports/reviews/task-466/TRIAGE-PLAN.md
- docs/reports/reviews/task-466/seat-integration-1.md
- docs/reports/reviews/task-466/seat-reality-check-1.md
- docs/reports/reviews/task-466/seat-regression-1.md
- compliance:surface-136 docs/specs/02-web-admin/136_mcfrontend_handbook.md
- compliance:eng-all docs/specs/00_engineering_standards.md
- compliance:step-132 docs/specs/01-pipeline/132_step_standard_handbook.md
- compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
- compliance:inc-1-2 backlog/docs/increments/doc-3 - Increment-1-2-requirements.md
- compliance:ms-1-2 backlog/milestones/m-2 - increment-1·c-launch-shared-parts-[1-2].md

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
- RR-0443 report limit: top-up or higher-subscription screen; questions grounded before they reach the operator; partial address = pick from close addresses — "4) Nbr 2- why is this a defect? yes, they need a screen with a top up or a higher subscription" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2283)
- RR-0444 fold the McFixReborn findings
- RR-0147 Operator answer NAME-1
- RR-0445 limit and reactivate screens: mobile first, also on the web, follow the earlier process
- RR-0446 several-lots map stays as built; no-plan page joins the limit-screen task
- RR-0447 clean the board (label dead), review all tasks, then add the search-fix tasks
- RR-0448 the search-fix cards are created as 8 merged tasks
- RR-0450 queue rules and orchestrator note off for code reviews; step handbook for compute only; three questions replace the five principles
- RR-0452 tooling plan approved; the three questions are not added
- RR-0453 Real addresses stay in the task 449 test rows
- RR-0454 No switch on exact match; task 14 after launch; limit and no-plan screens wait for the buying work — "1 no switch 2 yes 3 yes 4 yes 5 please explain - isnt this a shared component for the nxt 1c" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2352)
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
- RR-0496 app first: the app tasks grouped as McApp (incl. saving a lot or report); McWeb pages; McLive and McNightlyTests proposed for later — "These grouped tasks are McApp." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2583)
- RR-0497 loading plan: 1 A, 2 A, 3 A; saving a lot is McApp; no cloud database move until the increments are complete
- RR-0156 Push 6 literal test
- RR-0498 McApp and McWeb: Account first version yes; nightly tests later; card for plans, success and cancel pages; 8 db test failures onto the loose-ends card; paid test user to its limit on the test database — "Obviously, users will need to save lots 3. y 4. yes later 5. y" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2593)
- RR-0499 the MaxBLD app lives inside the one project (A); search page not converted to table rows; Expo upgrade yes
- RR-0500 saving a lot builds now with McApp
- RR-0501 Increment 1-C plan approved: McApp four cards first, then McWeb three with wiring; polish and later items to the last increment — "So we have four mega tasks for McApp - that looks good and three for McWeb." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2608)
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
- RR-0525 McApp card 2: four new button actions, the Account binding and the Delete account page approved
- RR-0526 Docs-only fixes keep round 2; McApp card 2 Account binding file approved
- RR-0527 Semi lots get their own loading animation; interior renovation zooms inside by a cut-away
- RR-0161 Work pulling
- RR-0528 Walk fixes split in two cards: search-page fixes, loading-animation work
- RR-0529 McWeb checkout card: text boxes on the existing settings card, map saved automatically, manual drill closes it, retitle — "1a 2a 3a 4a" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2734)
- RR-0530 File-list check: do it without its own process, or inside a bigger task
- RR-0531 Start card 3 plan and walk-fix drafts; card 7 waits for checkout — "reco accepted" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2743)
- RR-0532 Walk-fix cards: W1 A, W2 A, W4 B, W5 A, W6 B, W8 A, W9 yes; W3 the animation wheel with real numbers or none; W7 to be shown
- RR-0533 Card 3: the earlier Tracked Lots mock is the design; the cut-down sketch is rejected — "this new version is missing most of the key items" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2752)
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
- RR-0545 the landing page is the MaxBLD Lot Intelligence artifact in Daylight — "Regarding the McWeb line-up ensure that we are using the MaxBLD Lot Intelligence aritfact in teh Daylight mode - this is the key approved landing page" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2819)
- RR-0546 McWeb card 9 with web account delete approved; card 8 form button approved; every web and app page is Daylight — "1 yes and add teh account delete 2. approved 3. when the push completed. All web is done in Daylight.  Every web or app page is in Dayligtht - no confusion" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2824)
- RR-0547 the form button on the web Account page approved; card 9 approved
- RR-0548 McWeb card 9 answers Q1 B Q2 B Q3 A
- RR-0163 Answer ONE-2
- RR-0549 McWeb card 9 five new parts approved
- RR-0550 generated 127 surface reports exempt from the output review — "a" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2845)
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
- RR-0312 No plan: an error page with a way to sign up (task-352 question 2) — "b. with no plan - it needs to an error page that inludes a way to sign up" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:1216)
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
- RR-0443 report limit: top-up or higher-subscription screen; questions grounded before they reach the operator; partial address = pick from close addresses (names RR-0443) — "4) Nbr 2- why is this a defect? yes, they need a screen with a top up or a higher subscription" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2283)
- RR-0454 No switch on exact match; task 14 after launch; limit and no-plan screens wait for the buying work (names RR-0454) — "1 no switch 2 yes 3 yes 4 yes 5 please explain - isnt this a shared component for the nxt 1c" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2352)
- RR-0496 app first: the app tasks grouped as McApp (incl. saving a lot or report); McWeb pages; McLive and McNightlyTests proposed for later (names RR-0496) — "These grouped tasks are McApp." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2583)
- RR-0498 McApp and McWeb: Account first version yes; nightly tests later; card for plans, success and cancel pages; 8 db test failures onto the loose-ends card; paid test user to its limit on the test database (names RR-0498) — "Obviously, users will need to save lots 3. y 4. yes later 5. y" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2593)
- RR-0501 Increment 1-C plan approved: McApp four cards first, then McWeb three with wiring; polish and later items to the last increment (names RR-0501) — "So we have four mega tasks for McApp - that looks good and three for McWeb." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2608)
- RR-0503 card 313 front door: no-plan user reaches search and sees the notice (1 A); start-up screen differences accepted (3 A) (names RR-0503) — "maybe its faster just to rebuild from scratch clen 3. a" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2618)
- RR-0523 McApp card 2: no-plan page at the front door; delete by a second screen; no plan name; Q1 and Q3 to be mocked (names RR-0523) — "for q2 it belongs at the front door - why make them search first" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2710)
- RR-0529 McWeb checkout card: text boxes on the existing settings card, map saved automatically, manual drill closes it, retitle (names RR-0529) — "1a 2a 3a 4a" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2734)
- RR-0531 Start card 3 plan and walk-fix drafts; card 7 waits for checkout (names task-466, RR-0531) — "reco accepted" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2743)
- RR-0533 Card 3: the earlier Tracked Lots mock is the design; the cut-down sketch is rejected (names RR-0533) — "this new version is missing most of the key items" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2752)
- RR-0541 McWeb card 7: existing Stripe prices; Daylight; page after purchase A; new parts approved (names task-466, RR-0541) — "Sorry, use the existing stripe prices.  All the mocks are approved. Daylight only.  Page after purchase A. New parts. Approved" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2791)
- RR-0544 answers on card 7, card 4, card 8, store on first open; larger cards (names task-466, RR-0544) — "1a 2 a - sotre on first open - just ensure this hasnt bee n built already Card 4 1a 2 yes 3 a Card 8 1A 2. a 3.b we also creating larger cards/tasks. This works better with out process so keep that in mind. 4a what are the major tasks remaining in McApp and McWeb? Let's me see the line-up per lane and the dependencies" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2809)
- RR-0545 the landing page is the MaxBLD Lot Intelligence artifact in Daylight (names task-466, RR-0545) — "Regarding the McWeb line-up ensure that we are using the MaxBLD Lot Intelligence aritfact in teh Daylight mode - this is the key approved landing page" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2819)
- RR-0546 McWeb card 9 with web account delete approved; card 8 form button approved; every web and app page is Daylight (names task-466, RR-0546) — "1 yes and add teh account delete 2. approved 3. when the push completed. All web is done in Daylight.  Every web or app page is in Dayligtht - no confusion" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2824)
- RR-0550 generated 127 surface reports exempt from the output review (names task-466, RR-0550) — "a" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2845)
- RR-0552 task-475 also adds a review-table row for the step scorecard reports (names task-466) — "A" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2855)
- RR-0312 No plan: an error page with a way to sign up (task-352 question 2) (names RR-0312) — "b. with no plan - it needs to an error page that inludes a way to sign up" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:1216)

## Prior reviews and lane reports
### task-466 (this task)
- docs/reports/reviews/task-466/FINDINGS-PLAN.md
- docs/reports/reviews/task-466/FOLD-CHECK.md
- docs/reports/reviews/task-466/GROUNDER-PLAN.md
- docs/reports/reviews/task-466/QUESTIONS-RULED.md
- docs/reports/reviews/task-466/TRIAGE-PLAN.md
- docs/reports/reviews/task-466/seat-integration-1.md
- docs/reports/reviews/task-466/seat-reality-check-1.md
- docs/reports/reviews/task-466/seat-regression-1.md
- docs/reports/lanes/2026-11-28/BL-MCFIX475/REPORT.md (lane report naming task-466)

## Dependencies
- (none)
