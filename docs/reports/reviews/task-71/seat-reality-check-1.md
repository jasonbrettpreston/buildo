# Seat: reality-check: task-71 plan (PLAN-71-v2)

Basis: board head 9219900e1 (the plan says it was planned at 832456c3d). Files read: the task-71 file; STRIPE-IDS.md; MD:266, 271, 2593, 2608, 2733-2736; FINDINGS-PLAN.md; ~/Buildo-scratch/dbjobs/MF47-322/dev/job.log, RUN.md, REHEARSAL.pass, rehearse.out and blocks/job.zsh; migrations 228 and 322; src/lib/admin/control-panel.ts; configs/route.ts; GlobalConfigCard.tsx; useAdminControlsStore.ts; parcel-plans.ts; parcel-checkout.ts; entitlements/index.ts; the webhook route; setup-testcontainer.ts; the control-panel and migration-322 tests. Four read-only SELECTs on 127.0.0.1:55322, each inside BEGIN READ ONLY ... ROLLBACK. All were permitted and none was refused.

## Checked and clean
- F2 job log: it ends "c3 PASS: the post state matches" at 2026-11-16 13:04:28, with "stripe_ids_empty = 4 (want 4)". Those four keys are basic, pro, overage and portal. The map key is not among them, so the plan's step-1 expectation of four rows (three empty strings and the map) is consistent.
- F5: Zod is `z.union([record(number), string().min(1).max(64)])` at control-panel.ts:174. applyConfigUpdate refuses any string that is not in LOGIC_VAR_ENUMS (:502-510).
- F6: the Zod record accepts only number values. The map lookup at entitlements/index.ts ~383-389 expects text values.
- F7 prefix checks: parcel-plans.ts:27 uses `startsWith('price_')`. parcel-checkout.ts:294-295 uses `startsWith('bpc_')`. The webhook secret is read at route.ts:88 and the Stripe secret key in client.ts. The checkout map refusal is at :153-154.
- F8: loadAllConfigs selects every logic_variables row (:358). The store's `updateDraftLogicVar` keeps `''` because the guard is `!== null`. computeDiff passes jsonValue through unchanged.
- The 60-second cache is a module-level TTL of 60_000 ms (entitlements/index.ts:357-358). It is per process and caches the whole map.
- Real sandbox ids: `price_1Ug7k8Dtu1H04835QqR19IT5` and `price_1Ug7j7Dtu1H04835XVKStWAG` are 30 characters each, with letters, digits and an underscore after `price_`. They pass the 64-character Zod limit and both reader prefix checks. The plan states no concrete pattern text (see rc#4), so a pass against an actual pattern is UNVERIFIED. Any pattern that is an anchored `price_` plus alphanumerics up to 58 characters accepts both.
- The T1 migration clause is real. Migration 322 inserts the three keys as `'""'::jsonb`, and they are not in the seed (migration-322 infra test :84-86).
- T5 red is real. `''` fails `.min(1)` today.
- T4 and T7 are red only because the file or the code is missing, which is acceptable.
- T8 setup is real. setup-testcontainer.ts runs the full migration set 001..NNN, so 228 and 322 rows exist in the test container. The test container is a separate Docker database from the 55322 stack, so the stack's state does not affect T8.
- Green-both locks: control-panel.logic.test.ts:955-960 is the "no fourth kind" seed test. string-var:158 is "throws BEFORE any UPDATE". The enum-less case at ~:170 uses `los_base_divisor`. All three stay green as long as the text keys stay out of the seed.
- A real Docker run of T8 and `npm run test:db` is UNVERIFIED. I did not run any tests.

## rc#1 MED: F2's "stack restored to before 322" is stale, and the log is the other target
Plan: section 2 F2 ("The rehearsal restored the test stack to before 322 ... Not re-checked against a database") and section 7 step 1.
Evidence: RUN.md:5 says "Target: `JOB_TARGET=dev` (default) or `teststack`". job.log is the `dev` run. REHEARSAL.pass has `target=127.0.0.1:55322/postgres`, and rehearse.out has `r-restore rc=0`. Command on 55322: `SELECT variable_key... LIKE 'stripe%'` returned `stripe_price_id_parcel_tool_basic|""`, `_pro|""`, `_overage|""`, `stripe_portal_configuration_id_parcel_tool|""`, and `stripe_price_product_map|{}`. The basic row's updated_at is 2026-11-25 00:27. `parcel_tool%` has 7 rows. `entitlements` has both `plan_key` and `overage_cap`.
Meaning: the rehearsal did restore the stack, but 322 was applied again on 2026-11-25. The four keys exist there now, and the map is an empty object.
- T8 is unaffected, because it uses the test container.
- The operator's walk on the test stack can show the "MaxBLD Stripe" group, because the three rows exist.
- The job.log proves only dev on 2026-11-16, not the test stack. Step 1's query on dev is still unrun.
Fix: reword F2. Say the stack holds the four keys as of 2026-11-25 (map `{}`), the dev log is the 11-16 dev run, and step 1 stays the only check for dev.

## rc#2 MED: Risk 2 understates the 60-second cache window
Plan: section 9 risk 2 ("a checkout tried within a minute of the save can answer 'price not mapped'") and step 4.
Evidence: webhook route.ts:483 is `product = await resolvePriceProduct(client, outcome.priceId)`. Unmapped prices return the default, `logWarn('[stripe/resolve-price-product]', 'unmapped Stripe price, defaulting to lead_gen'` (entitlements/index.ts ~395-400). The cache holds the pre-save map in each process for up to 60 seconds, and the map is `{}` before the first save.
Meaning: a subscription webhook arriving in that minute is mapped to `lead_gen`, not refused. The plan describes only the checkout refusal.
Fix: add to risk 2 that webhooks in the window map to the default product. Step 4 could say "do not run the drill or `stripe listen` until a minute after the save", and T8 could pin the cache reset.

## rc#3 LOW: T6 "400 naming the key" is not what Zod gives today, and one case is already 400
Plan: T6 ("a bad id gives 400 naming the key and nothing written ... Red: 500 today"); C4.
Evidence: route.ts (the safeParse block) builds the message from `parsed.error.issues[0].path.join('.')`, which is `logicVariables.0.jsonValue`, not the key. A 65-character value fails Zod `.max(64)` today, so that case gives 400 now and is not red.
Meaning: "naming the key" needs either a refinement inside Zod or a check in the route after parsing, and the 65-character case needs a stated owner. The 500 red holds only for in-length bad ids such as sk_test_x or prod_x.
Fix: in T6, split the cases. 65 characters is already a 400 from Zod, while the others are 500 today. State where the key name gets into the message. The A3 test (api.infra :339, "structural line key → 400 naming the key") is a precedent to copy.

## rc#4 LOW: T2 red is only partial, and the 64-character refusal depends on pattern text the plan does not give
Plan: T2 ("Red: :505-509 throws for every string on these keys"; refuses "a 65-character value").
Evidence: control-panel.ts:505-510 throws for any non-enum string, so the refuse cases (sk_test_x, whsec_x, prod_x, "price_ a") already throw today and are green. Only the accept cases (price_test123, '') are red. applyConfigUpdate is called directly in the logic tests and bypasses Zod's `.max(64)`. A 65-character refusal there therefore needs a length bound inside the pattern, for example `^price_[A-Za-z0-9]{1,58}$`. A bare `+` would accept it.
Fix: state the pattern text in C1, with the length bound, and say T2's red comes from the accept cases.

## rc#5 LOW: the existing fakePool cannot serve T3 or T2's accept case as written
Plan: T3 ("a missing key row, a missing map row: ROLLBACK and no COMMIT"); C2 ("A text key whose row is missing is refused").
Evidence: control-panel-string-var.logic.test.ts:38-47 `fakePool` returns `{ rowCount: 0, rows: [] }` for every query.
Meaning: every save looks like a missing row. A reused fake would refuse every accept case, or silently skip the map writes. T3 and T2 need a scripted fake keyed by SQL, or the test container.
Fix: note in T2 and T3 that they use a new scripted fake with the stored id and map rows present, and a variant with them absent.

STATUS: 5 findings (0 CRITICAL, 0 HIGH, 2 MED, 3 LOW); the plan's facts and red claims hold. The two MED items are an F2 wording fix and the understated webhook mapping risk in the 60-second window.
