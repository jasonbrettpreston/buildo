# Review Queue Triage — 2026-12-07

_Triage of `docs/reports/review_followups.md` (4,346 lines / 1.2 MB). Sections read: 2026-09-27 (newest) → 2026-05-09 (lines 1–750). Remaining ~3,600 lines not yet reached — Queue Health caveat below._

---

## 1. Stale Items

Items that the codebase has resolved since they were filed.

### 1a. All 11 admin routes — `verifyAdminAuth` now present (Spec 126 §A, filed 2026-09-15)

**Filed as HIGH**: 11 `/api/admin/**` routes with no per-route `verifyAdminAuth` call. Live grep confirms **all 11 are now fixed**:

```
src/app/api/admin/stats/route.ts       — FIXED
src/app/api/admin/rules/route.ts       — FIXED
src/app/api/admin/sync/route.ts        — FIXED
src/app/api/admin/builders/route.ts    — FIXED
src/app/api/admin/market-metrics/route.ts           — FIXED
src/app/api/admin/pipelines/runs/route.ts           — FIXED
src/app/api/admin/pipelines/status/route.ts         — FIXED
src/app/api/admin/pipelines/history/route.ts        — FIXED
src/app/api/admin/pipelines/schedules/route.ts      — FIXED
src/app/api/admin/control-panel/configs/route.ts    — FIXED
src/app/api/admin/control-panel/resync/route.ts     — FIXED
```

No commit hash is in the follow-up file for this fix. Resolution predates HEAD (2026-10-16); `git log --all -S 'verifyAdminAuth' --oneline` returns `6efd606` and several merge-branch commits. The entry in Spec 126 §A's proposed Security WF3 deliverables list should mark this item done; **the remaining deliverables of that WF3 (projections + audit rows) are still open — see Top 5 items 1 and 2 below**.

### 1b. `sibling numeric ceilings use 'min'` (Spec 65 Phase 3, filed 2026-07-01, LOW)

Marked **RESOLVED 2026-10-06** in the file itself: E1 (Spec 69 R-ZV) landed — all 9 base parameters now use `'dominant'`. No follow-up needed.

### 1c. `link_massing` LM-D6/LM-D11 WARN conversion (filed 2026-08-29, HIGH)

Marked **RULED/CLOSED 2026-08-30** in the file: delivered by the concurrent Validator v2 WF2 R-T addendum commit `9019c3d3`. Re-verified green (`violations.test.ts` 74/74, `golden-fingerprint.infra.test.ts` 27/27).

### 1d. `createPool()` localhost default (Spec 122 §P0, filed 2026-08-23, HIGH)

Marked **CLOSED 2026-09-03** in the file: `createPool()` now delegates to `resolve-db.js`; the localhost default is gone. Corresponding items for `ai-env-check.mjs` and `backfill-smeared-enriched-status.js` also closed.

### 1e. `max_build_dim_below_floor` FAIL-gated check (Reality-Check re-baseline, filed 2026-08-23, HIGH)

Marked **SUPERSEDED 2026-10-01** in the file: re-scoped to `applies = dims present`; a healthy run now reads PASS.

---

## 2. Top 5 Actionable Items This Week

Ranked by: (a) severity, (b) unblocking leverage, (c) active-code proximity.

---

### #1 — HIGH | Public routes serving unredacted table rows
**Source:** Spec 126 §A, filed 2026-09-15  
**Files:** `src/app/api/permits/[id]/route.ts`, `src/app/api/builders/[id]/route.ts`

`permits/[id]` spreads the joined `parcels` row into an unauthenticated response — Tier-3 diagnostic columns that the parcel-lookup route gates behind an entitlement leak here with no check.  
`builders/[id]` serves every `entity_contacts` row for the entity with no projection and no gate.

Fix: pick-by-name projection on both; a `checks[]` entry asserting the response key-set equals the declared whitelist. Part of the same Security WF3 that closes item 2 below.

**Unblocking:** Closes the most acute security exposure in the current estate. Enables the Security WF3 to reach DONE.

---

### #2 — HIGH | 7 admin mutations writing no `admin_audit_log` row
**Source:** Spec 126 §A (re-measured against Spec 128 R-12), filed 2026-09-15  
**Files:**
- `src/app/api/admin/control-panel/configs/route.ts` (PUT — rewrites `logic_variables` + 3 more tunable tables)
- `src/app/api/admin/control-panel/resync/route.ts` (POST)
- `src/app/api/admin/pipelines/[slug]/route.ts` (POST/DELETE)
- `src/app/api/admin/pipelines/schedules/route.ts` (PUT/PATCH)
- `src/app/api/admin/rules/route.ts` (POST/PATCH)
- `src/app/api/admin/leads/watchlist/route.ts` (POST/DELETE)
- `src/app/api/admin/notifications/test-send/route.ts` (POST)

`src/lib/admin/admin-audit.ts`'s own header calls an unaudited admin mutation _"a compliance hole."_ The `configs` PUT is the highest-risk: it rewrites tunable tables with no audit trail.

The auth guard (verifyAdminAuth) is now done on all 11. This is the remaining deliverable of the Security WF3.

**Unblocking:** Closes Spec 128 R-12; lets the Security WF3 fully land.

---

### #3 — HIGH | Dead `useLeadView` meter + unreachable paywall branch
**Source:** Spec 126 §B, confirmed by Research Pass 2026-09-15  
**Files:** `src/features/leads/api/useLeadView.ts`, `src/app/api/leads/view/route.ts`, `mobile/src/components/paywall/PaywallScreen.tsx`

`useLeadView` has no caller outside its own test (`useLeadView.ts:77` is live per grep, callers: none in production). The route's atomic CTE therefore never runs. `user_profiles.lead_views_count` is structurally 0. The paywall's `leadViewsCount > 0` branch is unreachable in production — **every trial user sees the zero-state copy permanently**. 44 test cases pass over dead code that cannot be exercised.

Spec 128 **R-08** already ruled retirement in favour of `usage_events`. The ruling is waiting on a WF3 to execute it, including the paywall copy update.

**Unblocking:** Clears 44 dead tests; fixes the trial paywall UX regression; unblocks Spec 128 R-08 completion.

---

### #4 — HIGH | `captureDataQualitySnapshot()` dual implementation — race condition + column drift
**Source:** Pilot 8 assessment Finding 7, filed 2026-08-31  
**Files:** `src/lib/quality/metrics.ts` (`:23-`), `src/app/api/quality/refresh/route.ts`

The admin "Refresh Now" trigger calls a TypeScript re-implementation of `scripts/refresh-snapshot.js`'s snapshot logic that:
1. **Acquires no advisory lock** — concurrent pipeline-triggered `refresh_snapshot` and a manual admin trigger can race on the same `ON CONFLICT (snapshot_date)` row.
2. **Runs the same 3-min pathology query** pattern that `8cc99c78` fixed in the pipeline script (73% index-fetch issue, serial `Promise.all`).
3. **Is missing 7 columns** vs the pipeline script: `cost_estimates_*` (4) and `timing_calibration_*` (3).

Fix: add advisory lock (Spec 47 §A.5 `ADVISORY_LOCK_ID`), or retire the duplicate and delegate to the pipeline script's query builders. Cross-Domain WF3.

**Unblocking:** Eliminates a live race condition on the quality snapshot table; closes 7 columns of silent drift.

---

### #5 — MED | `manifest.json` `telemetry_tables` omissions — 2 steps invisible to observability
**Source:** WF1 cross-step ledger LDG-4, filed 2026-09-03  
**Files:** `manifest.json` (the `massing` and `enrich_parcels` entries)

- `massing` declares `telemetry_tables: ["building_footprints"]` only — `scripts/load-massing.js:208,222` genuinely `DELETE FROM parcel_buildings`, making it invisible to any consumer that uses `telemetry_tables` as ground truth.
- `enrich_parcels` declares `telemetry_tables: ["parcels"]` only — `scripts/enrich-parcels.js:1851` genuinely `INSERT INTO enrich_parcels_pass3_scope`, same invisibility.

Fix: add `parcel_buildings` to `massing`'s `telemetry_tables` and `enrich_parcels_pass3_scope` to `enrich_parcels`'s (or document deliberate exclusion). Targeted WF3, Backend/Pipeline.

**Unblocking:** These two tables become visible to observability/tooling. Prerequisite for a future telemetry correctness audit.

---

## 3. Proposed Sweep WFs

### Sweep A — Security Exposure WF3 (Cross-Domain)
**Scope:** `src/app/api/permits/[id]/route.ts`, `src/app/api/builders/[id]/route.ts`, the 7 unaudited admin mutation routes listed in item 2, `src/app/api/leads/search/route.ts` (no debounce/rate-limit)  
**Items closed:** #1 + #2 + Spec 126 §A MED (leads/search) = **5 open Spec 126 §A entries**  
**Deliverables:** explicit projections on 2 public routes; `admin_audit_log` on 7 mutations; a lock asserting every mutating `/api/admin/**` export both guards and audits; rate-limit contract on leads/search  
**Panel note:** Security seat required (Spec 08 §10.2 — auth/PII surface)

### Sweep B — Dead Code + Paywall Retirement WF3 (Cross-Domain)
**Scope:** `src/features/leads/api/useLeadView.ts`, `src/app/api/leads/view/route.ts`, `mobile/src/components/paywall/PaywallScreen.tsx`, `mobile/app/(auth)/sign-up.tsx` (phone-path recovery email discarded)  
**Items closed:** #3 + Spec 126 §B phone signup item = **2 open Spec 126 §B entries**  
**Deliverables:** retire `useLeadView` + its 44 tests; update paywall copy; fix phone signup recovery address persistence  

### Sweep C — Pipeline Observability WF3 (Backend/Pipeline)
**Scope:** `manifest.json` (massing + enrich_parcels entries), `scripts/enrich-parcels.js` / `massing_zero_link_ghost` comment, `load-parcels.descriptor.json` `parcels_null_address_pct` disposition  
**Items closed:** #5 + Spec 126 §A MED (leads/search skipped here) + 2 MED ACT items (massing ghost comment, parcels_null_address_pct gate) = **3 MED/ACT items**  
**Deliverables:** `manifest.json` fixes; correct or remove the false "day-one value 0" claim; decide parcels_null_address_pct gate fate (retire or rebase onto address_points coverage)

---

## 4. Queue Health

| Metric | Value |
|--------|-------|
| File size | 4,346 lines (1.2 MB) |
| Lines assessed this triage | ~750 (sections 2026-05-09 → 2026-09-27) |
| Lines not yet assessed | ~3,600 — older items below 2026-05-09 |
| Prior triage files | **None** (first run) |
| Stale items confirmed resolved | 5 (§1a–§1e above) |
| Open HIGH items (assessed portion) | ~12 |
| Open MED items (assessed portion) | ~20 |
| Open LOW/NIT items (assessed portion) | ~40+ |

**Caveat:** The file is ~5× the described "~800 lines." Only the top ~17% (the most recent sections from 2026-09-27 back to 2026-05-09) was assessed this run. Items older than 2026-05-09 may include resolved, superseded, or duplicated entries not covered here. **Recommended: a dedicated triage pass over the remaining 3,600 lines to identify further stale/closed items — that pass alone may retire a large portion of the apparent queue.**

**Active-work proximity:** Current branch activity (HEAD 2026-10-16) is focused on McBylaw evaluator (Spec 68/69), engine fence hardening (Spec 08), and link_parcel_abutments (Spec 43/130). None of the Top 5 items above are in the active blast radius — all are safe to schedule in parallel WFs.
