# Seat: integration: task-468 plan (PLAN-468-v1)
Saved by: the orchestrator, from the seat's hand-back message, verbatim. The seat ran as a read-only agent and wrote no file in the repo; no word of the findings below is the orchestrator's.


Basis: board head 6d5e37ec4 (wf2/board, worktree Buildo-wt-board). Card 7 branch head wf2/mcweb466 = 4a6d8cd90, merge-base 4c9f16372. I read:
- the task-468 card and plan;
- task-466's plan (in a scratch copy);
- on the board: host-policy.ts, middleware.ts, safe-redirect.ts, maxbld-after-sign-in.ts, require-parcel-tool-page.ts, parcel-checkout.ts, subscribe/actions.ts, maxbld-actions.ts, server.ts, entitlements/index.ts (:600-690), the entitlement route, StaticBinding.tsx, the surfaces schemas, bindings.json, converted-surfaces.json and the pinned tests;
- from card 7, via `git show` and `git diff 6d5e37ec4...wf2/mcweb466`: static-page.schema.json, StaticBinding.tsx, host-policy.ts, FE-59, the prereg, the ledger and the generated docs;
- `~/Buildo-scratch/ids`.

Run: files-line-check (RESULT: no stop), `rule-lists resolve` (clean), read-only git and grep. Not run: tests, a build, a database query, Stripe, a browser.

## Checked and clean
- The portal code matches the plan. `createParcelPortal(uid)` is at parcel-checkout.ts:271-321. It has the closed codes, the `bpc_` check at :294 and the return_url at :305, pinned at parcel-checkout.infra.test.ts:267. `openParcelPortal()` takes no argument (subscribe/actions.ts:42). Stripe ^22 types carry `payment_method_update` (node_modules/stripe/esm/resources/BillingPortal/Sessions.d.ts).
- `sessionUid()` is at require-parcel-tool-page.ts:30 and returns 'dev-user' in dev mode. `readParcelToolUsage(db, uid)` is at entitlements/index.ts:645 and returns null counts for a non-active status. It selects `plan_key` (:649) but does not return it, which matches F5.
- There is no web sign-out. The only `signOut` hits in `src` are comments, and the phone has its own. The library default scope is global (GoTrueClient.js:3347), so `{scope:'local'}` is right.
- `MAXBLD_POST_LOGIN` (host-policy.ts:122) is read only through safe-redirect.ts:46. Nothing under `mobile/` reads it, so the phone is not touched by the change.
- Server actions: next.config.ts has only `output: 'standalone'`, with no `allowedOrigins`. No `<form action={serverAction}>` exists on the MaxBLD host today. The existing actions (signInAction and the maxbld-actions.ts ones) are called from client components on that same host. Behind the rewrite the Host header is unchanged, so form posts get the same origin check. Only the live walk can show this.
- `force-dynamic` is set on the comparable pages: search page.tsx:10, signup:7 and help:17. I did not check the headers.
- Ids and rows:
  - MF-52 exists in the queue (:396) and `docs/reports/panels/MF-52.json` exists. prereg-MF-52-1 is task-271's.
  - Rounds are claimed to 210, with 208-210 held by card 7, so the next round is 211. S-098 to S-100 are held, so the next surface ref is S-101. FE-59 is held and FE-60 is free. mig-336 is held.
  - No migration is needed: every read uses an existing column.
- Files line items that are NOT needed, with no change on card 7 either except where noted:
  - `docs/reference/logic-variables-registry.md`: card 7 moved it only for migration 336.
  - `scripts/steps/_schema/consumer-registry.json`: it has 0 hits for `user_profiles` and `entitlements`, and no parcels column is read.
  - The pipeline specs' "consumers:" lines.
  - `rule-lists.json`: no census contract route is planned.
- Pins the plan names that still hold: host-policy.logic.test.ts:231 and parcel-checkout.infra.test.ts:267 (both lines are right), and the e2e rows at scenarios.json:363-376. Also named, not line-checked: the surface-conformance and surface-validate counts, the maxbld-web-pages walk (:171-183), and the `web_landing` pins in the pinned tests.

## in#1 HIGH: the plan's `action` role collides with card 7's built `action` role
Card 7 built `action` as a plans-section role only. It carries a closed `plan` key (basic or pro), which is required when the role is `action` and forbidden otherwise (the schema rule on 466). The prose role list has no `action`, and `PART_KEYS` has no `action` key. The binding hard-codes `submit.action === 'choosePlan'`. The button renders `name="plan" value=<plan>` through an `option` prop. The mock Log out button would therefore fail `checkPart` ("an action carries a plan key") and the closed check on `submit`.

Smallest change: rewrite B3 against that code:
- the schema rule becomes exactly one of the `plan` key or a new `action` key (four values);
- `action` joins the prose role list and `PART_KEYS`;
- the `submit` check takes a closed name list;
- `StaticActions` gains the four functions (a mount may already pass a partial set);
- these buttons draw with no name or value.

Amend FE-59's text, or write FE-60, in the same step. Delete the "if no" columns:
- RR-0541 ("Daylight only. New parts. Approved") has answered card 7's Q2 and Q4.
- `link`, `mark`, prose `value` (title, heading, paragraph and item only) and `look: daylight` are built.
- `web_account` should declare `look: daylight`, with the dark fallback dropped.
- Daylight has one `action` class (amber, `mt-auto`) for every button. Log out as an amber primary needs a decision or a second class.

## in#2 HIGH: the register row and its prereg are not in the commit order or the Files line
B6 adds a Spec 135 row, but the plan has only prereg-MF-52-2 with "RULED rows only". Card 7's order was:
- the row alone (523856fe3);
- then prereg 2, which gains the row (0cd0d503a);
- then the code.

Change: add a row-alone commit for FE-60 and a prereg-MF-52-3.json that gains FE-60, in round 211 or later. The plan already lists surface-rule-map.json.

Add to the Files line:
- `docs/reports/generated/rule-lists-by-kind.md`: the 136 handbook character counts change, as card 7 moved 29,166 to 29,805 and the totals;
- `prereg-MF-52-3.json`;
- `src/tests/maxbld-auth.logic.test.ts` (see in#3).

`src-sql-ledger.json` stays on the line; card 7 also moved it (statements 1 to 2), so regenerate it after rebasing.

## in#3 HIGH: Q1 A moves more pins than the one the plan names
The plan names host-policy.logic.test.ts:231 only. The real set:
- host-policy.logic.test.ts:255 and :258: the callback must land on the literal `https://maxbld.ca/parcel-tool` (red under Q1 A).
- maxbld-auth.logic.test.ts:84, :130 and :136-139: literal `%2Fparcel-tool` fallbacks. :145 is a literal fixture string and may stay.
- Two places that do not follow the constant:
  - the hard-coded `next: '/parcel-tool'` in set-password (maxbld-actions.ts, pinned at maxbld-auth.logic.test.ts:100);
  - `redirect('/terms-accept?redirect=/parcel-tool')` in require-parcel-tool-page.ts:73.
  
  Decide whether they follow Q1. Without a change they still land on search.

## in#4 MED: paths to Account after Q1 A
- Sign-in goes to `/terms-accept?redirect=/account` (maxbld-after-sign-in.ts:10). That passes straight on once terms are accepted (terms-accept/page.tsx:34), so the sign-in order is fine.
- A user who types `/account` directly with no terms recorded sees Account and the portal rows. The mount gates on `sessionUid()` only, and `requireParcelToolPage` is the only other terms gate. State this, or add the `termsAccepted` check.
- The no-plan link goes to `/subscribe`, which is a 404 on maxbld.ca until card 7's host rows land. It is listed in NOT_MAXBLD (host-policy.logic.test.ts:43-44).
- Expired users get `miss`. admin_managed users get counts but no rows. A pending-deletion user gets the date and Log out.
- Card 7 maps expired to `partial`; card 8 maps expired to `miss` and past_due to `partial`. Same word, different meaning across the two pages.

## in#5 MED: Q2 A (plan name and email) is not in the build
B4 reads only `readParcelToolUsage`, `account_deleted_at` and `stripe_customer_id`. §7 says no email is read, and the T6 test list has nothing for it.
- `plan_key` is not returned by the usage read.
- `sessionUid` returns only `sub`, and no email read exists on the web.
- Card 7's parcel-plans.ts has no plan-name map.

Add:
- a `plan_key` read;
- the email from `getClaims().claims.email` on the verified session, never logged;
- two `{value}` parts and their content keys;
- plan names from content;
- tests for each.

## in#6 MED: Q3 B leaves residue
- §3 still says "Q3" or "depends on Q3" for the Delete link and for Keep my account, and §6 says the same for keep and delete on the web. Make these read "left out".
- The plan says to copy about 13 phone keys with the same names. Exclude `account.delete`, `account.delete_page.*`, `account.back` and `account.plan.managed` ("managed on the web" is wrong on the web). Add a test that none of them is present.
- The McTest row `delete_account` (scenarios.json:369-374) is owned by MF-52 and waits on it. MF-52's queue title (:396) includes delete account. Either re-own the row to the later card or keep MF-52 partly open. The plan's B5 edits only the `account` row.
- A pending-deletion user can only keep the account on the phone. The page text must not promise a web keep.

## in#7 MED: card 7's real state against card 8's assumptions
Built on 466: the schema and binding growth in 4a6d8cd90, FE-59 and fe.59 in the rule map, migration 336 with parcel-plans.ts, preregs MF-86-1 and -2, and ids S-098 to S-100.

NOT built on 466:
- web_plans, success and cancel: no surface, content, page-table entries or mounts;
- `/subscribe` host rows (host-policy.ts is identical to the board's);
- `choosePlan` in subscribe/actions.ts;
- the return-address change;
- goldens and pins.

Assumptions to change:
- Card 8 says "plans state 4". Card 7's states are empty, partial, error, hit, degraded and unauthorized, so the target is `hit` (the "already has a plan" state).
- The converted-surfaces `expected_count` moves 35 to 38 with card 7, and then to 39, not "35 to 36".
- The surface ref is S-101 or later.
- The same-file collisions to rebase onto:
  - subscribe/actions.ts (`choosePlan` against the changed `openParcelPortal(flow)`);
  - parcel-checkout.ts and its test (card 7's :218-219 against card 8's :267);
  - the `MAXBLD_ROUTES` array and the host-policy tests;
  - the conformance and validate counts;
  - the static-page.schema.json `$comment`.

## in#8 MED: the mount's place affects the error boundary and the mount-walk pin
`parcel-tool/error.tsx` draws the search page's error situation. An `account/page.tsx` outside `(static)` falls into it, since `sessionUid` re-throws. Put the mount under `(static)/account/`: the `/account` rewrite is unchanged, and `web_maxbld_error` applies.

The maxbld-web-pages mount walk (:171-183) counts the files under `parcel-tool`. New `account/page.tsx` and `actions.ts` files move it, and the plan's T-list does not state this.

## Not verified
- The live walk: the origin check behind the rewrite, no-store, Back after Log out, the dev-mode cookie.
- Stripe behaviour (`payment_method_update` needs the feature enabled in the portal configuration; invoices on the portal home).
- The exact pin numbers.
- `decision-326` (RR-0545, an untracked board file about the landing in Daylight) may touch card 7's landing work.
- Where the shared footer draws "© MaxBLD".

STATUS: ready
