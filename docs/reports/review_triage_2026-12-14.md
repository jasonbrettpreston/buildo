# Review Queue Triage — 2026-12-14
_Weekly pass over `docs/reports/review_followups.md`. Triage only — no code changes._
_Branch: `chore/review-triage-2026-12-14`_

---

## Stale Items (already resolved — safe to annotate or close)

The items below named specific files or symbols; grep + git log confirm they are addressed.

| Severity | Section | Item | Evidence |
|----------|---------|------|----------|
| HIGH (×3) | Spec 126 §A (2026-09-15) | **Admin per-route `verifyAdminAuth` missing on 11 routes** | All 11 routes now have `verifyAdminAuth` per `grep -r "verifyAdminAuth" src/app/api/admin/`. Every named route: `stats`, `rules`, `sync`, `builders`, `market-metrics`, `pipelines/runs/status/history/schedules`, `control-panel/configs`, `control-panel/resync`. |
| HIGH | Spec 126 §A (2026-09-15) | **`permits/[id]/route.ts` serving full `parcels` row unauthenticated** | Route now uses `qualify(PARCEL_PUBLIC_COLS)`. Code comment at `:163-164` reads "§4.3 explicit allow-list — THE disclosure fix of this WF3." |
| HIGH | Spec 126 §A (2026-09-15) | **`builders/[id]/route.ts` serving all `entity_contacts` with no projection** | Route uses `selectList(ENTITY_CONTACT_PUBLIC_COLS)` at `:61`. |
| MED | Spec 126 §A (2026-09-15) | **`admin/stats` GET that writes (`reapStaleRunningRows`)** | Comment at `src/app/api/admin/stats/route.ts:15-26` confirms reaper removed: "reaping stale `pipeline_runs` rows is a SCHEDULED job, not a side effect." |
| MED | LDG-4 (2026-09-03) | **False ordering lock `enrich_ravines == link_parcels + 1` in chain.logic.test.ts** | Comment at `src/tests/chain.logic.test.ts:186-187`: "RETIRED (L-A, LDG-10 class 5, plan Fold 14)." |
| HIGH | Spec 122 P0 (2026-08-23) | **`*_dataset_version_when_enriched` stamps with no trigger invalidator** | Migrations 249, 251, and 254 add `trg_parcels_invalidate_on_geom_change` which nulls all three stamps on geom changes. `migrations/249_parcels_stamp_geom_invalidation.sql` confirms. |
| MED | 2026-08-25 WARN sweep | **`massing_zero_link_ghost` comment claims "measured day-one value 0" (never observed)** | `scripts/link-massing.notes.json` now says "do not treat 1,395 as a regression — the incremental filter selects parcels with no link at all, so it re-walks the permanently-unmatchable tail forever." Comment corrected. |
| MED | 2026-08-25 WARN sweep | **`parcels_null_address_pct` gate permanently unsatisfiable** | `scripts/load-parcels.descriptor.json` now says "PR-D2 (PIN, DO NOT FIX — Spec 123 §3.1)." Operator ruling: retain the check as observability proof of the deliberate column strip; retiring would hide the strip. Original ACT disposition superseded. |

---

## Top 5 This Week

Ranked by: (a) severity, (b) unblocking leverage, (c) active code proximity.

### 1. Admin mutation audit log — 7 unaudited routes (HIGH)
**Source:** Spec 126 §A research pass, 2026-09-15 (re-confirmed this triage).

The three security items in that section's proposed WF3 that **were already fixed** (guards, projections, GET-that-writes) leave one open: **7 admin mutation routes write no `admin_audit_log` row**, which `src/lib/admin/admin-audit.ts`'s own header calls "a compliance hole."

Grep confirmation (0 hits on `admin_audit_log` in any of these routes):
- `control-panel/configs` PUT — rewrites `logic_variables`
- `control-panel/resync` POST
- `pipelines/[slug]` POST/DELETE
- `pipelines/schedules` PUT/PATCH
- `rules` POST/PATCH
- `leads/watchlist` POST/DELETE
- `notifications/test-send` POST

**Rationale:** Highest direct security/compliance impact still open. Control-panel routes can overwrite business-critical `logic_variables` without an audit trail. Part of the already-proposed security WF3 — with the guard/projection work done, only audit rows remain.

### 2. `captureDataQualitySnapshot` dual-impl in `src/lib/quality/metrics.ts` (HIGH)
**Source:** Pilot 8 assessment Finding 7, 2026-08-31.

- `src/lib/quality/metrics.ts:23` is a second, independent TypeScript reimplementation of `scripts/refresh-snapshot.js`.
- **No advisory lock** (0 hits on `advisory` in the file) — races a concurrent pipeline-triggered `refresh_snapshot`.
- **61 columns vs 68** in the pipeline script — missing `cost_estimates_*` and `timing_calibration_*` columns.
- Uses the same `Promise.all` parallel-dispatch pattern that `8cc99c78` fixed in the pipeline script (the 73% index-fetch pathology: 3 min → 64 min under stale correlation stats).

**Rationale:** Live race condition, not theoretical. Manual-refresh button in admin can race the pipeline cron. Advisory lock fix is 2–3 lines (Spec 47 §A.5 `ADVISORY_LOCK_ID`); the broader fix is retiring the TS reimplementation.

### 3. Dead `useLeadView` meter — paywall zero-state copy always shown (HIGH)
**Source:** Spec 126 §B, 2026-09-15 (Spec 128 R-08 retirement ruling).

`useLeadView` has no production caller outside its own test (non-test references in `query-client.ts`, `get-lead-feed.ts`, `types.ts` are all comments/docblocks). `user_profiles.lead_views_count` is structurally 0 in production. Result: `mobile/src/components/paywall/PaywallScreen.tsx:153`'s `leadViewsCount > 0` branch is unreachable, so **every trial user sees the zero-state copy**.

44 test cases pass over dead code. Spec 128 R-08 already ruled retirement in favour of `usage_events`.

**Rationale:** Direct mobile UX regression visible to every trial user. Retirement scope is well-defined (Spec 128 R-08 already authored the plan).

### 4. 10+ converted steps with no `step_timeout_minutes` in `scripts/manifest.json` (HIGH)
**Source:** `execution-budget-disposition.json` `pending[]`, 2026-09-15.

`scripts/manifest.json` has `step_timeout_minutes` on only **2 of ~12+ converted steps**: `enrich_parcels` (180 min) and `refresh_snapshot` (15 min). The 10 others (`compute_centroids`, `link_massing`, `link_parcel_addresses`, `link_parcels`, `link_wsib`, `load_ravines`, `assert_data_bounds`, `assert_engine_health`, `assert_global_coverage`, `assert_schema`) declare `execution.step_timeout` in their descriptors, but `run-chain.js` reads `|| 0` (docblock: INERT). These steps have **no enforced wall-clock ceiling**.

The gap is locked by `src/tests/execution-budget-disposition.infra.test.ts` assertion (3), so it won't silently disappear — but it stays open until each step gets its own measured value.

**Rationale:** A step with no ceiling can consume the CI budget indefinitely (the original `enrich_parcels` incident ran >1,900 s). Needs measurement-first approach: each step needs one clean timed run before the value is set.

### 5. `manifest.json` `telemetry_tables` omissions — massing + enrich_parcels (MED)
**Source:** WF1 cross-step ledger LDG-4, 2026-09-03 (ACT disposition, never executed).

Two confirmed omissions:
- `massing`: `telemetry_tables: ["building_footprints"]` — missing `parcel_buildings` (confirmed by `load-massing.js:208,222` genuine `DELETE FROM parcel_buildings`).
- `enrich_parcels`: `telemetry_tables: ["parcels"]` — missing `enrich_parcels_pass3_scope` (confirmed by `enrich-parcels.js:1851` genuine `INSERT INTO enrich_parcels_pass3_scope`).

Any consumer reading `telemetry_tables` as the ground truth of what a step writes (observability, alerting, the step-output inspector) silently misses these two tables.

**Rationale:** Smallest fix on this list (2-line manifest change + test). Directly unblocks observability coverage for the pipeline's two most expensive steps.

---

## Proposed Sweep WFs (1–3 grouped fixes)

### Sweep A — Security Mutation Audit (WF3, Cross-Domain)
**Scope:** 7 admin route files (`src/app/api/admin/control-panel/configs/route.ts`, `control-panel/resync/route.ts`, `pipelines/[slug]/route.ts`, `pipelines/schedules/route.ts`, `rules/route.ts`, `leads/watchlist/route.ts`, `notifications/test-send/route.ts`).
**Work:** Add `insertAdminAuditRow` (or equivalent from `src/lib/admin/admin-audit.ts`) to each mutating handler. Lock: assert every mutating `/api/admin/**` export both guards **and** audits.
**Estimated items:** 7 unaudited routes → 7 audit-row insertions + 1 lock assertion.
**Note:** Guards and projections already done; this sweep is the remaining obligation of the Spec 126 §A security WF3.

### Sweep B — Pipeline Registry Accuracy (WF2, Backend/Pipeline)
**Scope:** `scripts/manifest.json`, `scripts/_schema/execution-budget-disposition.json`.
**Work:** (B1) Add `parcel_buildings` to `massing.telemetry_tables`; `enrich_parcels_pass3_scope` to `enrich_parcels.telemetry_tables`. (B2) Measure and set `step_timeout_minutes` for the 10 steps in `pending[]` — requires one clean timed run per step, ideally a targeted `--step=<slug>` run.
**Estimated items:** 2 telemetry fixes (immediate) + 10 timeout ceilings (measurement-gated).
**Sequencing:** B1 can land immediately. B2 needs measured values; a first pass that sets conservative 2× observed durations is better than 0.

### Sweep C — Quality-Snapshot Race Hardening (WF3, Cross-Domain)
**Scope:** `src/lib/quality/metrics.ts`, `src/app/api/quality/refresh/route.ts`.
**Work:** Minimum viable: add `pg_advisory_lock(ADVISORY_LOCK_ID)` from `Spec 47 §A.5` so the manual "Refresh Now" trigger cannot race a pipeline `refresh_snapshot` run. Full fix: retire `captureDataQualitySnapshot`'s inline queries in favour of calling the pipeline script's own query builders (closing the 61 vs 68 column gap and the parallel-dispatch bug).
**Estimated items:** 3 (lock, column reconciliation, retirement or adapter).

---

## Queue Health

| Metric | Value |
|--------|-------|
| File size | 1.2 MB (~800+ lines) |
| Sections (source WFs/dates) | ~18 |
| Stale items confirmed this triage | 8 |
| HIGH items open (confirmed) | ≥5 |
| MED items open (confirmed) | ≥10 |
| LOW items open (estimated) | ≥20 |
| Prior triage report | None (first run) |
| Oldest open section | 2026-05-11 (WF1 #C) |
| Most recent section | 2026-09-27 (engine-fence panel) |

**Age distribution (rough):** ~40% of open items are from the June–July 2026 enrich_parcels / spec-65 work, most of which are low-severity accepted DEFERs. The HIGH-severity cluster is dominated by September 2026 items from the Spec 126 research pass and Pilot 8 assessment.

**Active code proximity (14-day git log):**
Recent commits touch Spec 68 (McBylaw), Spec 43 (chain_sources), Spec 65 (enrich_parcels), Spec 26 (admin_dashboard), Spec 124 (step_standard_policy), Spec 08 (agents). None directly overlap the Top 5 items above, so no cross-contamination risk — these sweeps can run on a fresh branch.

**Recommended next sweep:** Sweep A (Security Mutation Audit) — 7 files, well-scoped, closes a named compliance hole. Sweep B-B1 (telemetry_tables) can ride the same branch as a one-commit add-on.
