# Seat: regression: task-466 plan (PLAN-466-v1)
Saved by: the orchestrator, from the seat's hand-back message, verbatim. The seat ran as a read-only agent and wrote no file in the repo; no word of the findings below is the orchestrator's.


Basis: board head bade22736 (wf2/board). I read the task-466 card and plan in full. I also read parcel-checkout.ts:240-262 and its pin at parcel-checkout.infra.test.ts:205-220, and page.tsx and maxbld-web.ts:25-45. Other reads were require-parcel-tool-page.ts, the configs route.ts, control-panel.ts grep, the two "three keys" tests, StaticBinding.tsx (:70-82, :128-142, plansNode), the static-page.schema.json comment, host-policy.ts:36-62, middleware.ts:36-75, the head of the resubscriber regression test, and maxbld-landing.ts:15-30. I also read the task-71 card and plan, STRIPE-IDS.md, and MORNING-DECISIONS RR-0498/0529/0540/0541 plus Spec 96:275. Commands were read-only: git log and log -S, git show 45b29ef42, grep, sed. I did not read the MF-86 and MF-47 rows at Q:351-352 and Q:642-649 directly; I took them from the plan's quotes.

## Checked and clean
- Return addresses. `git log -S` puts `${base}/parcel-tool` for success and cancel in one commit, 45b29ef42 (2026-11-16, MF-47 B1, "RULED 2026-11-14"). The only ruling attached is "return urls from the fixed MAXBLD_CHECKOUT_BASE_URL, never the Host". Pin :218-219 (test title ":216") locks that base rule, not the landing page. The plan keeps the base and changes only the path, in its last commit (B5), with T12 moving the pin. Clean.
- No session id in the return address. Nothing in parcel-checkout.ts or the Spec 20 grep text uses `session_id` in a return URL. The old code only logs it (`session_created`). No meter refresh or entitlement re-read hangs on the return. Dropping it matches the old intent.
- Admin save. The route's existing order is: parse, `checkTextSetting` before the audit, audit write, then `applyConfigUpdate` (which owns its BEGIN). The plan's Stripe read sits before the audit and outside the lock. That fits the "no network inside a lock" fence. `ConfigValueRefusedError` already maps to a 400 (route.ts:147).
- Three-keys tests. Both pins come from one commit, 8f689edf4 (task-71, 2026-11-26): control-panel-text-var.logic.test.ts:88 and control-panel.ui.test.tsx:349. The plan retires them knowingly as T2 and T3b.
- Host table. host-policy.ts and middleware.ts are protected (the 2026-11-11 note, the owner's "y" at push). The plan names this, and its T8 names the host-policy test. A `/subscribe` row on the MaxBLD host does not touch Buildo's `/subscribe*` entries in route-guard.ts:51-53. On Buildo hosts, the `/parcel-tool` prefix is still a 404.
- `WEB_UNAUTHORIZED_SITUATION` comes from 82a5e2528 (MF-44), kept in task-465 O14. T11 in the plan covers the redirect. The state table maps `cancelled_pending_deletion` to a plain unauthorized line, and the offer is only shown for an expired user ("had a plan before"), so the deleted-account fence (Spec 96:275, P26-26D) holds on the plans page.

## rg#1 HIGH: "an id change without its amount is refused" blocks task-71's own operator step
- Evidence: task-71's operator step 4 is to paste the two price ids. At that point no amount exists. The amount rows do not exist until the new migration's DB job: the plan §7 says the card shows "missing from this database" for the two amount keys. The plan's own walk (step 4, then step 5) saves ids first and amounts after. A later id change, such as the "we can change it later" in STRIPE-IDS.md:8 and RR-0529, would also be refused unless the amount comes in the same save. The Basic amount was never shown (STRIPE-IDS.md:9), so the operator cannot supply it.
- Fix: drop the refusal. Instead refuse only an amount whose plan has no stored or payload id. Or, if an id change must be tied to its amount, exempt an id save when the amount row is missing or empty. Reword walk steps 4 and 5 to match whichever you choose.

## rg#2 HIGH: a blocking Stripe read on admin save reverses a task-71 decision
- Evidence: task-71's plan, at the "struck" list (task-71 card, about line 184), explicitly struck "a Stripe lookup of the pasted price on save ... which would add a Stripe call to the admin route that nothing in the card or the ruling named". The new plan calls this "the ruled check", citing D-3 c ("A check compares the stored amount with the Stripe Price and fails loudly on a mismatch"). That sentence does not say the check runs on the admin save or that Stripe must be up for the save. The route has no existing outbound call.
- Fix: cite the exact ruling words for "on save". Alternatively, run the check after the save as a loud log or alert (fail loudly without blocking). If it stays blocking, state that an outage refuses amount saves only, and that an id-only save never calls Stripe. Add a timeout, and a test that an id-only save works with Stripe down.

## rg#3 MED: the plan does not say existing static pages' goldens stay byte-identical
- Evidence: WEB_STATIC_LAYOUT is dark (StaticBinding.tsx:77-82). The plan adds `look` as a second class table. T9 names only web_landing static and degraded as moving. It does not state that web_help, web_terms and web_privacy are unchanged, nor that a page without `look` renders exactly as before.
- Fix: add to T9 "web_help/terms/privacy goldens unchanged". Add to T4 or T5 a test that a page without `look` renders byte-identically.

## rg#4 MED: loosening "prose never carries a server value" and `link`/`mark`/`action` needs the Spec 128 §4 note to name the old rule
- Evidence: the schema comment (static-page.schema.json:5) says a prose part carries no value and the prose roles are closed (title, heading, paragraph, item, retry, mailto). The only prose value path is `mailto`'s `support_inbox`, a dated 2026-11-12 note. The plan lists B2 as a closed-list growth with a dated note, but does not say that a prose value may not carry a typed or unformatted number. FE-05 says a number fails the schema.
- Fix: in B2 state that `value` on prose still requires one `{value}` slot and a server-formatted string (T4 plants a number in a part). Also say that the `action` form has no onClick (T5 already says so).

## rg#5 MED: the search mount's "redirect to /subscribe" retires the descriptor's unauthorized state without saying so
- Evidence: `WEB_UNAUTHORIZED_SITUATION` (maxbld-web.ts:34-37) is the web target of mobile_parcel_search's `unauthorized` state, a parity target with the mobile goldens (82a5e2528). The plan does not say whether the constant, its goldens and search-web-binding.ui.test.tsx stay. B5 and T11 also do not cover the dev sentinel, which is never entitled, so it would loop on `/subscribe`. They also do not cover the `/terms-accept` order: the terms read follows entitlement.
- Fix: state that the constant and its state stay (still reachable by a direct render) or are retired with their goldens named. Add a T11 case for the dev sentinel.

## rg#6 LOW: no `*.regression.test.ts` is named
- Evidence: stripe-webhook-resubscriber.regression.test.ts (P26 money fix) is the nearest. The plan's risk 2 (a past subscriber sees the trial offer) rests on that area. The plan does not move it. Add one line saying the regression tests are untouched.

## Not verified
- The text of RR-0498 item 6 and the Q:351-352 rows, the "payer" ruling for the landing price. The plan quotes them and I did not open them.
- Whether safe-redirect.ts keeps `/subscribe` as a redirect target on the MaxBLD host (the plan asserts it).
- Whether any mobile in-app browser handles the return URL. I found no code in src that does.
- The Spec 128 §4 text beyond the schema comment, and tasks/lessons.md entries on static-binding hydration. A grep found none.

STATUS: ready
