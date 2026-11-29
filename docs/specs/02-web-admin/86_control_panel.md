# 86 Master Configuration List: The "Control Panel" Schema

> **Status:** IMPLEMENTED — Migrations 092+093+097 + Shared Config Loader (April 2026).
> **Purpose:** Centralize hardcoded variables into a database-driven Control Panel, allowing operators to tune system "Gravity" via the Admin UI.

## 1. Global Platform Logic (`logic_variables`)

These are universal "Gravity" constants. They act as baseline rules, fallbacks, and mathematical thresholds for the pipeline engines.

| Variable Key | Script | Impact of Adjustment |
|---|---|---|
| `los_base_divisor` | Score | Change from 10k to 5k to double the point-value of contract size. |
| `los_penalty_tracking` | Score | Increase to 50 to heavily penalize leads claimed by flight-trackers. |
| `los_penalty_saving` | Score | Increase to 10 to penalize leads being watched by competitors. |
| `los_multiplier_bid` | Score | Global fallback (e.g., 2.5) if a trade lacks a specific bid multiplier. |
| `los_multiplier_work` | Score | Global fallback (e.g., 1.5) if a trade lacks a specific work multiplier. |
| `los_decay_divisor` | Score | Asymptotic decay curve steepness (default 25). `rawPenalty / this = decayFactor`; higher = gentler decay. At 25, a single high-intensity tracker halves the score. |
| `snowplow_buffer_days` | Forecast | Days added to today when snapping a fallback-anchor forecast out of the deep past (default 7). Higher = more lead time before the window opens. |
| `expired_threshold_days` | Forecast | Sets the TTL (e.g., 90) before a lead classifies as expired and auto-archives. |
| `coa_stall_threshold` | Lifecycle | Change to 30 to be more patient with the City's pre-con CoA process. |
| `stall_penalty_precon` | Forecast | Days to push the "Snowplow" forward for zoning/permit delays (e.g., 45). |
| `stall_penalty_active` | Forecast | Days to push the "Snowplow" forward for active site stalls (e.g., 14). |
| `liar_gate_threshold` | Cost | The ratio window (e.g., 0.25) before city cost data is discarded as a lie. |
| `urban_coverage_ratio` | Cost | Default footprint % (e.g., 0.70) for high-density lots missing massing. |
| `suburban_coverage_ratio` | Cost | Default footprint % (e.g., 0.40) for low-density lots missing massing. |
| `commercial_shell_multiplier` | Cost | **NEW:** The penalty multiplier (e.g., 0.60) applied to interior trades on Shell builds. |
| `placeholder_cost_threshold` | Cost | **NEW:** The minimum city cost (e.g., $1000) before the model assumes total override control. |
| `income_premium_tiers` | Cost | **NEW:** JSON mapping of neighborhood income brackets to cost multipliers (e.g., `{"100000": 1.2, "150000": 1.5}`). |
| `lifecycle_band_<phase>_min/_max` (×36) | Lifecycle CQA | **WF2 2026-05-07 (mig 119):** Per-phase row-count tolerance bands consumed by `assert-lifecycle-phase-distribution.js` (via `PHASE_TO_LOGIC_VAR_SUFFIX` map). Widen/tighten without a redeploy when CKAN deltas shift the snapshot. See Spec 84 §3.8. Legacy gate; `lifecycle_seq_band_*` are the authoritative per-seq bands (see below). |
| `lifecycle_cross_*_threshold` (×3) | Lifecycle CQA | **WF2 2026-05-07 (mig 119):** Strangler Fig drift thresholds (`enriched_status` vs `lifecycle_*`). FAIL when the legacy/new column drift exceeds the configured row count. |
| `staleness_max_stale_over_30d` | Staleness Monitor | **WF3 2026-05-08 (mig 121):** Operator-tunable FAIL gate for `assert-staleness` (Spec 44 step 7). Replaces the legacy hardcoded `> 0` halt. Stale count `1..threshold` inclusive → WARN; `> threshold` → FAIL. Default 10000 absorbs the 2026-05-08 snapshot (6,514 stale → WARN); tighten to <2000 once scrape coverage ≥50% per Spec 38. |
| `staleness_min_coverage_pct` | Staleness Monitor | **WF3 2026-05-08 (mig 121):** Coverage floor (percent). Below this `assert-staleness` emits an informational WARN row; not a halt per Spec 44 §3.5. |
| `staleness_max_days_stale` | Staleness Monitor | **WF3 2026-05-08 (mig 121):** Single-permit `max_days_stale` ceiling (days). Exceeding it emits an informational WARN row indicating one or more permits are aging beyond expectation. Not a halt. |
| `calibration_freshness_warn_hours` | Phase Calibration | **WF1 #B 2026-05-09 (reused):** Hours since the last successful `compute-phase-calibration` run before the freshness gauge flips WARN. Same key already consumed by `compute-trade-forecasts` for transition-pair calibration freshness — single tunable governs both calibration archetypes. |
| `lifecycle_seq_band_<N>_min/_max` (×220 keys, N=1–110) | Lifecycle CQA | **WF1 #coa-pipeline-parity-phase-a 2026-05-13 (mig 148):** Per-seq row-count tolerance bands — one pair per Universal Stream row (Spec 84 §2.5.h.2). **Authoritative gate keys** consumed by `assert-lifecycle-phase-distribution.js` (dynamic pattern `/^lifecycle_seq_band_(\d+)_(min\|max)$/`). Seq-level not block-level: outcome-diverse blocks (e.g., B2.C contains both seq 13 "Refused" DENIED and seq 14 "Final and Binding" APPROVED) cannot be safely aggregated. Legacy P-code bands retained alongside these for operator backward-compat (both consumed by `assert-lifecycle-phase-distribution.js`). |
| `lifecycle_band_seq_<seq>_sample_size_threshold` (×110) | Lifecycle CQA | **WF1 2026-05-13:** Per-seq tuning curve selector for the distribution gate. Determines which band-width tier applies per seq based on historical sample size: ≥1,000 rows → tight bands (median ±10–20%); 100–999 → moderate (±30%); 10–99 → loose floor+ceiling (`0 ≤ count ≤ max(20, recent_avg × 3)`); <10 (single-row outliers — 12 such seqs in v10 CSV) → INFO-only, no FAIL/WARN trigger. Each key stores the chosen tier (`'tight' | 'moderate' | 'loose' | 'info_only'`). Auto-derived from production-shape data during Phase E recalibration. |
| `lifecycle_status_history_retention_days` | Lifecycle ledger | **WF1 2026-05-13:** Days to retain rows in `lifecycle_status_history` (default 1825 = 5 years). Long retention supports forecast cohort segmentation by traversal pattern across the median 1,078-day CoA→permit lag. Hard floor: must be ≥ 730 to support typical CoA cohort learning. |
| `coa_stall_threshold_p2_days` | CRM (CoA branch) | **WF1 2026-05-13:** Days a CoA can sit at `status='Hearing Scheduled'` (Universal Stream B1.B / P2) before alert. Default 90 — distinct from `coa_stall_threshold` (P1 intake stall, default 30) because hearing-prep takes substantively longer than intake processing. |
| `coa_imminent_window_days` | CRM (CoA branch) | **WF1 2026-05-13:** Days before a CoA `hearing_date` triggers IMMINENT alert (default 7). Used by `update-tracked-projects.js` CoA branch instead of `predicted_start - NOW()`. |

> The table above is illustrative; the **single source of truth** for the full key set is `scripts/seeds/logic_variables.json`. Schema parity between that file, `scripts/lib/config-loader.js` (`FALLBACK_LOGIC_VARS`), and `src/lib/admin/control-panel.ts` (`LOGIC_VAR_DEFAULTS`) is enforced by `src/tests/control-panel.logic.test.ts`. Adding a new variable means appending to the JSON with a declared `admin` field (`{group: "<label>"}` or `{hidden: "<reason>"}`, closed enum `derived|internal|deprecated|migration-only`). **`GROUPS` in `src/features/admin-controls/components/GlobalConfigCard.tsx` is GENERATED** (`scripts/generate-logic-variable-groups.mjs` → `src/features/admin-controls/generated/logic-variable-groups.json`, `npm run logic-var-groups`), not hand-maintained — it is derived from every seed key's `admin.group` declaration (WF2 "ADMIN-1 ratchet to zero", 2026-09-09), so a key can no longer be silently omitted from the rendered card. There is exactly ONE render path — no bespoke per-family section bypasses GROUPS.
>
> **AI-operator index:** the generated `docs/reference/logic-variables-registry.md` (`npm run logic-vars-docs`) lists every variable — including the migration-only JSONB vars absent from the seed JSON — with its default, bounds, and consuming scripts.

## 2. Trade Matrix Logic (`trade_configurations`)

This is your Per-Trade Control Panel, heavily expanded to support Surgical Estimation (Spec 83) and Bimodal Routing (Spec 85). (Note: `trade_sqft_rates` from early Spec 83 drafts has been cleanly merged into this table).

| Field | Consumed By | Your Manual Control Ability |
|---|---|---|
| `base_rate_sqft` | Cost | Standard $/sqft for the trade (replaces legacy global allocation). |
| `structure_complexity_factor` | Cost | Multiplier for multi-unit vs. SFD builds (applied per-trade). |
| `multiplier_bid` | Score | Set the Early Bid weight per trade (e.g., 3.0 for Excavation). |
| `multiplier_work` | Score | Set the Rescue weight per trade (e.g., 1.8 for Structural Steel). |
| `bid_phase_cutoff` | Forecast | The phase (e.g., P6) where `multiplier_bid` drops to work. |
| `work_phase_target` | Forecast | The physical phase the pro is actively aiming for (e.g., P12). |
| `imminent_window_days` | CRM | Days of notice before "Starting Soon" alert fires (Disables tier if set to 0). |

## 3. How this looks in your Admin UI

When you open your Admin page to manage trades, you will see a 32-row table bridging pricing, timing, and strategic value:

| Trade Slug | $/sqft | Complex X | Bid Cutoff | Work Target | Bid Mult | Rescue Mult | Imminent Window |
|---|---|---|---|---|---|---|---|
| `plumbing` | `$12.00` | 1.5 | P6 | P12 | 2.5 | 1.5 | 14 days |
| `framing` | `$25.00` | 1.1 | P8 | P11 | 3.5 | 1.8 | 21 days |
| `painting` | `$4.00` | 1.0 | P13 | P16 | 2.0 | 1.1 | 7 days |

## 4. Implementation Plan: The "Bridge" Strategy

### Step 1: Infrastructure (Migrations 091, 092, 093, 097)

Ensure the database schema is aligned. This includes the expanded `trade_configurations` table, the newly expanded 15-key `logic_variables` table, and the creation of the `scope_intensity_matrix` table.

### Step 2: The Script Sequence (The Permits Chain)

Refactor the scripts to load via `scripts/lib/config-loader.js`. They must execute in this exact sequence to ensure anchors and scores compound correctly:

| Step | Script | Role & Config Consumption |
|---|---|---|
| **13** | `classify-permits` | Trade classification via tag-trade matrix (32 trades). Persona-realtor TradeMatch appended only when `shouldAppendRealtor` passes the 3-axis gate (construction class + REALTOR_RELEVANT_TYPES + non-commercial scope). Writes `permit_trades`. |
| **14** | `backfill_realtor_permit_trades` | **NEW (WF3 #realtor-backfill 2026-05-09):** Spec 91 §3.5 item 4 — writes one `(permit_num, revision_num, realtor)` row per active residential-non-commercial-construction permit so realtor-feed users see leads end-to-end. Idempotent; applies the same 3-axis gate as step 13 via JOIN against `permit_type_classifications` + `permit_type IN REALTOR_RELEVANT_TYPES` + `'commercial' NOT IN scope_tags`. Advisory lock 114. |
| **15** | `compute-cost-estimates` | Fetches `base_rate_sqft` + `structure_complexity_factor`. Applies `liar_gate_threshold`, `commercial_shell_multiplier`, `placeholder_cost_threshold`, and `income_premium_tiers`. |
| **16** | `compute_timing_calibrations` | Establishes the historical medians needed for forecasts. |
| **22** | `classify-lifecycle-phase` | Reads `coa_stall_threshold` to flag `lifecycle_stalled = TRUE`. Updates `phase_started_at` anchors. Writes `permit_phase_transitions` ledger consumed by step 24. |
| **23** | `assert-lifecycle-phase-distribution` | Reads `lifecycle_band_*_min/max` (×36) + `lifecycle_cross_*_threshold` (×3) to gate the chain on classifier health. |
| **24** | `compute-phase-calibration` | **NEW (WF1 #B 2026-05-09):** Reads the `permit_phase_transitions` ledger via LAG window + PERCENTILE_CONT, writes `phase_stay_calibration` (per-`(permit_type, phase)` median/p25/p75/sample_size). Closes Spec 84 bug 84-W4. The admin Lead Detail Inspector's `lifecycle.timeline[]` reads this table for cohort comparison (Spec 76 §3.5). Reuses `calibration_freshness_warn_hours`. |
| **25** | `compute-trade-forecasts` | Reads `bid_phase_cutoff`, `work_phase_target`, `imminent_window_days`, stall penalties, and `expired_threshold_days` to stamp `target_window` and `urgency`. |
| **26** | `compute-opportunity-scores` | Reads `multiplier_bid/work` based on the stamped window. Applies penalties for tracking/saving. |
| **27** | `update-tracked-projects` | The CRM Assistant. Reads `imminent_window_days` for payload text, auto-archives dead leads, and syncs `lead_analytics`. |

> **Cross-link to per-permit audit (WF2 #4 2026-05-08):** the admin Lead Detail Inspector (Spec 76 §3.5 Cycle 7) consumes the tunables defined here to render every cost-derivation input per permit. When an operator changes a tunable in the Control Panel (e.g., `urban_coverage_ratio`, a `scope_intensity_matrix` cell, or a `base_trade_rate`), the inspector renders the new value's effect on individual leads — closing the loop between marketplace-wide tuning and per-permit accuracy audit.

### Step 3: Admin UI (The Control Page)

Create a single React page (or tabbed view) in the Admin dashboard with four distinct sections:
- **Marketplace Constants Card:** A form to edit all `logic_variables` (including a JSON editor or tiered inputs for `income_premium_tiers`; ~~~397 keys post-migrations~~ — the live key count is carried by the generated `docs/reference/logic-variables-registry.md` (`npm run logic-vars-docs`) and is not retyped here; rendered in domain groups by `GlobalConfigCard`).
- **Trade Configuration Table:** A searchable 32-row data grid to manage the `trade_configurations` table.
- **The Scope Intensity Matrix:** A grid editor mapping `permit_type` vs. `structure_type` to manage the percentages (The Surgical Triangle).
- **Global Apply Button:** A button that clears the Node cache and triggers a pipeline re-run (Steps 14-24) to immediately reflect the new "Gravity" across the marketplace.

---

## 5. Implementation Checklist

### Phase 1: Foundation & Tooling
**Objective:** Establish the directory structure, install UI primitives, and enforce type safety.

> ⚠️ **HISTORICAL / SUPERSEDED (2026-07-10).** This checklist predates the discovery that **shadcn/ui is not initialized in this repo** (no `components.json`). The control panel actually shipped with **hand-rolled Tailwind + native elements** (`src/features/admin-controls/` — see `ConfirmSyncModal.tsx`, `useAdminControlsStore.ts`), NOT shadcn CLI output. **Do NOT run `npx shadcn add`** — it is not the house convention. See Spec 33 §6 (authority) for the real UI approach. The steps below are retained for historical traceability only.

- [ ] **Initialize Feature Folder:** Create `src/features/admin-controls/` with `api/`, `components/`, `lib/`, and `store/` subdirectories.
- [ ] ~~**Install Shadcn Primitives**~~ (SUPERSEDED — shadcn not installed; hand-roll from Tailwind + native elements per Spec 33 §6). Formerly:
  - `npx shadcn@latest add tabs`
  - `npx shadcn@latest add table`
  - `npx shadcn@latest add card`
  - `npx shadcn@latest add form input slider`
  - `npx shadcn@latest add sonner`
  - `npx shadcn@latest add dialog`
- [ ] **Define TypeScript Interfaces (`lib/types.ts`):** Create the `MarketplaceConfig` interface explicitly typing all 23 variables (15 global, 7 per-trade, 1 scope intensity matrix).
- [ ] **Create Zod Schema (`lib/schemas.ts`):** Build the client-side Zod validation schema. **Crucial:** Ensure 1:1 parity with the backend `config-loader.js` schema to prevent drift.
- [ ] **Implement Delta Guard Utility:** Write a helper function that compares a draft value against the system default and returns a boolean if the deviation exceeds 50% (to trigger the amber warning UI).
- [ ] **Write Schema Parity Test:** Assert frontend `MarketplaceConfig` matches backend `config-loader.js` exactly.
- [ ] **Implement Feature Error Boundary:** Wrap the `admin-controls` route in a strict React Error Boundary (`error.tsx`).
- [ ] **Wire Sentry / Exception Tracking:** Ensure the Error Boundary `useEffect` pushes the error and stack trace directly to Sentry (or your equivalent error tracker) with the tag `feature: admin-controls`.

### Phase 2: State Management & API Layer
**Objective:** Manage the "Draft vs. Production" state and wire up data fetching.

- [ ] **Create Zustand Store (`store/useAdminStore.ts`):** 
  - Initialize state to hold `productionConfig` and `draftConfig`.
  - Add actions: `updateDraftValue`, `resetDrafts`, and `commitDrafts`.
  - Add a derived selector `hasUnsavedChanges` to conditionally enable the Global Apply button.
- [ ] **Build Query Hooks (`api/useMarketplaceConfigs.ts`):**
  - `useGetConfigs`: Fetches the current live state from the database.
  - `useUpdateConfigs`: Mutation hook to save the `draftConfig` payload to the database.
  - `useTriggerPipeline`: Mutation hook to hit the endpoint that triggers backend Steps 14–24.
- [ ] **Add API Error Interceptors:** Update the `useUpdateConfigs` and `useTriggerPipeline` hooks to catch 500 and 400 errors. If the backend Zod validation rejects the payload, the frontend must capture that specific rejection reason and expose it to the UI.
- [ ] **Write Store Tests:** Assert draft mutations, discard rollbacks, and dirty-state tracking in Zustand work flawlessly.

### Phase 3: Global Platform Logic View

> Dated note 2026-11-26 (M-246, prior text kept; task-71 · MF-87; RR-0529 item 1, operator, verbatim: "\"1a 2a 3a 4a\"," (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2734), which also approves this new kind): a third kind of setting, the **text setting**: free text checked by an anchored pattern, declared as data in `src/lib/admin/text-settings.json` (group "MaxBLD Stripe": `stripe_price_id_parcel_tool_basic`, `stripe_price_id_parcel_tool_pro`, `stripe_portal_configuration_id_parcel_tool`). The rows come from migration 322 (a JSON string; empty = unset) and stay out of the seed. `GlobalConfigCard` draws them after the seed groups as plain text inputs (44 px, `min-h-11`); a missing row shows one line naming its key. The value is trimmed and checked on the server (`checkTextSetting`) in the route and again in `applyConfigUpdate`; saving a price id also writes `stripe_price_product_map` (the id as `parcel_tool`, the replaced id removed) in the same transaction, the rows read `FOR UPDATE` first (RR-0529 item 2).

> Dated note 2026-11-28 (M-246, prior text kept; task-466 · MF-86 · McWeb card 7; RR-0541, operator, verbatim: "Sorry, use the existing stripe prices.  All the mocks are approved. Daylight only.  Page after purchase A. New parts. Approved" (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2791); MF-86 plan D-3 c, approved at .cursor/MCFRONTEND-QUEUE.md:644): the group "MaxBLD Stripe" gains two text settings, the **plan amounts** `parcel_tool_price_display_basic` and `parcel_tool_price_display_pro` (pattern `^[0-9]{1,4}\.[0-9]{2}$`, dollars with two decimals, no $ sign; rows by migration 336, empty = unset). Each declares `amount_of`, its plan's price id key, in src/lib/admin/text-settings.json; no new kind of setting and no UI change (the card draws every declared key).
**Objective:** Build the UI for the universal `logic_variables` (15 at Phase 3 authoring time; 451 as of WF2 "ADMIN-1 ratchet to zero", 2026-09-09; **CORRECTED 2026-09-21 (batch-2 row 2.4 cutover, R-AN's spirit)** — the live count is carried by the generated `docs/reference/logic-variables-registry.md` and is not retyped here or above; the 19 `compute_parcel_cost_*` keys this cutover adds join the EXISTING **Cost Tuning**, **Source Ingestion** and **Data Quality Thresholds** admin groups — no new group is created (FOLD-I7) — see §1 note). **WF3 S0.1 (2026-09-21):** `max_build_lot_min_sqm` / `max_build_lot_max_sqm` (the promoted `LOT_MIN_SQM`/`LOT_MAX_SQM` literals, Spec 65 §4 MB-2) join the EXISTING **Spatial & Massing** group — no new group, same FOLD-I7 pattern; regenerate via `npm run logic-var-groups` + `npm run logic-vars-docs`. **WF3 S0.3 (2026-09-21):** `parcel_sanity_onlot_share_rd_min` / `parcel_sanity_onlot_share_attached_min` (the `existing_structure_onlot_share_low` validate_only invariant's zone-aware floors, Spec 43 step #25) originally joined **Spatial & Massing** — **RETIRED at the slice-0 output-panel peel (2026-09-22, finding O1):** the invariant's `sql` never actually consumed either value (a `source:"invariant"` entry's `sql` runs verbatim, no runtime config-substitution seam exists for it, unlike `kind:"distribution"`'s `ctx.config` thread), so the two declared variables were dead — removed rather than kept declared-but-unused; 0.90/0.50 now live as documented literals in the invariant's own SQL. **WF3 S0.2 (2026-09-21/22):** `product_scope_max_existing_gfa_sqm` (the residual product-scope cut, Spec 88 §2.1, Spec 43 step #23) joins **Spatial & Massing** — no new group, the 19th `compute_parcel_cost_*`-adjacent key this WF3 programme adds (the FOLD-I7 pattern continues).

- [ ] **Create Layout Shell:** Implement the main Tabs component to switch between Global, Trade, and Matrix views.
- [ ] **Build `GlobalConfigCard.tsx`:** Group variables logically into UI sections using Shadcn Cards: Scoring (divisors, multipliers, penalties), Timing (thresholds, windows), and Geography/Cost (coverage ratios, liar gate).
- [ ] **Wire Inputs & Sliders:** Map the 14 numeric variables to Shadcn Sliders and number inputs, hooked into the Zustand `updateDraftValue` action.
- [ ] **Build JSON Editor Component:** Create a specialized input block for the `income_premium_tiers` mapping.
- [ ] **Apply Delta Guard UI:** Wrap inputs in a validation state that turns the border/text amber if the user adjusts a value by >50%.
- [ ] **Write Delta Guard UI Tests:** Assert that changing a value by >50% visually triggers the amber warning state in the DOM.

### Phase 4: Trade Matrix Logic View
**Objective:** Build the 32-row data table for per-trade configuration.

- [ ] **Build `TradeGrid.tsx`:** Implement the Shadcn DataTable.
- [ ] **Configure Columns:** Set up the 7 required columns: `base_rate_sqft`, `structure_complexity_factor`, `multiplier_bid`, `multiplier_work`, `bid_phase_cutoff`, `work_phase_target`, and `imminent_window_days`.
- [ ] **Enable Inline Editing:** Transform table cells into editable inputs that update the Zustand store for that specific `trade_slug`.
- [ ] **Add Search/Filter:** Implement a text filter for `trade_slug` to easily find and tune specific trades.
- [ ] **Write Trade Grid UI Tests:** Ensure that inline edits correctly trigger the Delta Guard warnings and update the Zustand store state specifically for the edited trade row.

### Phase 5: The Surgical Triangle View
**Objective:** Build the matrix editor for `scope_intensity_matrix`.

- [ ] **Build `IntensityMatrix.tsx`:** Create a 2D grid UI where rows are `permit_type` (Addition, New Build, etc.) and columns are `structure_type` (SFD, 4-Unit, etc.).
- [ ] **Wire Matrix Inputs:** Populate the intersecting cells with the `gfa_allocation_pct` values.
- [ ] **Connect to Draft State:** Ensure changing a cell updates the specific composite key in the Zustand store.

### Phase 6: The "Apply & Re-Sync" Workflow
**Objective:** Safely push draft changes to production and trigger the pipeline.

- [ ] **Build Sticky Action Bar:** Create a bottom or top bar containing "Discard Changes" and "Apply & Re-Sync" buttons, visible only when `hasUnsavedChanges` is true.
- [ ] **Build Diff Dialog (`ConfirmSyncModal.tsx`):**
  - Intercept the "Apply" click with a Shadcn Dialog.
  - Render a list of changed variables showing Old Value -> New Value.
- [ ] **Wire the Execution Chain:**
  - On confirm, trigger `useUpdateConfigs` to write to DB.
  - On success, trigger `useTriggerPipeline` to flush the Node.js cache and run Steps 14–24.
- [ ] **Add Observability/Feedback:** Implement Sonner toasts to display "Configs Saved" and "Pipeline Re-Run Initiated."
- [ ] **Implement Audit Telemetry:** Inside the submit handler, right before the Sonner success toast fires, execute a telemetry call (e.g., `captureEvent('admin_gravity_adjusted', { diff: changesPayload, user_id: currentAdmin.id })`).
- [ ] **Implement Graceful Error Toasts:** If the API fails, the UI must NOT clear the draft state. It must fire a red Sonner toast displaying the exact error message (e.g., "Sync Failed: Base Rate must be a positive number"), allowing the Admin to fix the typo and try again.

### Phase 7: End-to-End Validation & Handoff
**Objective:** Prove the Admin UI successfully drives the backend pipeline from end to end before clearing it for production use.

- [ ] **Write Playwright/Cypress E2E Test:** Automate a browser session that logs in as Admin, alters a specific trade multiplier, and clicks "Apply & Re-Sync."
- [ ] **Assert Database Mutation:** The E2E test directly queries the staging DB to confirm `trade_configurations` and `logic_variables` were actually updated with the new values.
- [ ] **Assert Pipeline Execution:** The E2E test verifies that the `cost_estimates` and `trade_forecasts` tables reflect updated `updated_at` timestamps, proving Steps 14-24 ran successfully via the UI trigger.

---

## 5. Mobile & Responsive Behavior

All Control Panel UI is built mobile-first (base Tailwind classes = mobile; `md:` / `lg:` = desktop).

| Component | Mobile (< 640px) | Desktop (≥ 640px) |
|-----------|------------------|--------------------|
| **ConfirmSyncModal** | Renders as bottom `<Drawer>` (Vaul) that slides up from the bottom edge | Renders as centered `<Dialog>` with max-w-lg |
| **StickyActionBar** | Full-width bar pinned to the bottom of the viewport; stacks buttons vertically if needed | Bar spans the full content width; buttons are inline-flex on the right |
| **GlobalConfigCard** | Single-column layout; labels stacked above inputs | Two-column label + input layout within each group card |
| **TradeGrid** | Horizontally scrollable `<div>` wrapping the table; columns freeze at `min-w-[120px]` | Full-width table; all 7 editable columns visible simultaneously |
| **IntensityMatrix** | Horizontally scrollable container; sticky first column (permit_type) | Full-width grid; all structure_type columns visible |

**Touch targets:** All interactive elements (buttons, inputs, editable cells, sliders) must maintain a minimum tap target of 44 × 44 px (enforced via `min-h-11` / `h-11` Tailwind classes and tested in `control-panel.ui.test.tsx` at 375px viewport).

---

## Pricing sections (row 2.5, 2026-09-23)

Closes Spec 124 R-AU. `archetype_cost_rates` and `parcel_cost_lines` (Spec 88 §2.8, migration 248) join the SAME single `/configs` apply flow as every other section — no new route, no second transaction, no second StickyActionBar. `MarketplaceConfig` gains `pricingRates: RateRow[]` and `pricingLines: LineRow[]`; the PUT body gains optional `pricingRates: RatePatch[]` (keyed `archetype`) and `pricingLines: LinePatch[]` (keyed `id`), both `.strict()` — a deliberate, stated divergence from the rest of the payload (which is `.strip()` by default): a structural line field (`areaField`/`scalar`/`scalarKind`/`fitField`/`isCoaLine`) in a patch is REFUSED with 400, not silently dropped, because those fields are column bindings owned by `scripts/lib/parcel-cost.js`, never admin data (Spec 88 §2.8 as-built). `PricingCard.tsx` (`RatesGrid` 12 rows, `LinesGrid` 13 rows) mounts in `draftConfig.pricingRates`/`pricingLines`; structural cells render read-only.

Applied inside `applyConfigUpdate`'s existing single transaction with enumerated `IS DISTINCT FROM` UPDATE lists per table (the `tcFields`-style pattern every other section uses); `updated_at` bumps only on rows the guard actually changed. **400 vs 500 split:** 400 = Zod (bad enum, out-of-range numeric, unknown/structural key); 500 = DB-only (an unknown `archetype`/line `id` reachable only by a crafted request, since the UI's own selects are populated from the loaded rows — no pg-error-code mapping added).

> Dated note 2026-11-26 (M-246, prior text kept; task-71 · MF-87 · McWeb card 6; RR-0529, operator, verbatim: "\"1a 2a 3a 4a\"," (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2734)): a refused **text-setting** value answers **400** with the message `<key>: <reason>` (the reason names the expected form and never repeats the value), both when the route checks it before the audit write and when `applyConfigUpdate` refuses it inside the transaction (`ConfigValueRefusedError`: the second check, a missing row, or a price-to-product map refusal; rolled back). Every other throw, the closed-list refusal included, stays the fixed 500. The audit row is unchanged: keys only, never a value.

> Dated note 2026-11-28 (M-246, prior text kept; task-466 · MF-86 · McWeb card 7; RR-0541, operator, verbatim: "Sorry, use the existing stripe prices.  All the mocks are approved. Daylight only.  Page after purchase A. New parts. Approved" (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2791); MF-86 plan D-3 c, approved at .cursor/MCFRONTEND-QUEUE.md:644): the save of a non-blank **plan amount** (`parcel_tool_price_display_basic`, `_pro`) is checked against Stripe in the PUT route, after the text check and before the audit write: one `stripe.prices.retrieve` of that plan's price id (the id carried in the same save, else the stored id), outside any lock. Refused with **400** `<key>: <reason>` naming what Stripe holds unless the price is active, CAD, monthly and the same amount; a Stripe error (not configured, unreachable, timed out) is logged and refused as `<key>: could not be checked with Stripe ...`, nothing saved. An id-only save and a clear never call Stripe. Inside the transaction (src/lib/admin/control-panel.ts, checkAmountPairs) an amount is refused unless its plan's price id is set, and a save that changes a price id while an amount is stored must carry the amount again (400 naming the id key). The check runs at save only; the page never reads Stripe.

**Audit, replay and concurrency are the inherited precedent, not a new contract for pricing specifically:** one audit row per PUT naming the REQUESTED section keys, written BEFORE the mutation on the bare pool (the route's `section_keys` is `Object.keys(parsed.data)`, so pricing sections are captured automatically, no route change needed) — a replay of an identical PUT therefore writes 0 UPDATE rows and 1 audit row, same as every other section. No concurrency token exists anywhere in this route; last-writer-wins, unchanged.

---

## Operating Boundaries

### Target Files

| Layer | File(s) |
|-------|---------|
| **Database migration** | `migrations/097_control_panel_final.sql`; `migrations/248_parcel_cost_lines.sql` (row 2.5 — pricing lines table, Spec 88 §2.8) |
| **Shared types + DB helpers** | `src/lib/admin/control-panel.ts` |
| **API routes** | `src/app/api/admin/control-panel/configs/route.ts`, `src/app/api/admin/control-panel/resync/route.ts` |
| **Feature module** | `src/features/admin-controls/**` (store, api hooks, components, lib) — incl. `components/PricingCard.tsx`, `components/RatesGrid.tsx`, `components/LinesGrid.tsx` (row 2.5) |
| **Page + error boundary** | `src/app/admin/control-panel/page.tsx`, `src/app/admin/control-panel/error.tsx` |
| **Hub tile** | `src/app/admin/page.tsx` |
| **Tests** | `src/tests/control-panel.*.test.{ts,tsx}`; `src/tests/db/pricing-tables.db.test.ts` (row 2.5) |
| **Factories** | `src/tests/factories.ts` (appended — no existing code modified) |
| **Contracts** | `docs/specs/_contracts.json` |

### Out-of-Scope Files

- `scripts/lib/config-loader.js` — read-only reference; dual code path discipline forbids modifications from this spec's UI work. Only add fallback keys when the DB migration adds new rows.
- `scripts/compute-cost-estimates.js`, `scripts/compute-trade-forecasts.js`, etc. — pipeline scripts are not modified by the Control Panel UI; the resync endpoint spawns them unchanged via the existing chain runner.
- Existing admin pages (`admin/data-quality/`, `admin/market-metrics/`, `admin/lead-feed/`) — grandfathered `useState`+`fetch` pattern; harmonization is a separate WF2.
- `trade_sqft_rates` physical merge into `trade_configurations` — future WF2; the UI JOINs the tables and presents them as one grid but does not perform the data migration.

### Cross-Spec Dependencies

| Spec | Dependency |
|------|-----------|
| `docs/specs/pipeline/47_pipeline_script_protocol.md` | Resync endpoint fires scripts that must follow the §12 script protocol |
| `docs/specs/product/future/83_lead_cost_model.md` | `commercial_shell_multiplier`, `placeholder_cost_threshold`, `income_premium_tiers` directly feed this model |
| `docs/specs/product/future/85_trade_forecast_engine.md` | `bid_phase_cutoff`, `work_phase_target`, `imminent_window_days`, stall penalties all configure this engine |
| `docs/specs/00_engineering_standards.md §12` | Frontend Foundation Tooling (Zustand, TanStack Query, RHF+Zod, Shadcn) enforced |
| Spec 91 (Realtor Feed) | `scripts/backfill-realtor-permit-trades.js` — chain-sequence step 14 consumes the trade-matrix context this spec's UI edits; write behaviour owned by Spec 91 |
| Spec 82 (CRM Assistant & Alerts) | `scripts/update-tracked-projects.js` — reads `imminent_window_days`/`coa_imminent_window_days` this spec's UI edits; alert behaviour owned by Spec 82 |
| Spec 84 (Lifecycle Phase Engine) | `scripts/quality/assert-lifecycle-phase-distribution.js` — reads `lifecycle_band_*`/`lifecycle_seq_band_*` keys this spec's UI edits; check formula owned by Spec 84 |
| `docs/specs/_contracts.json` | Numeric thresholds for 18 logic_variables + 7 trade_config columns mapped here |
