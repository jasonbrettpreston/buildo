# Seat: integration: task-466 plan (PLAN-466-v1)
Saved by: the orchestrator, from the seat's hand-back message, verbatim. The seat ran as a read-only agent and wrote no file in the repo; no word of the findings below is the orchestrator's.


Basis: Board head bade22736 (branch wf2/board). I read the task-466 card and plan, and the cited code: migration 322, text-settings.json, parcel-checkout.ts, parcel-plans.ts, stripe/client.ts, the admin configs route, control-panel.ts, StaticBinding.tsx, require-parcel-tool-page.ts, the parcel-tool layout and page, host-policy.ts, route-guard.ts, and the pinned tests. I also read MF-76 commit c17da2b7b and the task-269 and task-265 plans. I ran `files-line-check.mjs`, `rule-lists.mjs resolve`, `ls` and `grep`, and read-only psql. I did not run tests, generators or migrations. I did not read FINDINGS-PLAN, the Small Pages mocks or the MORNING-DECISIONS and MF-86 queue-row lines; the plan's quotes of them are unverified. I did not open the Stripe sandbox.

## Checked and clean
- Files line: `files-line-check.mjs task-466` reports 57 entries, 7 new, "RESULT: no stop". `rule-lists.mjs resolve` on the whole line gives `"unmatched": []`. The `migrations/` and `src/app/(maxbld)/parcel-tool/subscribe/` directory entries also resolve cleanly alone.
- parcel-checkout.ts: the nine `CheckoutErrorCode` values are at :45-54 and match the plan. `success_url` and `cancel_url` are at :251-252. The pin is parcel-checkout.infra.test.ts:218-219, and T12 covers it.
- StaticBinding.tsx: `L.screen` is `bg-zinc-950` at :78. `L.retry` is at :86, and the retry handler is the only action (:171, :342, :369). `plansNode` is at :281, `linkNode` at :140, `textNode` at :139, and the plans roles price, per and tax at :308-310.
- The layout is forced dark (`ColorSchemeScript forceColorScheme="dark"` and `AdminMantineProvider scheme="dark"`).
- `readPlanPriceIds` and `PLAN_PRICE_KEYS` in parcel-plans.ts have the assumed shape. `sessionUid` is exported (require-parcel-tool-page.ts:28). `readReportLimits` is at entitlements/index.ts:484 and `readParcelToolUsage` at :640.
- control-panel.ts: `ConfigValueRefusedError` is at :203, `checkTextSetting` at :193, and BEGIN at :613. The route's catch at :147 maps it to a 400.
- Route-guard: `classifyRoute` treats `/subscribe`, `/subscribe/success` and `/subscribe/cancel` as public (route-guard.ts:51-53). A host-table row of class `authenticated` is stronger, so the plan's three rows hold.
- Local DB: logic_variables has `variable_value` numeric NULLable, `variable_value_json` jsonb, `description` and `updated_at`. The four stripe_price_id rows are present as `0` and `""`.

## in#1 HIGH: a new migration makes docs/reference/logic-variables-registry.md stale, and it is not on the Files line
Evidence: `scripts/generate-logic-vars-docs.mjs:14` and `:37` read `migrations/*.sql`. The registry doc already lists migration-322 keys (registry.md:1135). `src/tests/logic-vars-registry.infra.test.ts` runs the generator with `--check` and fails if the doc is stale. The lane's commit would fail the hook test.
Change: add `docs/reference/logic-variables-registry.md` to the Files line. State in Section 4 that it is regenerated with `npm run logic-vars-docs`.

## in#2 HIGH: host-policy.logic.test.ts pins `/subscribe` and `/subscribe/success` as refused on maxbld.ca
Evidence: host-policy.logic.test.ts:43-44 lists them in `NOT_MAXBLD`. Adding the rows makes those entries wrong. T8 says "three rows" but not that these two entries leave the list (`/subscribe/cancel` is not in it). The Buildo-host behaviour of `/subscribe` must stay pinned in `OTHER_HOSTS`.
Change: T8 names host-policy.logic.test.ts:43-44. Both entries move out of `NOT_MAXBLD` with a dated comment, as MF-76 did for `/`.

## in#3 HIGH: the search-page redirect breaks a pinned test that T11 does not name
Evidence: maxbld-web-pages.logic.test.ts:124-128 sets `auth.dev = true`. The dev sentinel is not a uuid, so `entitled` is false (require-parcel-tool-page.ts:49-52). The test expects `WEB_UNAUTHORIZED_SITUATION`. After the plan's redirect, the page throws NEXT_REDIRECT instead.
- search-web-binding.ui.test.tsx:93-97 pins the "unauthorized (entitlement notice)" mount situation. That is the descriptor and golden path, not the page, so it stays valid. The web `unauthorized` state becomes unreachable from the mount, and the plan should say so.
- Reach: web only. The phone uses its own screens (grep of mobile/ for `/subscribe` found nothing). `[parcelId]/page.tsx` also calls `requireParcelToolPage()` but is `notFound` while `MAXBLD_WEB_LIVE` is false, so it needs no redirect.
- Loop risk: none found. `/subscribe` does not call the entitlement gate, and the `hit` state is a page, not a redirect.
- The `terms-accept` step runs only for entitled users (gate step 4), so a no-plan user reaches `/subscribe` before terms. Say so in the plan.
Change: T11 names :124-128 as the moved assertion. Under a dev sentinel it becomes a redirect.

## in#4 HIGH: the DB-layer pins fire on the new code, and the Stripe-check design has holes
(a) The Stripe check in the configs route:
- `getStripeClient()` is at stripe/client.ts:28. It throws `StripeNotConfiguredError` when `STRIPE_SECRET_KEY` is unset, and uses the default API version. The route is a plain Node route handler, so it is available.
- `control-panel.api.infra.test.ts` mocks db, logger, verify-admin and admin-audit (:16-51) but not Stripe. T3 must add `vi.mock('@/lib/stripe/client')`. Existing PUT tests send no amount keys, so they make no Stripe call.
- The route's catch maps only `ConfigValueRefusedError` (:147). The plan's "Stripe unreachable gives a 400" therefore needs the route to catch the Stripe error and rethrow it as `ConfigValueRefusedError`. Say so.
- The check needs the plan's price id: either from the payload (it may be saved in the same request) or from a pool read. That is new SQL in the route, so it moves src-sql-ledger.
- The plan puts the check "before the audit write" (:127 in the route is the audit write). That matches.
(b) Migration form: copy migration 322's form. A row has `variable_value` 0 and `variable_value_json` `'""'::jsonb` (322 lines 60-70). The plan says only "JSON string". Spell out the `0` column.
(c) migration-322-plan-checkout.infra.test.ts:84-86 is a pattern. T1 copies it, including the "absent from the seed" assertion for the two new keys.
Change: B1 states the 322 row form and the Stripe-error rethrow.

## in#5 MED: the migration number
Evidence: `ls ~/Buildo-scratch/ids` shows mig-330..mig-335 claimed. The last file in migrations/ is 334. The claim for 335 is task-269's (its plan, MF-51, names `migrations/335_user_tracked_lots.sql`). The task-265 plan proposes mig-336 (PLAN-265-v1.md:56) and has not claimed it. migrations/ also has no files for 326-328 and 331-333. This card should not choose a number now. Claim by `mkdir` at build, the next free number, which is 337 if task-265 claims 336 first. The `migrations/` directory entry on the Files line is accepted by the file check ("no stop"). A DB job rehearsal is needed: two inserted rows still mean a typed GO on dev. It is cheap, and the plan already says so (section 7).

## in#6 MED: consumer-registry.json and the other generated files
- c17da2b7b did not touch scripts/steps/_schema/consumer-registry.json. Task-269's plan did add it, for new SQL reading coa_applications and parcels.
- consumer-registry.json is generated from descriptor `emits`, `counters`, `staleness` and src-sql-ledger × column writers. This card adds only SELECTs and `logic_variables` reads. I think the file is not needed, and I could not measure it without running the generator.
- Safe change: add the file as a conditional entry, like globals.css, because the generator's `--check` runs in the full suite (gate-consumer-registry.infra.test.ts T3).
- The pin list to name in T9 (taken from c17da2b7b):
  - surface-conformance.logic.test.ts:233-247 (converted, in-scope and string counts); the last dated entry is task-271 (converted 19 to 20)
  - surface-validate.logic.test.ts:81-92 (string count)
  - admin-media.golden.test.ts:36 and :73 (golden count and converted list)
  - contract-binding.logic.test.ts (non_display_keys; MF-76 moved it 50 to 51, and `action`/`link` props may move it again)
  - static-page.logic.test.ts (page count, T4/T5 mount list)
  - maxbld-web-pages.logic.test.ts (the mount list `L`: 23 to 25 in MF-76)
- contract-binding, static-page and maxbld-web-pages are on the Files line only in part. contract-binding.logic.test.ts is not on it. Add it.
- Resolver output for the added files: unchanged, `unmatched: []`.

## in#7 MED: Daylight look, and the "report page precedent"
- `src/app/(maxbld)/parcel-tool/[parcelId]/page.tsx` is a stub (`notFound`, then `throw`). It is not a precedent.
- The real precedents are ReportPage under the same dark layout (the landing sample on `(static)/home`) and /admin/report-preview (forced-light admin layout). They use Tailwind `report-*` utilities on `<a>` and `<div>`, with no Mantine Button.
- The `report-*` tokens are in globals.css `@theme` (:43-133, :88-107), so utilities generate without a CSS edit. globals.css is needed only for new tokens, so "if needed" on the Files line is right.
- Risk: Mantine's dark scheme sets light default text and `variant="subtle" color="gray"` buttons render for dark. A Daylight page needs explicit `text-report-ink` and `bg-report-page` on the screen wrapper, and explicit Button colours. The plan's own risk 3 says this; pin it with a render test that checks no bare Mantine text colour inside the Daylight screen.

## in#8 LOW: the plan's pins on the text-var tests are right
control-panel-text-var.logic.test.ts:88 ("exactly the three") and control-panel.ui.test.tsx:349 ("draws three") move, as T2 and T3b say. The `$comment` in text-settings.json also says "the two plan price ids and the portal id" and should be amended.

## Not verified
- Whether consumer-registry.json actually changes (generator not run).
- Exact new golden, string and converted counts (measured at build).
- The Small Pages frames and the MORNING-DECISIONS lines.
- Whether Stripe's price object matches CAD and monthly on the sandbox ids (no network or key).
- FINDINGS-PLAN (not read; only the findings above are mine).

STATUS: ready
