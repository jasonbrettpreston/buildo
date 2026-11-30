# Review Queue Triage — 2026-11-30

_Automated triage of `docs/reports/review_followups.md`. Items not mutated — read-only analysis._
_Queue file: 4,346 lines. First triage run; no prior file to diff against._

---

## 1. Stale Items (resolved in codebase)

### HIGH-886 — apiClient thundering-herd mutex
**Followup text:** "concurrent 401 thundering herd needs a mutex — implement promise-mutex in `mobile/src/lib/apiClient.ts`"
**Resolution evidence:** `mobile/src/lib/apiClient.ts:71-73` now carries an inline comment:
> "Concurrent 401s: auth-js 2.110.7 single-flights concurrent … the old review_followups 'concurrent 401 mutex' finding"

auth-js 2.110.7 provides the single-flight natively via `_callRefreshToken`. The review finding is superseded by the library upgrade. **Mark stale.**

---

### HIGH-805 — scopeMatrix key missing `.trim()`
**Followup text:** "scopeMatrix key built without `.trim()` — Spec 83 §3 explicitly requires `.toLowerCase().trim()`"
**Resolution evidence:** `src/features/leads/lib/cost-model-shared.js:257-261`:
```
// Spec 83 §3.A: exact production-vocabulary match. Defensive .trim() only
// NO .toLowerCase() — see NORMALIZATION CONTRACT above.
const pt = (row.permit_type || '').trim();
const st = (row.structure_type || '').trim();
```
`.trim()` is already applied. The deliberate decision NOT to add `.toLowerCase()` is documented inline with a normalization contract comment. **Mark stale.**

---

### Items already marked CLOSED/DONE within the file (inline evidence):
| Row | Symbol | Disposition in file |
|-----|--------|---------------------|
| L64 | `retireStaleScope` guard | CLOSED same WF3 — `ownRunId` exclusion added |
| L66 | `post_commit` wall-clock deadline | CLOSED same WF3 — Observability fold 2026-09-15 |
| L147 | LDG-D1 `link_parcels` declared reads | CLOSED WF3 `wf3_link_parcels_declared_reads` |
| L172 | `step-validate.mjs runVitest()` EINVAL | DONE same session |
| L175 | LM-D6/LM-D11 WARN conversion | RULED/CLOSED commit `9019c3d3` |

---

## 2. Top 5 Actionable Items This Week

### #1 — NaN in `clampedLimit`/`clampedKm` + builder LEFT→INNER JOIN
**Severity:** HIGH × 3  **File:** `src/features/leads/lib/get-lead-feed.ts`  **Rows:** 815, 816, 817

Three bugs in the same function, same file:
- `Math.max(1, input.limit)` → NaN when `input.limit` is undefined → `LIMIT $5::int` errors at PG, breaking the entire feed.
- `Math.min(input.radius_km, MAX_RADIUS_KM)` → NaN when `input.radius_km` is undefined → `ST_DWithin` with NaN meters returns false → empty feed silently.
- `LEFT JOIN wsib_per_entity w … AND w.business_size IS NOT NULL` (`:449`+`:486`) acts as INNER JOIN — silently drops all new contractors and GTA-condition-failure builders (est. 30–50% of builder leads).

**Rationale for #1:** Two of these are runtime breaks (NaN → PG error or empty result) on any call without explicit params. Bundling all three as a single WF3 is the minimum-disruption fix path.

---

### #2 — Falsy-`0` cost inflation in `computeGfa` and `computeEffectiveArea`
**Severity:** HIGH × 2  **File:** `src/features/leads/lib/cost-model-shared.js`  **Rows:** 848, 849

- `:208` `row.estimated_stories !== null ? row.estimated_stories : (row.storeys || 1)` — a permit with `storeys = 0` (foundation-only) is defaulted to 1 storey, inflating GFA and therefore cost estimates.
- `:264` `if (pct !== undefined && pct > 0)` — a `gfa_allocation_percentage = 0` scope-intensity-matrix row (valid: "no construction area") falls through to the full-GFA matrix-miss branch, grossly inflating cost for minor permits on large structures.

**Rationale for #2:** Both are `||` → `??` / gate-tightening fixes sharing the same root cause, same file, same regression test suite.

---

### #3 — `captureDataQualitySnapshot()` missing advisory lock + stale columns
**Severity:** HIGH  **Files:** `src/lib/quality/metrics.ts`, `src/app/api/quality/refresh/route.ts`  **Row:** 162

The admin "Refresh Now" trigger (`POST /api/quality/refresh`) re-implements snapshot capture in TypeScript without acquiring the pipeline advisory lock (zero hits on `advisory` in `src/lib/quality/metrics.ts`). This races the pipeline `refresh_snapshot` step on the same `ON CONFLICT (snapshot_date)` row. Additionally, the TS insert carries 61 columns vs. the pipeline's 68 (missing `cost_estimates_*` and `timing_calibration_*`), so a manual refresh can silently zero those columns.

**Rationale for #3:** Live data-corruption race on every manual refresh while a pipeline run is active.

---

### #4 — `ACTIVE_STATUSES` hardcoded literal — JS/TS drift risk
**Severity:** HIGH  **Files:** `scripts/` (backfill), `src/lib/quality/metrics.ts:473`  **Row:** 639

The backfill script hardcodes `ACTIVE_STATUSES` as a literal rather than importing from the TypeScript canonical source (`src/lib/quality/metrics.ts:473`). The startup guard only catches the empty-array case; wrong values pass silently. No parity test currently asserts the two are equal.

**Fix:** Extract to `scripts/lib/active-statuses.js` JS mirror + a parity test (`src/tests/active-statuses.logic.test.ts`). One-day WF3; unblocks safe future changes to the status set.

---

### #5 — Dead `tier === 3` branch with live ReDoS surface
**Severity:** HIGH  **Files:** `src/lib/classification/classifier.ts:67`, `scripts/classify-permits.js:382`  **Row:** 775

The dead `tier === 3` branch in `fieldMatches` executes a user-supplied pattern as a regex. Tier-3 rules never reach this surface in production (confirmed in prior review), but the branch is not removed — meaning a future change that routes Tier-3 rules to `fieldMatches` instantly exposes an admin-controlled ReDoS vector. The fix is deletion of dead code, not a security gate.

**Rationale for #5:** Removal is simpler and safer than adding a guard on dead code; removing it also shrinks the attack surface permanently.

---

## 3. Proposed Sweep WFs

### Sweep A — WF3 `wf3_lead-feed-runtime-correctness` (Backend domain)
**Scope:** `src/features/leads/lib/get-lead-feed.ts`, `src/tests/get-lead-feed.logic.test.ts`
**Items:** rows 815, 816, 817, and 804 (LATERAL `ORDER BY parcel_id ASC LIMIT 1` non-deterministic primary-parcel pick — same file, same pre-existing data quality concern)
**Est. item count:** 4
**Notes:** LATERAL ORDER BY (#804) is pre-existing across `get-lead-feed.ts`, `compute-cost-estimates.js`, `lead-inspect-query.ts`, and `lead-detail-query.ts`; the `get-lead-feed.ts` instance is in-scope here; the broader cross-file fix warrants its own sweep.

### Sweep B — WF3 `wf3_cost-model-falsy-zero` (Backend domain)
**Scope:** `src/features/leads/lib/cost-model-shared.js`, `src/tests/cost-model-shared.{logic,regression}.test.ts`
**Items:** rows 848 (computeGfa), 849 (computeEffectiveArea)
**Est. item count:** 2
**Notes:** Both fixes are `||` → `??` / gate-condition swaps in the same function block. The existing regression test suite (`cost-model-shared.regression.test.ts`) provides the RED-first harness.

### Sweep C — Cross-Domain WF3 `wf3_quality-snapshot-advisory-lock`
**Scope:** `src/lib/quality/metrics.ts`, `src/app/api/quality/refresh/route.ts`
**Items:** row 162 (advisory lock, duplicate columns)
**Est. item count:** 1 (but HIGH correctness impact — data corruption race)
**Notes:** Requires Cross-Domain declaration per `CLAUDE.md` (API route consumed by admin UI). Minimum fix: add `pg_advisory_lock` using the existing Spec 47 §A.5 `ADVISORY_LOCK_ID` registry. Stretch: retire the TS re-implementation in favor of calling the pipeline script's own query builders.

---

## 4. Queue Health

| Metric | Count |
|--------|-------|
| Total table rows in file | ~1,785 |
| HIGH rows (gross, incl. inline CLOSED) | 123 |
| MED rows (gross) | 274 |
| LOW rows (gross) | 253 |
| Rows marked OPEN/DEFER/ACT (keyword scan) | 704 |
| Prior triage file | _none — first run_ |
| Last WF landed | 2026-10-16 (`feat(43_chain_sources): H6 A2`) |
| Days since last WF | 45 |

**Stale / already-resolved HIGH rows identified this triage:** 7 (see §1 above + 5 inline CLOSED rows).
**Estimated true-open HIGH rows:** ~116 (123 − 7 confirmed stale identified; additional inline-CLOSED rows exist in the file that were not exhaustively verified).

**Observation:** 45-day quiet period with no WF landed. The 3 proposed sweeps above address 7 open HIGH rows and all touch code that is live in production. No queue items appear to have been auto-resolved by recent commits; the last commit (`31ab81f`) was a `link_parcel_abutments` chain addition that does not overlap with the items above.

**Recommended next sweep (if Top 5 is complete):** rows 803 (`trade_contract_values IS DISTINCT FROM` JSONB perf) and 804 (canonical primary-parcel LATERAL ORDER BY across all query files) form a natural Backend WF3 bundle touching the pipeline cost-compute path.
