READERS at HEAD of 29 Files path(s) (scripts/analysis/plan-readers.mjs; task-541 P1)
scripts/analysis/bylaw-validation/coa-expected/prereg-MF-143-1.json: absent at HEAD
docs/reports/panels/MF-143.json: absent at HEAD
docs/reports/red-evidence/MF-143/: absent at HEAD
migrations/347_house_details_entry_settings.sql: absent at HEAD
scripts/surfaces/_schema/house-details-entry-contract.json: absent at HEAD
scripts/surfaces/parcel_product/F02/contracts/contract_parcels_house_details_entry.descriptor.json: absent at HEAD
scripts/surfaces/parcel_product/F02/surfaces/report_house_details_entry.descriptor.json: absent at HEAD
scripts/surfaces/parcel_product/F02/surfaces/report_house_details_entry.content.json: absent at HEAD
src/tests/fixtures/surfaces/report_house_details_entry/: absent at HEAD
src/app/api/parcels/house-details/route.ts: absent at HEAD
src/app/api/parcels/house-details/types.ts: absent at HEAD
src/lib/parcels/house-details-entry.ts: absent at HEAD
src/tests/parcels-house-details-route.infra.test.ts: absent at HEAD
src/tests/house-details-entry.logic.test.ts: absent at HEAD
src/tests/migration-347-house-details-settings.infra.test.ts: absent at HEAD

## importer (48)
.husky/pre-commit-checks.sh:21  scripts/generate-logic-variable-groups.mjs  reads as text
scripts/analysis/backlog-fold.mjs:421  scripts/analysis/rule-lists.json  reads as text
scripts/analysis/backlog-lane.mjs:158  scripts/analysis/rule-lists.json  reads as text
scripts/analysis/bylaw-validation/coa-scorecard.mjs:72  scripts/seeds/logic_variables.json  reads as text
scripts/analysis/bylaw/code-link.mjs:32  scripts/seeds/logic_variables.json  reads as text
scripts/analysis/cloud-pre-dispatch.mjs:321  scripts/seeds/logic_variables.json  reads as text
scripts/analysis/enrich-centreline-cohort-differential.js:71  scripts/seeds/logic_variables.json  reads as text
scripts/analysis/gates/closed-bounds.mjs:196  scripts/seeds/logic_variables.json  reads as text
scripts/analysis/gates/consumer-registry.mjs:161  scripts/steps/_schema/consumer-registry.json  reads as text
scripts/analysis/gates/rule-map.mjs:24  scripts/surfaces/_schema/surface-rule-map.json  reads as text
scripts/analysis/gates/rule-map.mjs:25  docs/specs/02-web-admin/136_mcfrontend_handbook.md  reads as text
scripts/analysis/gates/step-registry.mjs:38  scripts/steps/_schema/consumer-registry.json  reads as text
scripts/analysis/gates/variable-effect.mjs:43  scripts/seeds/logic_variables.json  reads as text
scripts/analysis/gates/variables.cjs:24  scripts/seeds/logic_variables.json  reads as text
scripts/analysis/mcbylaws/mcbylaws-queue-check.mjs:22  .cursor/MCFRONTEND-QUEUE.md  reads as text
scripts/analysis/mcbylaws/mcbylaws-queue-check.mjs:25  docs/specs/02-web-admin/135_mcfrontend_decisions_register.md  reads as text
scripts/analysis/rule-lists.mjs:898  docs/reports/generated/rule-lists-by-kind.md  reads as text
scripts/analysis/src-sql-ledger.mjs:65  scripts/steps/_schema/src-sql-ledger.json  reads as text
scripts/analysis/step-validate.mjs:335  scripts/seeds/logic_variables.json  reads as text
scripts/hooks/check-lane-close.mjs:1221  scripts/analysis/rule-lists.json  reads as text
scripts/hooks/check-lane-close.mjs:1283  scripts/analysis/rule-lists.json  reads as text
scripts/lib/compute/compute-maxbld-scenarios.js:45  scripts/seeds/logic_variables.json  imports it
scripts/lib/config-loader.js:63  scripts/seeds/logic_variables.json  imports it
scripts/lib/step/config.js:131  scripts/seeds/logic_variables.json  imports it
scripts/one-time/measure-assert-parcel-sanity-distribution.js:23  scripts/seeds/logic_variables.json  imports it
scripts/reconcile-runs.js:106  scripts/seeds/logic_variables.json  imports it
scripts/seeds/apply-logic-variables.js:40  scripts/seeds/logic_variables.json  imports it
scripts/surfaces/emit-mobile-surfaces.mjs:19  scripts/surfaces/_schema/converted-surfaces.json  reads as text
scripts/surfaces/emit-mobile-surfaces.mjs:33  scripts/seeds/logic_variables.json  reads as text
scripts/surfaces/generate-surface-handbook.mjs:35  docs/specs/02-web-admin/135_mcfrontend_decisions_register.md  reads as text
scripts/violations/generate-surface-registry.mjs:74  docs/reports/generated/127-surface-registry.md  reads as text
scripts/violations/generate-surface-registry.mjs:86  docs/reports/generated/127-surface-review-queue.md  reads as text
scripts/violations/generate-surface-registry.mjs:92  docs/specs/02-web-admin/126_maxbld_surface_standard.md  reads as text
src/features/admin-controls/components/GlobalConfigCard.tsx:27  src/features/admin-controls/generated/logic-variable-groups.json  imports it
src/lib/admin/control-panel.ts:17  scripts/seeds/logic_variables.json  imports it
src/lib/admin/parcel-lookup.ts:16  scripts/seeds/logic_variables.json  imports it
src/lib/entitlements/index.ts:29  scripts/seeds/logic_variables.json  imports it
src/lib/media/contract.ts:16  scripts/seeds/logic_variables.json  imports it
src/lib/parcels/geometry.ts:1  scripts/seeds/logic_variables.json  imports it
src/lib/parcels/lot-map.ts:13  scripts/seeds/logic_variables.json  imports it
src/lib/parcels/lot-size-entry.ts:24  scripts/seeds/logic_variables.json  imports it
src/lib/parcels/lot-view.ts:16  scripts/seeds/logic_variables.json  imports it
src/lib/parcels/report-record.ts:33  scripts/seeds/logic_variables.json  imports it
src/lib/placements/contract.ts:15  scripts/seeds/logic_variables.json  imports it
src/lib/report-projection/project.ts:35  scripts/seeds/logic_variables.json  imports it
src/lib/report-projection/read-stored.ts:24  scripts/seeds/logic_variables.json  imports it
src/lib/stripe/parcel-checkout.ts:31  scripts/seeds/logic_variables.json  imports it
src/lib/surfaces/maxbld-subscribe.ts:29  scripts/seeds/logic_variables.json  imports it

## test (12)
src/tests/db/migration-174-centreline-enrich.db.test.ts:22  scripts/seeds/logic_variables.json  imports it
src/tests/enrich-parcels-accessory.logic.test.ts:23  scripts/seeds/logic_variables.json  imports it
src/tests/fix-tune.logic.test.ts:12  scripts/seeds/logic_variables.json  imports it
src/tests/migration-322-plan-checkout.infra.test.ts:16  scripts/seeds/logic_variables.json  imports it
src/tests/migration-maxbld-plan-display-prices.infra.test.ts:16  scripts/seeds/logic_variables.json  imports it
src/tests/parcel-lookup-resolution.logic.test.ts:17  scripts/seeds/logic_variables.json  imports it
src/tests/parcel-routes.security.test.ts:48  scripts/seeds/logic_variables.json  imports it
src/tests/parcel-trial-end.logic.test.ts:7  scripts/seeds/logic_variables.json  imports it
src/tests/parcels-lot-size-route.infra.test.ts:41  scripts/seeds/logic_variables.json  imports it
src/tests/report-projection-settings.logic.test.ts:10  scripts/seeds/logic_variables.json  imports it
src/tests/steps/assert_parcel_sanity/violations.test.ts:85  scripts/seeds/logic_variables.json  imports it
src/tests/zoning.logic.test.ts:148  scripts/seeds/logic_variables.json  imports it

## snapshot or golden (2975)
docs/reports/golden/assert_data_bounds/pre/coa.json  scripts/seeds/logic_variables.json  read at src/tests/steps/assert_data_bounds/violations.test.ts:70
docs/reports/golden/assert_data_bounds/pre/deep_scrapes.json  scripts/seeds/logic_variables.json  read at src/tests/steps/assert_data_bounds/violations.test.ts:70
docs/reports/golden/assert_data_bounds/pre/permits.json  scripts/seeds/logic_variables.json  read at src/tests/steps/assert_data_bounds/violations.test.ts:70
docs/reports/golden/assert_data_bounds/pre/sources.json  scripts/seeds/logic_variables.json  read at src/tests/steps/assert_data_bounds/violations.test.ts:70
docs/reports/golden/assert_data_bounds/pre/standalone.json  scripts/seeds/logic_variables.json  read at src/tests/steps/assert_data_bounds/violations.test.ts:70
docs/reports/golden/assert_global_coverage/pre/coa.json  scripts/seeds/logic_variables.json  read at src/tests/steps/assert_global_coverage/violations.test.ts:59
docs/reports/golden/assert_global_coverage/pre/permits.json  scripts/seeds/logic_variables.json  read at src/tests/steps/assert_global_coverage/violations.test.ts:59
docs/reports/golden/assert_global_coverage/pre/sources.json  scripts/seeds/logic_variables.json  read at src/tests/steps/assert_global_coverage/violations.test.ts:59
docs/reports/golden/assert_global_coverage/pre/standalone.json  scripts/seeds/logic_variables.json  read at src/tests/steps/assert_global_coverage/violations.test.ts:59
docs/reports/golden/assert_schema/coa.new.json  scripts/seeds/logic_variables.json  read at src/tests/steps/assert_schema/violations.test.ts:54
docs/reports/golden/assert_schema/coa.old-1.json  scripts/seeds/logic_variables.json  read at src/tests/steps/assert_schema/violations.test.ts:54
docs/reports/golden/assert_schema/coa.old-2.json  scripts/seeds/logic_variables.json  read at src/tests/steps/assert_schema/violations.test.ts:54
docs/reports/golden/assert_schema/explained-diffs.json  scripts/seeds/logic_variables.json  read at src/tests/steps/assert_schema/violations.test.ts:54
docs/reports/golden/assert_schema/permits.new.json  scripts/seeds/logic_variables.json  read at src/tests/steps/assert_schema/violations.test.ts:54
docs/reports/golden/assert_schema/permits.old-1.json  scripts/seeds/logic_variables.json  read at src/tests/steps/assert_schema/violations.test.ts:54
docs/reports/golden/assert_schema/permits.old-2.json  scripts/seeds/logic_variables.json  read at src/tests/steps/assert_schema/violations.test.ts:54
docs/reports/golden/assert_schema/post-wf3f/coa.json  scripts/seeds/logic_variables.json  read at src/tests/steps/assert_schema/violations.test.ts:54
docs/reports/golden/assert_schema/post-wf3f/permits.json  scripts/seeds/logic_variables.json  read at src/tests/steps/assert_schema/violations.test.ts:54
docs/reports/golden/assert_schema/post-wf3f/run-coa.log  scripts/seeds/logic_variables.json  read at src/tests/steps/assert_schema/violations.test.ts:54
docs/reports/golden/assert_schema/post-wf3f/run-permits.log  scripts/seeds/logic_variables.json  read at src/tests/steps/assert_schema/violations.test.ts:54
docs/reports/golden/assert_schema/post-wf3f/run-sources.log  scripts/seeds/logic_variables.json  read at src/tests/steps/assert_schema/violations.test.ts:54
docs/reports/golden/assert_schema/post-wf3f/run-standalone.log  scripts/seeds/logic_variables.json  read at src/tests/steps/assert_schema/violations.test.ts:54
docs/reports/golden/assert_schema/post-wf3f/sources.json  scripts/seeds/logic_variables.json  read at src/tests/steps/assert_schema/violations.test.ts:54
docs/reports/golden/assert_schema/post-wf3f/standalone.json  scripts/seeds/logic_variables.json  read at src/tests/steps/assert_schema/violations.test.ts:54
docs/reports/golden/assert_schema/post/coa.json  scripts/seeds/logic_variables.json  read at src/tests/steps/assert_schema/violations.test.ts:54
docs/reports/golden/assert_schema/post/permits.json  scripts/seeds/logic_variables.json  read at src/tests/steps/assert_schema/violations.test.ts:54
docs/reports/golden/assert_schema/post/sources.json  scripts/seeds/logic_variables.json  read at src/tests/steps/assert_schema/violations.test.ts:54
docs/reports/golden/assert_schema/post/standalone.json  scripts/seeds/logic_variables.json  read at src/tests/steps/assert_schema/violations.test.ts:54
docs/reports/golden/assert_schema/pre/coa.json  scripts/seeds/logic_variables.json  read at src/tests/steps/assert_schema/violations.test.ts:54
docs/reports/golden/assert_schema/pre/permits.json  scripts/seeds/logic_variables.json  read at src/tests/steps/assert_schema/violations.test.ts:54
docs/reports/golden/assert_schema/pre/sources.json  scripts/seeds/logic_variables.json  read at src/tests/steps/assert_schema/violations.test.ts:54
docs/reports/golden/assert_schema/pre/standalone.json  scripts/seeds/logic_variables.json  read at src/tests/steps/assert_schema/violations.test.ts:54
docs/reports/golden/assert_schema/sources.new.json  scripts/seeds/logic_variables.json  read at src/tests/steps/assert_schema/violations.test.ts:54
docs/reports/golden/assert_schema/sources.old-1.json  scripts/seeds/logic_variables.json  read at src/tests/steps/assert_schema/violations.test.ts:54
docs/reports/golden/assert_schema/sources.old-2.json  scripts/seeds/logic_variables.json  read at src/tests/steps/assert_schema/violations.test.ts:54
docs/reports/golden/assert_schema/standalone.new.json  scripts/seeds/logic_variables.json  read at src/tests/steps/assert_schema/violations.test.ts:54
docs/reports/golden/assert_schema/standalone.old-1.json  scripts/seeds/logic_variables.json  read at src/tests/steps/assert_schema/violations.test.ts:54
docs/reports/golden/assert_schema/standalone.old-2.json  scripts/seeds/logic_variables.json  read at src/tests/steps/assert_schema/violations.test.ts:54
docs/reports/golden/compute_centroids/before-image/2026-08-30T16-22-33.602Z-parcels.jsonl  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_centroids/violations.test.ts:98
docs/reports/golden/compute_centroids/before-image/2026-08-30T16-25-29.397Z-parcels.jsonl  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_centroids/violations.test.ts:98
docs/reports/golden/compute_centroids/before-image/2026-08-30T16-35-56.962Z-parcels.jsonl  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_centroids/violations.test.ts:98
docs/reports/golden/compute_centroids/before-image/2026-09-22T11-02-51.795Z-parcels.jsonl  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_centroids/violations.test.ts:98
docs/reports/golden/compute_centroids/explained-diffs.json  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_centroids/violations.test.ts:98
docs/reports/golden/compute_centroids/measured.json  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_centroids/violations.test.ts:98
docs/reports/golden/compute_centroids/post-8a/sources.json  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_centroids/violations.test.ts:98
docs/reports/golden/compute_centroids/post-8a/standalone.json  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_centroids/violations.test.ts:98
docs/reports/golden/compute_centroids/post-8b/sources.json  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_centroids/violations.test.ts:98
docs/reports/golden/compute_centroids/post-8b/standalone.json  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_centroids/violations.test.ts:98
docs/reports/golden/compute_centroids/post-8c/sources.json  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_centroids/violations.test.ts:98
docs/reports/golden/compute_centroids/post-8c/standalone.json  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_centroids/violations.test.ts:98
docs/reports/golden/compute_centroids/post/sources-full-forced-1.json  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_centroids/violations.test.ts:98
docs/reports/golden/compute_centroids/post/sources.json  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_centroids/violations.test.ts:98
docs/reports/golden/compute_centroids/post/standalone.json  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_centroids/violations.test.ts:98
docs/reports/golden/compute_centroids/pre/sources.json  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_centroids/violations.test.ts:98
docs/reports/golden/compute_centroids/pre/standalone-repeat.json  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_centroids/violations.test.ts:98
docs/reports/golden/compute_centroids/pre/standalone.json  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_centroids/violations.test.ts:98
docs/reports/golden/compute_centroids/recapture.json  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_centroids/violations.test.ts:98
docs/reports/golden/enrich_parcels/cohort.json  scripts/seeds/logic_variables.json  read at src/tests/steps/enrich_parcels/violations.test.ts:92
docs/reports/golden/enrich_parcels/explained-diffs.json  scripts/seeds/logic_variables.json  read at src/tests/steps/enrich_parcels/violations.test.ts:92
docs/reports/golden/enrich_parcels/g1-comparator-report.md  scripts/seeds/logic_variables.json  read at src/tests/steps/enrich_parcels/violations.test.ts:92
docs/reports/golden/enrich_parcels/g2-comparator-report.md  scripts/seeds/logic_variables.json  read at src/tests/steps/enrich_parcels/violations.test.ts:92
docs/reports/golden/enrich_parcels/h6-sixplex-recapture.md  scripts/seeds/logic_variables.json  read at src/tests/steps/enrich_parcels/violations.test.ts:92
docs/reports/golden/enrich_parcels/major-street-recapture.md  scripts/seeds/logic_variables.json  read at src/tests/steps/enrich_parcels/violations.test.ts:92
docs/reports/golden/enrich_parcels/measured.json  scripts/seeds/logic_variables.json  read at src/tests/steps/enrich_parcels/violations.test.ts:92
docs/reports/golden/enrich_parcels/p6-comparator-report.md  scripts/seeds/logic_variables.json  read at src/tests/steps/enrich_parcels/violations.test.ts:92
docs/reports/golden/enrich_parcels/phase010-enrich-hooks-recapture.md  scripts/seeds/logic_variables.json  read at src/tests/steps/enrich_parcels/violations.test.ts:92
docs/reports/golden/enrich_parcels/phase010b-post-phase-seam-recapture.md  scripts/seeds/logic_variables.json  read at src/tests/steps/enrich_parcels/violations.test.ts:92
docs/reports/golden/enrich_parcels/post/none_incremental.json  scripts/seeds/logic_variables.json  read at src/tests/steps/enrich_parcels/violations.test.ts:92
docs/reports/golden/enrich_parcels/post/sources_run1.json  scripts/seeds/logic_variables.json  read at src/tests/steps/enrich_parcels/violations.test.ts:92
docs/reports/golden/enrich_parcels/pre/sources_run1.json  scripts/seeds/logic_variables.json  read at src/tests/steps/enrich_parcels/violations.test.ts:92
docs/reports/golden/enrich_parcels/pre/sources_run2.json  scripts/seeds/logic_variables.json  read at src/tests/steps/enrich_parcels/violations.test.ts:92
docs/reports/golden/enrich_parcels/pre/standalone.json  scripts/seeds/logic_variables.json  read at src/tests/steps/enrich_parcels/violations.test.ts:92
docs/reports/golden/enrich_parcels/recapture.json  scripts/seeds/logic_variables.json  read at src/tests/steps/enrich_parcels/violations.test.ts:92
docs/reports/golden/enrich_parcels/wf3-counter-sources-recapture.md  scripts/seeds/logic_variables.json  read at src/tests/steps/enrich_parcels/violations.test.ts:92
docs/reports/golden/enrich_parcels/wf3-phase-deadline-recapture.md  scripts/seeds/logic_variables.json  read at src/tests/steps/enrich_parcels/violations.test.ts:92
docs/reports/golden/link_massing/before-image/2026-08-29T00-49-52.392Z-parcel_buildings.jsonl  scripts/seeds/logic_variables.json  read at src/tests/steps/link_massing/violations.test.ts:91
docs/reports/golden/link_massing/before-image/2026-08-30T12-41-05.656Z-parcel_buildings.jsonl  scripts/seeds/logic_variables.json  read at src/tests/steps/link_massing/violations.test.ts:91
docs/reports/golden/link_massing/before-image/2026-09-03T22-21-20.851Z-parcel_buildings.jsonl  scripts/seeds/logic_variables.json  read at src/tests/steps/link_massing/violations.test.ts:91
docs/reports/golden/link_massing/before-image/2026-10-09T20-18-32.254Z-parcel_buildings.jsonl  scripts/seeds/logic_variables.json  read at src/tests/steps/link_massing/violations.test.ts:91
docs/reports/golden/link_massing/cohort.json  scripts/seeds/logic_variables.json  read at src/tests/steps/link_massing/violations.test.ts:91
docs/reports/golden/link_massing/explained-diffs.json  scripts/seeds/logic_variables.json  read at src/tests/steps/link_massing/violations.test.ts:91
docs/reports/golden/link_massing/healing/recipe.json  scripts/seeds/logic_variables.json  read at src/tests/steps/link_massing/violations.test.ts:91
docs/reports/golden/link_massing/measured.json  scripts/seeds/logic_variables.json  read at src/tests/steps/link_massing/violations.test.ts:91
docs/reports/golden/link_massing/post/cohort-heal.json  scripts/seeds/logic_variables.json  read at src/tests/steps/link_massing/violations.test.ts:91
docs/reports/golden/link_massing/post/cohort-heal.json  scripts/steps/_schema/src-sql-ledger.json  read at src/tests/gate-consumer-registry.infra.test.ts:223
docs/reports/golden/link_massing/post/sources-full-forced-1.json  scripts/seeds/logic_variables.json  read at src/tests/steps/link_massing/violations.test.ts:91
docs/reports/golden/link_massing/post/sources-full-forced-1.json  scripts/steps/_schema/src-sql-ledger.json  read at src/tests/gate-consumer-registry.infra.test.ts:223
docs/reports/golden/link_massing/post/sources-full.json  scripts/seeds/logic_variables.json  read at src/tests/steps/link_massing/violations.test.ts:91
docs/reports/golden/link_massing/post/sources-full.json  scripts/steps/_schema/src-sql-ledger.json  read at src/tests/gate-consumer-registry.infra.test.ts:223
docs/reports/golden/link_massing/post/standalone.json  scripts/seeds/logic_variables.json  read at src/tests/steps/link_massing/violations.test.ts:91
docs/reports/golden/link_massing/post/standalone.json  scripts/steps/_schema/src-sql-ledger.json  read at src/tests/gate-consumer-registry.infra.test.ts:223
docs/reports/golden/link_massing/pre/sources-full-forced-1.json  scripts/seeds/logic_variables.json  read at src/tests/steps/link_massing/violations.test.ts:91
docs/reports/golden/link_massing/pre/sources-full-forced-2.json  scripts/seeds/logic_variables.json  read at src/tests/steps/link_massing/violations.test.ts:91
docs/reports/golden/link_massing/pre/sources-full.json  scripts/seeds/logic_variables.json  read at src/tests/steps/link_massing/violations.test.ts:91
docs/reports/golden/link_massing/pre/standalone.json  scripts/seeds/logic_variables.json  read at src/tests/steps/link_massing/violations.test.ts:91
docs/reports/golden/link_massing/recapture.json  scripts/seeds/logic_variables.json  read at src/tests/steps/link_massing/violations.test.ts:91
docs/reports/golden/link_parcel_addresses/explained-diffs.json  scripts/seeds/logic_variables.json  read at src/tests/steps/link_parcel_addresses/violations.test.ts:91
docs/reports/golden/link_parcel_addresses/measured-validate.json  scripts/seeds/logic_variables.json  read at src/tests/steps/link_parcel_addresses/violations.test.ts:91
docs/reports/golden/link_parcel_addresses/measured.json  scripts/seeds/logic_variables.json  read at src/tests/steps/link_parcel_addresses/violations.test.ts:91
docs/reports/golden/link_parcel_addresses/post-8a/sources.json  scripts/seeds/logic_variables.json  read at src/tests/steps/link_parcel_addresses/violations.test.ts:91
docs/reports/golden/link_parcel_addresses/post-8a/standalone-forced.json  scripts/seeds/logic_variables.json  read at src/tests/steps/link_parcel_addresses/violations.test.ts:91
docs/reports/golden/link_parcel_addresses/post-8a/standalone.json  scripts/seeds/logic_variables.json  read at src/tests/steps/link_parcel_addresses/violations.test.ts:91
docs/reports/golden/link_parcel_addresses/post-8b/sources.json  scripts/seeds/logic_variables.json  read at src/tests/steps/link_parcel_addresses/violations.test.ts:91
docs/reports/golden/link_parcel_addresses/post-8b/standalone-forced.json  scripts/seeds/logic_variables.json  read at src/tests/steps/link_parcel_addresses/violations.test.ts:91
docs/reports/golden/link_parcel_addresses/post-8b/standalone.json  scripts/seeds/logic_variables.json  read at src/tests/steps/link_parcel_addresses/violations.test.ts:91
docs/reports/golden/link_parcel_addresses/post/sources.json  scripts/seeds/logic_variables.json  read at src/tests/steps/link_parcel_addresses/violations.test.ts:91
docs/reports/golden/link_parcel_addresses/post/standalone-forced.json  scripts/seeds/logic_variables.json  read at src/tests/steps/link_parcel_addresses/violations.test.ts:91
docs/reports/golden/link_parcel_addresses/post/standalone.json  scripts/seeds/logic_variables.json  read at src/tests/steps/link_parcel_addresses/violations.test.ts:91
docs/reports/golden/link_parcel_addresses/pre/sources.json  scripts/seeds/logic_variables.json  read at src/tests/steps/link_parcel_addresses/violations.test.ts:91
docs/reports/golden/link_parcel_addresses/pre/standalone-forced-1.json  scripts/seeds/logic_variables.json  read at src/tests/steps/link_parcel_addresses/violations.test.ts:91
docs/reports/golden/link_parcel_addresses/pre/standalone-forced-2.json  scripts/seeds/logic_variables.json  read at src/tests/steps/link_parcel_addresses/violations.test.ts:91
docs/reports/golden/link_parcel_addresses/pre/standalone-repeat.json  scripts/seeds/logic_variables.json  read at src/tests/steps/link_parcel_addresses/violations.test.ts:91
docs/reports/golden/link_parcel_addresses/pre/standalone.json  scripts/seeds/logic_variables.json  read at src/tests/steps/link_parcel_addresses/violations.test.ts:91
docs/reports/golden/link_parcel_addresses/recapture.json  scripts/seeds/logic_variables.json  read at src/tests/steps/link_parcel_addresses/violations.test.ts:91
docs/reports/golden/link_wsib/before-image/2026-08-29T01-39-17.754Z-wsib_registry.jsonl  scripts/seeds/logic_variables.json  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/before-image/2026-08-29T01-47-22.902Z-wsib_registry.jsonl  scripts/seeds/logic_variables.json  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/before-image/2026-08-29T02-00-45.432Z-wsib_registry.jsonl  scripts/seeds/logic_variables.json  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/before-image/2026-08-29T02-43-17.195Z-wsib_registry.jsonl  scripts/seeds/logic_variables.json  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/before-image/2026-08-29T02-50-29.417Z-wsib_registry.jsonl  scripts/seeds/logic_variables.json  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/before-image/2026-08-29T09-52-52.196Z-wsib_registry.jsonl  scripts/seeds/logic_variables.json  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/before-image/2026-08-29T10-01-24.466Z-wsib_registry.jsonl  scripts/seeds/logic_variables.json  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/before-image/2026-08-30T13-32-29.884Z-wsib_registry.jsonl  scripts/seeds/logic_variables.json  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/cohort.json  scripts/seeds/logic_variables.json  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/explained-diffs.json  scripts/seeds/logic_variables.json  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/measured.json  scripts/seeds/logic_variables.json  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/post-7b/permits.json  scripts/seeds/logic_variables.json  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/post-7b/sources.json  scripts/seeds/logic_variables.json  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/post-7b/standalone.json  scripts/seeds/logic_variables.json  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/post-8-forced/run-2.log  scripts/seeds/logic_variables.json  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/post-8-forced/run.log  scripts/seeds/logic_variables.json  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/post-8-forced/sources-full-forced-1.json  scripts/seeds/logic_variables.json  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/post-8-forced/sources-full-forced-2.json  scripts/seeds/logic_variables.json  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/post-8a/permits.json  scripts/seeds/logic_variables.json  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/post-8a/sources.json  scripts/seeds/logic_variables.json  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/post-8a/standalone.json  scripts/seeds/logic_variables.json  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/post-8b/permits.json  scripts/seeds/logic_variables.json  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/post-8b/sources.json  scripts/seeds/logic_variables.json  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/post-8b/standalone.json  scripts/seeds/logic_variables.json  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/post-8c/permits.json  scripts/seeds/logic_variables.json  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/post-8c/sources.json  scripts/seeds/logic_variables.json  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/post-8c/standalone.json  scripts/seeds/logic_variables.json  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/post-wf3f-forced/run-1.log  scripts/seeds/logic_variables.json  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/post-wf3f-forced/run-2.log  scripts/seeds/logic_variables.json  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/post-wf3f-forced/sources-full-forced-1.json  scripts/seeds/logic_variables.json  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/post-wf3f-forced/sources-full-forced-2.json  scripts/seeds/logic_variables.json  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/post-wf3f-forced/sources-full-forced-3.json  scripts/seeds/logic_variables.json  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/post-wf3f/permits.json  scripts/seeds/logic_variables.json  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/post-wf3f/run-permits.log  scripts/seeds/logic_variables.json  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/post-wf3f/run-sources.log  scripts/seeds/logic_variables.json  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/post-wf3f/run-standalone.log  scripts/seeds/logic_variables.json  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/post-wf3f/sources.json  scripts/seeds/logic_variables.json  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/post-wf3f/standalone.json  scripts/seeds/logic_variables.json  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/post-wf3h-forced/sources-full-forced-1-stale-invariant.json  scripts/seeds/logic_variables.json  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/post-wf3h-forced/sources-full-forced-2.json  scripts/seeds/logic_variables.json  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/post-wf3h/permits.json  scripts/seeds/logic_variables.json  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/post-wf3h/run-permits.log  scripts/seeds/logic_variables.json  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/post-wf3h/run-sources.log  scripts/seeds/logic_variables.json  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/post-wf3h/run-standalone.log  scripts/seeds/logic_variables.json  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/post-wf3h/sources.json  scripts/seeds/logic_variables.json  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/post-wf3h/standalone.json  scripts/seeds/logic_variables.json  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/post-wf3i-forced/run-1.log  scripts/seeds/logic_variables.json  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/post-wf3i-forced/run-2.log  scripts/seeds/logic_variables.json  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/post-wf3i-forced/sources-full-forced-1.json  scripts/seeds/logic_variables.json  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/post-wf3i-forced/sources-full-forced-2.json  scripts/seeds/logic_variables.json  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/post/permits.json  scripts/seeds/logic_variables.json  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/post/sources-full-forced-4.json  scripts/seeds/logic_variables.json  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/post/sources-full-forced-5.json  scripts/seeds/logic_variables.json  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/post/sources.json  scripts/seeds/logic_variables.json  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/post/standalone.json  scripts/seeds/logic_variables.json  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/pre/permits.json  scripts/seeds/logic_variables.json  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/pre/sources.json  scripts/seeds/logic_variables.json  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/pre/standalone-repeat.json  scripts/seeds/logic_variables.json  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/pre/standalone.json  scripts/seeds/logic_variables.json  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/recapture.json  scripts/seeds/logic_variables.json  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/load_centreline/explained-diffs.json  scripts/seeds/logic_variables.json  read at src/tests/steps/load_centreline/violations.test.ts:62
docs/reports/golden/load_ravines/explained-diffs.json  scripts/seeds/logic_variables.json  read at src/tests/steps/load_ravines/violations.test.ts:84
docs/reports/golden/load_ravines/measured.json  scripts/seeds/logic_variables.json  read at src/tests/steps/load_ravines/violations.test.ts:84
docs/reports/golden/load_ravines/post/sources.forced.idempotent.json  scripts/seeds/logic_variables.json  read at src/tests/steps/load_ravines/violations.test.ts:84
docs/reports/golden/load_ravines/post/sources.forced.json  scripts/seeds/logic_variables.json  read at src/tests/steps/load_ravines/violations.test.ts:84
docs/reports/golden/load_ravines/post/sources.json  scripts/seeds/logic_variables.json  read at src/tests/steps/load_ravines/violations.test.ts:84
docs/reports/golden/load_ravines/post/standalone.forced.json  scripts/seeds/logic_variables.json  read at src/tests/steps/load_ravines/violations.test.ts:84
docs/reports/golden/load_ravines/post/standalone.json  scripts/seeds/logic_variables.json  read at src/tests/steps/load_ravines/violations.test.ts:84
docs/reports/golden/load_ravines/pre/sources.json  scripts/seeds/logic_variables.json  read at src/tests/steps/load_ravines/violations.test.ts:84
docs/reports/golden/load_ravines/pre/sources.old-2.json  scripts/seeds/logic_variables.json  read at src/tests/steps/load_ravines/violations.test.ts:84
docs/reports/golden/load_ravines/pre/standalone.json  scripts/seeds/logic_variables.json  read at src/tests/steps/load_ravines/violations.test.ts:84
docs/reports/golden/load_ravines/pre/standalone.old-2.json  scripts/seeds/logic_variables.json  read at src/tests/steps/load_ravines/violations.test.ts:84
docs/reports/golden/load_ravines/recapture.json  scripts/seeds/logic_variables.json  read at src/tests/steps/load_ravines/violations.test.ts:84
mobile/__tests__/fixtures/account.situations.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:590 (a reader of 7 Files paths)
mobile/__tests__/fixtures/lotMap.situations.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:181
mobile/__tests__/fixtures/parcelSearch.situations.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:165 (a reader of 7 Files paths)
mobile/__tests__/fixtures/parcelSearch.situations.json  scripts/surfaces/_schema/census/contracts.json  read at src/tests/surfaces/search-reports-left.logic.test.ts:107
mobile/__tests__/fixtures/surfaces/mobile_parcel_account.goldens.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_account.goldens.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_account.goldens.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:590 (a reader of 7 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_account.goldens.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:57
mobile/__tests__/fixtures/surfaces/mobile_parcel_disambiguation_map.goldens.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_disambiguation_map.goldens.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:158 (a reader of 7 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_disambiguation_map.goldens.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_disambiguation_map.goldens.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:57
mobile/__tests__/fixtures/surfaces/mobile_parcel_opening.goldens.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_opening.goldens.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_opening.goldens.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:57
mobile/__tests__/fixtures/surfaces/mobile_parcel_search.goldens.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_search.goldens.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:158 (a reader of 7 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_search.goldens.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:261 (a reader of 7 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_search.goldens.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_search.goldens.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:57
mobile/__tests__/fixtures/surfaces/mobile_parcel_semi_question.goldens.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_semi_question.goldens.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:158 (a reader of 7 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_semi_question.goldens.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_semi_question.goldens.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:57
mobile/__tests__/fixtures/surfaces/mobile_parcel_wall.goldens.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_wall.goldens.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:158 (a reader of 7 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_wall.goldens.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_wall.goldens.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:595 (a reader of 7 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_wall.goldens.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:57
mobile/__tests__/fixtures/surfaces/mobile_tracked_lots.goldens.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_tracked_lots.goldens.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_tracked_lots.goldens.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:57
mobile/__tests__/fixtures/wall.situations.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:595 (a reader of 7 Files paths)
scripts/steps/_schema/fixtures/compute/bad-compute-shape.js  scripts/seeds/logic_variables.json  read at src/tests/steps/assert_schema/violations.test.ts:911
scripts/steps/_schema/fixtures/shape/_compute-stub.js  scripts/seeds/logic_variables.json  read at src/tests/steps/assert_schema/violations.test.ts:57
scripts/steps/_schema/fixtures/shape/_compute-stub.js  scripts/seeds/logic_variables.json  read at src/tests/steps/link_massing/violations.test.ts:96
scripts/steps/_schema/fixtures/shape/_compute-stub.js  scripts/seeds/logic_variables.json  read at src/tests/steps/link_parcel_addresses/violations.test.ts:98
scripts/steps/_schema/fixtures/shape/_compute-stub.js  scripts/seeds/logic_variables.json  read at src/tests/steps/link_wsib/violations.test.ts:79
scripts/steps/_schema/fixtures/shape/_compute-stub.js  scripts/seeds/logic_variables.json  read at src/tests/steps/load_ravines/violations.test.ts:89
scripts/steps/_schema/fixtures/valid/assert_schema.descriptor.json  scripts/seeds/logic_variables.json  read at src/tests/step-library.logic.test.ts:71
src/tests/fixtures/csv-acquire/five-rows-bom.csv  scripts/seeds/logic_variables.json  read at src/tests/step-library.logic.test.ts:5134
src/tests/fixtures/csv-acquire/five-rows-bom.csv  scripts/seeds/logic_variables.json  read at src/tests/step-library.logic.test.ts:7068
src/tests/fixtures/csv-acquire/five-rows-one-badkey.csv  scripts/seeds/logic_variables.json  read at src/tests/step-library.logic.test.ts:5134
src/tests/fixtures/csv-acquire/five-rows-one-badkey.csv  scripts/seeds/logic_variables.json  read at src/tests/step-library.logic.test.ts:7068
src/tests/fixtures/csv-acquire/five-rows.csv  scripts/seeds/logic_variables.json  read at src/tests/step-library.logic.test.ts:5134
src/tests/fixtures/csv-acquire/five-rows.csv  scripts/seeds/logic_variables.json  read at src/tests/step-library.logic.test.ts:7068
src/tests/fixtures/layer3/golden-25/addon-key-v2.1-suite.json  scripts/seeds/logic_variables.json  read at src/tests/admin-report-preview-live.logic.test.ts:52
src/tests/fixtures/layer3/golden-25/addon-key-v2.1-suite.json  scripts/seeds/logic_variables.json  read at src/tests/bylaw-inc5-corner-floor.logic.test.ts:31
src/tests/fixtures/layer3/golden-25/addon-key-v2.1-suite.json  scripts/seeds/logic_variables.json  read at src/tests/bylaw-inc5-layer2.logic.test.ts:31
src/tests/fixtures/layer3/golden-25/addon-key-v2.1-suite.json  scripts/seeds/logic_variables.json  read at src/tests/bylaw-inc5-through-floor.logic.test.ts:33
src/tests/fixtures/layer3/golden-25/addon-key-v2.1-suite.json  scripts/seeds/logic_variables.json  read at src/tests/bylaw-mb27l2-mech-attic.logic.test.ts:45
src/tests/fixtures/layer3/golden-25/addon-key-v2.1-suite.json  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/disclosure-carriage.logic.test.ts:19
src/tests/fixtures/layer3/golden-25/addon-key-v2.1-suite.json  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/golden-25.logic.test.ts:33
src/tests/fixtures/layer3/golden-25/addon-key-v2.1-suite.json  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/golden25-harness.ts:15
src/tests/fixtures/layer3/golden-25/addon-key-v2.1-suite.json  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/increment2-worked-examples.logic.test.ts:47
src/tests/fixtures/layer3/golden-25/addon-key-v2.1-suite.json  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/increment3-worked-examples.logic.test.ts:40
src/tests/fixtures/layer3/golden-25/addon-key-v2.1-suite.json  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/increment5-split-d65.logic.test.ts:24
src/tests/fixtures/layer3/golden-25/addon-key-v2.1-suite.json  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/increment5-split-speed.logic.test.ts:28
src/tests/fixtures/layer3/golden-25/addon-key-v2.1-suite.json  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/increment5-split.logic.test.ts:20
src/tests/fixtures/layer3/golden-25/addon-key-v2.1-suite.json  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/increment5-suite-rows.logic.test.ts:28
src/tests/fixtures/layer3/golden-25/addon-key-v2.1-suite.json  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/increment5-through-lot.logic.test.ts:28
src/tests/fixtures/layer3/golden-25/addon-key-v2.1-suite.json  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/option-runs.logic.test.ts:36
src/tests/fixtures/layer3/golden-25/addon-key-v2.1-suite.json  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/runner-plan.logic.test.ts:24
src/tests/fixtures/layer3/golden-25/addon-key-v2.1-suite.json  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/runtime-loader.logic.test.ts:24
src/tests/fixtures/layer3/golden-25/expected.jsonl  scripts/seeds/logic_variables.json  read at src/tests/admin-report-preview-live.logic.test.ts:52
src/tests/fixtures/layer3/golden-25/expected.jsonl  scripts/seeds/logic_variables.json  read at src/tests/bylaw-inc5-corner-floor.logic.test.ts:31
src/tests/fixtures/layer3/golden-25/expected.jsonl  scripts/seeds/logic_variables.json  read at src/tests/bylaw-inc5-layer2.logic.test.ts:31
src/tests/fixtures/layer3/golden-25/expected.jsonl  scripts/seeds/logic_variables.json  read at src/tests/bylaw-inc5-through-floor.logic.test.ts:33
src/tests/fixtures/layer3/golden-25/expected.jsonl  scripts/seeds/logic_variables.json  read at src/tests/bylaw-mb27l2-mech-attic.logic.test.ts:45
src/tests/fixtures/layer3/golden-25/expected.jsonl  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/disclosure-carriage.logic.test.ts:19
src/tests/fixtures/layer3/golden-25/expected.jsonl  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/golden-25.logic.test.ts:33
src/tests/fixtures/layer3/golden-25/expected.jsonl  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/golden25-harness.ts:15
src/tests/fixtures/layer3/golden-25/expected.jsonl  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/increment2-worked-examples.logic.test.ts:47
src/tests/fixtures/layer3/golden-25/expected.jsonl  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/increment3-worked-examples.logic.test.ts:40
src/tests/fixtures/layer3/golden-25/expected.jsonl  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/increment6c-best-fit.logic.test.ts:356
src/tests/fixtures/layer3/golden-25/expected.jsonl  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/increment6c-owner-inputs.logic.test.ts:170
src/tests/fixtures/layer3/golden-25/expected.jsonl  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/option-runs.logic.test.ts:36
src/tests/fixtures/layer3/golden-25/expected.jsonl  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/runner-plan.logic.test.ts:24
src/tests/fixtures/layer3/golden-25/expected.jsonl  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/runtime-loader.logic.test.ts:24
src/tests/fixtures/layer3/golden-25/flag-corrections.json  scripts/seeds/logic_variables.json  read at src/tests/admin-report-preview-live.logic.test.ts:52
src/tests/fixtures/layer3/golden-25/flag-corrections.json  scripts/seeds/logic_variables.json  read at src/tests/bylaw-inc5-corner-floor.logic.test.ts:31
src/tests/fixtures/layer3/golden-25/flag-corrections.json  scripts/seeds/logic_variables.json  read at src/tests/bylaw-inc5-layer2.logic.test.ts:31
src/tests/fixtures/layer3/golden-25/flag-corrections.json  scripts/seeds/logic_variables.json  read at src/tests/bylaw-inc5-through-floor.logic.test.ts:33
src/tests/fixtures/layer3/golden-25/flag-corrections.json  scripts/seeds/logic_variables.json  read at src/tests/bylaw-mb27l2-mech-attic.logic.test.ts:45
src/tests/fixtures/layer3/golden-25/flag-corrections.json  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/disclosure-carriage.logic.test.ts:19
src/tests/fixtures/layer3/golden-25/flag-corrections.json  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/golden-25.logic.test.ts:33
src/tests/fixtures/layer3/golden-25/flag-corrections.json  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/golden25-harness.ts:15
src/tests/fixtures/layer3/golden-25/flag-corrections.json  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/increment2-worked-examples.logic.test.ts:47
src/tests/fixtures/layer3/golden-25/flag-corrections.json  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/increment3-worked-examples.logic.test.ts:40
src/tests/fixtures/layer3/golden-25/flag-corrections.json  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/option-runs.logic.test.ts:36
src/tests/fixtures/layer3/golden-25/flag-corrections.json  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/runner-plan.logic.test.ts:24
src/tests/fixtures/layer3/golden-25/flag-corrections.json  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/runtime-loader.logic.test.ts:24
src/tests/fixtures/layer3/golden-25/inputs.jsonl  scripts/seeds/logic_variables.json  read at src/tests/admin-report-preview-live.logic.test.ts:52
src/tests/fixtures/layer3/golden-25/inputs.jsonl  scripts/seeds/logic_variables.json  read at src/tests/bylaw-inc5-corner-floor.logic.test.ts:31
src/tests/fixtures/layer3/golden-25/inputs.jsonl  scripts/seeds/logic_variables.json  read at src/tests/bylaw-inc5-layer2.logic.test.ts:31
src/tests/fixtures/layer3/golden-25/inputs.jsonl  scripts/seeds/logic_variables.json  read at src/tests/bylaw-inc5-through-floor.logic.test.ts:33
src/tests/fixtures/layer3/golden-25/inputs.jsonl  scripts/seeds/logic_variables.json  read at src/tests/bylaw-mb27l2-mech-attic.logic.test.ts:45
src/tests/fixtures/layer3/golden-25/inputs.jsonl  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/disclosure-carriage.logic.test.ts:19
src/tests/fixtures/layer3/golden-25/inputs.jsonl  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/golden-25.logic.test.ts:33
src/tests/fixtures/layer3/golden-25/inputs.jsonl  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/golden25-harness.ts:15
src/tests/fixtures/layer3/golden-25/inputs.jsonl  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/increment2-worked-examples.logic.test.ts:47
src/tests/fixtures/layer3/golden-25/inputs.jsonl  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/increment3-worked-examples.logic.test.ts:40
src/tests/fixtures/layer3/golden-25/inputs.jsonl  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/option-runs.logic.test.ts:36
src/tests/fixtures/layer3/golden-25/inputs.jsonl  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/runner-plan.logic.test.ts:24
src/tests/fixtures/layer3/golden-25/inputs.jsonl  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/runtime-loader.logic.test.ts:24
src/tests/fixtures/layer3/golden-25/manifest.json  scripts/seeds/logic_variables.json  read at src/tests/admin-report-preview-live.logic.test.ts:52
src/tests/fixtures/layer3/golden-25/manifest.json  scripts/seeds/logic_variables.json  read at src/tests/bylaw-inc5-corner-floor.logic.test.ts:31
src/tests/fixtures/layer3/golden-25/manifest.json  scripts/seeds/logic_variables.json  read at src/tests/bylaw-inc5-layer2.logic.test.ts:31
src/tests/fixtures/layer3/golden-25/manifest.json  scripts/seeds/logic_variables.json  read at src/tests/bylaw-inc5-through-floor.logic.test.ts:33
src/tests/fixtures/layer3/golden-25/manifest.json  scripts/seeds/logic_variables.json  read at src/tests/bylaw-mb27l2-mech-attic.logic.test.ts:45
src/tests/fixtures/layer3/golden-25/manifest.json  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/disclosure-carriage.logic.test.ts:19
src/tests/fixtures/layer3/golden-25/manifest.json  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/golden-25.logic.test.ts:33
src/tests/fixtures/layer3/golden-25/manifest.json  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/golden25-harness.ts:15
src/tests/fixtures/layer3/golden-25/manifest.json  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/increment2-worked-examples.logic.test.ts:47
src/tests/fixtures/layer3/golden-25/manifest.json  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/increment3-worked-examples.logic.test.ts:40
src/tests/fixtures/layer3/golden-25/manifest.json  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/option-runs.logic.test.ts:36
src/tests/fixtures/layer3/golden-25/manifest.json  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/runner-plan.logic.test.ts:24
src/tests/fixtures/layer3/golden-25/manifest.json  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/runtime-loader.logic.test.ts:24
src/tests/fixtures/layer3/golden-25/mcproof-e25.json  scripts/seeds/logic_variables.json  read at src/tests/admin-report-preview-live.logic.test.ts:52
src/tests/fixtures/layer3/golden-25/mcproof-e25.json  scripts/seeds/logic_variables.json  read at src/tests/bylaw-inc5-corner-floor.logic.test.ts:31
src/tests/fixtures/layer3/golden-25/mcproof-e25.json  scripts/seeds/logic_variables.json  read at src/tests/bylaw-inc5-layer2.logic.test.ts:31
src/tests/fixtures/layer3/golden-25/mcproof-e25.json  scripts/seeds/logic_variables.json  read at src/tests/bylaw-inc5-through-floor.logic.test.ts:33
src/tests/fixtures/layer3/golden-25/mcproof-e25.json  scripts/seeds/logic_variables.json  read at src/tests/bylaw-mb27l2-mech-attic.logic.test.ts:45
src/tests/fixtures/layer3/golden-25/mcproof-e25.json  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/disclosure-carriage.logic.test.ts:19
src/tests/fixtures/layer3/golden-25/mcproof-e25.json  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/golden-25.logic.test.ts:33
src/tests/fixtures/layer3/golden-25/mcproof-e25.json  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/golden25-harness.ts:15
src/tests/fixtures/layer3/golden-25/mcproof-e25.json  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/increment2-worked-examples.logic.test.ts:47
src/tests/fixtures/layer3/golden-25/mcproof-e25.json  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/increment3-worked-examples.logic.test.ts:40
src/tests/fixtures/layer3/golden-25/mcproof-e25.json  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/option-runs.logic.test.ts:36
src/tests/fixtures/layer3/golden-25/mcproof-e25.json  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/runner-plan.logic.test.ts:24
src/tests/fixtures/layer3/golden-25/mcproof-e25.json  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/runtime-loader.logic.test.ts:24
src/tests/fixtures/layer3/golden-25/mode-b-derivation.md  scripts/seeds/logic_variables.json  read at src/tests/admin-report-preview-live.logic.test.ts:52
src/tests/fixtures/layer3/golden-25/mode-b-derivation.md  scripts/seeds/logic_variables.json  read at src/tests/bylaw-inc5-corner-floor.logic.test.ts:31
src/tests/fixtures/layer3/golden-25/mode-b-derivation.md  scripts/seeds/logic_variables.json  read at src/tests/bylaw-inc5-layer2.logic.test.ts:31
src/tests/fixtures/layer3/golden-25/mode-b-derivation.md  scripts/seeds/logic_variables.json  read at src/tests/bylaw-inc5-through-floor.logic.test.ts:33
src/tests/fixtures/layer3/golden-25/mode-b-derivation.md  scripts/seeds/logic_variables.json  read at src/tests/bylaw-mb27l2-mech-attic.logic.test.ts:45
src/tests/fixtures/layer3/golden-25/mode-b-derivation.md  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/disclosure-carriage.logic.test.ts:19
src/tests/fixtures/layer3/golden-25/mode-b-derivation.md  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/golden-25.logic.test.ts:33
src/tests/fixtures/layer3/golden-25/mode-b-derivation.md  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/golden25-harness.ts:15
src/tests/fixtures/layer3/golden-25/mode-b-derivation.md  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/increment2-worked-examples.logic.test.ts:47
src/tests/fixtures/layer3/golden-25/mode-b-derivation.md  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/increment3-worked-examples.logic.test.ts:40
src/tests/fixtures/layer3/golden-25/mode-b-derivation.md  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/option-runs.logic.test.ts:36
src/tests/fixtures/layer3/golden-25/mode-b-derivation.md  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/runner-plan.logic.test.ts:24
src/tests/fixtures/layer3/golden-25/mode-b-derivation.md  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/runtime-loader.logic.test.ts:24
src/tests/fixtures/layer3/golden-25/parcels-rows.json  scripts/seeds/logic_variables.json  read at src/tests/admin-report-preview-live.logic.test.ts:52
src/tests/fixtures/layer3/golden-25/parcels-rows.json  scripts/seeds/logic_variables.json  read at src/tests/bylaw-inc5-corner-floor.logic.test.ts:31
src/tests/fixtures/layer3/golden-25/parcels-rows.json  scripts/seeds/logic_variables.json  read at src/tests/bylaw-inc5-layer2.logic.test.ts:31
src/tests/fixtures/layer3/golden-25/parcels-rows.json  scripts/seeds/logic_variables.json  read at src/tests/bylaw-inc5-through-floor.logic.test.ts:33
src/tests/fixtures/layer3/golden-25/parcels-rows.json  scripts/seeds/logic_variables.json  read at src/tests/bylaw-lq1-sideyard-shift-survivor.logic.test.ts:22
src/tests/fixtures/layer3/golden-25/parcels-rows.json  scripts/seeds/logic_variables.json  read at src/tests/bylaw-m435-blank-wall-emit.logic.test.ts:25
src/tests/fixtures/layer3/golden-25/parcels-rows.json  scripts/seeds/logic_variables.json  read at src/tests/bylaw-m435-blank-wall-reach.logic.test.ts:27
src/tests/fixtures/layer3/golden-25/parcels-rows.json  scripts/seeds/logic_variables.json  read at src/tests/bylaw-mb18l.logic.test.ts:90
src/tests/fixtures/layer3/golden-25/parcels-rows.json  scripts/seeds/logic_variables.json  read at src/tests/bylaw-mb18l.logic.test.ts:104
src/tests/fixtures/layer3/golden-25/parcels-rows.json  scripts/seeds/logic_variables.json  read at src/tests/bylaw-mb27l2-mech-attic.logic.test.ts:45
src/tests/fixtures/layer3/golden-25/parcels-rows.json  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/disclosure-carriage.logic.test.ts:19
src/tests/fixtures/layer3/golden-25/parcels-rows.json  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/golden-25.logic.test.ts:33
src/tests/fixtures/layer3/golden-25/parcels-rows.json  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/golden25-harness.ts:15
src/tests/fixtures/layer3/golden-25/parcels-rows.json  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/increment2-worked-examples.logic.test.ts:47
src/tests/fixtures/layer3/golden-25/parcels-rows.json  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/increment3-worked-examples.logic.test.ts:40
src/tests/fixtures/layer3/golden-25/parcels-rows.json  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/increment5-exception-source.logic.test.ts:43
src/tests/fixtures/layer3/golden-25/parcels-rows.json  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/increment5-fitted-suite.logic.test.ts:68
src/tests/fixtures/layer3/golden-25/parcels-rows.json  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/increment5-split-d65.logic.test.ts:35
src/tests/fixtures/layer3/golden-25/parcels-rows.json  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/increment5-split-speed.logic.test.ts:45
src/tests/fixtures/layer3/golden-25/parcels-rows.json  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/increment5-split.logic.test.ts:31
src/tests/fixtures/layer3/golden-25/parcels-rows.json  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/increment5-suite-rows.logic.test.ts:39
src/tests/fixtures/layer3/golden-25/parcels-rows.json  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/increment5-through-lot.logic.test.ts:41
src/tests/fixtures/layer3/golden-25/parcels-rows.json  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/increment5-two-structure.logic.test.ts:36
src/tests/fixtures/layer3/golden-25/parcels-rows.json  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/increment5-work-guard.logic.test.ts:93
src/tests/fixtures/layer3/golden-25/parcels-rows.json  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/option-runs.logic.test.ts:36
src/tests/fixtures/layer3/golden-25/parcels-rows.json  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/runner-plan.logic.test.ts:24
src/tests/fixtures/layer3/golden-25/parcels-rows.json  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/runtime-loader.logic.test.ts:24
src/tests/fixtures/layer3/golden-25/parcels-rows.json  scripts/seeds/logic_variables.json  read at src/tests/steps/resolve_bylaws/d5-houseplex-option-slots.logic.test.ts:25
src/tests/fixtures/layer3/golden-25/refusals.json  scripts/seeds/logic_variables.json  read at src/tests/admin-report-preview-live.logic.test.ts:52
src/tests/fixtures/layer3/golden-25/refusals.json  scripts/seeds/logic_variables.json  read at src/tests/bylaw-inc5-corner-floor.logic.test.ts:31
src/tests/fixtures/layer3/golden-25/refusals.json  scripts/seeds/logic_variables.json  read at src/tests/bylaw-inc5-layer2.logic.test.ts:31
src/tests/fixtures/layer3/golden-25/refusals.json  scripts/seeds/logic_variables.json  read at src/tests/bylaw-inc5-through-floor.logic.test.ts:33
src/tests/fixtures/layer3/golden-25/refusals.json  scripts/seeds/logic_variables.json  read at src/tests/bylaw-mb27l2-mech-attic.logic.test.ts:45
src/tests/fixtures/layer3/golden-25/refusals.json  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/disclosure-carriage.logic.test.ts:19
src/tests/fixtures/layer3/golden-25/refusals.json  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/golden-25.logic.test.ts:33
src/tests/fixtures/layer3/golden-25/refusals.json  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/golden25-harness.ts:15
src/tests/fixtures/layer3/golden-25/refusals.json  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/increment2-worked-examples.logic.test.ts:47
src/tests/fixtures/layer3/golden-25/refusals.json  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/increment3-worked-examples.logic.test.ts:40
src/tests/fixtures/layer3/golden-25/refusals.json  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/option-runs.logic.test.ts:36
src/tests/fixtures/layer3/golden-25/refusals.json  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/runner-plan.logic.test.ts:24
src/tests/fixtures/layer3/golden-25/refusals.json  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/runtime-loader.logic.test.ts:24
src/tests/fixtures/layer3/golden-25/source-inputs.jsonl  scripts/seeds/logic_variables.json  read at src/tests/admin-report-preview-live.logic.test.ts:52
src/tests/fixtures/layer3/golden-25/source-inputs.jsonl  scripts/seeds/logic_variables.json  read at src/tests/bylaw-inc5-corner-floor.logic.test.ts:31
src/tests/fixtures/layer3/golden-25/source-inputs.jsonl  scripts/seeds/logic_variables.json  read at src/tests/bylaw-inc5-layer2.logic.test.ts:31
src/tests/fixtures/layer3/golden-25/source-inputs.jsonl  scripts/seeds/logic_variables.json  read at src/tests/bylaw-inc5-through-floor.logic.test.ts:33
src/tests/fixtures/layer3/golden-25/source-inputs.jsonl  scripts/seeds/logic_variables.json  read at src/tests/bylaw-mb27l2-mech-attic.logic.test.ts:45
src/tests/fixtures/layer3/golden-25/source-inputs.jsonl  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/disclosure-carriage.logic.test.ts:19
src/tests/fixtures/layer3/golden-25/source-inputs.jsonl  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/golden-25.logic.test.ts:33
src/tests/fixtures/layer3/golden-25/source-inputs.jsonl  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/golden25-harness.ts:15
src/tests/fixtures/layer3/golden-25/source-inputs.jsonl  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/increment2-worked-examples.logic.test.ts:47
src/tests/fixtures/layer3/golden-25/source-inputs.jsonl  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/increment3-worked-examples.logic.test.ts:40
src/tests/fixtures/layer3/golden-25/source-inputs.jsonl  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/option-runs.logic.test.ts:36
src/tests/fixtures/layer3/golden-25/source-inputs.jsonl  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/runner-plan.logic.test.ts:24
src/tests/fixtures/layer3/golden-25/source-inputs.jsonl  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/runtime-loader.logic.test.ts:24
src/tests/fixtures/layer3/increment-2/examples.json  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/increment2-worked-examples.logic.test.ts:21
src/tests/fixtures/layer3/increment-3/examples.json  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/increment3-worked-examples.logic.test.ts:17
src/tests/fixtures/layer3/increment-5/fitted-suite.json  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/increment5-fitted-suite.logic.test.ts:13
src/tests/fixtures/layer3/increment-5/split-six-parent.json  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/increment5-fitted-suite.logic.test.ts:14
src/tests/fixtures/layer3/increment-6/examples.json  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/increment6-owner-input.logic.test.ts:26
src/tests/fixtures/layer3/increment-6/examples.json  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/increment6-relief-frontage.logic.test.ts:14
src/tests/fixtures/layer3/increment-6/examples.json  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/increment6-relief-precondition.logic.test.ts:14
src/tests/fixtures/layer3/increment-6/examples.json  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/increment6-renovation-examples.logic.test.ts:19
src/tests/fixtures/layer3/increment-6/examples.json  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/increment6c-best-fit.logic.test.ts:22
src/tests/fixtures/layer3/increment-6/examples.json  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/increment6c-owner-inputs.logic.test.ts:23
src/tests/fixtures/layer3/ring-oracle/facts-264.jsonl  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_maxbld_scenarios/ring-audit.logic.test.ts:18
src/tests/fixtures/mcbylaws-gate/gate-driver.mjs  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/mcbylaws-frontend.logic.test.ts:327 (a reader of 3 Files paths)
src/tests/fixtures/mcbylaws-gate/gate-driver.mjs  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/mcbylaws-id-ledger.logic.test.ts:135
src/tests/fixtures/mcbylaws-gate/gate-driver.mjs  docs/specs/02-web-admin/135_mcfrontend_decisions_register.md  read at src/tests/mcbylaws-gate.logic.test.ts:22 (a reader of 2 Files paths)
src/tests/fixtures/parcel-cost-lines.seed.json  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_parcel_cost_estimates/violations.test.ts:43
src/tests/fixtures/parcel-cost-lines.seed.json  scripts/seeds/logic_variables.json  read at src/tests/steps/compute_parcel_cost_estimates/violations.test.ts:363
src/tests/fixtures/report-page/entered_used.admin.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/report-page/entered_used.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/report-page/entered_used.pdf.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/report-page/entered_used.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/report-page/entered.admin.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/report-page/entered.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/report-page/entered.pdf.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/report-page/entered.pdf.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:158 (a reader of 7 Files paths)
src/tests/fixtures/report-page/entered.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/report-page/entered.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:158 (a reader of 7 Files paths)
src/tests/fixtures/report-page/entry_off.admin.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/report-page/entry_off.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/report-page/entry_off.pdf.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/report-page/entry_off.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/report-page/gallery.admin.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/report-page/gallery.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/report-page/gallery.pdf.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/report-page/gallery.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/report-page/gallery.web.json  scripts/generate-logic-variable-groups.mjs  read at src/tests/hooks-composition.infra.test.ts:715 (a reader of 2 Files paths)
src/tests/fixtures/report-page/lot_view_drawn.admin.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/report-page/lot_view_drawn.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/report-page/lot_view_drawn.pdf.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/report-page/lot_view_drawn.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/report-page/lot_view_edges.admin.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/report-page/lot_view_edges.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/report-page/lot_view_edges.pdf.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/report-page/lot_view_edges.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/report-page/lot_view_shape.admin.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/report-page/lot_view_shape.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/report-page/lot_view_shape.pdf.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/report-page/lot_view_shape.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/report-page/lot_view_unevaluated.admin.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/report-page/lot_view_unevaluated.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/report-page/lot_view_unevaluated.pdf.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/report-page/lot_view_unevaluated.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/report-page/props/checking.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/report-page/props/checking.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/checking.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists.logic.test.ts:1463 (a reader of 4 Files paths)
src/tests/fixtures/report-page/props/error_lines.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/report-page/props/error_lines.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/error_lines.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists.logic.test.ts:1463 (a reader of 4 Files paths)
src/tests/fixtures/report-page/props/error.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/report-page/props/error.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/error.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:158 (a reader of 7 Files paths)
src/tests/fixtures/report-page/props/error.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists.logic.test.ts:1463 (a reader of 4 Files paths)
src/tests/fixtures/report-page/props/holding.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/report-page/props/holding.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/holding.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists.logic.test.ts:1463 (a reader of 4 Files paths)
src/tests/fixtures/report-page/props/loading.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/report-page/props/loading.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/loading.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists.logic.test.ts:1463 (a reader of 4 Files paths)
src/tests/fixtures/report-page/props/miss_lines.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/report-page/props/miss_lines.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/miss_lines.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists.logic.test.ts:1463 (a reader of 4 Files paths)
src/tests/fixtures/report-page/props/miss.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/report-page/props/miss.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/miss.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists.logic.test.ts:1463 (a reader of 4 Files paths)
src/tests/fixtures/report-page/props/page_all_null.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/report-page/props/page_all_null.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/page_all_null.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists.logic.test.ts:1463 (a reader of 4 Files paths)
src/tests/fixtures/report-page/props/page_gallery.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/report-page/props/page_gallery.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/page_gallery.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists.logic.test.ts:1463 (a reader of 4 Files paths)
src/tests/fixtures/report-page/props/page_no_ad.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/report-page/props/page_no_ad.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/page_no_ad.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists.logic.test.ts:1463 (a reader of 4 Files paths)
src/tests/fixtures/report-page/props/page_not_evaluated.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/report-page/props/page_not_evaluated.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/page_not_evaluated.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists.logic.test.ts:1463 (a reader of 4 Files paths)
src/tests/fixtures/report-page/props/page_option_hidden.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/report-page/props/page_option_hidden.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/page_option_hidden.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists.logic.test.ts:1463 (a reader of 4 Files paths)
src/tests/fixtures/report-page/props/page_renovation.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/report-page/props/page_renovation.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/page_renovation.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists.logic.test.ts:1463 (a reader of 4 Files paths)
src/tests/fixtures/report-page/props/page_v21.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/report-page/props/page_v21.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/page_v21.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists.logic.test.ts:1463 (a reader of 4 Files paths)
src/tests/fixtures/report-page/props/ready.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/report-page/props/ready.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/check-lane-close.logic.test.ts:2641 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/ready.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/ready.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists.logic.test.ts:1463 (a reader of 4 Files paths)
src/tests/fixtures/report-page/renovation.admin.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/report-page/renovation.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/report-page/renovation.pdf.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/report-page/renovation.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/report-page/v21.admin.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/report-page/v21.admin.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:158 (a reader of 7 Files paths)
src/tests/fixtures/report-page/v21.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/report-page/v21.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:158 (a reader of 7 Files paths)
src/tests/fixtures/report-page/v21.pdf.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/report-page/v21.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/surfaces/admin_advertiser_entry/error.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/admin_advertiser_entry/error.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/error.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/error.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/error.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/error.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/error.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_advertiser_entry/hit.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/admin_advertiser_entry/hit.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/hit.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/hit.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/hit.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/hit.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/hit.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_advertiser_entry/loading.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/admin_advertiser_entry/loading.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/loading.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/loading.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/loading.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/loading.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/loading.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_advertiser_entry/offline.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/admin_advertiser_entry/offline.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/offline.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/offline.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/offline.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/offline.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/offline.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/offline.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/offline.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/offline.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_advertiser_entry/static.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/admin_advertiser_entry/static.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/static.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/static.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/static.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/static.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/static.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_advertiser_entry/unauthorized.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/admin_advertiser_entry/unauthorized.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/unauthorized.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/unauthorized.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/unauthorized.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/unauthorized.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/unauthorized.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_lot_size_revert/error.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/admin_lot_size_revert/error.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/error.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/error.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/error.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/error.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/error.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_lot_size_revert/hit.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/admin_lot_size_revert/hit.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/hit.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/hit.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/hit.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/hit.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/hit.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_lot_size_revert/loading.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/admin_lot_size_revert/loading.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/loading.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/loading.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/loading.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/loading.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/loading.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_lot_size_revert/offline.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/admin_lot_size_revert/offline.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/offline.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/offline.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/offline.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/offline.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/offline.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/offline.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/offline.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/offline.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_lot_size_revert/static.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/admin_lot_size_revert/static.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/static.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/static.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/static.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/static.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/static.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_lot_size_revert/unauthorized.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/admin_lot_size_revert/unauthorized.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/unauthorized.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/unauthorized.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/unauthorized.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/unauthorized.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/unauthorized.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_media_delete/error.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/admin_media_delete/error.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/error.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/error.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/error.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/error.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/error.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_media_delete/hit.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/admin_media_delete/hit.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/hit.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/hit.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/hit.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/hit.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/hit.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_media_delete/loading.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/admin_media_delete/loading.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/loading.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/loading.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/loading.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/loading.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/loading.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_media_delete/static.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/admin_media_delete/static.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/static.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/static.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/static.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/static.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/static.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_media_upload/error.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/admin_media_upload/error.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/error.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/error.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/error.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/error.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/error.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_media_upload/hit.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/admin_media_upload/hit.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/hit.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/hit.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/hit.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/hit.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/hit.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_media_upload/loading.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/admin_media_upload/loading.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/loading.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/loading.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/loading.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/loading.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/loading.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_media_upload/offline.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/admin_media_upload/offline.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/offline.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/offline.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/offline.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/offline.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/offline.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/offline.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/offline.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/offline.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_media_upload/static.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/admin_media_upload/static.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/static.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/static.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/static.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/static.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/static.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_media_upload/unauthorized.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/admin_media_upload/unauthorized.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/unauthorized.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/unauthorized.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/unauthorized.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/unauthorized.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/unauthorized.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_media/degraded.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/admin_media/degraded.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media/degraded.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media/degraded.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media/degraded.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media/degraded.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media/degraded.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media/degraded.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media/degraded.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/admin_media/degraded.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_media/empty.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/admin_media/empty.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media/empty.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media/empty.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media/empty.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media/empty.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media/empty.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media/empty.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media/empty.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/admin_media/empty.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_media/error.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/admin_media/error.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media/error.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media/error.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media/error.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media/error.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/admin_media/error.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_media/hit.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/mcbylaws-frontend.logic.test.ts:462 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media/hit.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/admin_media/hit.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media/hit.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media/hit.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media/hit.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media/hit.web.json  docs/specs/02-web-admin/135_mcfrontend_decisions_register.md  read at src/tests/surfaces/contract-binding.logic.test.ts:60 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media/hit.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:158 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/admin_media/hit.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/admin_media/hit.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_media/offline.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/admin_media/offline.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media/offline.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media/offline.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media/offline.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media/offline.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media/offline.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media/offline.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media/offline.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/admin_media/offline.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_media/partial.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/admin_media/partial.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media/partial.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media/partial.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media/partial.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media/partial.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media/partial.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media/partial.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media/partial.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/admin_media/partial.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_media/unauthorized.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/admin_media/unauthorized.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media/unauthorized.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media/unauthorized.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media/unauthorized.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media/unauthorized.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/admin_media/unauthorized.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_offers/empty.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/admin_offers/empty.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_offers/empty.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_offers/empty.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_offers/empty.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_offers/empty.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_offers/empty.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_offers/empty.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_offers/empty.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/admin_offers/empty.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_offers/error.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/admin_offers/error.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_offers/error.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_offers/error.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_offers/error.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_offers/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_offers/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_offers/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_offers/error.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/admin_offers/error.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_offers/hit.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/admin_offers/hit.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_offers/hit.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_offers/hit.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_offers/hit.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_offers/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_offers/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_offers/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_offers/hit.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/admin_offers/hit.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_offers/offline.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/admin_offers/offline.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_offers/offline.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_offers/offline.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_offers/offline.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_offers/offline.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_offers/offline.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_offers/offline.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_offers/offline.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/admin_offers/offline.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_offers/unauthorized.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/admin_offers/unauthorized.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_offers/unauthorized.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_offers/unauthorized.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_offers/unauthorized.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_offers/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_offers/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_offers/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_offers/unauthorized.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/admin_offers/unauthorized.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_placements/error.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/admin_placements/error.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_placements/error.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_placements/error.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_placements/error.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_placements/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_placements/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_placements/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_placements/error.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/admin_placements/error.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_placements/hit.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/admin_placements/hit.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_placements/hit.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_placements/hit.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_placements/hit.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_placements/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_placements/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_placements/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_placements/hit.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/admin_placements/hit.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_placements/loading.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/admin_placements/loading.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_placements/loading.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_placements/loading.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_placements/loading.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_placements/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_placements/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_placements/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_placements/loading.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/admin_placements/loading.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_placements/offline.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/admin_placements/offline.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_placements/offline.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_placements/offline.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_placements/offline.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_placements/offline.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_placements/offline.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_placements/offline.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_placements/offline.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/admin_placements/offline.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_placements/static.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/admin_placements/static.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_placements/static.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_placements/static.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_placements/static.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_placements/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_placements/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_placements/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_placements/static.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/admin_placements/static.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_placements/unauthorized.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/admin_placements/unauthorized.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_placements/unauthorized.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_placements/unauthorized.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_placements/unauthorized.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_placements/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_placements/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_placements/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_placements/unauthorized.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/admin_placements/unauthorized.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_account/degraded.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_account/degraded.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/degraded.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/degraded.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/degraded.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/degraded.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/degraded.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/degraded.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/degraded.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/degraded.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:593 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/degraded.mobile.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_account/empty.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_account/empty.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/empty.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/empty.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/empty.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/empty.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/empty.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/empty.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/empty.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/empty.mobile.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_account/error.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_account/error.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/error.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/error.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/error.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/error.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/error.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/error.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/error.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/error.mobile.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_account/hit.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_account/hit.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/hit.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/hit.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/hit.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/hit.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/hit.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/hit.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/hit.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/hit.mobile.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_account/loading.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_account/loading.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/loading.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/loading.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/loading.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/loading.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/loading.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/loading.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/loading.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/loading.mobile.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_account/plan_only.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_account/plan_only.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/plan_only.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/plan_only.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/plan_only.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/plan_only.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/plan_only.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/plan_only.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/plan_only.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/plan_only.mobile.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_account/static.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_account/static.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/static.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/static.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/static.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/static.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/static.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/static.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/static.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/static.mobile.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/error.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/error.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/error.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/error.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/error.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/error.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/error.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/error.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/error.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/error.mobile.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/intersection.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/intersection.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/intersection.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/intersection.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/intersection.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/intersection.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/intersection.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/intersection.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/intersection.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/intersection.mobile.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/loading.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/loading.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/loading.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/loading.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/loading.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/loading.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/loading.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/loading.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/loading.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/loading.mobile.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_2.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_2.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_2.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_2.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_2.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_2.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_2.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_2.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_2.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_2.mobile.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_3plus.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_3plus.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_3plus.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_3plus.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_3plus.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_3plus.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_3plus.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_3plus.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_3plus.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_3plus.mobile.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/rate_limited.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/rate_limited.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/rate_limited.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/rate_limited.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/rate_limited.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/rate_limited.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/rate_limited.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/rate_limited.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/rate_limited.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/rate_limited.mobile.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/redirect.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/redirect.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/redirect.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/redirect.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/redirect.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/redirect.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/redirect.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/redirect.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/redirect.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/redirect.mobile.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/schema_drift.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/schema_drift.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/schema_drift.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/schema_drift.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/schema_drift.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/schema_drift.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/schema_drift.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/schema_drift.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/schema_drift.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/schema_drift.mobile.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/too_many_lots.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/too_many_lots.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/too_many_lots.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/too_many_lots.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/too_many_lots.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/too_many_lots.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/too_many_lots.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/too_many_lots.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/too_many_lots.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/too_many_lots.mobile.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unauthorized.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unauthorized.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unauthorized.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unauthorized.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unauthorized.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unauthorized.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unauthorized.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unauthorized.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unauthorized.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unauthorized.mobile.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unlinked.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unlinked.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unlinked.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unlinked.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unlinked.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unlinked.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unlinked.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unlinked.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unlinked.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unlinked.mobile.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_opening/empty.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_opening/empty.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/empty.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/empty.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/empty.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/empty.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/empty.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/empty.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/empty.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/empty.mobile.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_opening/error.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_opening/error.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/error.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/error.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/error.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/error.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/error.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/error.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/error.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/error.mobile.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_opening/loading.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_opening/loading.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/loading.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/loading.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/loading.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/loading.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/loading.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/loading.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/loading.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/loading.mobile.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_opening/miss.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_opening/miss.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/miss.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/miss.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/miss.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/miss.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/miss.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/miss.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/miss.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/miss.mobile.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_opening/offline.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_opening/offline.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/offline.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/offline.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/offline.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/offline.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/offline.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/offline.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/offline.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/offline.mobile.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_opening/unauthorized.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_opening/unauthorized.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/unauthorized.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/unauthorized.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/unauthorized.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/unauthorized.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/unauthorized.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/unauthorized.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/unauthorized.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/unauthorized.mobile.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.mobile.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.mobile.json  scripts/surfaces/_schema/census/contracts.json  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.mobile.json  scripts/surfaces/_schema/converted-surfaces.json  read at src/tests/surfaces/static-page.logic.test.ts:335
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.web.json  scripts/surfaces/_schema/census/contracts.json  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/empty.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_search/empty.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/empty.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/empty.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/empty.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/empty.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/empty.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/empty.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/empty.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/empty.mobile.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_search/empty.mobile.json  scripts/surfaces/_schema/census/contracts.json  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/empty.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_search/empty.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/empty.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/empty.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/empty.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/empty.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/empty.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/empty.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/empty.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/empty.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_search/empty.web.json  scripts/surfaces/_schema/census/contracts.json  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/error.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_search/error.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/error.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/error.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/error.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/error.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/error.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/error.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/error.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/error.mobile.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_search/error.mobile.json  scripts/surfaces/_schema/census/contracts.json  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/error.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_search/error.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/error.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/error.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/error.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/error.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/error.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_search/error.web.json  scripts/surfaces/_schema/census/contracts.json  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/loading.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_search/loading.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/loading.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/loading.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/loading.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/loading.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/loading.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/loading.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/loading.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/loading.mobile.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_search/loading.mobile.json  scripts/surfaces/_schema/census/contracts.json  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/loading.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_search/loading.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/loading.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/loading.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/loading.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/loading.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/loading.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_search/loading.web.json  scripts/surfaces/_schema/census/contracts.json  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/miss.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_search/miss.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/miss.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/miss.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/miss.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/miss.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/miss.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/miss.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/miss.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/miss.mobile.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_search/miss.mobile.json  scripts/surfaces/_schema/census/contracts.json  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/miss.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_search/miss.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/miss.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/miss.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/miss.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/miss.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/miss.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/miss.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/miss.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/miss.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_search/miss.web.json  scripts/surfaces/_schema/census/contracts.json  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.mobile.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.mobile.json  scripts/surfaces/_schema/census/contracts.json  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.web.json  scripts/surfaces/_schema/census/contracts.json  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.mobile.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.mobile.json  scripts/surfaces/_schema/census/contracts.json  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.web.json  scripts/surfaces/_schema/census/contracts.json  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.mobile.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.mobile.json  scripts/surfaces/_schema/census/contracts.json  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.web.json  scripts/surfaces/_schema/census/contracts.json  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.mobile.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.mobile.json  scripts/surfaces/_schema/census/contracts.json  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.web.json  scripts/surfaces/_schema/census/contracts.json  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/static.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_search/static.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/static.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/static.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/static.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/static.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/static.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/static.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/static.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/static.mobile.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_search/static.mobile.json  scripts/surfaces/_schema/census/contracts.json  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/static.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_search/static.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/static.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/static.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/static.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/static.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/static.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_search/static.web.json  scripts/surfaces/_schema/census/contracts.json  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.mobile.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.mobile.json  scripts/surfaces/_schema/census/contracts.json  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.web.json  scripts/surfaces/_schema/census/contracts.json  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.mobile.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.mobile.json  scripts/surfaces/_schema/census/contracts.json  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.web.json  scripts/surfaces/_schema/census/contracts.json  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_semi_question/answered.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_semi_question/answered.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/answered.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/answered.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/answered.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/answered.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/answered.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/answered.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/answered.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/answered.mobile.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_semi_question/ask.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_semi_question/ask.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/ask.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/ask.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/ask.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/ask.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/ask.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/ask.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/ask.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/ask.mobile.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_semi_question/error.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_semi_question/error.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/error.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/error.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/error.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/error.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/error.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/error.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/error.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/error.mobile.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_semi_question/loading.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_semi_question/loading.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/loading.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/loading.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/loading.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/loading.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/loading.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/loading.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/loading.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/loading.mobile.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_semi_question/rate_limited.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_semi_question/rate_limited.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/rate_limited.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/rate_limited.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/rate_limited.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/rate_limited.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/rate_limited.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/rate_limited.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/rate_limited.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/rate_limited.mobile.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_semi_question/redirect.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_semi_question/redirect.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/redirect.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/redirect.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/redirect.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/redirect.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/redirect.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/redirect.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/redirect.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/redirect.mobile.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_semi_question/schema_drift.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_semi_question/schema_drift.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/schema_drift.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/schema_drift.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/schema_drift.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/schema_drift.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/schema_drift.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/schema_drift.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/schema_drift.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/schema_drift.mobile.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_semi_question/unauthorized.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_semi_question/unauthorized.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/unauthorized.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/unauthorized.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/unauthorized.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/unauthorized.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/unauthorized.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/unauthorized.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/unauthorized.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/unauthorized.mobile.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_wall/error.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_wall/error.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/error.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/error.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/error.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/error.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/error.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/error.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/error.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/error.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:595 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/error.mobile.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_wall/rate_limited.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_wall/rate_limited.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/rate_limited.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/rate_limited.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/rate_limited.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/rate_limited.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/rate_limited.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/rate_limited.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/rate_limited.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/rate_limited.mobile.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_wall/unauthorized.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_wall/unauthorized.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/unauthorized.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/unauthorized.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/unauthorized.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/unauthorized.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/unauthorized.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/unauthorized.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/unauthorized.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/unauthorized.mobile.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_tracked_lots/edge_rows.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_tracked_lots/edge_rows.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/edge_rows.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/edge_rows.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/edge_rows.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/edge_rows.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/edge_rows.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/edge_rows.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/edge_rows.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/edge_rows.mobile.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_tracked_lots/empty.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_tracked_lots/empty.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/empty.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/empty.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/empty.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/empty.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/empty.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/empty.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/empty.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/empty.mobile.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_tracked_lots/error.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_tracked_lots/error.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/error.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/error.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/error.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/error.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/error.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/error.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/error.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/error.mobile.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_tracked_lots/loading.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_tracked_lots/loading.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/loading.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/loading.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/loading.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/loading.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/loading.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/loading.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/loading.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/loading.mobile.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_tracked_lots/lots.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_tracked_lots/lots.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/lots.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/lots.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/lots.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/lots.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/lots.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/lots.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/lots.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/lots.mobile.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_tracked_lots/manage.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_tracked_lots/manage.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/manage.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/manage.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/manage.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/manage.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/manage.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/manage.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/manage.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/manage.mobile.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_tracked_lots/offline.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_tracked_lots/offline.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/offline.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/offline.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/offline.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/offline.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/offline.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/offline.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/offline.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/offline.mobile.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_tracked_lots/remove_failed.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_tracked_lots/remove_failed.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/remove_failed.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/remove_failed.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/remove_failed.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/remove_failed.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/remove_failed.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/remove_failed.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/remove_failed.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/remove_failed.mobile.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report_lot_size_entry_area/error.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report_lot_size_entry_area/error.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/error.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/error.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/error.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/error.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/error.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report_lot_size_entry_area/hit.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report_lot_size_entry_area/hit.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/hit.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/hit.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/hit.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/hit.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/hit.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report_lot_size_entry_area/loading.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report_lot_size_entry_area/loading.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/loading.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/loading.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/loading.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/loading.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/loading.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report_lot_size_entry_area/offline.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report_lot_size_entry_area/offline.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/offline.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/offline.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/offline.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/offline.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/offline.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/offline.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/offline.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/offline.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report_lot_size_entry_area/static.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report_lot_size_entry_area/static.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/static.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/static.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/static.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/static.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/static.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report_lot_size_entry_area/unauthorized.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report_lot_size_entry_area/unauthorized.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/unauthorized.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/unauthorized.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/unauthorized.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/unauthorized.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/unauthorized.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report_lot_size_entry/error.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report_lot_size_entry/error.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/error.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/error.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/error.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/error.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/error.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report_lot_size_entry/hit.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report_lot_size_entry/hit.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/hit.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/hit.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/hit.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/hit.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/hit.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report_lot_size_entry/loading.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report_lot_size_entry/loading.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/loading.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/loading.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/loading.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/loading.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/loading.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report_lot_size_entry/offline.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report_lot_size_entry/offline.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/offline.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/offline.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/offline.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/offline.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/offline.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/offline.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/offline.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/offline.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report_lot_size_entry/static.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report_lot_size_entry/static.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/static.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/static.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/static.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/static.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/static.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report_lot_size_entry/unauthorized.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report_lot_size_entry/unauthorized.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/unauthorized.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/unauthorized.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/unauthorized.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/unauthorized.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/unauthorized.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/ad_slot_absent.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/ad_slot_absent.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/surfaces/report/ad_slot_absent.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/ad_slot_absent.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/ad_slot_present.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/ad_slot_present.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.admin.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/surfaces/report/ad_slot_present.admin.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.admin.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/ad_slot_present.admin.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/ad_slot_present.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/ad_slot_present.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/surfaces/report/ad_slot_present.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/ad_slot_present.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/at_least.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/at_least.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/at_least.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/at_least.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/at_least.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/at_least.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/at_least.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/at_least.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/at_least.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/at_least.admin.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/surfaces/report/at_least.admin.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/report/at_least.admin.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/at_least.admin.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/at_least.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/at_least.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/at_least.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/at_least.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/at_least.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/at_least.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/at_least.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/at_least.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/at_least.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/at_least.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/surfaces/report/at_least.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/report/at_least.mobile.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/at_least.mobile.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/at_least.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/at_least.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/at_least.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/at_least.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/at_least.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/at_least.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/at_least.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/at_least.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/at_least.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/at_least.pdf.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/surfaces/report/at_least.pdf.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/report/at_least.pdf.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/at_least.pdf.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/at_least.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/at_least.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/at_least.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/at_least.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/at_least.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/at_least.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/at_least.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/at_least.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/at_least.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/at_least.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/surfaces/report/at_least.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/report/at_least.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/at_least.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/error.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/error.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/error.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/error.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/error.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/error.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/error.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/error.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/error.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/error.admin.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/surfaces/report/error.admin.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/report/error.admin.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/error.admin.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/error.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/error.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/error.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/error.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/error.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/error.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/error.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/error.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/error.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/error.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/surfaces/report/error.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/report/error.mobile.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/error.mobile.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/error.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/error.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/error.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/error.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/error.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/error.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/error.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/error.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/error.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/error.pdf.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/surfaces/report/error.pdf.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/report/error.pdf.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/error.pdf.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/error.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/error.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/error.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/error.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/error.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/error.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/error.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/surfaces/report/error.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/report/error.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/error.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/images_empty.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/images_empty.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_empty.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_empty.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_empty.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_empty.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/images_empty.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_empty.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_empty.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_empty.admin.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/surfaces/report/images_empty.admin.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/report/images_empty.admin.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/images_empty.admin.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/images_empty.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/images_empty.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_empty.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_empty.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_empty.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_empty.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/images_empty.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_empty.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_empty.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_empty.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/surfaces/report/images_empty.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/report/images_empty.mobile.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/images_empty.mobile.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/images_empty.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/images_empty.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_empty.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_empty.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_empty.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_empty.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/images_empty.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_empty.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_empty.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_empty.pdf.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/surfaces/report/images_empty.pdf.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/report/images_empty.pdf.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/images_empty.pdf.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/images_empty.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/images_empty.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_empty.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_empty.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_empty.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_empty.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/images_empty.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_empty.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_empty.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_empty.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/surfaces/report/images_empty.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/report/images_empty.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/images_empty.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/images_present.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/images_present.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_present.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_present.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_present.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_present.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/images_present.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_present.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_present.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_present.admin.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/surfaces/report/images_present.admin.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/report/images_present.admin.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/images_present.admin.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/images_present.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/images_present.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_present.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_present.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_present.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_present.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/images_present.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_present.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_present.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_present.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/surfaces/report/images_present.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/report/images_present.mobile.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/images_present.mobile.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/images_present.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/images_present.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_present.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_present.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_present.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_present.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/images_present.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_present.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_present.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_present.pdf.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/surfaces/report/images_present.pdf.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/report/images_present.pdf.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/images_present.pdf.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/images_present.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/images_present.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_present.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_present.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_present.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_present.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/images_present.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_present.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_present.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_present.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/surfaces/report/images_present.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/report/images_present.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/images_present.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/loading_checked_gated.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/loading_checked_gated.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/surfaces/report/loading_checked_gated.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/loading_checked_gated.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/loading_checked.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/loading_checked.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.admin.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/surfaces/report/loading_checked.admin.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.admin.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/loading_checked.admin.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/loading_checked.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/loading_checked.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/surfaces/report/loading_checked.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.mobile.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/loading_checked.mobile.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/loading_checked.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/loading_checked.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.pdf.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/surfaces/report/loading_checked.pdf.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.pdf.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/loading_checked.pdf.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/loading_checked.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/loading_checked.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/surfaces/report/loading_checked.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/loading_checked.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/loading.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/loading.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/loading.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading.admin.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/surfaces/report/loading.admin.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/report/loading.admin.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/loading.admin.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/loading.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/loading.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/loading.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/surfaces/report/loading.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/report/loading.mobile.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/loading.mobile.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/loading.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/loading.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/loading.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading.pdf.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/surfaces/report/loading.pdf.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/report/loading.pdf.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/loading.pdf.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/loading.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/loading.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/surfaces/report/loading.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/report/loading.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/loading.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/miss.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/miss.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/miss.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/miss.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/miss.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/miss.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/miss.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/miss.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/miss.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/miss.admin.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/surfaces/report/miss.admin.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/report/miss.admin.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/miss.admin.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/miss.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/miss.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/miss.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/miss.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/miss.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/miss.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/miss.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/miss.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/miss.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/miss.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/surfaces/report/miss.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/report/miss.mobile.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/miss.mobile.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/miss.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/miss.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/miss.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/miss.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/miss.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/miss.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/miss.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/miss.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/miss.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/miss.pdf.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/surfaces/report/miss.pdf.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/report/miss.pdf.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/miss.pdf.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/miss.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/miss.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/miss.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/miss.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/miss.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/miss.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/miss.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/miss.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/miss.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/miss.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/surfaces/report/miss.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/report/miss.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/miss.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/not_buildable.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/not_buildable.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.admin.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/surfaces/report/not_buildable.admin.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.admin.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/not_buildable.admin.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/not_buildable.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/not_buildable.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/surfaces/report/not_buildable.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.mobile.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/not_buildable.mobile.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/not_buildable.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/not_buildable.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.pdf.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/surfaces/report/not_buildable.pdf.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.pdf.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/not_buildable.pdf.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/not_buildable.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/not_buildable.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/surfaces/report/not_buildable.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/not_buildable.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/not_evaluated.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/not_evaluated.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.admin.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/surfaces/report/not_evaluated.admin.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.admin.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/not_evaluated.admin.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/not_evaluated.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/not_evaluated.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/surfaces/report/not_evaluated.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.mobile.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/not_evaluated.mobile.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/not_evaluated.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/not_evaluated.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.pdf.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/surfaces/report/not_evaluated.pdf.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.pdf.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/not_evaluated.pdf.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/not_evaluated.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/not_evaluated.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/surfaces/report/not_evaluated.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/not_evaluated.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/not_modelled.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/not_modelled.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.admin.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/surfaces/report/not_modelled.admin.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.admin.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/not_modelled.admin.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/not_modelled.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/not_modelled.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/surfaces/report/not_modelled.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.mobile.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/not_modelled.mobile.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/not_modelled.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/not_modelled.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.pdf.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/surfaces/report/not_modelled.pdf.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.pdf.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/not_modelled.pdf.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/not_modelled.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/not_modelled.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/surfaces/report/not_modelled.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/not_modelled.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/not_permitted.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/not_permitted.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.admin.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/surfaces/report/not_permitted.admin.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.admin.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/not_permitted.admin.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/not_permitted.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/not_permitted.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/surfaces/report/not_permitted.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.mobile.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/not_permitted.mobile.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/not_permitted.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/not_permitted.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.pdf.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/surfaces/report/not_permitted.pdf.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.pdf.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/not_permitted.pdf.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/not_permitted.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/not_permitted.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/surfaces/report/not_permitted.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/not_permitted.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/permitted.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/permitted.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/permitted.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/permitted.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/permitted.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/permitted.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/permitted.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/permitted.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/permitted.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/permitted.admin.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/surfaces/report/permitted.admin.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/report/permitted.admin.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/permitted.admin.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/permitted.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/permitted.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/permitted.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/permitted.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/permitted.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/permitted.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/permitted.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/permitted.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/permitted.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/permitted.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/surfaces/report/permitted.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/report/permitted.mobile.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/permitted.mobile.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/permitted.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/permitted.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/permitted.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/permitted.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/permitted.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/permitted.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/permitted.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/permitted.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/permitted.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/permitted.pdf.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/surfaces/report/permitted.pdf.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/report/permitted.pdf.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/permitted.pdf.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/permitted.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/permitted.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/permitted.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/permitted.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/permitted.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/permitted.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/permitted.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/permitted.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/permitted.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/permitted.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/surfaces/report/permitted.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/report/permitted.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/permitted.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/states.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/states.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/states.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/states.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/states.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/states.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/states.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/states.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/states.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/states.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/surfaces/report/states.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:165 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/report/states.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/report/states.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/states.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/variant_flat.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/variant_flat.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.admin.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/surfaces/report/variant_flat.admin.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.admin.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/variant_flat.admin.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/variant_flat.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/variant_flat.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/surfaces/report/variant_flat.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.mobile.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/variant_flat.mobile.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/variant_flat.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/variant_flat.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.pdf.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/surfaces/report/variant_flat.pdf.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.pdf.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/variant_flat.pdf.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/variant_flat.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/variant_flat.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/surfaces/report/variant_flat.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/variant_flat.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/variant_pitched_a.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/variant_pitched_a.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/surfaces/report/variant_pitched_a.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/variant_pitched_a.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/variant_pitched_b.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/variant_pitched_b.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84
src/tests/fixtures/surfaces/report/variant_pitched_b.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/variant_pitched_b.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/web_account_delete/error.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/web_account_delete/error.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_account_delete/error.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_account_delete/error.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_account_delete/error.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_account_delete/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_account_delete/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_account_delete/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_account_delete/error.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/web_account_delete/error.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:592 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/web_account_delete/error.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/web_account_delete/static.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/web_account_delete/static.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_account_delete/static.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_account_delete/static.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_account_delete/static.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_account_delete/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_account_delete/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_account_delete/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_account_delete/static.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/web_account_delete/static.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/web_account_delete/unauthorized.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/web_account_delete/unauthorized.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_account_delete/unauthorized.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_account_delete/unauthorized.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_account_delete/unauthorized.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_account_delete/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_account_delete/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_account_delete/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_account_delete/unauthorized.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/web_account_delete/unauthorized.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/web_account/degraded.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/web_account/degraded.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_account/degraded.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_account/degraded.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_account/degraded.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_account/degraded.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_account/degraded.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_account/degraded.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_account/degraded.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/web_account/degraded.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:592 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/web_account/degraded.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/web_account/empty.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/web_account/empty.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_account/empty.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_account/empty.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_account/empty.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_account/empty.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_account/empty.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_account/empty.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_account/empty.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/web_account/empty.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/web_account/error.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/web_account/error.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_account/error.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_account/error.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_account/error.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_account/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_account/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_account/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_account/error.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/web_account/error.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/web_account/hit.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/web_account/hit.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_account/hit.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_account/hit.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_account/hit.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_account/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_account/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_account/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_account/hit.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/web_account/hit.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/web_account/miss.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/web_account/miss.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_account/miss.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_account/miss.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_account/miss.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_account/miss.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_account/miss.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_account/miss.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_account/miss.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/web_account/miss.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/web_account/partial.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/web_account/partial.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_account/partial.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_account/partial.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_account/partial.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_account/partial.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_account/partial.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_account/partial.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_account/partial.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/web_account/partial.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/web_account/unauthorized.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/web_account/unauthorized.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_account/unauthorized.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_account/unauthorized.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_account/unauthorized.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_account/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_account/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_account/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_account/unauthorized.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/web_account/unauthorized.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/web_checkout_cancel/static.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/web_checkout_cancel/static.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_checkout_cancel/static.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_checkout_cancel/static.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_checkout_cancel/static.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_checkout_cancel/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_checkout_cancel/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_checkout_cancel/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_checkout_cancel/static.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/web_checkout_cancel/static.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:592 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/web_checkout_cancel/static.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/web_checkout_success/hit.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/web_checkout_success/hit.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/hit.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/hit.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/hit.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/hit.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/hit.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:592 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/hit.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/web_checkout_success/loading.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/web_checkout_success/loading.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/loading.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/loading.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/loading.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/loading.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/loading.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/web_checkout_success/miss.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/web_checkout_success/miss.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/miss.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/miss.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/miss.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/miss.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/miss.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/miss.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/miss.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/miss.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/web_checkout_success/static.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/web_checkout_success/static.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/static.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/static.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/static.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/static.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/static.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/web_help/static.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/web_help/static.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_help/static.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_help/static.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_help/static.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_help/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_help/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_help/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_help/static.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/web_help/static.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/web_landing/degraded.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/web_landing/degraded.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_landing/degraded.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_landing/degraded.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_landing/degraded.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_landing/degraded.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_landing/degraded.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_landing/degraded.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_landing/degraded.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/web_landing/degraded.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/web_landing/static.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/web_landing/static.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_landing/static.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_landing/static.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_landing/static.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_landing/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_landing/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_landing/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_landing/static.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:158 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/web_landing/static.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/web_landing/static.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/web_maxbld_error/error.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/web_maxbld_error/error.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_maxbld_error/error.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_maxbld_error/error.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_maxbld_error/error.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_maxbld_error/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_maxbld_error/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_maxbld_error/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_maxbld_error/error.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/web_maxbld_error/error.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/web_maxbld_error/miss.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/web_maxbld_error/miss.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_maxbld_error/miss.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_maxbld_error/miss.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_maxbld_error/miss.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_maxbld_error/miss.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_maxbld_error/miss.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_maxbld_error/miss.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_maxbld_error/miss.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/web_maxbld_error/miss.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/web_plans/degraded.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/web_plans/degraded.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_plans/degraded.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_plans/degraded.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_plans/degraded.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_plans/degraded.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_plans/degraded.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_plans/degraded.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_plans/degraded.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/web_plans/degraded.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/web_plans/empty.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/web_plans/empty.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_plans/empty.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_plans/empty.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_plans/empty.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_plans/empty.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_plans/empty.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_plans/empty.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_plans/empty.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/web_plans/empty.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/web_plans/error.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/web_plans/error.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_plans/error.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_plans/error.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_plans/error.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_plans/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_plans/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_plans/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_plans/error.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/web_plans/error.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/web_plans/hit.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/web_plans/hit.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_plans/hit.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_plans/hit.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_plans/hit.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_plans/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_plans/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_plans/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_plans/hit.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/web_plans/hit.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/web_plans/partial.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/web_plans/partial.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_plans/partial.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_plans/partial.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_plans/partial.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_plans/partial.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_plans/partial.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_plans/partial.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_plans/partial.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/web_plans/partial.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/web_plans/static.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/web_plans/static.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_plans/static.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_plans/static.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_plans/static.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_plans/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_plans/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_plans/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_plans/static.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/web_plans/static.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/web_plans/unauthorized.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/web_plans/unauthorized.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_plans/unauthorized.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_plans/unauthorized.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_plans/unauthorized.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_plans/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_plans/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_plans/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_plans/unauthorized.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/web_plans/unauthorized.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/web_privacy/static.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/web_privacy/static.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_privacy/static.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_privacy/static.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_privacy/static.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_privacy/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_privacy/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_privacy/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_privacy/static.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/web_privacy/static.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/web_terms/static.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/web_terms/static.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:760 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_terms/static.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:979 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_terms/static.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1048 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_terms/static.web.json  .cursor/MCFRONTEND-QUEUE.md  read at src/tests/surfaces/surface-conformance.logic.test.ts:1162 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_terms/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_terms/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_terms/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_terms/static.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/web_terms/static.web.json  scripts/analysis/rule-lists.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:566 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/web_terms/static.web.json  scripts/seeds/logic_variables.json  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/steps/assert_coa_freshness/fixtures/legacy-assert-coa-freshness.js.txt  scripts/seeds/logic_variables.json  read at src/tests/assert-coa-freshness.infra.test.ts:20
src/tests/steps/classify_lifecycle_phase/fixtures/legacy-classify-lifecycle-phase.js.txt  scripts/seeds/logic_variables.json  read at src/tests/steps/classify_lifecycle_phase/violations.test.ts:28
src/tests/steps/classify_permit_phase/fixtures/legacy-classify-permit-phase.js.txt  scripts/seeds/logic_variables.json  read at src/tests/steps/classify_permit_phase/violations.test.ts:27
src/tests/steps/enrich_centreline/fixtures/legacy-enrich-centreline.js.txt  scripts/seeds/logic_variables.json  read at src/tests/steps/enrich_centreline/violations.test.ts:43
src/tests/steps/enrich_permits/fixtures/legacy-enrich-permits.js.txt  scripts/seeds/logic_variables.json  read at src/tests/steps/enrich_permits/violations.test.ts:218
src/tests/steps/link_coa_to_parcels/fixtures/legacy-link-coa-to-parcels.js.txt  scripts/seeds/logic_variables.json  read at src/tests/steps/link_coa_to_parcels/violations.test.ts:264
src/tests/steps/link_coa/fixtures/legacy-link-coa.js.txt  scripts/seeds/logic_variables.json  read at src/tests/steps/link_coa/violations.test.ts:28
src/tests/steps/load_heritage/fixtures/heritage-features.json  scripts/seeds/logic_variables.json  read at src/tests/steps/load_heritage/violations.test.ts:32
src/tests/steps/load_ravines/fixtures/missing-prj/ravines.dbf  scripts/seeds/logic_variables.json  read at src/tests/step-library.logic.test.ts:5528
src/tests/steps/load_ravines/fixtures/missing-prj/ravines.dbf  scripts/seeds/logic_variables.json  read at src/tests/step-library.logic.test.ts:7069
src/tests/steps/load_ravines/fixtures/missing-prj/ravines.shp  scripts/seeds/logic_variables.json  read at src/tests/step-library.logic.test.ts:5528
src/tests/steps/load_ravines/fixtures/missing-prj/ravines.shp  scripts/seeds/logic_variables.json  read at src/tests/step-library.logic.test.ts:7069
src/tests/steps/load_ravines/fixtures/missing-prj/ravines.shx  scripts/seeds/logic_variables.json  read at src/tests/step-library.logic.test.ts:5528
src/tests/steps/load_ravines/fixtures/missing-prj/ravines.shx  scripts/seeds/logic_variables.json  read at src/tests/step-library.logic.test.ts:7069
src/tests/steps/load_wsib/fixtures/wsib-sample.csv  scripts/seeds/logic_variables.json  read at src/tests/steps/load_wsib/violations.test.ts:42
src/tests/steps/load_zoning/fixtures/zoning-records.json  scripts/seeds/logic_variables.json  read at src/tests/steps/load_zoning/violations.test.ts:22

## count or pin (326)
src/tests/admin-placements-seed.logic.test.ts:29  scripts/seeds/logic_variables.json  names it as a string
src/tests/admin-report-preview-live.logic.test.ts:57  scripts/seeds/logic_variables.json  names it as a string
src/tests/admin-report-preview-live.logic.test.ts:367  scripts/seeds/logic_variables.json  names it as a string
src/tests/admin-step-registration.logic.test.ts:192  scripts/seeds/logic_variables.json  names it as a string
src/tests/assert-coa-freshness.infra.test.ts:84  scripts/seeds/logic_variables.json  names it as a string
src/tests/assert-lifecycle-phase-distribution.infra.test.ts:304  scripts/seeds/logic_variables.json  names it as a string
src/tests/assert-lifecycle-phase-distribution.infra.test.ts:495  scripts/seeds/logic_variables.json  names it as a string
src/tests/assert-schema-config-parity.logic.test.ts:44  scripts/seeds/logic_variables.json  names it as a string
src/tests/assert-schema-ledger-locks.logic.test.ts:14  scripts/seeds/logic_variables.json  names it as a string
src/tests/backlog/backlog-fold.logic.test.ts:31  scripts/analysis/rule-lists.json  names it as a string
src/tests/backlog/backlog-fold.logic.test.ts:493  scripts/analysis/rule-lists.json  names it as a string
src/tests/backlog/backlog-lane.logic.test.ts:734  scripts/analysis/rule-lists.json  names it as a string
src/tests/backlog/backlog-lane.logic.test.ts:1421  scripts/analysis/rule-lists.json  names it as a string
src/tests/backlog/backlog-lane.logic.test.ts:2267  scripts/analysis/rule-lists.json  names it as a string
src/tests/backlog/check-lane-close.logic.test.ts:125  scripts/analysis/rule-lists.json  names it as a string
src/tests/backlog/check-lane-close.logic.test.ts:154  scripts/analysis/rule-lists.json  names it as a string
src/tests/backlog/check-lane-close.logic.test.ts:178  scripts/analysis/rule-lists.json  names it as a string
src/tests/backlog/check-lane-close.logic.test.ts:191  scripts/analysis/rule-lists.json  names it as a string
src/tests/backlog/check-lane-close.logic.test.ts:598  scripts/analysis/rule-lists.json  names it as a string
src/tests/backlog/check-lane-close.logic.test.ts:630  scripts/analysis/rule-lists.json  names it as a string
src/tests/backlog/check-lane-close.logic.test.ts:633  scripts/analysis/rule-lists.json  names it as a string
src/tests/backlog/check-lane-close.logic.test.ts:644  scripts/analysis/rule-lists.json  names it as a string
src/tests/backlog/check-lane-close.logic.test.ts:648  scripts/analysis/rule-lists.json  names it as a string
src/tests/backlog/check-lane-close.logic.test.ts:741  docs/reports/generated/rule-lists-by-kind.md  names it as a string
src/tests/backlog/check-lane-close.logic.test.ts:742  docs/reports/generated/rule-lists-by-kind.md  names it as a string
src/tests/backlog/check-lane-close.logic.test.ts:1466  scripts/analysis/rule-lists.json  names it as a string
src/tests/backlog/check-lane-close.logic.test.ts:1472  scripts/analysis/rule-lists.json  names it as a string
src/tests/backlog/check-lane-close.logic.test.ts:1478  scripts/analysis/rule-lists.json  names it as a string
src/tests/backlog/check-lane-close.logic.test.ts:1520  scripts/analysis/rule-lists.json  names it as a string
src/tests/backlog/check-lane-close.logic.test.ts:1678  scripts/analysis/rule-lists.json  names it as a string
src/tests/backlog/check-lane-close.logic.test.ts:2058  docs/reports/generated/rule-lists-by-kind.md  names it as a string
src/tests/backlog/check-lane-close.logic.test.ts:2639  .cursor/MCFRONTEND-QUEUE.md  names it as a string
src/tests/backlog/check-lane-close.logic.test.ts:2646  scripts/analysis/rule-lists.json  names it as a string
src/tests/backlog/check-lane-close.logic.test.ts:2680  scripts/analysis/rule-lists.json  names it as a string
src/tests/backlog/plan-readers.logic.test.ts:59  docs/reports/generated/rule-lists-by-kind.md  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:18  scripts/analysis/rule-lists.json  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:38  docs/reports/generated/127-surface-registry.md  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:49  docs/reference/logic-variables-registry.md  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:99  scripts/surfaces/_schema/census/contracts.json  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:152  docs/reports/generated/rule-lists-by-kind.md  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:153  scripts/analysis/rule-lists.json  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:158  docs/reports/generated/127-surface-registry.md  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:158  docs/reports/generated/127-surface-review-queue.md  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:158  docs/reports/generated/rule-lists-by-kind.md  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:249  docs/reports/generated/rule-lists-by-kind.md  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:265  scripts/seeds/logic_variables.json  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:312  scripts/analysis/rule-lists.json  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:544  scripts/analysis/rule-lists.json  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:556  scripts/analysis/rule-lists.json  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:567  docs/reports/generated/127-surface-registry.md  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:583  scripts/analysis/rule-lists.json  names it as a string
src/tests/backlog/rule-lists.logic.test.ts:23  scripts/analysis/rule-lists.json  names it as a string
src/tests/backlog/rule-lists.logic.test.ts:28  scripts/analysis/rule-lists.json  names it as a string
src/tests/backlog/rule-lists.logic.test.ts:35  scripts/analysis/rule-lists.json  names it as a string
src/tests/backlog/rule-lists.logic.test.ts:44  scripts/analysis/rule-lists.json  names it as a string
src/tests/backlog/rule-lists.logic.test.ts:340  scripts/analysis/rule-lists.json  names it as a string
src/tests/backlog/rule-lists.logic.test.ts:382  docs/reports/generated/rule-lists-by-kind.md  names it as a string
src/tests/backlog/rule-lists.logic.test.ts:382  scripts/seeds/logic_variables.json  names it as a string
src/tests/backlog/rule-lists.logic.test.ts:388  scripts/generate-logic-variable-groups.mjs  names it as a string
src/tests/backlog/rule-lists.logic.test.ts:401  scripts/analysis/rule-lists.json  names it as a string
src/tests/backlog/rule-lists.logic.test.ts:409  scripts/analysis/rule-lists.json  names it as a string
src/tests/backlog/rule-lists.logic.test.ts:489  docs/reports/generated/rule-lists-by-kind.md  names it as a string
src/tests/backlog/rule-lists.logic.test.ts:510  docs/reports/generated/rule-lists-by-kind.md  names it as a string
src/tests/backlog/rule-lists.logic.test.ts:765  scripts/analysis/rule-lists.json  names it as a string
src/tests/bylaw-code-link.logic.test.ts:72  scripts/seeds/logic_variables.json  names it as a string
src/tests/bylaw-code-link.logic.test.ts:332  scripts/seeds/logic_variables.json  names it as a string
src/tests/bylaw-front-setback-fsb1.logic.test.ts:16  scripts/seeds/logic_variables.json  names it as a string
src/tests/bylaw-front-setback-fsb2.logic.test.ts:17  scripts/seeds/logic_variables.json  names it as a string
src/tests/bylaw-front-setback-reliability.logic.test.ts:36  scripts/seeds/logic_variables.json  names it as a string
src/tests/bylaw-inc5-corner-floor.logic.test.ts:29  scripts/seeds/logic_variables.json  names it as a string
src/tests/bylaw-inc5-layer2.logic.test.ts:29  scripts/seeds/logic_variables.json  names it as a string
src/tests/bylaw-inc5-through-floor.logic.test.ts:31  scripts/seeds/logic_variables.json  names it as a string
src/tests/bylaw-lq1-sideyard-shift-survivor.logic.test.ts:20  scripts/seeds/logic_variables.json  names it as a string
src/tests/bylaw-m435-blank-wall-emit.logic.test.ts:23  scripts/seeds/logic_variables.json  names it as a string
src/tests/bylaw-m435-blank-wall-reach.logic.test.ts:25  scripts/seeds/logic_variables.json  names it as a string
src/tests/bylaw-m72-forms.logic.test.ts:175  scripts/seeds/logic_variables.json  names it as a string
src/tests/bylaw-m72-forms.logic.test.ts:312  scripts/seeds/logic_variables.json  names it as a string
src/tests/bylaw-mb18l.logic.test.ts:28  scripts/seeds/logic_variables.json  names it as a string
src/tests/bylaw-mb27l2-mech-attic.logic.test.ts:178  scripts/seeds/logic_variables.json  names it as a string
src/tests/bylaw-switchboard-confidence.logic.test.ts:45  scripts/seeds/logic_variables.json  names it as a string
src/tests/chat-rulings-register.logic.test.ts:713  scripts/seeds/logic_variables.json  names it as a string
src/tests/chat-rulings-register.logic.test.ts:714  scripts/seeds/logic_variables.json  names it as a string
src/tests/chat-rulings-register.logic.test.ts:732  scripts/seeds/logic_variables.json  names it as a string
src/tests/compute-trade-forecasts-gate-policy.infra.test.ts:107  scripts/seeds/logic_variables.json  names it as a string
src/tests/compute-trade-forecasts-gate-policy.infra.test.ts:113  scripts/seeds/logic_variables.json  names it as a string
src/tests/config-loader.infra.test.ts:40  scripts/seeds/logic_variables.json  names it as a string
src/tests/consumer-parcel-lookup.infra.test.ts:139  scripts/surfaces/_schema/census/contracts.json  names it as a string
src/tests/contracts.infra.test.ts:301  scripts/seeds/logic_variables.json  names it as a string
src/tests/contracts.infra.test.ts:326  scripts/seeds/logic_variables.json  names it as a string
src/tests/contracts.infra.test.ts:344  scripts/seeds/logic_variables.json  names it as a string
src/tests/contracts.infra.test.ts:350  scripts/seeds/logic_variables.json  names it as a string
src/tests/contracts.infra.test.ts:612  scripts/seeds/logic_variables.json  names it as a string
src/tests/customer-report-compute.logic.test.ts:76  scripts/seeds/logic_variables.json  names it as a string
src/tests/db/238_calibration_thresholds.db.test.ts:42  scripts/seeds/logic_variables.json  names it as a string
src/tests/db/admin-placements.db.test.ts:34  scripts/seeds/logic_variables.json  names it as a string
src/tests/db/media-assets.db.test.ts:27  scripts/seeds/logic_variables.json  names it as a string
src/tests/db/nearby-coa-reach-settings.db.test.ts:16  scripts/seeds/logic_variables.json  names it as a string
src/tests/db/parcel-tool-meter.db.test.ts:29  scripts/seeds/logic_variables.json  names it as a string
src/tests/db/parcel-user-inputs.db.test.ts:29  scripts/seeds/logic_variables.json  names it as a string
src/tests/enrich-centreline.infra.test.ts:24  scripts/seeds/logic_variables.json  names it as a string
src/tests/enrich-centreline.logic.test.ts:25  scripts/seeds/logic_variables.json  names it as a string
src/tests/execution-budget-disposition.infra.test.ts:54  scripts/seeds/logic_variables.json  names it as a string
src/tests/fleet2-soft-retire-descriptor.logic.test.ts:21  scripts/seeds/logic_variables.json  names it as a string
src/tests/fleet2-soft-retire-runner.logic.test.ts:83  scripts/seeds/logic_variables.json  names it as a string
src/tests/gate-consumer-registry.infra.test.ts:382  scripts/steps/_schema/src-sql-ledger.json  names it as a string
src/tests/gate-estate-literals.infra.test.ts:17  scripts/seeds/logic_variables.json  names it as a string
src/tests/gate-spec-diff.infra.test.ts:105  docs/specs/01-pipeline/55_source_parcels.md  names it as a string
src/tests/gate-spec-diff.infra.test.ts:114  docs/specs/01-pipeline/55_source_parcels.md  names it as a string
src/tests/gate-spec-diff.infra.test.ts:118  docs/specs/01-pipeline/55_source_parcels.md  names it as a string
src/tests/generate-target-files.infra.test.ts:181  docs/specs/01-pipeline/55_source_parcels.md  names it as a string
src/tests/generate-target-files.infra.test.ts:272  docs/specs/01-pipeline/55_source_parcels.md  names it as a string
src/tests/helpers/runner-variables.ts:12  scripts/seeds/logic_variables.json  names it as a string
src/tests/hooks-composition.infra.test.ts:331  scripts/generate-logic-variable-groups.mjs  names it as a string
src/tests/hooks-composition.infra.test.ts:712  src/tests/surfaces/surface-conformance.logic.test.ts  names it as a string
src/tests/ingest-prereq-0fs-fullrun.logic.test.ts:138  scripts/seeds/logic_variables.json  names it as a string
src/tests/ingest-prereq-0fs-runner.logic.test.ts:210  scripts/seeds/logic_variables.json  names it as a string
src/tests/ingest-prereq-0w-runner.logic.test.ts:83  scripts/seeds/logic_variables.json  names it as a string
src/tests/ingest-prereq-0x-counters.logic.test.ts:124  scripts/seeds/logic_variables.json  names it as a string
src/tests/ingest-prereq-0x-fullrun.logic.test.ts:169  scripts/seeds/logic_variables.json  names it as a string
src/tests/ingest-prereq-0x-idempotency.logic.test.ts:83  scripts/seeds/logic_variables.json  names it as a string
src/tests/ingest-prereq-0x-runner.logic.test.ts:81  scripts/seeds/logic_variables.json  names it as a string
src/tests/ingest-prereq-0y-fullrun.logic.test.ts:143  scripts/seeds/logic_variables.json  names it as a string
src/tests/ingest-prereq-0y-gate.logic.test.ts:134  scripts/seeds/logic_variables.json  names it as a string
src/tests/mcbylaws-frontend.logic.test.ts:28  .cursor/MCFRONTEND-QUEUE.md  names it as a string
src/tests/mcbylaws-frontend.logic.test.ts:279  docs/specs/02-web-admin/135_mcfrontend_decisions_register.md  names it as a string
src/tests/mcbylaws-frontend.logic.test.ts:347  docs/specs/02-web-admin/135_mcfrontend_decisions_register.md  names it as a string
src/tests/mcbylaws-frontend.logic.test.ts:432  docs/specs/02-web-admin/135_mcfrontend_decisions_register.md  names it as a string
src/tests/mcbylaws-frontend.logic.test.ts:439  docs/specs/02-web-admin/135_mcfrontend_decisions_register.md  names it as a string
src/tests/mcbylaws-frontend.logic.test.ts:467  scripts/surfaces/_schema/converted-surfaces.json  names it as a string
src/tests/mcbylaws-gate.logic.test.ts:566  docs/specs/02-web-admin/135_mcfrontend_decisions_register.md  names it as a string
src/tests/mcbylaws-gate.logic.test.ts:976  scripts/seeds/logic_variables.json  names it as a string
src/tests/mcbylaws-id-ledger.logic.test.ts:16  .cursor/MCFRONTEND-QUEUE.md  names it as a string
src/tests/mctest/seed.logic.test.ts:145  scripts/seeds/logic_variables.json  names it as a string
src/tests/media-contract.logic.test.ts:42  scripts/seeds/logic_variables.json  names it as a string
src/tests/migration-303-parcel-tool.infra.test.ts:94  scripts/seeds/logic_variables.json  names it as a string
src/tests/migration-303-parcel-tool.infra.test.ts:95  src/features/admin-controls/generated/logic-variable-groups.json  names it as a string
src/tests/migration-306-report-check.infra.test.ts:23  scripts/seeds/logic_variables.json  names it as a string
src/tests/migration-307-parcel-map.infra.test.ts:19  scripts/seeds/logic_variables.json  names it as a string
src/tests/migration-307-parcel-map.infra.test.ts:20  src/features/admin-controls/generated/logic-variable-groups.json  names it as a string
src/tests/migration-312-report-check-sequence.infra.test.ts:21  scripts/seeds/logic_variables.json  names it as a string
src/tests/migration-338-nearby-coa-reach.infra.test.ts:17  scripts/seeds/logic_variables.json  names it as a string
src/tests/migration-339-houseplex-min-units.infra.test.ts:19  scripts/seeds/logic_variables.json  names it as a string
src/tests/migration-340-compute-maxbld-scenarios-max-detail-keys.infra.test.ts:19  scripts/seeds/logic_variables.json  names it as a string
src/tests/migration-341-media-assets-picture-role.infra.test.ts:22  scripts/seeds/logic_variables.json  names it as a string
src/tests/migration-344-precommit-budget.infra.test.ts:20  scripts/seeds/logic_variables.json  names it as a string
src/tests/migration-maxbld-plan-display-prices.infra.test.ts:58  docs/reference/logic-variables-registry.md  names it as a string
src/tests/migration-maxbld-plan-display-prices.infra.test.ts:59  docs/reference/logic-variables-registry.md  names it as a string
src/tests/parcel-lot-view.logic.test.ts:26  scripts/seeds/logic_variables.json  names it as a string
src/tests/parcel-tool-meter.logic.test.ts:74  scripts/seeds/logic_variables.json  names it as a string
src/tests/parcel-user-inputs-324.logic.test.ts:21  scripts/seeds/logic_variables.json  names it as a string
src/tests/parcels-lot-size-route.infra.test.ts:139  scripts/seeds/logic_variables.json  names it as a string
src/tests/parcels-lot-size-route.infra.test.ts:444  scripts/seeds/logic_variables.json  names it as a string
src/tests/parcels-lot-size-route.infra.test.ts:496  scripts/seeds/logic_variables.json  names it as a string
src/tests/placements-contract.logic.test.ts:30  scripts/seeds/logic_variables.json  names it as a string
src/tests/proof-slice.db.test.ts:28  scripts/seeds/logic_variables.json  names it as a string
src/tests/property/reno-best-fit.property.test.ts:23  scripts/seeds/logic_variables.json  names it as a string
src/tests/quality.infra.test.ts:720  scripts/seeds/logic_variables.json  names it as a string
src/tests/report-checked-producer.logic.test.ts:35  scripts/seeds/logic_variables.json  names it as a string
src/tests/report-compute-owner-input.logic.test.ts:88  scripts/seeds/logic_variables.json  names it as a string
src/tests/report-compute-phases.logic.test.ts:64  scripts/seeds/logic_variables.json  names it as a string
src/tests/report-neighbours.logic.test.ts:308  scripts/seeds/logic_variables.json  names it as a string
src/tests/spec-notes-1b.logic.test.ts:19  scripts/surfaces/_schema/census/contracts.json  names it as a string
src/tests/spec-notes-1b.logic.test.ts:21  docs/specs/02-web-admin/126_maxbld_surface_standard.md  names it as a string
src/tests/spec-notes-1b.logic.test.ts:22  docs/specs/02-web-admin/135_mcfrontend_decisions_register.md  names it as a string
src/tests/spec-notes-1b.logic.test.ts:144  .cursor/MCFRONTEND-QUEUE.md  names it as a string
src/tests/step-library.logic.test.ts:2092  scripts/seeds/logic_variables.json  names it as a string
src/tests/step-library.logic.test.ts:2177  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/address_points/violations.test.ts:43  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/assert_data_bounds/violations.test.ts:67  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/assert_engine_health/violations.test.ts:120  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/assert_global_coverage/violations.test.ts:56  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/assert_lifecycle_phase_distribution/compute.logic.test.ts:26  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/assert_parcel_sanity/violations.test.ts:87  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/assert_schema/violations.test.ts:492  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/classify_coa_trades/post-read-parity.logic.test.ts:25  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/classify_lifecycle_phase/violations.test.ts:408  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/classify_permit_phase/compute.logic.test.ts:25  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/classify_permit_phase/violations.test.ts:268  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/coa/ledger-locks.logic.test.ts:13  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/coa/violations.test.ts:377  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/compute_centroids/violations.test.ts:101  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/compute_coa_cost_estimates/post-read-parity.logic.test.ts:22  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/compute_maxbld_scenarios/comparison-rounding.logic.test.ts:24  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/compute_maxbld_scenarios/determinism.logic.test.ts:23  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/compute_maxbld_scenarios/disclosure-carriage.logic.test.ts:58  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/compute_maxbld_scenarios/disclosure-carriage.logic.test.ts:117  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/compute_maxbld_scenarios/footprint-switch.logic.test.ts:23  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/compute_maxbld_scenarios/golden-25.logic.test.ts:27  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/compute_maxbld_scenarios/golden25-harness.ts:26  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/compute_maxbld_scenarios/golden25-harness.ts:53  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/compute_maxbld_scenarios/golden25-harness.ts:102  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/compute_maxbld_scenarios/golden25-harness.ts:132  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/compute_maxbld_scenarios/increment2-revisions.logic.test.ts:22  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/compute_maxbld_scenarios/increment2-worked-examples.logic.test.ts:31  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/compute_maxbld_scenarios/increment2-worked-examples.logic.test.ts:60  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/compute_maxbld_scenarios/increment3-building-type.logic.test.ts:22  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/compute_maxbld_scenarios/increment3-reading-run.logic.test.ts:24  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/compute_maxbld_scenarios/increment3-units-branches.logic.test.ts:25  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/compute_maxbld_scenarios/increment3-worked-examples.logic.test.ts:24  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/compute_maxbld_scenarios/increment3-worked-examples.logic.test.ts:53  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/compute_maxbld_scenarios/increment5-exception-source.logic.test.ts:41  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/compute_maxbld_scenarios/increment5-fitted-suite.logic.test.ts:66  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/compute_maxbld_scenarios/increment5-narrow-lot.logic.test.ts:23  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/compute_maxbld_scenarios/increment5-split-d65.logic.test.ts:33  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/compute_maxbld_scenarios/increment5-split-speed.logic.test.ts:43  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/compute_maxbld_scenarios/increment5-split.logic.test.ts:29  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/compute_maxbld_scenarios/increment5-suite-rows.logic.test.ts:37  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/compute_maxbld_scenarios/increment5-through-lot.logic.test.ts:39  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/compute_maxbld_scenarios/increment5-two-structure.logic.test.ts:34  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/compute_maxbld_scenarios/increment5-work-guard.logic.test.ts:91  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/compute_maxbld_scenarios/increment6-owner-input.logic.test.ts:44  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/compute_maxbld_scenarios/increment6-relief-frontage.logic.test.ts:21  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/compute_maxbld_scenarios/increment6-relief-precondition.logic.test.ts:21  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/compute_maxbld_scenarios/increment6-relief-precondition.logic.test.ts:57  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/compute_maxbld_scenarios/increment6-renovation-examples.logic.test.ts:51  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/compute_maxbld_scenarios/increment6-renovation-examples.logic.test.ts:55  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/compute_maxbld_scenarios/increment6-renovation-seeds.logic.test.ts:47  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/compute_maxbld_scenarios/increment6-settings.logic.test.ts:20  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/compute_maxbld_scenarios/increment6-settings.logic.test.ts:22  src/features/admin-controls/generated/logic-variable-groups.json  names it as a string
src/tests/steps/compute_maxbld_scenarios/increment6c-best-fit.logic.test.ts:29  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/compute_maxbld_scenarios/increment6c-owner-inputs.logic.test.ts:28  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/compute_maxbld_scenarios/layer3-catalogue.logic.test.ts:28  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/compute_maxbld_scenarios/neighbour-facts.logic.test.ts:175  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/compute_maxbld_scenarios/not-modelled.logic.test.ts:22  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/compute_maxbld_scenarios/option-runs.logic.test.ts:31  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/compute_maxbld_scenarios/option-runs.logic.test.ts:66  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/compute_maxbld_scenarios/retired-rows.logic.test.ts:73  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/compute_maxbld_scenarios/ring-audit.logic.test.ts:33  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/compute_maxbld_scenarios/runner-plan.logic.test.ts:29  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/compute_maxbld_scenarios/runner-plan.logic.test.ts:42  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/compute_maxbld_scenarios/runtime-loader.logic.test.ts:46  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/compute_maxbld_scenarios/runtime-loader.logic.test.ts:223  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/compute_maxbld_scenarios/scenario-census.logic.test.ts:42  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/compute_maxbld_scenarios/scenario-census.logic.test.ts:105  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/compute_maxbld_scenarios/settings-drift.logic.test.ts:23  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/compute_maxbld_scenarios/step-closure.logic.test.ts:50  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/compute_maxbld_scenarios/step-closure.logic.test.ts:154  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/compute_maxbld_scenarios/switchboard.logic.test.ts:24  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/compute_maxbld_scenarios/zone-list-config.logic.test.ts:49  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/compute_parcel_cost_estimates/violations.test.ts:141  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/compute_parcel_cost_estimates/violations.test.ts:688  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/enrich_centreline/violations.test.ts:47  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/enrich_coa_zoning/violations.test.ts:212  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/enrich_heritage/violations.test.ts:121  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/enrich_parcels/major-street.logic.test.ts:19  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/enrich_parcels/sixplex.logic.test.ts:37  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/enrich_parcels/violations.test.ts:90  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/enrich_parcels/violations.test.ts:505  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/enrich_parcels/violations.test.ts:2833  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/enrich_permits/violations.test.ts:288  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/enrich_ravines/violations.test.ts:77  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/link_coa_to_parcels/violations.test.ts:343  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/link_coa/violations.test.ts:365  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/link_massing/violations.test.ts:94  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/link_neighbourhoods/violations.test.ts:62  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/link_parcel_abutments/violations.test.ts:17  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/link_parcel_addresses/violations.test.ts:96  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/link_wsib/violations.test.ts:77  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/load_centreline/config-literals.logic.test.ts:31  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/load_centreline/violations.test.ts:60  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/load_coa_notices/precision-sample.infra.test.ts:20  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/load_coa_notices/violations.test.ts:81  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/load_heritage/violations.test.ts:1102  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/load_heritage/violations.test.ts:1145  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/load_ravines/violations.test.ts:87  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/load_wsib/violations.test.ts:40  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/load_zoning/violations.test.ts:1176  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/load_zoning/violations.test.ts:1398  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/massing/violations.test.ts:801  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/massing/violations.test.ts:802  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/parcels/violations.test.ts:45  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/pct-checks-evaluate.logic.test.ts:27  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/permits/violations.test.ts:28  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/resolve_bylaws/d5-houseplex-option-slots.logic.test.ts:29  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/resolve_bylaws/migration.logic.test.ts:25  scripts/seeds/logic_variables.json  names it as a string
src/tests/steps/resolve_bylaws/violations.test.ts:21  scripts/seeds/logic_variables.json  names it as a string
src/tests/string-logic-variable.logic.test.ts:22  scripts/seeds/logic_variables.json  names it as a string
src/tests/surface-registry.infra.test.ts:27  docs/reports/generated/127-surface-registry.md  names it as a string
src/tests/surface-registry.infra.test.ts:28  docs/reports/generated/127-surface-review-queue.md  names it as a string
src/tests/surfaces/auth-class-parity.infra.test.ts:103  .cursor/MCFRONTEND-QUEUE.md  names it as a string
src/tests/surfaces/contract-binding.logic.test.ts:147  docs/specs/02-web-admin/135_mcfrontend_decisions_register.md  names it as a string
src/tests/surfaces/contract-binding.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:53)  docs/specs/02-web-admin/135_mcfrontend_decisions_register.md  pin row
src/tests/surfaces/contract-binding.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:53)  scripts/surfaces/_schema/census/contracts.json  pin row
src/tests/surfaces/contract-binding.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:53)  scripts/surfaces/_schema/census/web-product.json  pin row
src/tests/surfaces/contract-binding.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:53)  scripts/surfaces/_schema/converted-surfaces.json  pin row
src/tests/surfaces/contract-binding.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:53)  scripts/surfaces/_schema/surface-rule-map.json  pin row
src/tests/surfaces/failure-state-declared.logic.test.ts:18  scripts/surfaces/_schema/converted-surfaces.json  names it as a string
src/tests/surfaces/handbook-rule-map.logic.test.ts:490  scripts/surfaces/_schema/surface-rule-map.json  names it as a string
src/tests/surfaces/handbook-rule-map.logic.test.ts:491  docs/specs/02-web-admin/136_mcfrontend_handbook.md  names it as a string
src/tests/surfaces/lot-map-help-link.logic.test.ts:144  .cursor/MCFRONTEND-QUEUE.md  names it as a string
src/tests/surfaces/mcfront-proof.infra.test.ts:50  scripts/seeds/logic_variables.json  names it as a string
src/tests/surfaces/mcfrontend-queue.infra.test.ts:15  .cursor/MCFRONTEND-QUEUE.md  names it as a string
src/tests/surfaces/mcfrontend-status.infra.test.ts:13  docs/specs/02-web-admin/126_maxbld_surface_standard.md  names it as a string
src/tests/surfaces/mcfrontend-status.infra.test.ts:14  .cursor/MCFRONTEND-QUEUE.md  names it as a string
src/tests/surfaces/nav-tab-switch.logic.test.ts:31  scripts/surfaces/_schema/converted-surfaces.json  names it as a string
src/tests/surfaces/register-locks-resolve.infra.test.ts:18  docs/specs/02-web-admin/135_mcfrontend_decisions_register.md  names it as a string
src/tests/surfaces/render-smoke.logic.test.ts:161  docs/specs/02-web-admin/135_mcfrontend_decisions_register.md  names it as a string
src/tests/surfaces/render-smoke.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:58)  docs/specs/02-web-admin/135_mcfrontend_decisions_register.md  pin row
src/tests/surfaces/render-smoke.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:58)  scripts/surfaces/_schema/census/contracts.json  pin row
src/tests/surfaces/render-smoke.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:58)  scripts/surfaces/_schema/census/web-product.json  pin row
src/tests/surfaces/render-smoke.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:58)  scripts/surfaces/_schema/converted-surfaces.json  pin row
src/tests/surfaces/render-smoke.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:58)  scripts/surfaces/_schema/surface-rule-map.json  pin row
src/tests/surfaces/report-neighbours-source.logic.test.ts:152  scripts/seeds/logic_variables.json  names it as a string
src/tests/surfaces/rules-acc-notes.logic.test.ts:17  docs/specs/02-web-admin/126_maxbld_surface_standard.md  names it as a string
src/tests/surfaces/rules-acc-notes.logic.test.ts:19  docs/specs/02-web-admin/135_mcfrontend_decisions_register.md  names it as a string
src/tests/surfaces/scope-fence.logic.test.ts:27  scripts/surfaces/_schema/converted-surfaces.json  names it as a string
src/tests/surfaces/screen-checks.logic.test.ts:188  scripts/surfaces/_schema/converted-surfaces.json  names it as a string
src/tests/surfaces/screen-fixture.ts:48  docs/specs/02-web-admin/126_maxbld_surface_standard.md  names it as a string
src/tests/surfaces/screen-fixture.ts:143  .cursor/MCFRONTEND-QUEUE.md  names it as a string
src/tests/surfaces/search-follow-ups.logic.test.ts:123  .cursor/MCFRONTEND-QUEUE.md  names it as a string
src/tests/surfaces/search-follow-ups.logic.test.ts:227  .cursor/MCFRONTEND-QUEUE.md  names it as a string
src/tests/surfaces/search-reports-left.logic.test.ts:145  scripts/surfaces/_schema/census/contracts.json  names it as a string
src/tests/surfaces/spec-paths.infra.test.ts:13  docs/specs/02-web-admin/135_mcfrontend_decisions_register.md  names it as a string
src/tests/surfaces/spec-paths.infra.test.ts:14  docs/specs/02-web-admin/136_mcfrontend_handbook.md  names it as a string
src/tests/surfaces/static-page.logic.test.ts:36  scripts/surfaces/_schema/converted-surfaces.json  names it as a string
src/tests/surfaces/surface-conformance.logic.test.ts:351  .cursor/MCFRONTEND-QUEUE.md  names it as a string
src/tests/surfaces/surface-conformance.logic.test.ts:354  .cursor/MCFRONTEND-QUEUE.md  names it as a string
src/tests/surfaces/surface-conformance.logic.test.ts:1162  scripts/seeds/logic_variables.json  names it as a string
src/tests/surfaces/surface-conformance.logic.test.ts:1172  scripts/seeds/logic_variables.json  names it as a string
src/tests/surfaces/surface-validate.logic.test.ts:39  .cursor/MCFRONTEND-QUEUE.md  names it as a string
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  scripts/surfaces/_schema/census/contracts.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  scripts/surfaces/_schema/census/web-product.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  scripts/surfaces/_schema/converted-surfaces.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  scripts/surfaces/_schema/surface-rule-map.json  pin row
src/tests/v3-label-enforcement.logic.test.ts:141  scripts/seeds/logic_variables.json  names it as a string
src/tests/zoning-bylaw-areas.regression.test.ts:18  scripts/seeds/logic_variables.json  names it as a string

## generated output (2)
docs/reports/generated/rule-lists-by-kind.md  docs/reports/generated/rule-lists-by-kind.md  an output of scripts/analysis/rule-lists.mjs: run node scripts/analysis/rule-lists.mjs page --write; check none
docs/specs/02-web-admin/136_mcfrontend_handbook.md  docs/specs/02-web-admin/136_mcfrontend_handbook.md  an output of scripts/surfaces/generate-surface-handbook.mjs: run node scripts/surfaces/generate-surface-handbook.mjs --write; check none

## cites (11)
.cursor/MCFRONTEND-QUEUE.md:5: This file is the ONE source of MF task ids. A task not listed here is not done. Next free id: **MF-143** (ids are never reused). Dated note 2026-12-01 (M-246, prior text kept; MF-105 · McFrontend queue · lane mcauth476, task-476; RR-0557, operator, verbatim: "aligned with web and phone" (`~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2883`)): the line read "Next free id: **MF-105**" before this note. MF-105 is taken by the sign-in email states row (task-476; id claimed in ~/Buildo-scratch/ids/MF-105); MF-106 and MF-107 are held by task-484 and MF-108 by task-486 (assigned in the task-476 plan, fold 5 and the READ FIRST list; not yet landed and not yet in ~/Buildo-scratch/ids); next free id **MF-109**, now also the first value on the line, the one tools read; whichever of these rows lands last keeps the larger value. Dated note 2026-12-01 (M-246, prior text kept; MF-106 · McFrontend queue · lane mcreport484, task-484; RR-0653, operator, verbatim: "Build the shell of the report and then move along option to option to make it operational" (`~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3340`); RR-0655, operator, verbatim: "I like your recommendation - we include the total in the summary but the option 5 - has them seperated." (:3348)): the line read "Next free id: **MF-105**" before this note. MF-105 is held by lane mcauth476 (task-476, not yet landed; ~/Buildo-scratch/ids/MF-105); MF-106 is taken by the McReport card 1 row (task-484; id claimed in ~/Buildo-scratch/ids/MF-106) and MF-107 by the Option 5 total row (id claimed in ~/Buildo-scratch/ids/MF-107); next free id **MF-108**, now also the first value on the line, the one tools read; whichever of these rows lands last keeps the largest value. Dated note 2026-12-01 (M-246, prior text kept; MF-108 · McFrontend queue · lane mcreport486, task-486; RR-0663, operator, verbatim: "Absolutely  - approved Recommendation: the fitted house"; RR-0670, operator, verbatim: "yes resolve.  pushing" (`~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3431`)): the line read "Next free id: **MF-105**" before this note. MF-105 is held by lane mcauth476 (task-476, not yet landed; ~/Buildo-scratch/ids/MF-105), MF-106 and MF-107 by lane mcreport484 (task-484, not yet landed; ~/Buildo-scratch/ids/MF-106, MF-107); MF-108 is taken by the task-486 surface row (id claimed in ~/Buildo-scratch/ids/MF-108); next free id **MF-109**, now also the first value on the line, the one tools read; whichever of these rows lands last keeps the largest value. In the merge of board f225f3c4a into lane mcreport486 (2026-12-02, task-486) the board line already read "Next free id: **MF-111**" (MF-109 taken by task-481, MF-110 claimed for task-487, notes above and below); that larger value stays first on the line, the one tools read, and this note is kept as written. Dated note 2026-11-30 (M-246, prior text kept; MF-104 · McFrontend queue · lane BL-MB74, task-74; RR-0607, operator, verbatim: "yes to task 94 and 74" (`~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3119`)): the line read "Next free id: **MF-102**" before this note. MF-100 is held by lane BL-MCWEB474 (task-474, not yet landed; ~/Buildo-scratch/ids/MF-100), MF-102 by task-480 (not yet landed; ~/Buildo-scratch/ids/MF-102) and MF-103 by lane BL-MCAPP479 (task-479, not yet landed; ~/Buildo-scratch/ids/MF-103); MF-104 is taken by the task-74 row (id claimed in ~/Buildo-scratch/ids/MF-104); next free id **MF-105**, now also the first value on the line, the one tools read; whichever of these rows lands last keeps the largest value. Dated note 2026-11-30 (M-246, prior text kept; MF-100 · McFrontend queue · lane BL-MCWEB474, task-474; RR-0546, operator, verbatim: "1 yes and add teh account delete 2. approved 3. when the push completed. All web is done in Daylight.  Every web or app page is in Dayligtht - no confusion" (`~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2824`)): the line read "Next free id: **MF-104**" before this note and still does. MF-100, held by lane BL-MCWEB474 in the MF-101 note of 2026-11-29 below, is taken by the McWeb card 9 row (task-474; id claimed in ~/Buildo-scratch/ids/MF-100); the larger value MF-104 stays first on the line, the one tools read (the lane's own 2026-11-29 note on this line, written before MF-101 and MF-103 landed, gave MF-102 and is replaced by this note in the merge of the board into the lane branch). Dated note 2026-11-30 (M-246, prior text kept; MF-103 · McFrontend queue · lane BL-MCAPP479, task-479; RR-0575, operator, verbatim: "(b) UPdate the Sign-In Page to Dalylight mode - App- LOG IN" (`~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2971`)): the line read "Next free id: **MF-102**" before this note. MF-102 is held by the task-480 lane (not yet landed; id claimed in ~/Buildo-scratch/ids/MF-102) and MF-103 is taken by the McApp card 10 phone row (id claimed in ~/Buildo-scratch/ids/MF-103); next free id **MF-104**, now also the first value on the line, the one tools read; whichever row lands later keeps the larger value. Dated note 2026-11-29 (M-246, prior text kept; MF-101 · McFrontend queue · lane BL-MCAPP467, task-467; RR-0544, operator, verbatim: "Card 4 1a 2 yes 3 a" (`~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2809`)): the line read "Next free id: **MF-100**" before this note. MF-100 is held by lane BL-MCWEB474 (task-474, not yet landed; id claimed in ~/Buildo-scratch/ids/MF-100) and MF-101 is taken by the McApp card 4 row (id claimed in ~/Buildo-scratch/ids/MF-101); next free id **MF-102**, now also the first value on the line, the one tools read; whichever of the two rows lands second keeps the larger value. Dated note 2026-11-25 (M-246, prior text kept; MF-99 · McFrontend queue · lane BL-MCFIX267, task-267; RR-0491, operator, verbatim: "Teh mock looks great! 1 Change (1) Still building - Loading the report shuld be centered horizontally as opposed to left justified. Approved" (`~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2563`)): the line read "Next free id: **MF-99**" before this note. MF-99 is taken by the MF-62 follow-up row of task-267 and task-317 (id claimed in ~/Buildo-scratch/ids/MF-99); next free id **MF-100**, now also the first value on the line, the one tools read. Dated note 2026-11-23 (M-246, prior text kept; MF-98 · McFrontend queue · lane BL-HB367, task-367; RR-0385, operator, verbatim: "My only direction is the task 367 the handbook rules are key." (`~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:1913`)): the line read "Next free id: **MF-97**" before this note. MF-97 is held by lane BL-FEDB442 (task-442, not yet landed; id claimed in ~/Buildo-scratch/ids/MF-97) and MF-98 is taken by the COMPLY.3 row (id claimed in ~/Buildo-scratch/ids/MF-98); next free id **MF-99**, now also the first value on the line, the one tools read; whichever of the two rows lands second rewrites this line by dated note to one past the larger id (task-367 plan section 7). Dated note 2026-11-23 (M-246, prior text kept; MF-97 · McFrontend queue · lane BL-FEDB442, task-442; RR-0405, operator, verbatim: "option a" (`~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2052`)): the line read "Next free id: **MF-97**" before this note. MF-97 is taken by the FINAL.7 row (id claimed in ~/Buildo-scratch/ids/MF-97); next free id **MF-98**, now also the first value on the line, the one tools read. Dated note 2026-11-23 (M-246, prior text kept; MF-96 · McFrontend queue · lane BL-HB446, task-446; RR-0395, operator, verbatim: "Agreed. Plan approved" (`~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:1993`)): the line read "Next free id: **MF-96**" before this note. MF-96 is taken by the FINAL.9 row (id claimed in ~/Buildo-scratch/ids/MF-96); next free id **MF-97**, now also the first value on the line, the one tools read. Dated note 2026-11-22 (M-246, prior text kept; MF-95 · McFrontend queue · lane BL-HB430, task-430; RR-0384, operator, verbatim: "Approved" (`~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:1903`)): the line read "Next free id: **MF-94**" before this note. MF-94 is held by lane BL-MFRULES (task-388, not yet landed; id claimed in ~/Buildo-scratch/ids/MF-94) and MF-95 is taken by the INPUTS.2 row (id claimed in ~/Buildo-scratch/ids/MF-95); next free id **MF-96**, now also the first value on the line, the one tools read. Dated note 2026-11-19 (M-246, prior text kept; MF-93 · McFrontend queue · lane BL-SEMI2; operator, verbatim: "Mock looks good - just the questions \"Is this house one half of a semi\" should extend out as far as the boxes beneath - from a width perspective." (`~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:1188`; orchestrator reading, flagged and not the operator's words: the mock draws Q1, Q2 and Q4, so "Mock looks good" is taken to answer those three as drawn; Q3, curly apostrophes, is a copy change the mock does not draw and is NOT answered)): the line read "Next free id: **MF-93**" before this note. MF-93 is taken by the SRCH.SEMI stage 2 row (id claimed in ~/Buildo-scratch/ids/MF-93); next free id **MF-94**, now also the first value on the line, the one tools read. Dated note 2026-11-13 (M-246, prior text kept; MF-85 · McFrontend queue · lane HON; operator, verbatim: "all recommendations accepted. proceed with the plan"): the line read "Next free id: **MF-85**" before this note. MF-85 is taken by the report honesty row; next free id **MF-86**, now also the first value on the line, the one tools read. Dated note 2026-11-12 (M-246, prior text kept; McTest · McFrontend queue · lane R; operator, verbatim: "All recommendations accepted as long as they are complaint and are standardized, observable, scalable, accurate and understandable ie simple and understandable.  Ensure the least amount of code and use schema's", McTest D-10 a; ids by orchestrator D-53 and the id ledger ~/Buildo-scratch/ids): the line read "Next free id: **MF-78**" before this note (MF-77 is the R-18 declarations row of the MF-46 follow-up). MF-78..MF-82 are taken by the five McTest rows; next free id **MF-83**, now also the first value on the line, the one tools read. Dated note 2026-11-12 (M-246, prior text kept; MF-46 follow-up · McFrontend queue · lane E; operator, verbatim: "All recommendations accepted as long as they are complaint and are standardized, observable, scalable, accurate and understandable ie simple and understandable. Ensure the least amount of code and use schema's"): the line read "Next free id: **MF-77**" before this note; MF-77 is taken by the R-18 declarations row, so the first value on the line is MF-78. Dated note 2026-11-11 (M-246, prior text kept; MF-46 · McFrontend queue · lane E; operator, verbatim: "1 y 2 y 3 ? 4y 5 y 6 y 7 y - buildo doesnt exist - focus on MaxBLD 8. y", item 1): the line read "Next free id: **MF-76**" before this note; MF-76 is taken by the MaxBLD landing row split from MF-46, so the first value on the line is MF-77. Dated note 2026-11-11 (M-246, prior text kept; MF-62 · McFrontend queue · lane E; operator, verbatim: "Mf-62 - yes"): the line read "Next free id: **MF-62**" before this note; MF-62 is taken by the "What we checked" row, so the first value on the line is MF-63. Dated note 2026-11-06 (M-246, prior text kept; operator "yes. proceed", D-9 b): MF-34 is taken by the MF-24 split; next free id **MF-35**. Dated note 2026-11-09 (prior text kept; operator, verbatim: "yes Shall I add the search-pair conversion as a queue row placed after MF-15"): MF-35 is taken by the search-pair conversion row; next free id **MF-36**. Dated note 2026-11-09 (prior text kept; MF-16 · McFrontend queue · lane T): MF-36 is taken by the MF-16 split (budget and variants); next free id **MF-37**. Dated note 2026-11-09 (prior text kept; McFrontend Phase 2 · McFrontend queue · lane R-MF41; operator rulings as quoted in the section "Phase 2" dated note): MF-37..MF-50 are taken by the McFrontend Phase 2 rows; next free id **MF-51**. MF-27..MF-29 stay unused. Dated note 2026-11-09 (M-246, prior text kept; MaxBLD page set · McFrontend queue · lane R; operator, verbatim: "add teh two queue rows"; record `~/Buildo-scratch/mcfrontend/phase1/open-questions.md`, "Operator direction 2026-11-09: the MaxBLD page set"; D-08 form): the line read "Next free id: **MF-34**" before this note (the first value had not followed the notes after it, whose last value was MF-51). MF-51 and MF-52 are taken by the MaxBLD page set rows (Tracked Lots and CoA alerts; Account); next free id **MF-53**, now also the first value on the line, the one tools read. Dated note 2026-11-09 (M-246, prior text kept; choose-your-lot map page · McFrontend queue · push-17 lane; operator, verbatim: "recommendation accepted let's add this to the task list. Are we missing any other web pages? The outstanding web page is the report itself?"; record `~/Buildo-scratch/mcfrontend/phase1/open-questions.md`, the same answer, item 2; D-08 form): the line read "Next free id: **MF-53**" before this note. MF-53 is taken by the map "choose your lot" row; next free id **MF-54**, now also the first value on the line, the one tools read. Dated note 2026-11-10 (M-246, prior text kept; MF-40 OUTPUT panel · McFrontend queue · lane MF-40 build; operator, verbatim: "MF-40 - yes an ad can run without an end date, b teh admin? c. yes d. doesnt matter", answer c; record `~/Buildo-scratch/mcfrontend/phase1/open-questions.md`, "Operator answers 2026-11-10: MF-40 OUTPUT panel questions"): the line read "Next free id: **MF-54**" before this note. MF-54 is taken by the 409 error-class row; next free id **MF-55**, now also the first value on the line, the one tools read. Dated note 2026-11-10 (M-246, prior text kept; heart an option and share link · McFrontend queue · lane R; operator, verbatim: "Let's add 4 to the queue." and "share link b"; record `~/Buildo-scratch/mcfrontend/phase1/open-questions.md`, "2026-11-10 shell items + heart" and "2026-11-10 share link"): the line read "Next free id: **MF-55**" before this note. MF-55 is taken by the favourite-option row and MF-56 by the share-link row; next free id **MF-57**, now also the first value on the line, the one tools read. Dated note 2026-11-11 (M-246, prior text kept; tonight McFrontend tasks · McFrontend queue · lane R; operator, verbatim: "did we add some new tasks from the McFrontend - I dont care about the McFrontend queue review - I want tasks added for tongihts run that are ready - McFront-end tasks.  Teh report page should be ready as well"; record `~/Buildo-scratch/mcfrontend/phase1/open-questions.md`, "2026-11-11 tonight McFrontend tasks"): the line read "Next free id: **MF-57**" before this note. MF-57 is taken by the report page v21 row, MF-58 by the mobile search legal line, MF-59 by CoA alert delivery, MF-60 by the intersection follow-up and MF-61 by serving offers into reports; next free id **MF-62**, now also the first value on the line, the one tools read. Dated note 2026-11-11 (M-246, prior text kept; navigation lock · McFrontend queue · lane R; operator, verbatim: "yes" to the navigation lock, record `~/Buildo-scratch/mcfrontend/phase1/open-questions.md`, the 2026-11-11 navigation entries): the line read "Next free id: **MF-62**" before this note. MF-62..MF-74 are held by unpushed lanes and MF-75 is taken by the navigation lock row; next free id **MF-76**, now also the first value on the line, the one tools read. Dated note 2026-11-12 (M-246, prior text kept; queue review · McFrontend queue · lane R; operator, verbatim: "queue y - discard the layer review 0-1 recap a 0-6 reseed y night y"; record `~/Buildo-scratch/queues-20261112/QUEUE-REVIEW.md` §6 and its "Operator ruling 2026-11-12" section): the line read "Next free id: **MF-83**" before this note. MF-63..MF-71 land by this commit, the rows of the never-landed queue-owed commit `c941c7761` (wf1/queue-owed-1111b) re-cut unchanged onto the tip and claimed in the id ledger. **MF-72 (the lawyer review of Terms and Privacy) is discarded by the operator on 2026-11-12** (the verbatim word above, "discard the layer review", recorded as the lawyer review row): its row is not added and the id stays retired, never reused. MF-73 is the admin preview wiring row; MF-74 is held by MF-48 Stage B (claimed in the id ledger by wf1/mf48b-1112) and its row lands with that commit; MF-83 is the report Daylight B row; next free id **MF-84**, now also the first value on the line, the one tools read. Dated note 2026-11-14 (M-246, prior text kept; McQueue clean-up · McFrontend queue · lane MQ): the first value on this line read "**MF-86**" before this note. MF-86 and MF-87 are claimed in the id ledger (`~/Buildo-scratch/ids/MF-86`, `MF-87`) and their rows are added below MF-85; next free id **MF-88**. Dated note 2026-12-02 (M-246, prior text kept; MF-109 · McFrontend queue · lane mcapp481, task-481; RR-0578, operator, verbatim: "the animation is important to run anyways till its length" (`~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2987`); RR-0665, operator, verbatim: "let's close it out as quickly as possible. Also have the next tasks ready to move" (`~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3407`)): the line read "Next free id: **MF-105**" before this note. MF-105 is held by lane mcauth476 (task-476), MF-106 and MF-107 by lane mcreport484 (task-484), MF-108 by lane mcreport486 (task-486), none yet landed; MF-109 is taken by this row (~/Buildo-scratch/ids/MF-109); MF-110 is claimed for task-487 (~/Buildo-scratch/ids/MF-110); next free id **MF-111**, now also the first value on the line, the one tools read; whichever of these rows lands last keeps the larger value. Dated note 2026-12-03 (M-246, prior text kept; MF-111 · McFrontend queue · task-492; RR-0704, operator, verbatim: "1 y 2. y 3. y 4,. y 5. y 6. y"): MF-111 is taken by the phone loading animation card (id claimed in ~/Buildo-scratch/ids/MF-111); next free id MF-112. Dated note 2026-12-03 (M-246, prior text kept; MF-112 · McFrontend queue · lane mcengine494, task-494; RR-0708, operator, verbatim: "yes to all.  Ensure TASK A/CARD A - go to the right lane as a high priority as well as TASK B - ensure the right high prioirty and the standard protocl for McLane is followed and the calculations are accurate and properly correspeond with the optin - Reality check will be key but also a double check on which report line is reading it.  As per the error.  We are lmiting new Tasks but these two are approved and do not ride n other Cards - ensure to use the study as well with the plan"): the line read "Next free id: **MF-112**" before this note. MF-112 is taken by the generated surface files row of engine card A (id claimed in ~/Buildo-scratch/ids/MF-112); next free id **MF-113**, now also the first value on the line, the one tools read. Dated note 2026-12-03 (M-246, prior text kept; MF-113 and MF-114 · McFrontend queue · tasks 497 and 499; RR-0713, operator, verbatim: "successor card as you recommend"; RR-0716, operator, verbatim: "yes to all" (`~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md`)): the line read "Next free id: **MF-113**" before this note. MF-113 is taken by the report faces card (task-497, the successor of task-491) and MF-114 by the phone animation's second half (task-499, the successor of task-492), both ids claimed in ~/Buildo-scratch/ids; next free id **MF-115**, now also the first value on the line, the one tools read. Dated note 2026-12-04 (M-246, prior text kept; MF-115 · McFrontend queue · lane mcengine495, task-495; RR-0708, `~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md`, operator, verbatim: "yes to all.  Ensure TASK A/CARD A - go to the right lane as a high priority as well as TASK B - ensure the right high prioirty and the standard protocl for McLane is followed and the calculations are accurate and properly correspeond with the optin - Reality check will be key but also a double check on which report line is reading it.  As per the error.  We are lmiting new Tasks but these two are approved and do not ride n other Cards - ensure to use the study as well with the plan"): the line read "Next free id: **MF-115**" before this note. MF-115 is taken by the report declaration row of engine card B (task-495; id claimed in ~/Buildo-scratch/ids/MF-115). Dated note 2026-12-04 (M-246, prior text kept; MF-116 · McFrontend queue · lane mcapp501, task-501; RR-0749, `~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md`, operator, verbatim: "Recommendation approved - 501A and then 501B (or new number) ensure the new task is properly labelled with prirority engine lane, optimization etc."): the line read "Next free id: **MF-116**" before this note. MF-116 is taken by the compute worker measure row (task-501; id claimed in ~/Buildo-scratch/ids/MF-116).
  export: none above the line
docs/specs/02-web-admin/135_mcfrontend_decisions_register.md:17: **Next free id:** `FE-73`. Dated note 2026-12-20 (M-246, prior text kept; MF-142 · McFrontend queue · lane mcreno554, task-554 C2; RR-1224, RR-1225; Spec 135 rule 3 form): the line read "Next free id: FE-72" before this note; FE-72 (the From above and From the side views on the six renovation options and the Back figures on Addition Back) is taken by this card (id claimed in ~/Buildo-scratch/ids/FE-72) and lands with its lock, so the first value on the line, the one the Spec 136 generator reads, is FE-73. Dated note 2026-12-20 (M-246, prior text kept; MF-141 · McFrontend queue · lane mcreno138, task-138 C2; RR-1222, RR-1226; Spec 135 rule 3 form): the line read "Next free id: FE-71" before this note; FE-71 (the six renovation option sections) is taken by this card (id claimed in ~/Buildo-scratch/ids/FE-71) and lands with its lock, so the first value on the line, the one the Spec 136 generator reads, is FE-72. Dated note 2026-12-20 (M-246, prior text kept; MF-140 · McFrontend queue · lane mcreport553, task-553 C2; RR-1192 item 3, RR-1195; Spec 135 rule 3 form): the line read "Next free id: FE-70" before this note; FE-70 (the Building bigger sheet) is taken by this card (id claimed in ~/Buildo-scratch/ids/FE-70) and lands with its lock, so the first value on the line, the one the Spec 136 generator reads, is FE-71. Dated note 2026-12-11 (M-246, prior text kept; MF-135 · McFrontend queue · lane mcreport525, task-525 C2; RR-1011 item 2; Spec 135 rule 3 form): the line read "Next free id: FE-69" before this note; FE-69 (the concept gallery and See blueprint) is taken by this card (id claimed in ~/Buildo-scratch/ids/FE-69) and lands with its lock, so the first value on the line, the one the Spec 136 generator reads, is FE-70. Dated note 2026-12-11 (M-246, prior text kept; MF-125 · McFrontend queue · lane mcreport520, task-520 C1; RR-1068; Spec 135 rule 3 form): the line read "Next free id: FE-68" before this note; FE-68 (the bylaw_results source) is taken by this card (id claimed in ~/Buildo-scratch/ids/FE-68) and lands with its lock, so the first value on the line, the one the Spec 136 generator reads, is FE-69. Dated note 2026-12-08 (M-246, prior text kept; MF-122 · McFrontend queue · lane mcreport519, task-519 C1; RR-0867 item 2; Spec 135 rule 3 form): the line read "Next free id: FE-67" before this note; FE-67 (the neighbours project cards) is taken by this card (id claimed in ~/Buildo-scratch/ids/FE-67) and lands with its lock, so the first value on the line, the one the Spec 136 generator reads, is FE-68. Dated note 2026-12-07 (M-246, prior text kept; MF-121 · McFrontend queue · lane mcreport518, task-518 commit 1a; RR-0866, RR-0867 item 1; Spec 135 rule 3 form): the line read "Next free id: FE-66" before this note; FE-66 (the neighbourhoods source) is taken by this card (id claimed in ~/Buildo-scratch/ids/FE-66) and lands with its lock, so the first value on the line, the one the Spec 136 generator reads, is FE-67. Dated note 2026-12-04 (M-246, prior text kept; MF-110 · McFrontend queue · lane mcreport500, task-500 commit 3; RR-0667 ASK 1; Spec 135 rule 3 form): the line read "Next free id: FE-65" before this note; FE-65 (the coa_neighbours source) is taken by this card (id claimed in ~/Buildo-scratch/ids/FE-65) and lands with its lock, so the first value on the line, the one the Spec 136 generator reads, is FE-66. Dated note 2026-12-01 (M-246, prior text kept; MF-106 · McFrontend queue · lane mcreport484, task-484 footer date commit; RR-0661 Q2, RR-0664; Spec 135 rule 3 form): the line read "Next free id: FE-64" before this note; FE-64 (the footer data date source) is taken by this card (id claimed in ~/Buildo-scratch/ids/FE-64) and lands with its lock, so the first value on the line, the one the Spec 136 generator reads, is FE-65. Dated note 2026-12-01 (M-246, prior text kept; MF-106 · McFrontend queue · lane mcreport484, task-484 commit 5; RR-0661 A1, RR-0662; Spec 135 rule 3 form): the line read "Next free id: FE-63" before this note; FE-63 (the favourite heart) is taken by this card (id claimed in ~/Buildo-scratch/ids/FE-63) and lands with its lock, so the first value on the line, the one the Spec 136 generator reads, is FE-64. Dated note 2026-11-29 (M-246, prior text kept; MF-100 · McFrontend queue · lane BL-MCWEB474, task-474; RR-0549, operator, verbatim: "1-5 the with examples are much better. They are all approved" (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2840); Spec 135 rule 3 form): the line read "Next free id: FE-61" before this note; FE-61 (the one Daylight table, RR-0546) and FE-62 (parts N1 to N5, RR-0549) are taken by card 9 (ids claimed in ~/Buildo-scratch/ids/FE-61 and FE-62), so the first value on the line, the one the Spec 136 generator reads, is FE-63. Dated note 2026-11-28 (M-246, prior text kept; MF-52 · McFrontend queue · lane BL-MCWEB468, task-468; RR-0547, operator, verbatim: "1. approved - form button on web Account page 2. approved 3. done." (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2830); Spec 135 rule 3 form): the line read "Next free id: FE-60" before this note; FE-60 is taken by the act key of the static action part (id claimed in ~/Buildo-scratch/ids/FE-60), so the first value on the line, the one the Spec 136 generator reads, is FE-61. Dated note 2026-11-28 (M-246, prior text kept; MF-86 · McFrontend queue · lane BL-MCWEB466, task-466; RR-0541, operator, verbatim: "Sorry, use the existing stripe prices.  All the mocks are approved. Daylight only.  Page after purchase A. New parts. Approved" (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2791); Spec 135 rule 3 form): the line read "Next free id: FE-59" before this note; FE-59 is taken by the static page contract growth of the plans pages (id claimed in ~/Buildo-scratch/ids/FE-59), so the first value on the line, the one the Spec 136 generator reads, is FE-60. Dated note 2026-11-23 (M-246, prior text kept; MF-96 · McFrontend queue · lane BL-HB446, task-446; RR-0395, operator, verbatim: "Agreed. Plan approved"; Spec 135 rule 3 form): the line read "Next free id: FE-58" before this note; FE-58 is taken by the OWED R-22 row (task-446), so the first value on the line, the one the Spec 136 generator reads, is FE-59. Dated note 2026-11-22 (M-246, prior text kept; MF-95 · McFrontend queue · lane BL-HB430, task-430; RR-0384, operator, verbatim: "Approved"; Spec 135 rule 3 form): the line read "Next free id: FE-45" before this note; FE-45..FE-57 are taken by the thirteen OWED rows of the RR-0384 list (task-430), so the first value on the line, the one the Spec 136 generator reads, is FE-58. FE-45 is also held by lane BL-MFRULES (task-388) on an unlanded branch: whichever of the two lands second renumbers its rows to the next free id at landing and rewrites this line by a dated note (task-430 plan section 17.5; ids FE-46..FE-58 claimed in ~/Buildo-scratch/ids for that case). Dated note 2026-11-12 (M-246, prior text kept; MF-78 · McFrontend queue · lane R; operator, verbatim: "All recommendations accepted as long as they are complaint and are standardized, observable, scalable, accurate and understandable ie simple and understandable.  Ensure the least amount of code and use schema's"; Spec 135 rule 3 form): the line read "Next free id: FE-40" before this note; FE-40 is taken by the McTest row (MF-78), so the first value on the line, the one the Spec 136 generator reads, is FE-41. Dated note 2026-11-12 (M-246, prior text kept; MB-94 · McBylaws queue · engine-inputs lane; operator, verbatim: "D all as recommended - please ensure this is addedd to the McFrontend decisions"; record `~/Buildo-scratch/mcfrontend/phase1/open-questions.md`, "Engine inputs (cost / build bigger / neighbours) — rulings 2026-11-12"): the line read "Next free id: FE-38" before this note. FE-38 (EI-D1) and FE-39 (EI-D2..EI-D8) are taken by the engine-inputs rulings, so the first value on the line, the one the Spec 136 generator reads, is FE-40. Dated note 2026-11-11 (M-246, prior text kept; MF-76 · McFrontend queue · lane E; operator D-2 (a), verbatim "1 y 2 y 3 ? 4y 5 y 6 y 7 y - buildo doesnt exist - focus on MaxBLD 8. y"; Spec 135 rule 3 form of the D-08 flips): the line read "Next free id: FE-37" before this note; FE-37 is taken by the STATIC server reads row (MF-76, the Spec 128 §4 escalation of this date), so the first value on the line, the one the Spec 136 generator reads, is FE-38. Dated note 2026-11-11 (M-246, prior text kept; MF-75 · McFrontend queue · lane R; Spec 126 §0b item 11 dated note 2026-11-11, which held the FE-36 row text "until FE-35 lands"; Spec 135 rule 3 form of the D-08 flips): the line read "Next free id: FE-36" before this note; FE-36 is taken by the "Navigation is a route" row (MF-75), landed from the row text in Spec 126 §0b item 11 unchanged now that FE-35 is in the register below it, so the first value on the line, the one the Spec 136 generator reads, is FE-37. Dated note 2026-11-11 (M-246, prior text kept; MF-62; operator, verbatim: "x-1 a of course, x-2 a x-3 a x-4 a - build this into McFront-end specs and rulings and handbook"; Spec 135 rule 3 form of the D-08 flips): the line read "Next free id: FE-35" before this note; FE-35 is taken by the "What we checked" row (MF-62; first committed as FE-38 in 90f5e8d72 while FE-35..FE-37 were reserved for MF-44, MF-19 and MF-48, none of which used an FE row; renumbered to the next free id after FE-34), so the first value on the line, the one the Spec 136 generator reads, is FE-36. Dated note 2026-11-11 (M-246, prior text kept; MF-57; operator, verbatim: "y to all as built", D-A (a); Spec 135 rule 3 form of the D-08 flips): the line read "Next free id: FE-34" before this note; FE-34 is taken by the report page contract row (MF-57 below), so the first value on the line, the one the Spec 136 generator reads, is FE-35. Dated note 2026-11-09 (M-246, prior text kept; MF-42; operator, verbatim: "P42 decisions approved" and "approved smaller version"; P42-D5 a; Spec 135 rule 3 form of the D-08 flips): the line read "Next free id: FE-33" before this note; FE-33 is taken by the render-smoke row (MF-42 below), so the first value on the line, the one the Spec 136 generator reads, is FE-34. Dated note 2026-11-09 (M-246, prior text kept; next free id line, D-16; Spec 135 rule 3 form of the D-08 flips): the line read "Next free id: FE-31" before this note; it reads FE-33 because FE-31 and FE-32 are taken (MF-41 note below), so the first value on the line is the one the Spec 136 generator reads. Dated note 2026-11-09 (M-246, prior text kept; MF-41): FE-31 and FE-32 are taken by the McFrontend Phase 2 rows; next free id **`FE-33`**.
  export: none above the line
docs/specs/02-web-admin/126_maxbld_surface_standard.md:903: ### 11a.9 User-input fields (shared, not private)
  export: none above the line
docs/specs/02-web-admin/136_mcfrontend_handbook.md:46: - **fe.05** P4 Single source: the front end may show more, never derive differently; every number from McBylaws; no maths in the UI.
  export: none above the line
src/tests/surfaces/surface-conformance.logic.test.ts:311: expect(d.note).toBe('S-desc ok (examined 40 in scope: converted 26, pending 3, parked 7, report 4)'); // MF-19 plan v3 (2026-11-15): + report_lot_size_entry_area; MF-53: the map page converted; SEMI-B (dated 2026-11-13): + the one-question page
  export: vendorProblems at line 270
src/tests/surfaces/surface-validate.logic.test.ts:114: expect(r.stdout).toBe('surface-validate current; S-gen ok · S-golden ok (18 states x 4; owed 13 states / 52 files) · S-parity ok · binding ok · closed-status ok · budget WAITS MF-08 · S-desc ok (examined 40 in scope: converted 26, pending 3, parked 7, report 4) · S-screen ok (26 surfaces, 148 goldens) · S-sbind ok (26 surfaces, 715 strings) · S-page ok (4 of 4 screens)\n'); // task-271 McApp card 2 (dated 2026-11-26; PLAN-271-v2 section 4; RR-0525, RR-0526): the Account S-073 converted (converted 19 -> 20, parked 9 -> 8; 7 goldens and 18 strings) and the Opening's 3 goldens and 11 strings (108 -> 118 goldens, 450 -> 479 strings; S-page 3 -> 4); prior pin: converted 19, parked 9, 19 surfaces, 108 goldens, 450 strings, 3 of 3 screens. // MF-19 plan v3 (2026-11-15): + the area form (report_lot_size_entry_area: 6 web goldens, content strings 398 -> 417); MF-19: +2 FORM surfaces; SEMI-B (dated 2026-11-13): + the one-question page (8 mobile goldens, 15 strings; red: docs/reports/red-evidence/SEMI-B/count-locks-red.txt) (red: docs/reports/red-evidence/MF-19/count-locks-red.txt) // task-474 output review r6 p10#1 (dated 2026-11-30): S-sbind 667 -> 669 strings, the pin surface-conformance.logic.test.ts already holds after the board merge 503fdee31; prior pin 667 strings.
  export: none above the line
src/tests/surfaces/admin-media.golden.test.ts:43: expect(fresh.size).toBe(93); // SRCH.A6 (task-320; dated 2026-11-19): 69 -> 70, the search state hit (golden reports_left) web golden; MF-19 plan v3 (2026-11-15): + the area form's 6 web goldens (63 -> 69); MF-76: + the landing's 2 web goldens
  export: plainProblems at line 21
src/tests/control-panel.logic.test.ts:72: const EXPECTED_LOGIC_VAR_KEYS = [
  export: none above the line
src/tests/parcel-tool-gate.logic.test.ts:48: it('G6 lookup and lot-size call parcelToolAccess and hold no ACTIVE_SUBSCRIPTION_STATUSES test; the helper holds it', () => {
  export: none above the line
scripts/analysis/rule-lists.json:136: "globs": ["src/app/api/admin/media/[asset_id]/route.ts", "src/app/api/admin/media/route.ts", "src/app/api/admin/parcels/lookup/route.ts", "src/app/api/admin/parcels/lot-size/revert/route.ts", "src/app/api/admin/placements/advertisers/route.ts", "src/app/api/admin/placements/offers/route.ts", "src/app/api/admin/placements/route.ts", "src/app/api/parcels/entitlement/route.ts", "src/app/api/parcels/lookup/route.ts", "src/app/api/parcels/lot-size/route.ts", "src/app/api/parcels/tracked/route.ts"],
  export: none above the line
scripts/surfaces/_schema/converted-surfaces.json:5: "expected_count": 40
  export: none above the line

Stated limit: a reader is found by grep, one hop; a path built at run time from strings or constants, a basename-only mention and a reader of a reader are not listed; the writers are the fold's generated set only; the list does not judge a reader.
