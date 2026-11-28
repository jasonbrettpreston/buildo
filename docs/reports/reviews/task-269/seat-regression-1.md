# Seat: regression: task-269 plan (PLAN-269-v5)
Saved by: the orchestrator, from the seat's hand-back message, verbatim. The seat ran as a read-only agent and wrote no file in the repo; no word of the findings below is the orchestrator's.


Basis: Board head 22856feed (branch wf2/board; maxbld-web.ts read only at HEAD). I read the card and PLAN-269-v5 (`backlog task view task-269 --plain`) and RR-0533..0539 (MORNING-DECISIONS.md:2751-2783). I also read these files:
- `src/app/api/parcels/lookup/route.ts`, `src/lib/parcels/lookup-flow.ts`, `src/lib/parcels/tool-gate.ts`, `src/lib/parcels/report-compute.ts`
- `src/lib/entitlements/index.ts` and `src/app/api/parcels/entitlement/route.ts`
- `src/tests/parcel-tool-meter.logic.test.ts`, `mobile/__tests__/trackedLotRowLegacyHide.behaviour.test.tsx`, `mobile/app/(app)/parcel-tool/tracked.tsx`
- the F17 contract descriptor, plus `surface-conformance.logic.test.ts`, `nav-tab-switch.logic.test.ts` and `report-fields.infra.test.ts` at the pinned lines.

Commands run: git log, git log -S, git blame and git show (read-only), plus grep and sed. Nothing was run or written.

## Checked and clean
- **Parked-surface fence is knowingly retired.** `mobile/app/(app)/parcel-tool/tracked.tsx` header (from 4c8f30e30, 2026-09-16) says the screen is a fixture stub and "SAYS SO", so preview rows are never passed off as the user's own. The plan replaces the stub with real data (M1-M4). The surface count pins at `surface-conformance.logic.test.ts:248,270,404` (blame 6fce4c969) are named in the plan, and the descriptor's 8 parked entries move.
- **Nav lock row is named.** `nav-tab-switch.logic.test.ts:35` is "owed: MF-51/MF-52", so the plan retiring it is defended.
- **Compute-file fences are compatible.** `report-compute.ts:5-18` (b5d77c14b, task-266) pins the web live switch alone as the gate, no session or admin gate, no meter, and nothing written. The plan's list stays behind the same switch and writes nothing. "Config read once per list load" does not break the header's "no process cache". The plan names `customer-report-compute.logic.test.ts` and `customer-report-read.logic.test.ts` as the lock for the refactor.
- **Meter importer lock holds.** `parcel-tool-meter.logic.test.ts:215` allows only `lookup/route.ts` to import `openReport`. The plan says the list never calls the meter, so this holds. The :236 descriptor list is named in the plan. S3 must keep the MF-50 lead_gen deviation on `contract_parcels_tracked` or the T14 case goes red.
- **Deleted accounts are blocked by the existing gate.** `ACTIVE_SUBSCRIPTION_STATUSES` (`entitlements/index.ts:75`) excludes `cancelled_pending_deletion`, so `parcelToolAccess` returns null and the route answers 403. See rg#2 for the wording gap.
- **Existing lock tests are named.** No `*.regression.test.ts` file pins tracked-lots behaviour; the ten that exist concern cost and zoning. The plan's Files line names `mobile/__tests__/trackedLots.test.ts`, `report-fields.infra` :76-77 and `src-sql-ledger`.

## rg#1 HIGH: The list can show sizes the report meter would refuse, so the plan's "never a number the report would not" (section 6) is false
Evidence:
- **The report meter rule.** `lookup/route.ts:20,121-128` returns a new lot past the allowance as 403 REPORT_LIMIT_REACHED with no payload. Billing-period counting is in `openReport`. RR-0278 (2026-11-19) says a report counts only once it is produced. RR-0331 (MD:1432) keeps the meter in the lookup route. Spec 126 §11b.7 rules 5-6 and the meter test T13 are the locks.
- **The plan's gate is incomplete.** Plan section 6 only reuses the report's producer gate (the live switch). That gate is not the meter. S1 says "never calls the meter".
- **The bypass.** A user at the monthly limit, or holding lots counted in an earlier billing period, still gets `maxBuild` and `optionName` from `GET /tracked`. A user can also POST any existing parcel id (S2 refuses only unknown lots with 404) and then read its size from the list. That is unmetered access to priced numbers.
- **Not a report use.** Tracking and listing must not count as one (RR-0278), and the plan correctly avoids that.

Smallest plan change: in S1, for `parcelToolAccess === 'parcel_tool'` callers, compute or read sizes only for lots that already have a usage_events row in the current billing period. Do this with a read-only count using `reportPeriod`, with no `openReport`. All other lots get null and the dash. The `lead_gen_transitional` arm stays unmetered, as the lookup route has it. Add two T2 cases: an at-limit user, and an uncounted lot tracked by POST. Add a note that `tracked.ts` still imports no `openReport`, so T13 stays green.

## rg#2 MED: The plan never names the entitlement gate on the three verbs, and has no deleted-account case
- **What is missing.** S2 says "in the lot-size route pattern", and that route's step 2 is a feature switch, ENTRY_OFF. The plan never says `parcelToolAccess` runs before any read or write on GET, POST and DELETE.
- **Task-271 rule.** Spec 96 §10 and task-271 (bcca1df05, RR-0523/0525) say a deleted account sees no app content. The phone front door gets that from `parcels/entitlement/route.ts:70-88` (ACCOUNT_DELETED 403). Rows survive the 30-day window, because the sweep removes them (plan section 6).
- **Why it matters.** Without a stated gate, a stale client could read a deleted account's tracked rows.

Smallest plan change: add to S2 "`parcelToolAccess` first on all verbs, 403 before any parcel work". Add T3 cases for a `cancelled_pending_deletion` user and a no-plan user on GET, POST and DELETE. Decide DELETE for no-plan users, since a deleted user removing rows is harmless but must be a stated choice.

## rg#3 MED: The rewritten legacy-hide test (T9) drops the EI-D1 lock, and the plan does not date-note the retirement
- **Origin of the old test.** `trackedLotRowLegacyHide.behaviour.test.tsx` came from 8f21841f0 (fix, 2026-11-12). It records operator EI-D1 "D all as recommended" and Spec 135 FE-38.
- **What it locks.** The real row, given distinctive legacy values (`maxBuildGfaSqm` 4123, `maxCoaBuildGfaSqm` 6317), shows neither figure. The slots read "Not yet evaluated", "never a number, 0 or '—'". The header says "Retired when MB-43 deletes the legacy columns."
- **What the plan changes.** T9 requires "—" on the row. That is later operator authority: mock state 3, RR-0533, RR-0538. It is not acknowledged as superseding the "never '—'" wording. The legacy-leak case is gone.
- **Where the legacy-leak guard lives now.** Only T2's server line "no legacy value leaks" remains. The consumer-side lock `consumer-parcel-lookup-legacy-hide.logic.test.ts` (same commit) is not named, though it is unaffected unless the list selects withheld columns.

Smallest plan change: keep a T9 case that feeds a payload still carrying the two legacy keys. It should assert the strict hook schema rejects it, or that no `/4,123|6,317/` text renders. Add a dated note citing RR-0538 and mock state 3 as superseding EI-D1's "not —" wording. The note goes in the FE-38 row, which is in Spec 135, not 136 (M7 lists "136 fe.38"). Ask the author to confirm which spec file holds the register row.

## rg#4 LOW: T9 expects "—" while the report itself reads "Not yet evaluated"
RR-0534 and `report-page.json` use "Not yet evaluated" for a missing size. Plan T9 uses "Max build —". That follows the mock, but the plan should cite the mock note (tracked-lots.html state 3) as the reason the row differs from the report.

## Not verified
- The 3-wide concurrency against the shared `pool`: no test or measure was read.
- Whether the "entitlement_per_min" rate limit shares a bucket key with `parcels-entitlement:{uid}`, which would let list polling starve the entitlement check.
- Which Spec 135/136 file holds the FE-38 row.
- The actual sweep SQL for cascade deletion.

STATUS: ready
