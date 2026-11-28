# Seat: reality-check: task-466 plan (PLAN-466-v1)
Saved by: the orchestrator, from the seat's hand-back message, verbatim. The seat ran as a read-only agent and wrote no file in the repo; no word of the findings below is the orchestrator's.


Basis: board head bade22736 (wf2/board). I read the task card and plan, RR-0540 and RR-0541 (MORNING-DECISIONS), the Q:351 ruling, STRIPE-IDS.md and mock checkout-return.html. I read src/lib/entitlements/index.ts (readReportLimits, usageFor, readParcelToolUsage, resetLabel) and formatDateDmyFixed. I ran READ ONLY psql queries (inside BEGIN READ ONLY ... ROLLBACK) on logic_variables and entitlements on 127.0.0.1:55322, plus two node Intl one-liners. I did not call Stripe, run tests or open any env file. I did not read plans.html in full, and the plan's full-text file is unread (I used the card's copy).

## Checked and clean
- Allowances: `select variable_key, variable_value from logic_variables where variable_key ilike '%parcel_tool%' ...` returned parcel_tool_report_limit_plan=10, _pro=25, _trial=10, parcel_tool_trial_months=1. These match the mock (10 / 25 / 1 month) and Q:351. The MF-47 ruling "Trial 10 on both plans (one setting)" holds: one trial key. readReportLimits (index.ts:484) returns exactly three allowances {plan, trial, pro}, bounds-checked against the seed and failing closed. The plan's wording is right.
- Amount format: `Intl.NumberFormat('en-CA', {style:'currency', currency:'CAD'})` gives "$9.99" and "$14.99". en-US gives "CA$9.99", so the plan must pin en-CA, as it does. The pattern ^[0-9]{1,4}\.[0-9]{2}$ accepts 0.00 and 9999.99.
- Date format: formatDateDmyFixed gives the Toronto calendar date as "11 Dec 2026". It is never "Dec 10, 2026" (what en-CA medium gave in my probe) and never "Sept". It matches the mock. The plan names no function and should name this one.
- Entitlement rows by status: parcel_tool has active/basic 556, admin_managed/pro 1, cancelled_pending_deletion 1, expired 1, past_due 1, trial 1. lead_gen has active 1 and trial 1, which the page ignores. No row has status "none"; that state is just no row.

## rc#1 HIGH: Pro and Basic can read the same price, and nothing catches an implausible pair
Under RR-0541 the page shows the saved amount. The plan's B1 check only compares each typed amount to its own Stripe price, so it proves the page matches Stripe. It does not prove the numbers make sense. The facts:
- Pro in the sandbox is "$9.99 per month as shown" (STRIPE-IDS:3-4).
- Basic's amount was never shown (:9).
- The ruling and mock say Basic 9.99 and Pro 14.99.

So the page would read:
- Basic: $9.99, "Up to 10 reports a month".
- Pro: $9.99, "Up to 25 reports a month".
- Trial box: "Then Basic, $9.99".

That is Pro at the same price as Basic with 2.5 times the reports. If Basic's sandbox amount is above $9.99, Pro would be cheaper than Basic. No rule, bound or lock stops this: the pattern is format-only, and no cross-field rule exists in text-settings.json or control-panel.ts. The plan does not state a plausibility bound for the two amounts.
- Smallest change: in control-panel.ts, refuse a save where the Pro amount is not greater than the Basic amount. Add a plan sentence saying that on the sandbox, Pro at $9.99 will show equal prices until the operator changes the Pro price (that is his call).
- Operator question: yes, one line. "Pro's existing sandbox price is $9.99, the same as Basic's mocked $9.99. Is a Pro that costs the same as Basic what you want shown, or will you edit the Pro price in Stripe?" He said "use the existing prices", so we do not edit it. He may not know the pair will look odd. B1 step 5 can also not complete until the Basic amount is read from Stripe, because it is unknown today.

## rc#2 HIGH: current_period_end is null on every row, so the success-page dates have no data on the test database
`select ... count(current_period_end) from entitlements group by ...` gave 0 non-null of 562 parcel_tool rows. The webhook upsert (index.ts:185-193) writes it, so it is populated on real Stripe-backed rows; none exist locally. trial_started_at is non-null on 1 of 563 rows (the trial row). There is no trial_end column; the mock note itself says "field check". The values:
- "until {date}" and "Billing starts {date}": for a trialing subscription Stripe's current_period_end equals the trial end, so it is plausible. But it is unmeasured here, and the plan never names the column.
- "Next billing date" for an active row uses the same column.
- The plan says the price line is dropped when no amount is saved, but it states no rule for a null date.
- Time zone: the formatter uses America/Toronto. The Stripe trial_end is sent as calendar months, so the "until" date could differ by a day from a midnight-UTC instant. Check the build's date against the boundary at the walk.
- Smallest change: the plan names the column (entitlements.current_period_end) and the formatter (formatDateDmyFixed). It says a null date drops that one line, or the "until" clause, and never prints "{date}" or "Invalid". Add a bound: the date must be later than now and no more than about 2 months ahead for a trial. Otherwise drop it.

## rc#3 MED: "Reports this month {10}" is ambiguous
The mock puts the number 10 beside "Reports this month". readParcelToolUsage returns reportsUsed, reportsLimit and reportsLeft. For a fresh purchase the used count is 0 and the allowance is 10. The plan says only "{10}". Pin it as allowance or used, in the state-2 wording ("10 reports a month" reads clearly).

## rc#4 MED: states with no data, and data with no state
- Both price ids are 0 (unset) on the test database: stripe_price_id_parcel_tool_basic, _pro and _default all read 0. Every page there would be "degraded" (both ids unset). A walk needs the ids saved first. Plan step 4 covers this.
- 11 states against data: trial 1 row (hit), active 556 (static), admin_managed 1, past_due 1, expired 1 (partial), pending_deletion 1 (unauthorized). The loading, error and degraded states are reachable only by a webhook delay or a failure, not by data.
- Gap: no row, but a past Stripe subscription (risk 2). It shows the trial offer without a trial.
- Gap: admin_managed gets "Your plan has started" and active plan Pro with no price or billing date, since there is no Stripe subscription. It needs a rule dropping "Next billing date". A past_due row on "Your plan has started" is also odd. Say it reads "payment overdue" or drop it from static.
- The 556 active rows have plan_key=basic, no Stripe subscription id and no period end. They are seed or test rows, not real buyers.

## rc#5 MED: "CAD, plus HST" while tax is off
stripe_tax_enabled = 0 on the test database. In the sandbox the customer is charged the bare price (for example $9.99) with no HST, and the page says "plus HST". The plan names this as risk 1 and leaves it as a launch gate. I would add a sentence to the plan saying the page text is true only with Stripe Tax on. A test or checklist item should hold the "plus HST" line behind that setting or the launch list, so the page cannot go live while it is off.

## rc#6 LOW: trial wording
"{1 month} free" comes from parcel_tool_trial_months=1, so it is real. The plan gives no bound; readReportLimits has seed bounds, and I did not read the trial-months bounds.

## Not verified
- Basic's actual sandbox amount and whether the Pro price is test mode (no Stripe call).
- What the webhook sets for current_period_end on a trialing subscription (read only the SQL, not the live event).
- The seed bounds for trial months and the report limits.

STATUS: ready
