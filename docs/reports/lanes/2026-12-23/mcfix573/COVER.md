# COVER (task-573): lint cover of src/app/api before and after (acceptance 4)

Probe: Buildo-scratch/lanes-20261223/mcfix573/tools/probe.mjs runs the command in its own process group with a time limit; on timeout the whole group (the node wrapper and the native biome child) is stopped by its group id. Judged on four signals: error empty, signal null, status 0, a "Checked N file" line present. A stopped run is NOT FINISHED, never a pass. Flags checked first with biome check --help (biome 2.4.12): --verbose and --max-diagnostics are accepted.

Command in both trees: biome check --no-errors-on-unmatched --verbose --max-diagnostics=0 src/app/api (15 s limit).

- Old tree: git archive of b3058156e into a new empty folder outside the lane tree (Buildo-scratch/lanes-20261223/mcfix573/old-tree), original biome.json (equal to the lane base). Result: FINISHED in 0.19 s, status 0, signal null, "Checked 86 files in 8ms. No fixes applied.", zero diagnostics.
- Lane worktree after the edit: FINISHED in 0.19 s, status 0, signal null, "Checked 86 files in 11ms. No fixes applied.", zero diagnostics.
- The two "Files processed" lists are identical (diff empty, 86 names each).
- git ls-tree -r --name-only b3058156e src/app/api and git ls-files src/app/api at the lane tip: identical (86 names each), and equal to the biome lists.
- Content differences between the two trees (same names, different content), from git diff --name-only b3058156e HEAD -- src/app/api:
  - src/app/api/parcels/house-details/route.ts
  - src/app/api/parcels/lookup/types.ts
  - src/app/api/parcels/tracked/route.ts
  - src/app/api/parcels/tracked/types.ts
- git diff biome.json: only the added "!!mobile/**" line (and the comma on the line before); the three include globs and the src/app/api override are byte-identical.

## git diff biome.json
```diff
diff --git a/biome.json b/biome.json
index 2957895da..170542694 100644
--- a/biome.json
+++ b/biome.json
@@ -9,7 +9,8 @@
     "includes": [
       "src/features/leads/**",
       "src/lib/observability/**",
-      "src/app/api/**"
+      "src/app/api/**",
+      "!!mobile/**"
     ]
   },
   "formatter": {
```

## The 86 files checked (both runs, both git lists)
```
src/app/api/admin/app-health/cache.ts
src/app/api/admin/app-health/route.ts
src/app/api/admin/app-health/types.ts
src/app/api/admin/builders/route.ts
src/app/api/admin/control-panel/configs/route.ts
src/app/api/admin/control-panel/resync/route.ts
src/app/api/admin/leads/inspect/[id]/route.ts
src/app/api/admin/leads/test-feed/route.ts
src/app/api/admin/leads/watchlist/route.ts
src/app/api/admin/leads/watchlist/search/route.ts
src/app/api/admin/market-metrics/route.ts
src/app/api/admin/media/[asset_id]/route.ts
src/app/api/admin/media/route.ts
src/app/api/admin/media/types.ts
src/app/api/admin/notifications/route.ts
src/app/api/admin/notifications/test-send/route.ts
src/app/api/admin/parcels/lookup/route.ts
src/app/api/admin/parcels/lookup/types.ts
src/app/api/admin/parcels/lot-size/revert/route.ts
src/app/api/admin/pipeline/step-output/route.ts
src/app/api/admin/pipelines/[slug]/route.ts
src/app/api/admin/pipelines/history/route.ts
src/app/api/admin/pipelines/runs/route.ts
src/app/api/admin/pipelines/schedules/route.ts
src/app/api/admin/pipelines/status/route.ts
src/app/api/admin/placements/advertisers/route.ts
src/app/api/admin/placements/offers/route.ts
src/app/api/admin/placements/route.ts
src/app/api/admin/placements/types.ts
src/app/api/admin/rules/route.ts
src/app/api/admin/security/mfa/route.ts
src/app/api/admin/security/mfa/verify/route.ts
src/app/api/admin/stats/route.ts
src/app/api/admin/suppliers/leads/route.ts
src/app/api/admin/suppliers/leads/types.ts
src/app/api/admin/sync/route.ts
src/app/api/admin/users/[uid]/route.ts
src/app/api/admin/users/[uid]/subscription/events/route.ts
src/app/api/admin/users/[uid]/subscription/reconcile/route.ts
src/app/api/admin/users/[uid]/subscription/retry-cancel/route.ts
src/app/api/admin/users/route.ts
src/app/api/builders/[id]/route.ts
src/app/api/builders/route.ts
src/app/api/coa/route.ts
src/app/api/entities/[id]/route.ts
src/app/api/entities/route.ts
src/app/api/leads/detail/[id]/route.ts
src/app/api/leads/detail/[id]/types.ts
src/app/api/leads/feed/route.ts
src/app/api/leads/flight-board/detail/[id]/route.ts
src/app/api/leads/flight-board/detail/[id]/types.ts
src/app/api/leads/flight-board/route.ts
src/app/api/leads/save/route.ts
src/app/api/leads/search/route.ts
src/app/api/leads/view/route.ts
src/app/api/notifications/preferences/route.ts
src/app/api/notifications/register/route.ts
src/app/api/notifications/route.ts
src/app/api/onboarding/suppliers/route.ts
src/app/api/parcels/entitlement/route.ts
src/app/api/parcels/entitlement/types.ts
src/app/api/parcels/house-details/route.ts
src/app/api/parcels/house-details/types.ts
src/app/api/parcels/lookup/route.ts
src/app/api/parcels/lookup/types.ts
src/app/api/parcels/lot-size/route.ts
src/app/api/parcels/lot-size/types.ts
src/app/api/parcels/tracked/route.ts
src/app/api/parcels/tracked/types.ts
src/app/api/permits/[id]/route.ts
src/app/api/permits/geo/route.ts
src/app/api/permits/route.ts
src/app/api/products/route.ts
src/app/api/quality/refresh/route.ts
src/app/api/quality/route.ts
src/app/api/subscribe/exchange/route.ts
src/app/api/subscribe/portal-session/route.ts
src/app/api/subscribe/portal-session/types.ts
src/app/api/subscribe/session/route.ts
src/app/api/subscribe/session/types.ts
src/app/api/sync/route.ts
src/app/api/trades/route.ts
src/app/api/user-profile/delete/route.ts
src/app/api/user-profile/reactivate/route.ts
src/app/api/user-profile/route.ts
src/app/api/webhooks/stripe/route.ts
```
