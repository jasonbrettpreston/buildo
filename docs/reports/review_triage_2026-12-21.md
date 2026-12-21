# Review-Queue Triage — 2026-12-21
_First triage (no prior `review_triage_*.md`, so no deltas). Source: `docs/reports/review_followups.md` @ `31ab81f`. Triage only: no code or queue file was changed._

**Caveats up front**
- The queue is **4,346 lines / ~1,379 table rows**, not ~800. It was read by structured extraction plus a full read of the newest sections (2026-09/10) and every open HIGH/CRITICAL row in them, not line by line. Older 2026-05 rows were checked only by heuristics (referenced paths exist, resolved markers).
- The repo has had **no commits in the last 14 days** (HEAD is 2026-10-16). "Recently modified" below means the last active window, 2026-10-02 to 10-16: McBylaw 68/69, Spec 124 purity/host, Spec 08 engine fences, parcels/CoA.

## 1. Stale items (evidence)

| Queue line | Item | Evidence | Verdict |
|---|---|---|---|
| ~90 | 11 `/api/admin/**` routes lack `verifyAdminAuth` | `grep -c verifyAdminAuth` = 2–4 in each of the 11 listed route files | **STALE — fixed** |
| ~88 | `permits/[id]` serves the whole `parcels` row | Route now has a named projection; a code comment records the former `pa.*` leak of 158 columns | **STALE — fixed** |
| ~89 | `builders/[id]` `SELECT *` over `entity_contacts` | `route.ts:27` "explicit allow-list, never `SELECT *`" | **Mostly stale**; confirm which contact fields are public |
| 66 | `post_commit` phase has no wall-clock deadline | `scripts/lib/step/index.js:4985-5009` `phaseDeadline` for `post_commit` (commit `675d817`, 2026-10-04) | **STALE — fixed** |
| 639 | `scripts/lib/active-statuses.js` | File absent. `git log --all -S'active-statuses'` → `6efd606`, `e820e4d` | Likely superseded; verify |
| 1633, 2623, 2688, 2586, 3874, 3407 | Paths to `lifecycle_phase_implementation.md`, `wf1-cost-implementation-plan.md`, `source_ravines_enrich_first_deploy_spike.md`, `load-address-points.db.test.ts`, `cloud-pre-dispatch-check.mjs`, `FreshnessTimeline.tsx` | `ls` → no such file | **Dangling refs** (file deleted or renamed); close or re-point |
| 3591, 3605 | `docs/specs/00_system_map.md` (real path is under `00-architecture/`); golden `sources-full-forced-4.json` | `ls` → missing | Dangling refs |
| 6–20, 22–33 | Engine fence rows marked `RESOLVED`/`CLOSED` (F2 `dadf9909`, parcels geom guard) | Marked in-file | Already closed |
| — | 37 rows carry RESOLVED/CLOSED/strikethrough markers but still sit in the active file | Row scan | Candidates to move to the "Resolved" index |

**Still open (confirmed, not stale):**
- 7 admin mutations write no audit row. `leads/watchlist` has audit calls; `control-panel/configs`, `rules`, `pipelines/schedules`, `pipelines/[slug]` and `notifications/test-send` have **0**. Only `control-panel/resync` does.
- The dead lead-view meter: `useLeadView` is referenced only by its own test and comments.
- `mobile/scripts/check-spec99-matrix.mjs` is wired to nothing: no match in `.husky`, `.github` or either `package.json`.
- `step_timeout_minutes` is missing from `scripts/manifest.json` for `compute_centroids`, `link_massing`, `link_parcels`, `link_wsib`, `load_ravines` and `assert_data_bounds` (6 sampled of the 10 named).

## 2. Top 5 this week

1. **Audit rows on 5 unaudited admin mutations (HIGH, security/compliance).** It is the last open part of the old group-A security WF3, which is now mostly done. `configs` PUT rewrites tunables with no trail. Sites: `control-panel/configs`, `rules`, `pipelines/schedules`, `pipelines/[slug]`, `notifications/test-send`. It also finishes Spec 128 R-12, and adding a lock test ("every mutating admin export guards and audits") prevents re-drift. The admin area was last touched for engine colours (26_admin_dashboard), so it is quiet and safe.
2. **`step_timeout_minutes` manifest gap (HIGH).** The step declares `execution.step_timeout`, but the only consumer (`run-chain.js`) reads the manifest, so nothing enforces it. This is the root cause of the 2026-09-15 `enrich_parcels` incident, where the run died at the 300-min CI wall clock. It sits next to the Spec 124 work in the active window. Fixing it also removes the "declaration, not enforcement" class for 10 steps and unblocks the R-X disposition rows.
3. **Retire the dead lead-view meter (HIGH).** `lead_views_count` is structurally 0, and every trial user sees zero-state paywall copy. 44 tests cover code nothing calls. Spec 128 R-08 already rules the retirement, so this is a ruled, mechanical WF3, and it needs a paywall copy change.
4. **Dead-reference cleanup in the queue (MED, hygiene).** Close the 4 stale-fixed rows and the 9 dangling-path rows, and move the 37 resolved-marked rows to the Resolved index. This shrinks the queue by roughly 50 rows. It is doc-only, no risk, and makes the next triage cheaper.
5. **Wire `check-spec99-matrix.mjs` into hooks/CI (MED).** The checker exists but nothing runs it, and the only test asserts the file exists. Already scheduled as Spec 126 §12 P0b. It is small, and it guards the mobile Maestro-blocking findings.

Not ranked because the sampling was thin: the committer-lock reclaim race and the post-`git add` INDEX_DIRTY recovery (both MED, plausible, engine). They touch Spec 08 engine code that was active in the window. Run "measure first", as their dispositions say.

## 3. Proposed sweep WFs

1. **WF3 (Cross-Domain, Security seat): admin audit + guard lock** — ~7 items (Top 1, plus the GET-that-writes reaper in `admin/stats`, which moves to a JOB, and the `leads/search` rate-limit/debounce contract). Files: `src/app/api/admin/{control-panel/configs,rules,pipelines/schedules,pipelines/[slug],notifications/test-send,stats}/route.ts`, `src/lib/admin/admin-audit.ts`, `src/lib/admin/reap-stale-runs.ts`, `src/app/api/leads/search/route.ts`.
2. **WF2 (Backend/Pipeline): execution-budget executors** — ~6 items (Top 2, plus `txn_budget` with no executor, the generic per-statement vs per-phase timeout check in `runCascadePhase`/`runMaterializePhase`, and the pass-3 scope `run_id` not being `pipeline_runs.id`). Files: `scripts/manifest.json`, `scripts/lib/step/index.js`, `scripts/steps/_schema/execution-budget-disposition.json`, `scripts/run-chain.js`.
3. **WF2 (doc/hygiene sweep, no src changes):** ~50 rows of dead-ref and resolved-marker cleanup (Top 4) and the matrix checker wiring (Top 5). Files: `docs/reports/review_followups.md`, `mobile/scripts/check-spec99-matrix.mjs`, `.husky/*`.

Deferred, not proposed this week: the lead-view meter retirement (Top 3) would be a standalone WF3 once the paywall copy is decided.

## 4. Queue health

- Rows extracted: **1,379**. Open after excluding resolved markers: **~1,345**. Resolved-but-not-moved: 37.
- Open by severity (rows with a leading severity tag; ~420 rows have none, so the totals are approximate): CRITICAL 22 · HIGH 241 · MED 277 · LOW 317 · NIT 68 · untagged 420.
- By source date, parsed from the section headings: 2026-05 **679** (49%) · 06 32 · 07 19 · 08 19 · **09 314** · 10 86 · undated 230.
- **Age:** about half the queue is 7 months old (from May). The May 2026 sections have had little attention. Many of these carry a "pull only on observed symptoms" disposition, so a **bulk-archive pass** deciding what to keep would help more than further triage.
- Deltas vs prior triage: n/a (first run).
- **Signal:** the queue is not quiet. The queue file is also itself too large to triage weekly; consider splitting it per quarter.
