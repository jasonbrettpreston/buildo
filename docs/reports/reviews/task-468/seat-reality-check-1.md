# Seat: reality-check: task-468 plan (PLAN-468-v1)
Saved by: the orchestrator, from the seat's hand-back message, verbatim. The seat ran as a read-only agent and wrote no file in the repo; no word of the findings below is the orchestrator's.


Basis: Board head 6d5e37ec4 (wf2/board). I read the task-468 card and plan (sections 1-10), RR-0544 (MORNING-DECISIONS.md:2808-2816), `readParcelToolUsage`, `usageFor` and `allowanceFor` (src/lib/entitlements/index.ts), the entitlement route (the deleted branch), the delete route, the phone Account content and descriptor (F01 mobile_parcel_account), and `sessionUid`. I ran read-only queries (`BEGIN READ ONLY ... ROLLBACK`) on the local test DB. I did not read the account.html mock state by state. I relied on the plan's table of the mock and the phone descriptor. I did not run tests, open an env file or call Stripe. I did not run the page, so every "what shows" below is derived from the plan's state table, not observed.

## Checked and clean
- Plan name source is real. `entitlements.plan_key` is NOT NULL with a CHECK ('basic','pro') and default 'basic', so the null case cannot occur. Query: `select status, plan_key, count(*) from entitlements where product='parcel_tool' group by 1,2`.

| status | plan_key | rows |
|---|---|---|
| active | basic | 556 |
| admin_managed | pro | 1 |
| cancelled_pending_deletion | basic | 1 |
| expired | basic | 1 |
| past_due | basic | 1 |
| trial | basic | 1 |

- The limits are real and in the DB, not typed in code. `logic_variables` holds Basic 10, Trial 10 and Pro 25, with bounds 1-1000 (the existing bound; the meter fails closed outside it). The allowance comes from `allowanceFor`, which throws on an unknown plan key.
- The count and reset sentences ("{used} of {limit} reports used", "Your count resets on {date}.") are copied from the phone's content file, and plan test T6 locks the shared wording.
- Counts are null for expired and cancelled_pending_deletion, because `readParcelToolUsage` returns the status with every count null for a status outside the active set. The plan's "miss" state matches.
- The reset date works with a null `current_period_end`. `usageFor` falls back to `created_at` and steps whole months, so `resetsOnDisplay` is always a valid date (unless the date is unparsable, in which case it is null).
- Every `auth.users` row has an email (0 null, 0 phone, 0 Apple relay). Locally no phone or relay case can be hit.
- No row at all in `entitlements` for 3 users (`not exists parcel_tool` count 3). Of those, 1 has a lead_gen active row, 2 have none. The plan maps "no row" to the empty state.

## rc#1 HIGH: the billing rows are hidden for every local user, and for past_due the banner then has nothing to press
Evidence: `user_profiles.stripe_customer_id` is non-null on 0 of 564 rows, and `entitlements.stripe_subscription_id` is non-null on 0 of 561 parcel_tool rows. By status that is 556 active, 1 admin_managed, 1 trial, 1 past_due, 1 expired and 1 pending deletion, with 0 Stripe customers in each group. The customer id lives on `user_profiles`, not `entitlements`. The plan does say this ("one more column, `stripe_customer_id IS NOT NULL`"), and it hides the three rows when there is no customer. That is correct for admin_managed and for the 556 seed rows. But the payment-failed banner "Update your card" is "the Payment methods button". So a past_due user with no customer (the local past_due row) sees a banner with no button. In production a past_due user has a Stripe customer by construction (the trial is card-up-front). Locally the past_due golden state is reachable only with a fixture. No local row can ever show Manage plan.
Smallest change: state in the plan that a past_due row with no customer shows the banner sentence only, plus a line saying who to contact. Or fix the page rule so the banner appears only when the Payment methods button does. Add a T6 case for past_due with no customer.

## rc#2 HIGH: the sign-in email has no stated source, no missing-value rule, and no logging rule beyond "never logged"
Evidence: the plan says "read from the verified session", but `sessionUid()` returns only `claims.sub` (require-parcel-tool-page.ts:30-41). Email would need a new claims or user read, which the plan does not list under "Reads, each with the session uid as its only parameter". The phone deliberately shows no name or email (descriptor: "No name or email, no plan name"). So "same words as the phone" cannot cover these two rows, and the plan has no shared-wording lock for them. Missing cases: a phone-number sign-in (email null), an Apple-relay address (it would show xxxx@privaterelay.appleid.com, which is real but opaque), and dev mode (`'dev-user'`, not a uuid). Locally 0 of 564 users hit these, so the gap is invisible in the test data. Plausibility bound: none exists for an email. Do not invent one. The rule to state is "no email, no row, no "Profile" heading" (the plan already ties the heading to the email row).
Smallest change: name the exact read (the claims email, or `auth.getUser`) and put it in T6: null email leaves out both the row and the heading, and the email is never passed to `logInfo` or `logError`. The plan says "never logged" but has no test for it. Note that `logError(TAG, cause, {...})` on a failed read logs the cause, so the test should plant an email and grep the log call.

## rc#3 MED: the pending-deletion date has no value on the one local row, and the state has two triggers
Evidence: the one `cancelled_pending_deletion` row has no `account_deleted_at` (count of deleted profiles is 0 of 564). The plan says the state fires on "`account_deleted_at` set, or status cancelled_pending_deletion", and the date is "30 days on" from `account_deleted_at`. With a null `account_deleted_at` there is no date. The plan does not say what shows. The phone's line is "It's set to be deleted on {date}.", with the slot empty. In production the delete route writes both together in one transaction, so the real split cannot occur. The local seed row is a fixture artefact. The date column is `user_profiles.account_deleted_at`, formatted by `formatDateDmyFixed`, the same function the route uses, with the typed 30 (`DELETION_WINDOW_DAYS`, route.ts:42; the existing bound is "30 days from the request"). The plan states it and reuses it (good). It offers the person Log out only (Q3 B), with no Keep my account and no way back. The phone's "Log back in within 30 days to keep it" implies signing in is the way back. On the web the Q1 A landing on Account shows the date and nothing else, which is consistent with Spec 96 ("not signed out").
Smallest change: add one line to the plan: with a null `account_deleted_at`, the sentence is left out (fe.37) and only Log out shows. Add T6 for that case. Say in the page text, or in the card note, that a person pending deletion has no web route to keep the account here (Q3 B).

## rc#4 MED: the plan name is not sourced to a content file
Evidence: the plan has "Plan: {Basic}" in the mock and says about 22 content keys, with new words "Plan", "Manage plan", etc. It does not name the keys for "Basic" and "Pro". The DB holds the lowercase 'basic' or 'pro' and the plan's maxbld-account.ts adds `plan_key` to its read. Without two content keys a developer will capitalise the string in code, which the plan itself forbids ("No word is typed in code"). What shows: the 556 active rows show "Plan: Basic", but those are seed rows with no subscription. The default 'basic' is a column default the webhook leaves in place when prices are unset (stripe webhook route.ts:488-495), so Basic can be shown to someone who never chose it. For a trial the plan key is the plan being trialled (the allowance is the trial's 10, but a Pro trial would show "Pro" next to a trial count of 10). For an admin_managed row "Pro" shows with 25, no Stripe customer, no billing rows, and no sentence saying "managed for you".
Smallest change: add two content keys (basic, pro) and a closed map keyed by `PLAN_KEYS`. State what shows for admin_managed (a line that the plan is managed by MaxBLD, or no billing rows with the plan name only). Add the "trial" status to the plan-name case.

## rc#5 MED: the reset date for trial and seed rows is created_at-based, and the plan does not say so
Evidence: `current_period_end` is null on 0 of 561 rows with a value (cpe = 0 for every row). The date therefore comes from `created_at` monthly steps. The seed rows were created between 2026-11-13 and 2026-11-16, so "Your count resets on" shows the 13th to the 16th of the next month, plausible in form. For a real Stripe-backed row, `current_period_end` is set by the webhook, so this is a seed-only path. For a trial the reset date is the next monthly date from the trial start. For a real trial this can differ from the trial end date, so the "resets" sentence may not match the date the trial turns into a charge. Bound: none exists beyond the calendar step; the plan states none. Not invented here.
Smallest change: one sentence in section 6 stating that the date is derived (anchor `current_period_end` else `created_at`) and is shown as the count's reset date, not as a billing date. Add it to the trial note.

## rc#6 MED: a signed-in user whose terms are not accepted reaches Account with no gate
Evidence: `tos_accepted_at` is null for 564 of 564 local profiles. The search page uses `requireParcelToolPage`, which checks `termsAccepted`. The Account mount in the plan uses `sessionUid()` only. With Q1 A, sign-in lands on Account (`MAXBLD_POST_LOGIN = '/account'`), so a person who has not accepted terms lands on a page that may skip the terms step the search page enforces. Also not covered: the state "signed in, entitlement row absent" has a state (empty), and a lead_gen-only user (1 locally) maps to empty. That is right for the page, but its sentence says "This account has no active plan yet" and offers `/subscribe`, which is consistent.
Smallest change: add the terms check to the Account mount (or state that Account deliberately skips it), and add one T6 line for it.

## rc#7 LOW: states with no data, and wording that differs from the phone
Evidence: `partial` (past_due with counts) is reachable: 1 row. `hit` is reachable: 559 rows (active, trial, admin_managed). `miss`: 1 expired. `unauthorized`: 1 row by status, 0 by `account_deleted_at`. `empty`: 3 users. `degraded` and `error` have no local data (a read failure and a billing failure). They need injected faults, which T6 covers by mocks only. There is no real data row for the "active plan with null counts" case in `miss` (limits unreadable): none locally. The phone shows no plan name, so web shows one more row than the phone; the plan states this. The phone's "Your plan is managed on the web." is correctly not copied to the web.
Smallest change: none beyond noting which states the walk reaches by data and which by fault injection.

## Not verified
- I did not read the account.html mock state by state. I used the plan's table of it.
- I did not run the page, so I did not see any value as the customer would.
- The production behaviour of Stripe's `payment_method_update` flow and whether Stripe has an invoices-only page (the plan's own UNVERIFIED item).
- Whether the Spec 96 or engineering-standards text bars showing the email on a page. I did not find a rule that bars it, and I did not read Spec 96 section 10 in full.
- The logger redaction behaviour for an email in a thrown error.
- Card 7's plan state, which three of the plan's links depend on.

STATUS: ready
