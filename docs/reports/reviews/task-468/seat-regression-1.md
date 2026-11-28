# Seat: regression: task-468 plan (PLAN-468-v1)
Saved by: the orchestrator, from the seat's hand-back message, verbatim. The seat ran as a read-only agent and wrote no file in the repo; no word of the findings below is the orchestrator's.


Basis: Board head 6d5e37ec4 (wf2/board). I read the task-468 plan in full (sections 1 to 10, the Files line, the questions), the RR-0544 block in MORNING-DECISIONS.md, and these files:
- host-policy.ts, safe-redirect.ts, maxbld-after-sign-in.ts, maxbld-actions.ts, auth/callback/route.ts, terms-accept/page.tsx
- parcel-checkout.ts, subscribe/actions.ts, middleware.ts, the entitlement route, mcbylaws/protected-paths.json
- host-policy.logic.test.ts, parcel-checkout.infra.test.ts, maxbld-auth.logic.test.ts
- the card 7 diff (`git diff wf2/board...wf2/mcweb466`: static-page.schema.json, StaticBinding.tsx, Spec 128 and 135 notes)
- Spec 96 §10, Spec 13, tasks/lessons.md, review_followups.md

Commands were read-only: grep, `git log -S`, `git show`, `git diff` and the backlog `task view`. I did not run `git blame`, so the commit attributions below come from `git log -S`.

## Checked and clean
- **Landing origin.** `MAXBLD_POST_LOGIN` was set by a76208d8c (MF-46, the host fence). The fallback to it is built into `safeRedirectPath` (safe-redirect.ts:46). The plan knowingly retires it (risk 4) and names the revert row.
- **Redirect and terms order.** `maxbldAfterSignIn` sends the person to `/terms-accept?redirect=<safe path>` (maxbld-after-sign-in.ts:10). A real `redirect` parameter still wins over the fallback, so "return to where you were" and the terms-step order survive a new fallback. `/account` has a host row, so the allow-list at safe-redirect.ts:51 keeps it.
- **Phone and email links.** The phone does not use `MAXBLD_POST_LOGIN`. Email-link and OAuth sign-in come back through `/auth/callback` and use the same fallback, so they follow the constant; this is the same behaviour change as the web sign-in, not a second one.
- **Portal return address.** The return URL is built from `resolveMaxbldCheckoutBaseUrl()` (parcel-checkout.ts:304-305), never the Host header. 45b29ef42 (MF-47 B1) set that rule, and the plan keeps it by changing only the path. The pin is parcel-checkout.infra.test.ts:267.
- **Portal refusals.** Deleted account, pending-deletion entitlement and no customer are refused with no Stripe call (parcel-checkout.ts:282-292; the test table at :269-280). The plan keeps them. No `flow_data` exists today, so nothing is being retired there.
- **Deleted-account fence.** Checkout refuses a deleted account at parcel-checkout.ts:144-146. The Account page's unauthorized state offers no billing, so no purchase reaches that person. Spec 96 §10 ("not signed out") is consistent with the plan's date plus Log out.
- **Sign-out.** No sign-out exists on web, Buildo or MaxBLD. `src/app/login` and Buildo's `/dashboard` are untouched. Spec 13 and lessons.md hold no web sign-out fence. The only mention is the app's FC2/WF3 telemetry rows, which are about the phone.
- **Host table.** No `src/app/account` or `src/app/settings` exists, so a Buildo `/account` has no page. host-policy.ts and middleware.ts are protected (protected-paths.json:76-77), and the plan names the owner `y`.
- **Regression tests.** No `*.regression.test.ts` pins any behaviour this plan changes.

## rg#1 HIGH: Q1 A turns more tests red than the plan names, and leaves set-password landing elsewhere
`MAXBLD_POST_LOGIN` is also the fallback for every absent or attack redirect, and for `/auth/callback`. The plan says only that "the pin at host-policy.logic.test.ts:231 follows it". Other pins use the literal `/parcel-tool`:
- host-policy.logic.test.ts:253 and :256 expect `https://maxbld.ca/parcel-tool` from the callback with no redirect and with `redirect=/dashboard`. Both go red.
- maxbld-auth.logic.test.ts:130 expects `maxbldAcceptTermsAction(true,'/dashboard')` to give `next: '/parcel-tool'`. It goes red. That file is not on the Files line.
- The describe title at host-policy.logic.test.ts:230 ("falls back to the MaxBLD search page") goes stale.
- maxbld-actions.ts:77 (set-password `next`), LoginForm.tsx:221 and maxbld-auth.logic.test.ts:100 hard-code `/parcel-tool`. After Q1 A, sign-in lands on Account but a password reset lands on search.

Smallest change: add maxbld-auth.logic.test.ts to Files and T7. List the two callback literals as moved red-first. State whether set-password follows `MAXBLD_POST_LOGIN` (preferred, one source) or stays on search, and say why.

## rg#2 HIGH: card 8's prose `action` part is rejected by card 7's schema as folded
Card 7 (4a6d8cd90) makes `action` a plans-only role. The schema rule says: role `action` requires `plan` (basic|pro), and every other part is forbidden to carry `plan`. The binding is `submit:{action:'choosePlan'}` with `StaticActions.choosePlan(form: FormData)`. Card 8's B3 adds a prose `action` role with its own `action` key. That fails the `required: plan` rule and duplicates card 7's form, button, no-onClick and throw-on-missing-action code. B3's table says "adds the prose arm to the same code path", but the schema text does not allow it.

One part can serve both. Generalise card 7's role to one closed key per section kind: plans keep `plan`, prose gets a closed `act` (sign_out, manage_plan, payment_methods, invoices). Both submit a FormData name/value to a mount-passed action. Alternatively, the card 8 lane amends card 7's `if/then` and the `StaticActions` type explicitly. Add a Spec 128 §4 dated note, since card 7's note says "plans role `action`" only, and a new FE row or a note on FE-59.

## rg#3 MED: the Q4 sentence is not in hand (fe.31)
RR-0544's "4a" sits in the same line as the operator's unrelated question about the line-up. The plan itself says it is "short of" the sentence and builds anyway, to record it "before the fold". fe.31 and fe.46 require the ruling before the part is built. A closed-list growth built first gets no register row. Card 7 had RR-0541's "New parts. Approved". Smallest change: gate the B3 commit on the recorded sentence, or make B3 conditional on it, with the Q4 B fallback (Log out and Manage plan only) named as the other branch.

## rg#4 MED: the lock tests that change are not all on the Files line
- `src/tests/surfaces/auth-class-parity.infra.test.ts` (the `R-18 P-3` arm, :114 and :137-139) checks each surface's session guard against the host-table class. `web_account` with an authenticated guard is exactly what it checks, yet it is not named.
- admin-media.golden.test.ts:73 carries a literal surface-id list; the plan names the file, so its pin moves are covered.
- Card 7 and card 8 both edit parcel-checkout.infra.test.ts (card 7 moves success_url/cancel_url, :251-252 in the source; card 8 moves :267). Expect a textual merge conflict; the plan should say "re-read after fold".

Smallest change: add auth-class-parity.infra.test.ts to Files and to T8.

## rg#5 MED: the plan does not say the existing goldens stay byte-identical, and no test says so
Risk 2 says "the goldens of those pages must stay byte-identical (re-run, expected unchanged)". It names none of them and has no test line. web_help, web_terms, web_privacy, web_landing and web_maxbld_error exist in src/tests/fixtures/surfaces. Card 7's `look`/`link`/`mark` and card 8's `action` all edit StaticBinding.tsx. Smallest change: add to T5 or T8 that the five existing golden directories show no diff, and that card 7's pages are unchanged once folded.

## rg#6 LOW: sign-out and Back are unproven
There is no prior fence to break. The plan relies on force-dynamic plus middleware, and lists no-store and the origin check under UNVERIFIED. The entitlement route sets NO_STORE_HEADERS explicitly (route.ts:78). Smallest change: have the page or action set no-store explicitly, or keep the walk step "Back does not show Account" as a gate.

## rg#7 LOW: the `payment_method_update` flow may fail for a configuration reason
It adds `flow_data` where none exists today. Stripe needs the payment-method feature enabled in the saved portal configuration. If it is off, the person gets `UNEXPECTED` and the error state. Add one walk step with that setting, or fall back to `home`.

## Not verified
- Stripe `flow_data` behaviour (from memory).
- Whether a force-dynamic page sends no-store in production.
- Next's server-action origin check behind the host rewrite.
- Card 7's checkout-return and search-mount edits are not yet on `wf2/mcweb466` (no change to parcel-checkout.ts or host-policy.ts there), so I could not check card 8's re-read against them.
- The size of the `auth-class-parity` and golden-count pins.
- `git blame` per line (not run).

STATUS: ready
