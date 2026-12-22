READERS at HEAD of 211 Files path(s) (scripts/analysis/plan-readers.mjs; task-541 P1)
migrations/349_user_tracked_lots_saved_concept.sql: absent at HEAD
migrations/350_placements_ad_positions.sql: absent at HEAD
src/tests/migration-349-350-adopt-stored.infra.test.ts: absent at HEAD
mobile/__tests__/useConceptHeart.hook.test.tsx: absent at HEAD
scripts/analysis/bylaw-validation/coa-expected/prereg-MF-157-1.json: absent at HEAD
docs/reports/panels/MF-157.json: absent at HEAD
docs/reports/red-evidence/MF-157/: absent at HEAD

## importer (64)
mobile/app/(app)/parcel-tool/[parcelId].tsx:29  mobile/src/hooks/useTrackedLots.ts  imports it
mobile/app/(app)/parcel-tool/account.tsx:22  mobile/src/hooks/useTrackedLots.ts  imports it
mobile/app/(app)/parcel-tool/tracked.tsx:16  mobile/src/hooks/useTrackedLots.ts  imports it
mobile/app/(app)/parcel-tool/tracked.tsx:17  mobile/src/lib/trackedLots.ts  imports it
mobile/src/components/surfaces/TrackedBinding.tsx:44  mobile/src/lib/trackedLots.ts  imports it
mobile/src/hooks/useTrackedLots.ts:33  mobile/src/lib/trackedLots.ts  imports it
scripts/analysis/bylaw/code-link.mjs:30  src/lib/db/generated/schema.ts  reads as text
scripts/analysis/report-schema.mjs:39  scripts/surfaces/_schema/report-v2.decl.json  reads as text
scripts/analysis/src-sql-ledger.mjs:65  scripts/steps/_schema/src-sql-ledger.json  reads as text
scripts/surfaces/emit-mobile-surfaces.mjs:21  scripts/surfaces/_schema/report-presentation.json  reads as text
scripts/surfaces/house-details-golden-capture.ts:26  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  reads as text
scripts/surfaces/report-page-capture.ts:61  scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json  reads as text
scripts/surfaces/report-page-capture.ts:229  src/tests/fixtures/surfaces/report/loading_checked.mobile.json  reads as text
scripts/violations/generate-surface-registry.mjs:72  src/lib/db/generated/schema.ts  reads as text
scripts/violations/generate-surface-registry.mjs:74  docs/reports/generated/127-surface-registry.md  reads as text
scripts/violations/generate-surface-registry.mjs:86  docs/reports/generated/127-surface-review-queue.md  reads as text
src/app/admin/placements-preview/page.tsx:12  src/lib/placements/preview.ts  imports it
src/app/admin/report-preview/goldens.ts:5  src/tests/fixtures/surfaces/report/permitted.web.json  imports it
src/app/admin/report-preview/goldens.ts:6  src/tests/fixtures/surfaces/report/not_permitted.web.json  imports it
src/app/admin/report-preview/goldens.ts:7  src/tests/fixtures/surfaces/report/not_evaluated.web.json  imports it
src/app/admin/report-preview/goldens.ts:8  src/tests/fixtures/surfaces/report/variant_flat.web.json  imports it
src/app/admin/report-preview/goldens.ts:9  src/tests/fixtures/surfaces/report/variant_pitched_a.web.json  imports it
src/app/admin/report-preview/goldens.ts:10  src/tests/fixtures/surfaces/report/variant_pitched_b.web.json  imports it
src/app/admin/report-preview/goldens.ts:11  src/tests/fixtures/surfaces/report/at_least.web.json  imports it
src/app/admin/report-preview/goldens.ts:12  src/tests/fixtures/surfaces/report/loading.web.json  imports it
src/app/admin/report-preview/goldens.ts:13  src/tests/fixtures/surfaces/report/miss.web.json  imports it
src/app/admin/report-preview/goldens.ts:14  src/tests/fixtures/surfaces/report/error.web.json  imports it
src/app/admin/report-preview/goldens.ts:15  src/tests/fixtures/surfaces/report/ad_slot_present.web.json  imports it
src/app/admin/report-preview/goldens.ts:16  src/tests/fixtures/surfaces/report/ad_slot_absent.web.json  imports it
src/app/admin/report-preview/goldens.ts:17  src/tests/fixtures/surfaces/report/images_present.web.json  imports it
src/app/admin/report-preview/goldens.ts:18  src/tests/fixtures/surfaces/report/images_empty.web.json  imports it
src/app/admin/report-preview/goldens.ts:20  src/tests/fixtures/surfaces/report/loading_checked.web.json  imports it
src/app/admin/report-preview/goldens.ts:21  src/tests/fixtures/surfaces/report/loading_checked_gated.web.json  imports it
src/app/admin/report-preview/goldens.ts:27  src/tests/fixtures/report-page/v21.mobile.json  imports it
src/app/admin/report-preview/goldens.ts:28  src/tests/fixtures/report-page/v21.web.json  imports it
src/app/admin/report-preview/goldens.ts:29  src/tests/fixtures/report-page/v21.admin.json  imports it
src/app/admin/report-preview/goldens.ts:30  src/tests/fixtures/report-page/v21.pdf.json  imports it
src/app/api/parcels/tracked/route.ts:29  src/lib/parcels/tracked.ts  imports it
src/app/api/parcels/tracked/route.ts:30  src/app/api/parcels/tracked/types.ts  imports it
src/components/report/ReportView.tsx:10  scripts/surfaces/_schema/report-presentation.json  imports it
src/components/surfaces/web/StaticBinding.tsx:86  scripts/surfaces/_schema/report-presentation.json  imports it
src/lib/db/generated/relations.ts:2  src/lib/db/generated/schema.ts  imports it
src/lib/parcels/lookup-flow.ts:35  src/lib/report-projection/pictures.ts  imports it
src/lib/parcels/lot-size-entry.ts:23  scripts/surfaces/_schema/report-presentation.json  imports it
src/lib/parcels/report-record.ts:30  src/lib/report-projection/pictures.ts  imports it
src/lib/placements/contract.ts:12  scripts/surfaces/_schema/placements-contract.json  imports it
src/lib/placements/contract.ts:13  scripts/surfaces/_schema/ad-contract.json  imports it
src/lib/placements/contract.ts:14  scripts/surfaces/_schema/report-presentation.json  imports it
src/lib/placements/list.ts:12  scripts/surfaces/_schema/ad-contract.json  imports it
src/lib/placements/preview.ts:12  src/tests/fixtures/surfaces/report/ad_slot_present.web.json  imports it
src/lib/placements/preview.ts:13  src/tests/fixtures/surfaces/report/not_permitted.web.json  imports it
src/lib/placements/surfaces.ts:6  scripts/surfaces/parcel_admin/F04/surfaces/admin_offers.descriptor.json  imports it
src/lib/placements/surfaces.ts:8  scripts/surfaces/parcel_admin/F04/surfaces/admin_placements.content.json  imports it
src/lib/placements/surfaces.ts:9  scripts/surfaces/parcel_admin/F04/surfaces/admin_offers.content.json  imports it
src/lib/placements/surfaces.ts:11  scripts/surfaces/_schema/placements-contract.json  imports it
src/lib/report-projection/project.ts:25  scripts/surfaces/_schema/report-v2.decl.json  imports it
src/lib/report-projection/project.ts:26  scripts/surfaces/_schema/report-presentation.json  imports it
src/lib/report-projection/project.ts:43  src/lib/report-projection/pictures.ts  imports it
src/lib/report-projection/read-stored.ts:29  src/lib/report-projection/pictures.ts  imports it
src/lib/surfaces/maxbld-account.ts:30  src/lib/parcels/tracked.ts  imports it
src/lib/surfaces/maxbld-landing.ts:35  scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json  imports it
src/lib/surfaces/report/data.ts:7  scripts/surfaces/_schema/report-v2.decl.json  imports it
src/lib/surfaces/report/data.ts:8  scripts/surfaces/_schema/report-presentation.json  imports it
src/lib/surfaces/report/data.ts:10  scripts/surfaces/_schema/ad-contract.json  imports it

## test (28)
mobile/__tests__/accountPage.behaviour.test.tsx:28  mobile/src/hooks/useTrackedLots.ts  imports it
mobile/__tests__/reportChecked.behaviour.test.tsx:35  mobile/src/hooks/useTrackedLots.ts  imports it
mobile/__tests__/reportPage.behaviour.test.tsx:18  mobile/src/hooks/useTrackedLots.ts  imports it
mobile/__tests__/reportScreen.gateStability.behaviour.test.tsx:29  mobile/src/hooks/useTrackedLots.ts  imports it
mobile/__tests__/reportScreen.mount.behaviour.test.tsx:45  mobile/src/hooks/useTrackedLots.ts  imports it
mobile/__tests__/semiQuestionPage.behaviour.test.tsx:48  mobile/src/hooks/useTrackedLots.ts  imports it
mobile/__tests__/trackedLotRowLegacyHide.behaviour.test.tsx:22  mobile/src/hooks/useTrackedLots.ts  imports it
mobile/__tests__/trackedLots.test.ts:9  mobile/src/lib/trackedLots.ts  imports it
mobile/__tests__/trackedPage.behaviour.test.tsx:26  mobile/src/hooks/useTrackedLots.ts  imports it
mobile/__tests__/useTrackedLots.test.ts:14  mobile/src/hooks/useTrackedLots.ts  imports it
mobile/__tests__/useTrackedLots.test.ts:15  mobile/src/lib/trackedLots.ts  imports it
src/tests/customer-report-read.logic.test.ts:979  src/lib/parcels/tracked.ts  imports it
src/tests/db/user-tracked-lots.db.test.ts:19  src/lib/parcels/tracked.ts  imports it
src/tests/parcel-routes.security.test.ts:71  src/app/api/parcels/tracked/route.ts  imports it
src/tests/parcels-lookup-page.logic.test.ts:51  src/lib/report-projection/pictures.ts  imports it
src/tests/parcels-lookup-page.logic.test.ts:52  src/lib/report-projection/pictures.ts  imports it
src/tests/parcels-lookup-page.logic.test.ts:63  src/lib/report-projection/pictures.ts  imports it
src/tests/parcels-tracked.infra.test.ts:82  src/app/api/parcels/tracked/route.ts  imports it
src/tests/parcels-tracked.infra.test.ts:83  src/lib/parcels/tracked.ts  imports it
src/tests/parcels-tracked.infra.test.ts:84  mobile/src/lib/trackedLots.ts  imports it
src/tests/placements-preview.logic.test.ts:19  src/lib/placements/preview.ts  imports it
src/tests/report-lot-size-rule.logic.test.ts:35  src/lib/parcels/tracked.ts  imports it
src/tests/report-pictures.logic.test.ts:12  src/lib/report-projection/pictures.ts  imports it
src/tests/report-pictures.logic.test.ts:14  src/lib/report-projection/pictures.ts  imports it
src/tests/report-pictures.property.test.ts:6  src/lib/report-projection/pictures.ts  imports it
src/tests/surfaces/report-favourite.logic.test.ts:23  src/app/api/parcels/tracked/types.ts  imports it
src/tests/surfaces/report-page.logic.test.ts:1270  scripts/surfaces/_schema/report-presentation.json  imports it
src/tests/surfaces/report-page.logic.test.ts:1271  scripts/surfaces/_schema/report-presentation.json  imports it

## snapshot or golden (1611)
docs/reports/golden/assert_data_bounds/pre/coa.json  docs/reports/2026-09-12-batch1-i2-assert-data-bounds-assessment.md  read at src/tests/steps/assert_data_bounds/violations.test.ts:70
docs/reports/golden/assert_data_bounds/pre/deep_scrapes.json  docs/reports/2026-09-12-batch1-i2-assert-data-bounds-assessment.md  read at src/tests/steps/assert_data_bounds/violations.test.ts:70
docs/reports/golden/assert_data_bounds/pre/permits.json  docs/reports/2026-09-12-batch1-i2-assert-data-bounds-assessment.md  read at src/tests/steps/assert_data_bounds/violations.test.ts:70
docs/reports/golden/assert_data_bounds/pre/sources.json  docs/reports/2026-09-12-batch1-i2-assert-data-bounds-assessment.md  read at src/tests/steps/assert_data_bounds/violations.test.ts:70
docs/reports/golden/assert_data_bounds/pre/standalone.json  docs/reports/2026-09-12-batch1-i2-assert-data-bounds-assessment.md  read at src/tests/steps/assert_data_bounds/violations.test.ts:70
docs/reports/golden/assert_global_coverage/pre/coa.json  docs/reports/2026-09-11-batch1-i1-assert-global-coverage-assessment.md  read at src/tests/steps/assert_global_coverage/violations.test.ts:59
docs/reports/golden/assert_global_coverage/pre/permits.json  docs/reports/2026-09-11-batch1-i1-assert-global-coverage-assessment.md  read at src/tests/steps/assert_global_coverage/violations.test.ts:59
docs/reports/golden/assert_global_coverage/pre/sources.json  docs/reports/2026-09-11-batch1-i1-assert-global-coverage-assessment.md  read at src/tests/steps/assert_global_coverage/violations.test.ts:59
docs/reports/golden/assert_global_coverage/pre/standalone.json  docs/reports/2026-09-11-batch1-i1-assert-global-coverage-assessment.md  read at src/tests/steps/assert_global_coverage/violations.test.ts:59
docs/reports/golden/assert_schema/coa.new.json  docs/reports/2026-08-25-pilot1-assert-schema-assessment.md  read at src/tests/steps/assert_schema/violations.test.ts:54
docs/reports/golden/assert_schema/coa.old-1.json  docs/reports/2026-08-25-pilot1-assert-schema-assessment.md  read at src/tests/steps/assert_schema/violations.test.ts:54
docs/reports/golden/assert_schema/coa.old-2.json  docs/reports/2026-08-25-pilot1-assert-schema-assessment.md  read at src/tests/steps/assert_schema/violations.test.ts:54
docs/reports/golden/assert_schema/explained-diffs.json  docs/reports/2026-08-25-pilot1-assert-schema-assessment.md  read at src/tests/steps/assert_schema/violations.test.ts:54
docs/reports/golden/assert_schema/permits.new.json  docs/reports/2026-08-25-pilot1-assert-schema-assessment.md  read at src/tests/steps/assert_schema/violations.test.ts:54
docs/reports/golden/assert_schema/permits.old-1.json  docs/reports/2026-08-25-pilot1-assert-schema-assessment.md  read at src/tests/steps/assert_schema/violations.test.ts:54
docs/reports/golden/assert_schema/permits.old-2.json  docs/reports/2026-08-25-pilot1-assert-schema-assessment.md  read at src/tests/steps/assert_schema/violations.test.ts:54
docs/reports/golden/assert_schema/post-wf3f/coa.json  docs/reports/2026-08-25-pilot1-assert-schema-assessment.md  read at src/tests/steps/assert_schema/violations.test.ts:54
docs/reports/golden/assert_schema/post-wf3f/permits.json  docs/reports/2026-08-25-pilot1-assert-schema-assessment.md  read at src/tests/steps/assert_schema/violations.test.ts:54
docs/reports/golden/assert_schema/post-wf3f/run-coa.log  docs/reports/2026-08-25-pilot1-assert-schema-assessment.md  read at src/tests/steps/assert_schema/violations.test.ts:54
docs/reports/golden/assert_schema/post-wf3f/run-permits.log  docs/reports/2026-08-25-pilot1-assert-schema-assessment.md  read at src/tests/steps/assert_schema/violations.test.ts:54
docs/reports/golden/assert_schema/post-wf3f/run-sources.log  docs/reports/2026-08-25-pilot1-assert-schema-assessment.md  read at src/tests/steps/assert_schema/violations.test.ts:54
docs/reports/golden/assert_schema/post-wf3f/run-standalone.log  docs/reports/2026-08-25-pilot1-assert-schema-assessment.md  read at src/tests/steps/assert_schema/violations.test.ts:54
docs/reports/golden/assert_schema/post-wf3f/sources.json  docs/reports/2026-08-25-pilot1-assert-schema-assessment.md  read at src/tests/steps/assert_schema/violations.test.ts:54
docs/reports/golden/assert_schema/post-wf3f/standalone.json  docs/reports/2026-08-25-pilot1-assert-schema-assessment.md  read at src/tests/steps/assert_schema/violations.test.ts:54
docs/reports/golden/assert_schema/post/coa.json  docs/reports/2026-08-25-pilot1-assert-schema-assessment.md  read at src/tests/steps/assert_schema/violations.test.ts:54
docs/reports/golden/assert_schema/post/permits.json  docs/reports/2026-08-25-pilot1-assert-schema-assessment.md  read at src/tests/steps/assert_schema/violations.test.ts:54
docs/reports/golden/assert_schema/post/sources.json  docs/reports/2026-08-25-pilot1-assert-schema-assessment.md  read at src/tests/steps/assert_schema/violations.test.ts:54
docs/reports/golden/assert_schema/post/standalone.json  docs/reports/2026-08-25-pilot1-assert-schema-assessment.md  read at src/tests/steps/assert_schema/violations.test.ts:54
docs/reports/golden/assert_schema/pre/coa.json  docs/reports/2026-08-25-pilot1-assert-schema-assessment.md  read at src/tests/steps/assert_schema/violations.test.ts:54
docs/reports/golden/assert_schema/pre/permits.json  docs/reports/2026-08-25-pilot1-assert-schema-assessment.md  read at src/tests/steps/assert_schema/violations.test.ts:54
docs/reports/golden/assert_schema/pre/sources.json  docs/reports/2026-08-25-pilot1-assert-schema-assessment.md  read at src/tests/steps/assert_schema/violations.test.ts:54
docs/reports/golden/assert_schema/pre/standalone.json  docs/reports/2026-08-25-pilot1-assert-schema-assessment.md  read at src/tests/steps/assert_schema/violations.test.ts:54
docs/reports/golden/assert_schema/sources.new.json  docs/reports/2026-08-25-pilot1-assert-schema-assessment.md  read at src/tests/steps/assert_schema/violations.test.ts:54
docs/reports/golden/assert_schema/sources.old-1.json  docs/reports/2026-08-25-pilot1-assert-schema-assessment.md  read at src/tests/steps/assert_schema/violations.test.ts:54
docs/reports/golden/assert_schema/sources.old-2.json  docs/reports/2026-08-25-pilot1-assert-schema-assessment.md  read at src/tests/steps/assert_schema/violations.test.ts:54
docs/reports/golden/assert_schema/standalone.new.json  docs/reports/2026-08-25-pilot1-assert-schema-assessment.md  read at src/tests/steps/assert_schema/violations.test.ts:54
docs/reports/golden/assert_schema/standalone.old-1.json  docs/reports/2026-08-25-pilot1-assert-schema-assessment.md  read at src/tests/steps/assert_schema/violations.test.ts:54
docs/reports/golden/assert_schema/standalone.old-2.json  docs/reports/2026-08-25-pilot1-assert-schema-assessment.md  read at src/tests/steps/assert_schema/violations.test.ts:54
docs/reports/golden/compute_centroids/before-image/2026-08-30T16-22-33.602Z-parcels.jsonl  docs/reports/2026-08-29-pilot6-compute-centroids-assessment.md  read at src/tests/steps/compute_centroids/violations.test.ts:98
docs/reports/golden/compute_centroids/before-image/2026-08-30T16-25-29.397Z-parcels.jsonl  docs/reports/2026-08-29-pilot6-compute-centroids-assessment.md  read at src/tests/steps/compute_centroids/violations.test.ts:98
docs/reports/golden/compute_centroids/before-image/2026-08-30T16-35-56.962Z-parcels.jsonl  docs/reports/2026-08-29-pilot6-compute-centroids-assessment.md  read at src/tests/steps/compute_centroids/violations.test.ts:98
docs/reports/golden/compute_centroids/before-image/2026-09-22T11-02-51.795Z-parcels.jsonl  docs/reports/2026-08-29-pilot6-compute-centroids-assessment.md  read at src/tests/steps/compute_centroids/violations.test.ts:98
docs/reports/golden/compute_centroids/explained-diffs.json  docs/reports/2026-08-29-pilot6-compute-centroids-assessment.md  read at src/tests/steps/compute_centroids/violations.test.ts:98
docs/reports/golden/compute_centroids/measured.json  docs/reports/2026-08-29-pilot6-compute-centroids-assessment.md  read at src/tests/steps/compute_centroids/violations.test.ts:98
docs/reports/golden/compute_centroids/post-8a/sources.json  docs/reports/2026-08-29-pilot6-compute-centroids-assessment.md  read at src/tests/steps/compute_centroids/violations.test.ts:98
docs/reports/golden/compute_centroids/post-8a/standalone.json  docs/reports/2026-08-29-pilot6-compute-centroids-assessment.md  read at src/tests/steps/compute_centroids/violations.test.ts:98
docs/reports/golden/compute_centroids/post-8b/sources.json  docs/reports/2026-08-29-pilot6-compute-centroids-assessment.md  read at src/tests/steps/compute_centroids/violations.test.ts:98
docs/reports/golden/compute_centroids/post-8b/standalone.json  docs/reports/2026-08-29-pilot6-compute-centroids-assessment.md  read at src/tests/steps/compute_centroids/violations.test.ts:98
docs/reports/golden/compute_centroids/post-8c/sources.json  docs/reports/2026-08-29-pilot6-compute-centroids-assessment.md  read at src/tests/steps/compute_centroids/violations.test.ts:98
docs/reports/golden/compute_centroids/post-8c/standalone.json  docs/reports/2026-08-29-pilot6-compute-centroids-assessment.md  read at src/tests/steps/compute_centroids/violations.test.ts:98
docs/reports/golden/compute_centroids/post/sources-full-forced-1.json  docs/reports/2026-08-29-pilot6-compute-centroids-assessment.md  read at src/tests/steps/compute_centroids/violations.test.ts:98
docs/reports/golden/compute_centroids/post/sources.json  docs/reports/2026-08-29-pilot6-compute-centroids-assessment.md  read at src/tests/steps/compute_centroids/violations.test.ts:98
docs/reports/golden/compute_centroids/post/standalone.json  docs/reports/2026-08-29-pilot6-compute-centroids-assessment.md  read at src/tests/steps/compute_centroids/violations.test.ts:98
docs/reports/golden/compute_centroids/pre/sources.json  docs/reports/2026-08-29-pilot6-compute-centroids-assessment.md  read at src/tests/steps/compute_centroids/violations.test.ts:98
docs/reports/golden/compute_centroids/pre/standalone-repeat.json  docs/reports/2026-08-29-pilot6-compute-centroids-assessment.md  read at src/tests/steps/compute_centroids/violations.test.ts:98
docs/reports/golden/compute_centroids/pre/standalone.json  docs/reports/2026-08-29-pilot6-compute-centroids-assessment.md  read at src/tests/steps/compute_centroids/violations.test.ts:98
docs/reports/golden/compute_centroids/recapture.json  docs/reports/2026-08-29-pilot6-compute-centroids-assessment.md  read at src/tests/steps/compute_centroids/violations.test.ts:98
docs/reports/golden/enrich_parcels/cohort.json  docs/reports/2026-09-04-pilot9-enrich-parcels-assessment.md  read at src/tests/steps/enrich_parcels/violations.test.ts:92
docs/reports/golden/enrich_parcels/explained-diffs.json  docs/reports/2026-09-04-pilot9-enrich-parcels-assessment.md  read at src/tests/steps/enrich_parcels/violations.test.ts:92
docs/reports/golden/enrich_parcels/g1-comparator-report.md  docs/reports/2026-09-04-pilot9-enrich-parcels-assessment.md  read at src/tests/steps/enrich_parcels/violations.test.ts:92
docs/reports/golden/enrich_parcels/g2-comparator-report.md  docs/reports/2026-09-04-pilot9-enrich-parcels-assessment.md  read at src/tests/steps/enrich_parcels/violations.test.ts:92
docs/reports/golden/enrich_parcels/h6-sixplex-recapture.md  docs/reports/2026-09-04-pilot9-enrich-parcels-assessment.md  read at src/tests/steps/enrich_parcels/violations.test.ts:92
docs/reports/golden/enrich_parcels/major-street-recapture.md  docs/reports/2026-09-04-pilot9-enrich-parcels-assessment.md  read at src/tests/steps/enrich_parcels/violations.test.ts:92
docs/reports/golden/enrich_parcels/measured.json  docs/reports/2026-09-04-pilot9-enrich-parcels-assessment.md  read at src/tests/steps/enrich_parcels/violations.test.ts:92
docs/reports/golden/enrich_parcels/p6-comparator-report.md  docs/reports/2026-09-04-pilot9-enrich-parcels-assessment.md  read at src/tests/steps/enrich_parcels/violations.test.ts:92
docs/reports/golden/enrich_parcels/phase010-enrich-hooks-recapture.md  docs/reports/2026-09-04-pilot9-enrich-parcels-assessment.md  read at src/tests/steps/enrich_parcels/violations.test.ts:92
docs/reports/golden/enrich_parcels/phase010b-post-phase-seam-recapture.md  docs/reports/2026-09-04-pilot9-enrich-parcels-assessment.md  read at src/tests/steps/enrich_parcels/violations.test.ts:92
docs/reports/golden/enrich_parcels/post/none_incremental.json  docs/reports/2026-09-04-pilot9-enrich-parcels-assessment.md  read at src/tests/steps/enrich_parcels/violations.test.ts:92
docs/reports/golden/enrich_parcels/post/sources_run1.json  docs/reports/2026-09-04-pilot9-enrich-parcels-assessment.md  read at src/tests/steps/enrich_parcels/violations.test.ts:92
docs/reports/golden/enrich_parcels/pre/sources_run1.json  docs/reports/2026-09-04-pilot9-enrich-parcels-assessment.md  read at src/tests/steps/enrich_parcels/violations.test.ts:92
docs/reports/golden/enrich_parcels/pre/sources_run2.json  docs/reports/2026-09-04-pilot9-enrich-parcels-assessment.md  read at src/tests/steps/enrich_parcels/violations.test.ts:92
docs/reports/golden/enrich_parcels/pre/standalone.json  docs/reports/2026-09-04-pilot9-enrich-parcels-assessment.md  read at src/tests/steps/enrich_parcels/violations.test.ts:92
docs/reports/golden/enrich_parcels/recapture.json  docs/reports/2026-09-04-pilot9-enrich-parcels-assessment.md  read at src/tests/steps/enrich_parcels/violations.test.ts:92
docs/reports/golden/enrich_parcels/wf3-counter-sources-recapture.md  docs/reports/2026-09-04-pilot9-enrich-parcels-assessment.md  read at src/tests/steps/enrich_parcels/violations.test.ts:92
docs/reports/golden/enrich_parcels/wf3-phase-deadline-recapture.md  docs/reports/2026-09-04-pilot9-enrich-parcels-assessment.md  read at src/tests/steps/enrich_parcels/violations.test.ts:92
docs/reports/golden/link_massing/before-image/2026-08-29T00-49-52.392Z-parcel_buildings.jsonl  docs/reports/2026-08-27-pilot3-link-massing-assessment.md  read at src/tests/steps/link_massing/violations.test.ts:91
docs/reports/golden/link_massing/before-image/2026-08-30T12-41-05.656Z-parcel_buildings.jsonl  docs/reports/2026-08-27-pilot3-link-massing-assessment.md  read at src/tests/steps/link_massing/violations.test.ts:91
docs/reports/golden/link_massing/before-image/2026-09-03T22-21-20.851Z-parcel_buildings.jsonl  docs/reports/2026-08-27-pilot3-link-massing-assessment.md  read at src/tests/steps/link_massing/violations.test.ts:91
docs/reports/golden/link_massing/before-image/2026-10-09T20-18-32.254Z-parcel_buildings.jsonl  docs/reports/2026-08-27-pilot3-link-massing-assessment.md  read at src/tests/steps/link_massing/violations.test.ts:91
docs/reports/golden/link_massing/cohort.json  docs/reports/2026-08-27-pilot3-link-massing-assessment.md  read at src/tests/steps/link_massing/violations.test.ts:91
docs/reports/golden/link_massing/explained-diffs.json  docs/reports/2026-08-27-pilot3-link-massing-assessment.md  read at src/tests/steps/link_massing/violations.test.ts:91
docs/reports/golden/link_massing/healing/recipe.json  docs/reports/2026-08-27-pilot3-link-massing-assessment.md  read at src/tests/steps/link_massing/violations.test.ts:91
docs/reports/golden/link_massing/measured.json  docs/reports/2026-08-27-pilot3-link-massing-assessment.md  read at src/tests/steps/link_massing/violations.test.ts:91
docs/reports/golden/link_massing/post/cohort-heal.json  docs/reports/2026-08-27-pilot3-link-massing-assessment.md  read at src/tests/steps/link_massing/violations.test.ts:91
docs/reports/golden/link_massing/post/cohort-heal.json  scripts/steps/_schema/src-sql-ledger.json  read at src/tests/gate-consumer-registry.infra.test.ts:223
docs/reports/golden/link_massing/post/sources-full-forced-1.json  docs/reports/2026-08-27-pilot3-link-massing-assessment.md  read at src/tests/steps/link_massing/violations.test.ts:91
docs/reports/golden/link_massing/post/sources-full-forced-1.json  scripts/steps/_schema/src-sql-ledger.json  read at src/tests/gate-consumer-registry.infra.test.ts:223
docs/reports/golden/link_massing/post/sources-full.json  docs/reports/2026-08-27-pilot3-link-massing-assessment.md  read at src/tests/steps/link_massing/violations.test.ts:91
docs/reports/golden/link_massing/post/sources-full.json  scripts/steps/_schema/src-sql-ledger.json  read at src/tests/gate-consumer-registry.infra.test.ts:223
docs/reports/golden/link_massing/post/standalone.json  docs/reports/2026-08-27-pilot3-link-massing-assessment.md  read at src/tests/steps/link_massing/violations.test.ts:91
docs/reports/golden/link_massing/post/standalone.json  scripts/steps/_schema/src-sql-ledger.json  read at src/tests/gate-consumer-registry.infra.test.ts:223
docs/reports/golden/link_massing/pre/sources-full-forced-1.json  docs/reports/2026-08-27-pilot3-link-massing-assessment.md  read at src/tests/steps/link_massing/violations.test.ts:91
docs/reports/golden/link_massing/pre/sources-full-forced-2.json  docs/reports/2026-08-27-pilot3-link-massing-assessment.md  read at src/tests/steps/link_massing/violations.test.ts:91
docs/reports/golden/link_massing/pre/sources-full.json  docs/reports/2026-08-27-pilot3-link-massing-assessment.md  read at src/tests/steps/link_massing/violations.test.ts:91
docs/reports/golden/link_massing/pre/standalone.json  docs/reports/2026-08-27-pilot3-link-massing-assessment.md  read at src/tests/steps/link_massing/violations.test.ts:91
docs/reports/golden/link_massing/recapture.json  docs/reports/2026-08-27-pilot3-link-massing-assessment.md  read at src/tests/steps/link_massing/violations.test.ts:91
docs/reports/golden/link_parcel_addresses/explained-diffs.json  docs/reports/2026-08-29-pilot5-link-parcel-addresses-assessment.md  read at src/tests/steps/link_parcel_addresses/violations.test.ts:91
docs/reports/golden/link_parcel_addresses/measured-validate.json  docs/reports/2026-08-29-pilot5-link-parcel-addresses-assessment.md  read at src/tests/steps/link_parcel_addresses/violations.test.ts:91
docs/reports/golden/link_parcel_addresses/measured.json  docs/reports/2026-08-29-pilot5-link-parcel-addresses-assessment.md  read at src/tests/steps/link_parcel_addresses/violations.test.ts:91
docs/reports/golden/link_parcel_addresses/post-8a/sources.json  docs/reports/2026-08-29-pilot5-link-parcel-addresses-assessment.md  read at src/tests/steps/link_parcel_addresses/violations.test.ts:91
docs/reports/golden/link_parcel_addresses/post-8a/standalone-forced.json  docs/reports/2026-08-29-pilot5-link-parcel-addresses-assessment.md  read at src/tests/steps/link_parcel_addresses/violations.test.ts:91
docs/reports/golden/link_parcel_addresses/post-8a/standalone.json  docs/reports/2026-08-29-pilot5-link-parcel-addresses-assessment.md  read at src/tests/steps/link_parcel_addresses/violations.test.ts:91
docs/reports/golden/link_parcel_addresses/post-8b/sources.json  docs/reports/2026-08-29-pilot5-link-parcel-addresses-assessment.md  read at src/tests/steps/link_parcel_addresses/violations.test.ts:91
docs/reports/golden/link_parcel_addresses/post-8b/standalone-forced.json  docs/reports/2026-08-29-pilot5-link-parcel-addresses-assessment.md  read at src/tests/steps/link_parcel_addresses/violations.test.ts:91
docs/reports/golden/link_parcel_addresses/post-8b/standalone.json  docs/reports/2026-08-29-pilot5-link-parcel-addresses-assessment.md  read at src/tests/steps/link_parcel_addresses/violations.test.ts:91
docs/reports/golden/link_parcel_addresses/post/sources.json  docs/reports/2026-08-29-pilot5-link-parcel-addresses-assessment.md  read at src/tests/steps/link_parcel_addresses/violations.test.ts:91
docs/reports/golden/link_parcel_addresses/post/standalone-forced.json  docs/reports/2026-08-29-pilot5-link-parcel-addresses-assessment.md  read at src/tests/steps/link_parcel_addresses/violations.test.ts:91
docs/reports/golden/link_parcel_addresses/post/standalone.json  docs/reports/2026-08-29-pilot5-link-parcel-addresses-assessment.md  read at src/tests/steps/link_parcel_addresses/violations.test.ts:91
docs/reports/golden/link_parcel_addresses/pre/sources.json  docs/reports/2026-08-29-pilot5-link-parcel-addresses-assessment.md  read at src/tests/steps/link_parcel_addresses/violations.test.ts:91
docs/reports/golden/link_parcel_addresses/pre/standalone-forced-1.json  docs/reports/2026-08-29-pilot5-link-parcel-addresses-assessment.md  read at src/tests/steps/link_parcel_addresses/violations.test.ts:91
docs/reports/golden/link_parcel_addresses/pre/standalone-forced-2.json  docs/reports/2026-08-29-pilot5-link-parcel-addresses-assessment.md  read at src/tests/steps/link_parcel_addresses/violations.test.ts:91
docs/reports/golden/link_parcel_addresses/pre/standalone-repeat.json  docs/reports/2026-08-29-pilot5-link-parcel-addresses-assessment.md  read at src/tests/steps/link_parcel_addresses/violations.test.ts:91
docs/reports/golden/link_parcel_addresses/pre/standalone.json  docs/reports/2026-08-29-pilot5-link-parcel-addresses-assessment.md  read at src/tests/steps/link_parcel_addresses/violations.test.ts:91
docs/reports/golden/link_parcel_addresses/recapture.json  docs/reports/2026-08-29-pilot5-link-parcel-addresses-assessment.md  read at src/tests/steps/link_parcel_addresses/violations.test.ts:91
docs/reports/golden/link_wsib/before-image/2026-08-29T01-39-17.754Z-wsib_registry.jsonl  docs/reports/2026-08-28-pilot4-link-wsib-assessment.md  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/before-image/2026-08-29T01-47-22.902Z-wsib_registry.jsonl  docs/reports/2026-08-28-pilot4-link-wsib-assessment.md  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/before-image/2026-08-29T02-00-45.432Z-wsib_registry.jsonl  docs/reports/2026-08-28-pilot4-link-wsib-assessment.md  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/before-image/2026-08-29T02-43-17.195Z-wsib_registry.jsonl  docs/reports/2026-08-28-pilot4-link-wsib-assessment.md  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/before-image/2026-08-29T02-50-29.417Z-wsib_registry.jsonl  docs/reports/2026-08-28-pilot4-link-wsib-assessment.md  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/before-image/2026-08-29T09-52-52.196Z-wsib_registry.jsonl  docs/reports/2026-08-28-pilot4-link-wsib-assessment.md  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/before-image/2026-08-29T10-01-24.466Z-wsib_registry.jsonl  docs/reports/2026-08-28-pilot4-link-wsib-assessment.md  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/before-image/2026-08-30T13-32-29.884Z-wsib_registry.jsonl  docs/reports/2026-08-28-pilot4-link-wsib-assessment.md  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/cohort.json  docs/reports/2026-08-28-pilot4-link-wsib-assessment.md  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/explained-diffs.json  docs/reports/2026-08-28-pilot4-link-wsib-assessment.md  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/measured.json  docs/reports/2026-08-28-pilot4-link-wsib-assessment.md  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/post-7b/permits.json  docs/reports/2026-08-28-pilot4-link-wsib-assessment.md  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/post-7b/sources.json  docs/reports/2026-08-28-pilot4-link-wsib-assessment.md  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/post-7b/standalone.json  docs/reports/2026-08-28-pilot4-link-wsib-assessment.md  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/post-8-forced/run-2.log  docs/reports/2026-08-28-pilot4-link-wsib-assessment.md  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/post-8-forced/run.log  docs/reports/2026-08-28-pilot4-link-wsib-assessment.md  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/post-8-forced/sources-full-forced-1.json  docs/reports/2026-08-28-pilot4-link-wsib-assessment.md  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/post-8-forced/sources-full-forced-2.json  docs/reports/2026-08-28-pilot4-link-wsib-assessment.md  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/post-8a/permits.json  docs/reports/2026-08-28-pilot4-link-wsib-assessment.md  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/post-8a/sources.json  docs/reports/2026-08-28-pilot4-link-wsib-assessment.md  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/post-8a/standalone.json  docs/reports/2026-08-28-pilot4-link-wsib-assessment.md  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/post-8b/permits.json  docs/reports/2026-08-28-pilot4-link-wsib-assessment.md  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/post-8b/sources.json  docs/reports/2026-08-28-pilot4-link-wsib-assessment.md  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/post-8b/standalone.json  docs/reports/2026-08-28-pilot4-link-wsib-assessment.md  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/post-8c/permits.json  docs/reports/2026-08-28-pilot4-link-wsib-assessment.md  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/post-8c/sources.json  docs/reports/2026-08-28-pilot4-link-wsib-assessment.md  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/post-8c/standalone.json  docs/reports/2026-08-28-pilot4-link-wsib-assessment.md  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/post-wf3f-forced/run-1.log  docs/reports/2026-08-28-pilot4-link-wsib-assessment.md  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/post-wf3f-forced/run-2.log  docs/reports/2026-08-28-pilot4-link-wsib-assessment.md  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/post-wf3f-forced/sources-full-forced-1.json  docs/reports/2026-08-28-pilot4-link-wsib-assessment.md  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/post-wf3f-forced/sources-full-forced-2.json  docs/reports/2026-08-28-pilot4-link-wsib-assessment.md  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/post-wf3f-forced/sources-full-forced-3.json  docs/reports/2026-08-28-pilot4-link-wsib-assessment.md  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/post-wf3f/permits.json  docs/reports/2026-08-28-pilot4-link-wsib-assessment.md  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/post-wf3f/run-permits.log  docs/reports/2026-08-28-pilot4-link-wsib-assessment.md  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/post-wf3f/run-sources.log  docs/reports/2026-08-28-pilot4-link-wsib-assessment.md  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/post-wf3f/run-standalone.log  docs/reports/2026-08-28-pilot4-link-wsib-assessment.md  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/post-wf3f/sources.json  docs/reports/2026-08-28-pilot4-link-wsib-assessment.md  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/post-wf3f/standalone.json  docs/reports/2026-08-28-pilot4-link-wsib-assessment.md  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/post-wf3h-forced/sources-full-forced-1-stale-invariant.json  docs/reports/2026-08-28-pilot4-link-wsib-assessment.md  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/post-wf3h-forced/sources-full-forced-2.json  docs/reports/2026-08-28-pilot4-link-wsib-assessment.md  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/post-wf3h/permits.json  docs/reports/2026-08-28-pilot4-link-wsib-assessment.md  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/post-wf3h/run-permits.log  docs/reports/2026-08-28-pilot4-link-wsib-assessment.md  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/post-wf3h/run-sources.log  docs/reports/2026-08-28-pilot4-link-wsib-assessment.md  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/post-wf3h/run-standalone.log  docs/reports/2026-08-28-pilot4-link-wsib-assessment.md  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/post-wf3h/sources.json  docs/reports/2026-08-28-pilot4-link-wsib-assessment.md  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/post-wf3h/standalone.json  docs/reports/2026-08-28-pilot4-link-wsib-assessment.md  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/post-wf3i-forced/run-1.log  docs/reports/2026-08-28-pilot4-link-wsib-assessment.md  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/post-wf3i-forced/run-2.log  docs/reports/2026-08-28-pilot4-link-wsib-assessment.md  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/post-wf3i-forced/sources-full-forced-1.json  docs/reports/2026-08-28-pilot4-link-wsib-assessment.md  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/post-wf3i-forced/sources-full-forced-2.json  docs/reports/2026-08-28-pilot4-link-wsib-assessment.md  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/post/permits.json  docs/reports/2026-08-28-pilot4-link-wsib-assessment.md  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/post/sources-full-forced-4.json  docs/reports/2026-08-28-pilot4-link-wsib-assessment.md  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/post/sources-full-forced-5.json  docs/reports/2026-08-28-pilot4-link-wsib-assessment.md  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/post/sources.json  docs/reports/2026-08-28-pilot4-link-wsib-assessment.md  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/post/standalone.json  docs/reports/2026-08-28-pilot4-link-wsib-assessment.md  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/pre/permits.json  docs/reports/2026-08-28-pilot4-link-wsib-assessment.md  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/pre/sources.json  docs/reports/2026-08-28-pilot4-link-wsib-assessment.md  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/pre/standalone-repeat.json  docs/reports/2026-08-28-pilot4-link-wsib-assessment.md  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/pre/standalone.json  docs/reports/2026-08-28-pilot4-link-wsib-assessment.md  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/link_wsib/recapture.json  docs/reports/2026-08-28-pilot4-link-wsib-assessment.md  read at src/tests/steps/link_wsib/violations.test.ts:73
docs/reports/golden/load_centreline/explained-diffs.json  docs/reports/2026-09-24-batch2-p3-2-load-centreline-assessment.md  read at src/tests/steps/load_centreline/violations.test.ts:62
docs/reports/golden/load_ravines/explained-diffs.json  docs/reports/2026-08-25-pilot2-load-ravines-assessment.md  read at src/tests/steps/load_ravines/violations.test.ts:84
docs/reports/golden/load_ravines/measured.json  docs/reports/2026-08-25-pilot2-load-ravines-assessment.md  read at src/tests/steps/load_ravines/violations.test.ts:84
docs/reports/golden/load_ravines/post/sources.forced.idempotent.json  docs/reports/2026-08-25-pilot2-load-ravines-assessment.md  read at src/tests/steps/load_ravines/violations.test.ts:84
docs/reports/golden/load_ravines/post/sources.forced.json  docs/reports/2026-08-25-pilot2-load-ravines-assessment.md  read at src/tests/steps/load_ravines/violations.test.ts:84
docs/reports/golden/load_ravines/post/sources.json  docs/reports/2026-08-25-pilot2-load-ravines-assessment.md  read at src/tests/steps/load_ravines/violations.test.ts:84
docs/reports/golden/load_ravines/post/standalone.forced.json  docs/reports/2026-08-25-pilot2-load-ravines-assessment.md  read at src/tests/steps/load_ravines/violations.test.ts:84
docs/reports/golden/load_ravines/post/standalone.json  docs/reports/2026-08-25-pilot2-load-ravines-assessment.md  read at src/tests/steps/load_ravines/violations.test.ts:84
docs/reports/golden/load_ravines/pre/sources.json  docs/reports/2026-08-25-pilot2-load-ravines-assessment.md  read at src/tests/steps/load_ravines/violations.test.ts:84
docs/reports/golden/load_ravines/pre/sources.old-2.json  docs/reports/2026-08-25-pilot2-load-ravines-assessment.md  read at src/tests/steps/load_ravines/violations.test.ts:84
docs/reports/golden/load_ravines/pre/standalone.json  docs/reports/2026-08-25-pilot2-load-ravines-assessment.md  read at src/tests/steps/load_ravines/violations.test.ts:84
docs/reports/golden/load_ravines/pre/standalone.old-2.json  docs/reports/2026-08-25-pilot2-load-ravines-assessment.md  read at src/tests/steps/load_ravines/violations.test.ts:84
docs/reports/golden/load_ravines/recapture.json  docs/reports/2026-08-25-pilot2-load-ravines-assessment.md  read at src/tests/steps/load_ravines/violations.test.ts:84
mobile/__tests__/fixtures/account.situations.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:590 (a reader of 14 Files paths)
mobile/__tests__/fixtures/parcelSearch.situations.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:165 (a reader of 14 Files paths)
mobile/__tests__/fixtures/parcelSearch.situations.json  scripts/surfaces/_schema/census/contracts.json  read at src/tests/surfaces/search-reports-left.logic.test.ts:107
mobile/__tests__/fixtures/surfaces/mobile_parcel_account.goldens.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:57
mobile/__tests__/fixtures/surfaces/mobile_parcel_account.goldens.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_account.goldens.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:590 (a reader of 14 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_disambiguation_map.goldens.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:57
mobile/__tests__/fixtures/surfaces/mobile_parcel_disambiguation_map.goldens.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:158 (a reader of 14 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_disambiguation_map.goldens.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_opening.goldens.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:57
mobile/__tests__/fixtures/surfaces/mobile_parcel_opening.goldens.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_search.goldens.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:57
mobile/__tests__/fixtures/surfaces/mobile_parcel_search.goldens.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:158 (a reader of 14 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_search.goldens.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:261 (a reader of 14 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_search.goldens.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_semi_question.goldens.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:57
mobile/__tests__/fixtures/surfaces/mobile_parcel_semi_question.goldens.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:158 (a reader of 14 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_semi_question.goldens.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_wall.goldens.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:57
mobile/__tests__/fixtures/surfaces/mobile_parcel_wall.goldens.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:158 (a reader of 14 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_wall.goldens.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_wall.goldens.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:595 (a reader of 14 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_tracked_lots.goldens.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:57
mobile/__tests__/fixtures/surfaces/mobile_tracked_lots.goldens.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
mobile/__tests__/fixtures/surfaces/report_house_details_entry.goldens.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:57
mobile/__tests__/fixtures/surfaces/report_house_details_entry.goldens.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
mobile/__tests__/fixtures/surfaces/report_house_details_entry.goldens.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:885
mobile/__tests__/fixtures/tracked.situations.json  mobile/src/hooks/useTrackedLots.ts  read at mobile/__tests__/trackedPage.behaviour.test.tsx:29
mobile/__tests__/fixtures/wall.situations.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:595 (a reader of 14 Files paths)
scripts/steps/_schema/fixtures/compute/bad-compute-shape.js  docs/reports/2026-08-25-pilot1-assert-schema-assessment.md  read at src/tests/steps/assert_schema/violations.test.ts:911
scripts/steps/_schema/fixtures/shape/_compute-stub.js  docs/reports/2026-08-25-pilot1-assert-schema-assessment.md  read at src/tests/steps/assert_schema/violations.test.ts:57
scripts/steps/_schema/fixtures/shape/_compute-stub.js  docs/reports/2026-08-25-pilot2-load-ravines-assessment.md  read at src/tests/steps/load_ravines/violations.test.ts:89
scripts/steps/_schema/fixtures/shape/_compute-stub.js  docs/reports/2026-08-27-pilot3-link-massing-assessment.md  read at src/tests/steps/link_massing/violations.test.ts:96
scripts/steps/_schema/fixtures/shape/_compute-stub.js  docs/reports/2026-08-28-pilot4-link-wsib-assessment.md  read at src/tests/steps/link_wsib/violations.test.ts:79
scripts/steps/_schema/fixtures/shape/_compute-stub.js  docs/reports/2026-08-29-pilot5-link-parcel-addresses-assessment.md  read at src/tests/steps/link_parcel_addresses/violations.test.ts:98
src/tests/fixtures/cost/golden-25-cost-key.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/parcel-cost-scenario.logic.test.ts:26
src/tests/fixtures/cost/golden-25-scenario-areas.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/parcel-cost-scenario.logic.test.ts:25
src/tests/fixtures/layer3/golden-25/addon-key-v2.1-suite.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/admin-report-preview-live.logic.test.ts:52
src/tests/fixtures/layer3/golden-25/expected.jsonl  scripts/surfaces/_schema/report-presentation.json  read at src/tests/admin-report-preview-live.logic.test.ts:52
src/tests/fixtures/layer3/golden-25/flag-corrections.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/admin-report-preview-live.logic.test.ts:52
src/tests/fixtures/layer3/golden-25/inputs.jsonl  scripts/surfaces/_schema/report-presentation.json  read at src/tests/admin-report-preview-live.logic.test.ts:52
src/tests/fixtures/layer3/golden-25/manifest.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/admin-report-preview-live.logic.test.ts:52
src/tests/fixtures/layer3/golden-25/mcproof-e25.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/admin-report-preview-live.logic.test.ts:52
src/tests/fixtures/layer3/golden-25/mode-b-derivation.md  scripts/surfaces/_schema/report-presentation.json  read at src/tests/admin-report-preview-live.logic.test.ts:52
src/tests/fixtures/layer3/golden-25/parcels-rows.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/admin-report-preview-live.logic.test.ts:52
src/tests/fixtures/layer3/golden-25/refusals.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/admin-report-preview-live.logic.test.ts:52
src/tests/fixtures/layer3/golden-25/source-inputs.jsonl  scripts/surfaces/_schema/report-presentation.json  read at src/tests/admin-report-preview-live.logic.test.ts:52
src/tests/fixtures/report-page/entered_used.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/entered_used.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/entered_used.admin.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/entered_used.admin.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/entered_used.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/entered_used.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/entered_used.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/entered_used.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/entered_used.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/entered_used.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/entered_used.pdf.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/entered_used.pdf.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/entered_used.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/entered_used.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/entered_used.web.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/entered_used.web.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/entered.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/entered.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/entered.admin.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/entered.admin.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/entered.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/entered.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/entered.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/entered.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/entered.pdf.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:158 (a reader of 14 Files paths)
src/tests/fixtures/report-page/entered.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/entered.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/entered.pdf.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/entered.pdf.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/entered.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:158 (a reader of 14 Files paths)
src/tests/fixtures/report-page/entered.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/entered.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/entered.web.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/entered.web.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/entry_off.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/entry_off.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/entry_off.admin.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/entry_off.admin.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/entry_off.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/entry_off.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/entry_off.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/entry_off.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/entry_off.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/entry_off.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/entry_off.pdf.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/entry_off.pdf.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/entry_off.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/entry_off.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/entry_off.web.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/entry_off.web.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/gallery.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/gallery.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/gallery.admin.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/gallery.admin.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/gallery.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/gallery.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/gallery.mobile.json  src/lib/report-projection/pictures.ts  read at src/tests/parcels-lookup-page.logic.test.ts:281 (a reader of 3 Files paths)
src/tests/fixtures/report-page/gallery.mobile.json  src/lib/report-projection/pictures.ts  read at src/tests/parcels-lookup-page.logic.test.ts:297 (a reader of 3 Files paths)
src/tests/fixtures/report-page/gallery.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/gallery.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/gallery.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/gallery.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/gallery.pdf.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/gallery.pdf.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/gallery.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/gallery.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/web-landing.logic.test.ts:453 (a reader of 3 Files paths)
src/tests/fixtures/report-page/gallery.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/gallery.web.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/gallery.web.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/gallery.web.json  src/tests/surfaces/surface-conformance.logic.test.ts  read at src/tests/hooks-composition.infra.test.ts:715 (a reader of 2 Files paths)
src/tests/fixtures/report-page/lot_view_drawn.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/lot_view_drawn.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/lot_view_drawn.admin.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/lot_view_drawn.admin.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/lot_view_drawn.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/lot_view_drawn.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/lot_view_drawn.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/lot_view_drawn.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/lot_view_drawn.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/lot_view_drawn.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/lot_view_drawn.pdf.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/lot_view_drawn.pdf.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/lot_view_drawn.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/lot_view_drawn.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/lot_view_drawn.web.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/lot_view_drawn.web.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/lot_view_edges.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/lot_view_edges.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/lot_view_edges.admin.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/lot_view_edges.admin.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/lot_view_edges.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/lot_view_edges.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/lot_view_edges.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/lot_view_edges.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/lot_view_edges.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/lot_view_edges.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/lot_view_edges.pdf.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/lot_view_edges.pdf.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/lot_view_edges.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/lot_view_edges.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/lot_view_edges.web.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/lot_view_edges.web.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/lot_view_shape.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/lot_view_shape.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/lot_view_shape.admin.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/lot_view_shape.admin.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/lot_view_shape.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/lot_view_shape.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/lot_view_shape.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/lot_view_shape.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/lot_view_shape.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/lot_view_shape.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/lot_view_shape.pdf.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/lot_view_shape.pdf.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/lot_view_shape.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/lot_view_shape.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/lot_view_shape.web.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/lot_view_shape.web.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/lot_view_unevaluated.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/lot_view_unevaluated.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/lot_view_unevaluated.admin.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/lot_view_unevaluated.admin.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/lot_view_unevaluated.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/lot_view_unevaluated.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/lot_view_unevaluated.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/lot_view_unevaluated.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/lot_view_unevaluated.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/lot_view_unevaluated.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/lot_view_unevaluated.pdf.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/lot_view_unevaluated.pdf.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/lot_view_unevaluated.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/lot_view_unevaluated.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/lot_view_unevaluated.web.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/lot_view_unevaluated.web.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/props/checking.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/props/checking.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/props/checking.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/props/checking.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:25
src/tests/fixtures/report-page/props/checking.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/props/checking.mobile.json  src/tests/fixtures/report-page/props/ready.mobile.json  read at src/tests/backlog/check-lane-close.logic.test.ts:2652
src/tests/fixtures/report-page/props/error_lines.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/props/error_lines.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/props/error_lines.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/props/error_lines.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:25
src/tests/fixtures/report-page/props/error_lines.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/props/error_lines.mobile.json  src/tests/fixtures/report-page/props/ready.mobile.json  read at src/tests/backlog/check-lane-close.logic.test.ts:2652
src/tests/fixtures/report-page/props/error.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:158 (a reader of 14 Files paths)
src/tests/fixtures/report-page/props/error.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/props/error.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/props/error.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/props/error.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:25
src/tests/fixtures/report-page/props/error.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/props/error.mobile.json  src/tests/fixtures/report-page/props/ready.mobile.json  read at src/tests/backlog/check-lane-close.logic.test.ts:2652
src/tests/fixtures/report-page/props/holding.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/props/holding.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/props/holding.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/props/holding.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:25
src/tests/fixtures/report-page/props/holding.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/props/holding.mobile.json  src/tests/fixtures/report-page/props/ready.mobile.json  read at src/tests/backlog/check-lane-close.logic.test.ts:2652
src/tests/fixtures/report-page/props/loading.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/props/loading.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/props/loading.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/props/loading.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:25
src/tests/fixtures/report-page/props/loading.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/props/loading.mobile.json  src/tests/fixtures/report-page/props/ready.mobile.json  read at src/tests/backlog/check-lane-close.logic.test.ts:2652
src/tests/fixtures/report-page/props/miss_lines.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/props/miss_lines.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/props/miss_lines.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/props/miss_lines.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:25
src/tests/fixtures/report-page/props/miss_lines.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/props/miss_lines.mobile.json  src/tests/fixtures/report-page/props/ready.mobile.json  read at src/tests/backlog/check-lane-close.logic.test.ts:2652
src/tests/fixtures/report-page/props/miss.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/props/miss.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/props/miss.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/props/miss.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:25
src/tests/fixtures/report-page/props/miss.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/props/miss.mobile.json  src/tests/fixtures/report-page/props/ready.mobile.json  read at src/tests/backlog/check-lane-close.logic.test.ts:2652
src/tests/fixtures/report-page/props/page_all_null.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/props/page_all_null.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/props/page_all_null.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/props/page_all_null.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:25
src/tests/fixtures/report-page/props/page_all_null.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/props/page_all_null.mobile.json  src/tests/fixtures/report-page/props/ready.mobile.json  read at src/tests/backlog/check-lane-close.logic.test.ts:2652
src/tests/fixtures/report-page/props/page_gallery.mobile.json  mobile/src/hooks/useTrackedLots.ts  read at mobile/__tests__/reportPage.behaviour.test.tsx:1003 (a reader of 5 Files paths)
src/tests/fixtures/report-page/props/page_gallery.mobile.json  mobile/src/hooks/useTrackedLots.ts  read at mobile/__tests__/reportPage.behaviour.test.tsx:1138 (a reader of 5 Files paths)
src/tests/fixtures/report-page/props/page_gallery.mobile.json  mobile/src/hooks/useTrackedLots.ts  read at mobile/__tests__/reportPage.behaviour.test.tsx:1169 (a reader of 5 Files paths)
src/tests/fixtures/report-page/props/page_gallery.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/props/page_gallery.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/props/page_gallery.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/props/page_gallery.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:25
src/tests/fixtures/report-page/props/page_gallery.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/props/page_gallery.mobile.json  src/tests/fixtures/report-page/props/ready.mobile.json  read at src/tests/backlog/check-lane-close.logic.test.ts:2652
src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  mobile/src/hooks/useTrackedLots.ts  read at mobile/__tests__/reportPage.behaviour.test.tsx:1280 (a reader of 5 Files paths)
src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:25
src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:888
src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  src/tests/fixtures/report-page/props/ready.mobile.json  read at src/tests/backlog/check-lane-close.logic.test.ts:2652
src/tests/fixtures/report-page/props/page_no_ad.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/props/page_no_ad.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/props/page_no_ad.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/props/page_no_ad.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:25
src/tests/fixtures/report-page/props/page_no_ad.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/props/page_no_ad.mobile.json  src/tests/fixtures/report-page/props/ready.mobile.json  read at src/tests/backlog/check-lane-close.logic.test.ts:2652
src/tests/fixtures/report-page/props/page_not_evaluated.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/props/page_not_evaluated.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/props/page_not_evaluated.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/props/page_not_evaluated.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:25
src/tests/fixtures/report-page/props/page_not_evaluated.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/props/page_not_evaluated.mobile.json  src/tests/fixtures/report-page/props/ready.mobile.json  read at src/tests/backlog/check-lane-close.logic.test.ts:2652
src/tests/fixtures/report-page/props/page_option_hidden.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/props/page_option_hidden.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/props/page_option_hidden.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/props/page_option_hidden.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:25
src/tests/fixtures/report-page/props/page_option_hidden.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/props/page_option_hidden.mobile.json  src/tests/fixtures/report-page/props/ready.mobile.json  read at src/tests/backlog/check-lane-close.logic.test.ts:2652
src/tests/fixtures/report-page/props/page_renovation.mobile.json  mobile/src/hooks/useTrackedLots.ts  read at mobile/__tests__/reportChecked.behaviour.test.tsx:508 (a reader of 5 Files paths)
src/tests/fixtures/report-page/props/page_renovation.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/props/page_renovation.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/props/page_renovation.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/props/page_renovation.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:25
src/tests/fixtures/report-page/props/page_renovation.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/props/page_renovation.mobile.json  src/tests/fixtures/report-page/props/ready.mobile.json  read at src/tests/backlog/check-lane-close.logic.test.ts:2652
src/tests/fixtures/report-page/props/page_v21.mobile.json  mobile/src/hooks/useTrackedLots.ts  read at mobile/__tests__/reportChecked.behaviour.test.tsx:55 (a reader of 5 Files paths)
src/tests/fixtures/report-page/props/page_v21.mobile.json  mobile/src/hooks/useTrackedLots.ts  read at mobile/__tests__/reportScreen.gateStability.behaviour.test.tsx:35 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/page_v21.mobile.json  mobile/src/hooks/useTrackedLots.ts  read at mobile/__tests__/reportScreen.mount.behaviour.test.tsx:56 (a reader of 4 Files paths)
src/tests/fixtures/report-page/props/page_v21.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/props/page_v21.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/props/page_v21.mobile.json  src/lib/report-projection/pictures.ts  read at src/tests/parcels-lookup-page.logic.test.ts:73 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/page_v21.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/props/page_v21.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:25
src/tests/fixtures/report-page/props/page_v21.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/props/page_v21.mobile.json  src/tests/fixtures/report-page/props/page_v21.mobile.json  read at mobile/__tests__/useParcelLookup.test.ts:177
src/tests/fixtures/report-page/props/page_v21.mobile.json  src/tests/fixtures/report-page/props/page_v21.mobile.json  read at src/tests/mctest/sweep.logic.test.ts:35
src/tests/fixtures/report-page/props/page_v21.mobile.json  src/tests/fixtures/report-page/props/ready.mobile.json  read at src/tests/backlog/check-lane-close.logic.test.ts:2652
src/tests/fixtures/report-page/props/ready.mobile.json  mobile/src/hooks/useTrackedLots.ts  read at mobile/__tests__/reportChecked.behaviour.test.tsx:52 (a reader of 5 Files paths)
src/tests/fixtures/report-page/props/ready.mobile.json  mobile/src/hooks/useTrackedLots.ts  read at mobile/__tests__/reportChecked.behaviour.test.tsx:80 (a reader of 5 Files paths)
src/tests/fixtures/report-page/props/ready.mobile.json  mobile/src/hooks/useTrackedLots.ts  read at mobile/__tests__/reportPage.behaviour.test.tsx:498 (a reader of 5 Files paths)
src/tests/fixtures/report-page/props/ready.mobile.json  mobile/src/hooks/useTrackedLots.ts  read at mobile/__tests__/reportScreen.gateStability.behaviour.test.tsx:36 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/ready.mobile.json  mobile/src/hooks/useTrackedLots.ts  read at mobile/__tests__/reportScreen.mount.behaviour.test.tsx:275 (a reader of 4 Files paths)
src/tests/fixtures/report-page/props/ready.mobile.json  mobile/src/hooks/useTrackedLots.ts  read at mobile/__tests__/reportScreen.mount.behaviour.test.tsx:352 (a reader of 4 Files paths)
src/tests/fixtures/report-page/props/ready.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/props/ready.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/props/ready.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/props/ready.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:25
src/tests/fixtures/report-page/props/ready.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/props/ready.mobile.json  src/tests/fixtures/report-page/props/ready.mobile.json  read at src/tests/backlog/check-lane-close.logic.test.ts:2641
src/tests/fixtures/report-page/props/ready.mobile.json  src/tests/fixtures/report-page/props/ready.mobile.json  read at src/tests/backlog/check-lane-close.logic.test.ts:2652
src/tests/fixtures/report-page/renovation.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/renovation.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/renovation.admin.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/renovation.admin.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/renovation.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/renovation.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/renovation.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/renovation.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/renovation.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/renovation.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/renovation.pdf.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/renovation.pdf.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/renovation.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/renovation.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/renovation.web.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/renovation.web.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/v21.admin.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:158 (a reader of 14 Files paths)
src/tests/fixtures/report-page/v21.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/v21.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/v21.admin.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/v21.admin.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/v21.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:158 (a reader of 14 Files paths)
src/tests/fixtures/report-page/v21.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/v21.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/v21.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/v21.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/v21.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/v21.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/v21.pdf.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/v21.pdf.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/v21.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/v21.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/v21.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-neighbourhood-source.logic.test.ts:125 (a reader of 3 Files paths)
src/tests/fixtures/report-page/v21.web.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/v21.web.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/v21.web.json  src/tests/fixtures/report-page/v21.web.json  read at src/tests/surfaces/report-projects-part.logic.test.ts:27
src/tests/fixtures/report-page/v21.web.json  src/tests/fixtures/report-page/v21.web.json  read at src/tests/surfaces/report-shell-fields.logic.test.ts:68
src/tests/fixtures/surfaces/admin_advertiser_entry/error.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_advertiser_entry/error.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/hit.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_advertiser_entry/hit.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/loading.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_advertiser_entry/loading.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/offline.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_advertiser_entry/offline.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/static.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_advertiser_entry/static.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/unauthorized.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_advertiser_entry/unauthorized.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/error.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_lot_size_revert/error.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/hit.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_lot_size_revert/hit.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/loading.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_lot_size_revert/loading.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/offline.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_lot_size_revert/offline.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/static.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_lot_size_revert/static.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/unauthorized.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_lot_size_revert/unauthorized.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/error.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_media_delete/error.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/hit.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_media_delete/hit.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/loading.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_media_delete/loading.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/static.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_media_delete/static.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/error.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_media_upload/error.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/hit.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_media_upload/hit.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/loading.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_media_upload/loading.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/offline.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_media_upload/offline.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/static.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_media_upload/static.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/unauthorized.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_media_upload/unauthorized.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/admin_media/degraded.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_media/degraded.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/admin_media/empty.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_media/empty.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/admin_media/error.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_media/error.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/admin_media/hit.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_media/hit.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:158 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/admin_media/hit.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/admin_media/hit.web.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/contract-binding.logic.test.ts:64 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/admin_media/offline.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_media/offline.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/admin_media/partial.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_media/partial.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/admin_media/unauthorized.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_media/unauthorized.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/admin_offers/empty.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_offers/empty.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/admin_offers/error.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_offers/error.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/admin_offers/hit.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_offers/hit.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/admin_offers/offline.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_offers/offline.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/admin_offers/unauthorized.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_offers/unauthorized.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/admin_placements/error.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_placements/error.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/admin_placements/hit.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_placements/hit.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/admin_placements/loading.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_placements/loading.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/admin_placements/offline.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_placements/offline.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/admin_placements/static.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_placements/static.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/admin_placements/unauthorized.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_placements/unauthorized.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/degraded.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_account/degraded.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/degraded.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:593 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/empty.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_account/empty.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/error.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_account/error.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/hit.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_account/hit.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/loading.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_account/loading.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/plan_only.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_account/plan_only.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/static.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_account/static.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/error.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/error.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/intersection.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/intersection.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/loading.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/loading.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_2.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_2.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_3plus.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_3plus.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/rate_limited.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/rate_limited.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/redirect.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/redirect.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/schema_drift.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/schema_drift.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/too_many_lots.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/too_many_lots.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unauthorized.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unauthorized.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unlinked.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unlinked.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/empty.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_opening/empty.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/error.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_opening/error.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/loading.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_opening/loading.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/miss.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_opening/miss.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/offline.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_opening/offline.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/unauthorized.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_opening/unauthorized.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.mobile.json  scripts/surfaces/_schema/census/contracts.json  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.web.json  scripts/surfaces/_schema/census/contracts.json  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/empty.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_search/empty.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/empty.mobile.json  scripts/surfaces/_schema/census/contracts.json  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/empty.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_search/empty.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/empty.web.json  scripts/surfaces/_schema/census/contracts.json  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/error.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_search/error.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/error.mobile.json  scripts/surfaces/_schema/census/contracts.json  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/error.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_search/error.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/error.web.json  scripts/surfaces/_schema/census/contracts.json  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/loading.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_search/loading.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/loading.mobile.json  scripts/surfaces/_schema/census/contracts.json  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/loading.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_search/loading.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/loading.web.json  scripts/surfaces/_schema/census/contracts.json  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/miss.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_search/miss.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/miss.mobile.json  scripts/surfaces/_schema/census/contracts.json  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/miss.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_search/miss.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/miss.web.json  scripts/surfaces/_schema/census/contracts.json  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.mobile.json  scripts/surfaces/_schema/census/contracts.json  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.web.json  scripts/surfaces/_schema/census/contracts.json  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.mobile.json  scripts/surfaces/_schema/census/contracts.json  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.web.json  scripts/surfaces/_schema/census/contracts.json  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.mobile.json  scripts/surfaces/_schema/census/contracts.json  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.web.json  scripts/surfaces/_schema/census/contracts.json  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.mobile.json  scripts/surfaces/_schema/census/contracts.json  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.web.json  scripts/surfaces/_schema/census/contracts.json  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/static.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_search/static.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/static.mobile.json  scripts/surfaces/_schema/census/contracts.json  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/static.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_search/static.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/static.web.json  scripts/surfaces/_schema/census/contracts.json  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.mobile.json  scripts/surfaces/_schema/census/contracts.json  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.web.json  scripts/surfaces/_schema/census/contracts.json  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.mobile.json  scripts/surfaces/_schema/census/contracts.json  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.web.json  scripts/surfaces/_schema/census/contracts.json  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_semi_question/answered.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_semi_question/answered.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/ask.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_semi_question/ask.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/error.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_semi_question/error.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/loading.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_semi_question/loading.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/rate_limited.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_semi_question/rate_limited.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/redirect.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_semi_question/redirect.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/schema_drift.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_semi_question/schema_drift.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/unauthorized.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_semi_question/unauthorized.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/error.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_wall/error.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/error.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:595 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/rate_limited.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_wall/rate_limited.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/unauthorized.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_wall/unauthorized.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/edge_rows.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_tracked_lots/edge_rows.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/empty.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_tracked_lots/empty.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/error.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_tracked_lots/error.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/loading.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_tracked_lots/loading.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/lots.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_tracked_lots/lots.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/manage.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_tracked_lots/manage.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/offline.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_tracked_lots/offline.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/remove_failed.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_tracked_lots/remove_failed.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/error.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report_house_details_entry/error.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/error.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report_house_details_entry/error.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/hit.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report_house_details_entry/hit.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/hit.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report_house_details_entry/hit.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/loading.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report_house_details_entry/loading.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/loading.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report_house_details_entry/loading.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/offline.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report_house_details_entry/offline.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/offline.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report_house_details_entry/offline.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/static.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report_house_details_entry/static.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/static.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report_house_details_entry/static.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/unauthorized.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report_house_details_entry/unauthorized.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/unauthorized.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report_house_details_entry/unauthorized.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/error.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report_lot_size_entry_area/error.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/hit.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report_lot_size_entry_area/hit.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/loading.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report_lot_size_entry_area/loading.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/offline.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report_lot_size_entry_area/offline.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/static.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report_lot_size_entry_area/static.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/unauthorized.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report_lot_size_entry_area/unauthorized.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/error.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report_lot_size_entry/error.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/hit.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report_lot_size_entry/hit.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/loading.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report_lot_size_entry/loading.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/offline.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report_lot_size_entry/offline.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/static.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report_lot_size_entry/static.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/unauthorized.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report_lot_size_entry/unauthorized.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 86 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-checked.logic.test.ts:36
src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 86 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-checked.logic.test.ts:36
src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 86 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-checked.logic.test.ts:36
src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/ad_slot_absent.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/ad_slot_absent.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.web.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/ad_slot_absent.web.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 86 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-checked.logic.test.ts:36
src/tests/fixtures/surfaces/report/ad_slot_absent.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/ad_slot_absent.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/ad_slot_absent.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.admin.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/ad_slot_present.admin.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/ad_slot_present.admin.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.admin.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/ad_slot_present.admin.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 86 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-checked.logic.test.ts:36
src/tests/fixtures/surfaces/report/ad_slot_present.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/ad_slot_present.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/ad_slot_present.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 86 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-checked.logic.test.ts:36
src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 86 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-checked.logic.test.ts:36
src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/ad_slot_present.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/ad_slot_present.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.web.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/ad_slot_present.web.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 86 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-checked.logic.test.ts:36
src/tests/fixtures/surfaces/report/ad_slot_present.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/ad_slot_present.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/ad_slot_present.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.web.json  src/lib/placements/preview.ts  read at src/tests/placements-preview.logic.test.ts:55 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/at_least.admin.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/at_least.admin.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/at_least.admin.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report/at_least.admin.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/at_least.admin.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 86 Files paths)
src/tests/fixtures/surfaces/report/at_least.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-checked.logic.test.ts:36
src/tests/fixtures/surfaces/report/at_least.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/at_least.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/at_least.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/at_least.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/at_least.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/at_least.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/at_least.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report/at_least.mobile.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/at_least.mobile.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 86 Files paths)
src/tests/fixtures/surfaces/report/at_least.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-checked.logic.test.ts:36
src/tests/fixtures/surfaces/report/at_least.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/at_least.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/at_least.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/at_least.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/at_least.pdf.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/at_least.pdf.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/at_least.pdf.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report/at_least.pdf.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/at_least.pdf.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 86 Files paths)
src/tests/fixtures/surfaces/report/at_least.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-checked.logic.test.ts:36
src/tests/fixtures/surfaces/report/at_least.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/at_least.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/at_least.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/at_least.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/at_least.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/at_least.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/at_least.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report/at_least.web.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/at_least.web.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 86 Files paths)
src/tests/fixtures/surfaces/report/at_least.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-checked.logic.test.ts:36
src/tests/fixtures/surfaces/report/at_least.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/at_least.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/at_least.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/at_least.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/error.admin.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/error.admin.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/error.admin.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report/error.admin.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/error.admin.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 86 Files paths)
src/tests/fixtures/surfaces/report/error.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-checked.logic.test.ts:36
src/tests/fixtures/surfaces/report/error.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/error.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/error.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/error.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/error.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/error.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/error.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report/error.mobile.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/error.mobile.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 86 Files paths)
src/tests/fixtures/surfaces/report/error.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-checked.logic.test.ts:36
src/tests/fixtures/surfaces/report/error.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/error.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/error.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/error.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/error.pdf.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/error.pdf.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/error.pdf.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report/error.pdf.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/error.pdf.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 86 Files paths)
src/tests/fixtures/surfaces/report/error.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-checked.logic.test.ts:36
src/tests/fixtures/surfaces/report/error.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/error.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/error.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/error.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/error.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/error.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/error.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report/error.web.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/error.web.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 86 Files paths)
src/tests/fixtures/surfaces/report/error.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-checked.logic.test.ts:36
src/tests/fixtures/surfaces/report/error.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/error.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/error.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/error.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_empty.admin.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/images_empty.admin.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/images_empty.admin.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report/images_empty.admin.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/images_empty.admin.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 86 Files paths)
src/tests/fixtures/surfaces/report/images_empty.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-checked.logic.test.ts:36
src/tests/fixtures/surfaces/report/images_empty.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/images_empty.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/images_empty.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_empty.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_empty.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/images_empty.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/images_empty.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report/images_empty.mobile.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/images_empty.mobile.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 86 Files paths)
src/tests/fixtures/surfaces/report/images_empty.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-checked.logic.test.ts:36
src/tests/fixtures/surfaces/report/images_empty.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/images_empty.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/images_empty.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_empty.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_empty.pdf.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/images_empty.pdf.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/images_empty.pdf.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report/images_empty.pdf.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/images_empty.pdf.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 86 Files paths)
src/tests/fixtures/surfaces/report/images_empty.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-checked.logic.test.ts:36
src/tests/fixtures/surfaces/report/images_empty.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/images_empty.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/images_empty.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_empty.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_empty.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/images_empty.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/images_empty.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report/images_empty.web.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/images_empty.web.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 86 Files paths)
src/tests/fixtures/surfaces/report/images_empty.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-checked.logic.test.ts:36
src/tests/fixtures/surfaces/report/images_empty.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/images_empty.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/images_empty.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_empty.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_present.admin.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/images_present.admin.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/images_present.admin.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report/images_present.admin.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/images_present.admin.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 86 Files paths)
src/tests/fixtures/surfaces/report/images_present.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-checked.logic.test.ts:36
src/tests/fixtures/surfaces/report/images_present.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/images_present.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/images_present.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_present.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_present.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/images_present.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/images_present.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report/images_present.mobile.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/images_present.mobile.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 86 Files paths)
src/tests/fixtures/surfaces/report/images_present.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-checked.logic.test.ts:36
src/tests/fixtures/surfaces/report/images_present.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/images_present.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/images_present.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_present.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_present.pdf.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/images_present.pdf.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/images_present.pdf.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report/images_present.pdf.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/images_present.pdf.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 86 Files paths)
src/tests/fixtures/surfaces/report/images_present.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-checked.logic.test.ts:36
src/tests/fixtures/surfaces/report/images_present.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/images_present.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/images_present.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_present.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_present.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/images_present.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/images_present.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report/images_present.web.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/images_present.web.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 86 Files paths)
src/tests/fixtures/surfaces/report/images_present.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-checked.logic.test.ts:36
src/tests/fixtures/surfaces/report/images_present.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/images_present.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/images_present.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_present.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 86 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-checked.logic.test.ts:36
src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 86 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-checked.logic.test.ts:36
src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 86 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-checked.logic.test.ts:36
src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/loading_checked_gated.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/loading_checked_gated.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.web.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/loading_checked_gated.web.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 86 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-checked.logic.test.ts:36
src/tests/fixtures/surfaces/report/loading_checked_gated.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/loading_checked_gated.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/loading_checked_gated.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.admin.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/loading_checked.admin.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/loading_checked.admin.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.admin.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/loading_checked.admin.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 86 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-checked.logic.test.ts:36
src/tests/fixtures/surfaces/report/loading_checked.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/loading_checked.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/loading_checked.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/loading_checked.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/loading_checked.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.mobile.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/loading_checked.mobile.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 86 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-checked.logic.test.ts:36
src/tests/fixtures/surfaces/report/loading_checked.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/loading_checked.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/loading_checked.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.pdf.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/loading_checked.pdf.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/loading_checked.pdf.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.pdf.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/loading_checked.pdf.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 86 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-checked.logic.test.ts:36
src/tests/fixtures/surfaces/report/loading_checked.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/loading_checked.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/loading_checked.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/loading_checked.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/loading_checked.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.web.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/loading_checked.web.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 86 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-checked.logic.test.ts:36
src/tests/fixtures/surfaces/report/loading_checked.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/loading_checked.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/loading_checked.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading.admin.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/loading.admin.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/loading.admin.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report/loading.admin.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/loading.admin.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 86 Files paths)
src/tests/fixtures/surfaces/report/loading.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-checked.logic.test.ts:36
src/tests/fixtures/surfaces/report/loading.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/loading.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/loading.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/loading.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/loading.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report/loading.mobile.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/loading.mobile.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 86 Files paths)
src/tests/fixtures/surfaces/report/loading.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-checked.logic.test.ts:36
src/tests/fixtures/surfaces/report/loading.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/loading.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/loading.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading.pdf.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/loading.pdf.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/loading.pdf.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report/loading.pdf.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/loading.pdf.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 86 Files paths)
src/tests/fixtures/surfaces/report/loading.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-checked.logic.test.ts:36
src/tests/fixtures/surfaces/report/loading.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/loading.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/loading.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/loading.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/loading.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report/loading.web.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/loading.web.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 86 Files paths)
src/tests/fixtures/surfaces/report/loading.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-checked.logic.test.ts:36
src/tests/fixtures/surfaces/report/loading.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/loading.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/loading.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/miss.admin.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/miss.admin.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/miss.admin.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report/miss.admin.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/miss.admin.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 86 Files paths)
src/tests/fixtures/surfaces/report/miss.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-checked.logic.test.ts:36
src/tests/fixtures/surfaces/report/miss.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/miss.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/miss.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/miss.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/miss.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/miss.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/miss.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report/miss.mobile.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/miss.mobile.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 86 Files paths)
src/tests/fixtures/surfaces/report/miss.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-checked.logic.test.ts:36
src/tests/fixtures/surfaces/report/miss.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/miss.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/miss.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/miss.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/miss.pdf.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/miss.pdf.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/miss.pdf.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report/miss.pdf.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/miss.pdf.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 86 Files paths)
src/tests/fixtures/surfaces/report/miss.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-checked.logic.test.ts:36
src/tests/fixtures/surfaces/report/miss.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/miss.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/miss.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/miss.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/miss.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/miss.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/miss.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report/miss.web.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/miss.web.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 86 Files paths)
src/tests/fixtures/surfaces/report/miss.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-checked.logic.test.ts:36
src/tests/fixtures/surfaces/report/miss.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/miss.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/miss.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/miss.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.admin.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/not_buildable.admin.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/not_buildable.admin.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.admin.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/not_buildable.admin.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 86 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-checked.logic.test.ts:36
src/tests/fixtures/surfaces/report/not_buildable.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/not_buildable.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/not_buildable.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/not_buildable.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/not_buildable.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.mobile.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/not_buildable.mobile.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 86 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-checked.logic.test.ts:36
src/tests/fixtures/surfaces/report/not_buildable.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/not_buildable.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/not_buildable.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.pdf.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/not_buildable.pdf.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/not_buildable.pdf.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.pdf.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/not_buildable.pdf.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 86 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-checked.logic.test.ts:36
src/tests/fixtures/surfaces/report/not_buildable.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/not_buildable.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/not_buildable.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/not_buildable.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/not_buildable.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.web.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/not_buildable.web.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 86 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-checked.logic.test.ts:36
src/tests/fixtures/surfaces/report/not_buildable.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/not_buildable.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/not_buildable.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.admin.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/not_evaluated.admin.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/not_evaluated.admin.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.admin.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/not_evaluated.admin.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 86 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-checked.logic.test.ts:36
src/tests/fixtures/surfaces/report/not_evaluated.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/not_evaluated.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/not_evaluated.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/not_evaluated.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/not_evaluated.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.mobile.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/not_evaluated.mobile.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 86 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-checked.logic.test.ts:36
src/tests/fixtures/surfaces/report/not_evaluated.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/not_evaluated.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/not_evaluated.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.pdf.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/not_evaluated.pdf.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/not_evaluated.pdf.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.pdf.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/not_evaluated.pdf.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 86 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-checked.logic.test.ts:36
src/tests/fixtures/surfaces/report/not_evaluated.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/not_evaluated.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/not_evaluated.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/not_evaluated.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/not_evaluated.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.web.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/not_evaluated.web.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 86 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-checked.logic.test.ts:36
src/tests/fixtures/surfaces/report/not_evaluated.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/not_evaluated.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/not_evaluated.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.admin.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/not_modelled.admin.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/not_modelled.admin.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.admin.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/not_modelled.admin.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 86 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-checked.logic.test.ts:36
src/tests/fixtures/surfaces/report/not_modelled.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/not_modelled.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/not_modelled.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/not_modelled.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/not_modelled.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.mobile.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/not_modelled.mobile.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 86 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-checked.logic.test.ts:36
src/tests/fixtures/surfaces/report/not_modelled.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/not_modelled.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/not_modelled.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.pdf.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/not_modelled.pdf.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/not_modelled.pdf.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.pdf.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/not_modelled.pdf.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 86 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-checked.logic.test.ts:36
src/tests/fixtures/surfaces/report/not_modelled.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/not_modelled.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/not_modelled.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/not_modelled.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/not_modelled.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.web.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/not_modelled.web.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 86 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-checked.logic.test.ts:36
src/tests/fixtures/surfaces/report/not_modelled.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/not_modelled.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/not_modelled.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.admin.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/not_permitted.admin.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/not_permitted.admin.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.admin.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/not_permitted.admin.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 86 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-checked.logic.test.ts:36
src/tests/fixtures/surfaces/report/not_permitted.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/not_permitted.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/not_permitted.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/not_permitted.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/not_permitted.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.mobile.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/not_permitted.mobile.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 86 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-checked.logic.test.ts:36
src/tests/fixtures/surfaces/report/not_permitted.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/not_permitted.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/not_permitted.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.pdf.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/not_permitted.pdf.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/not_permitted.pdf.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.pdf.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/not_permitted.pdf.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 86 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-checked.logic.test.ts:36
src/tests/fixtures/surfaces/report/not_permitted.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/not_permitted.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/not_permitted.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/not_permitted.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/not_permitted.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.web.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/not_permitted.web.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 86 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-checked.logic.test.ts:36
src/tests/fixtures/surfaces/report/not_permitted.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/not_permitted.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/not_permitted.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/permitted.admin.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/permitted.admin.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/permitted.admin.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report/permitted.admin.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/permitted.admin.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 86 Files paths)
src/tests/fixtures/surfaces/report/permitted.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-checked.logic.test.ts:36
src/tests/fixtures/surfaces/report/permitted.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/permitted.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/permitted.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/permitted.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/permitted.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/permitted.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/permitted.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report/permitted.mobile.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/permitted.mobile.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 86 Files paths)
src/tests/fixtures/surfaces/report/permitted.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-checked.logic.test.ts:36
src/tests/fixtures/surfaces/report/permitted.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/permitted.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/permitted.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/permitted.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/permitted.pdf.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/permitted.pdf.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/permitted.pdf.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report/permitted.pdf.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/permitted.pdf.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 86 Files paths)
src/tests/fixtures/surfaces/report/permitted.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-checked.logic.test.ts:36
src/tests/fixtures/surfaces/report/permitted.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/permitted.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/permitted.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/permitted.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/permitted.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/permitted.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/permitted.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report/permitted.web.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/permitted.web.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 86 Files paths)
src/tests/fixtures/surfaces/report/permitted.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-checked.logic.test.ts:36
src/tests/fixtures/surfaces/report/permitted.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/permitted.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/permitted.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/permitted.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/states.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/states.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/states.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:165 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report/states.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report/states.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/states.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 86 Files paths)
src/tests/fixtures/surfaces/report/states.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-checked.logic.test.ts:36
src/tests/fixtures/surfaces/report/states.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/states.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/states.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/states.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.admin.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/variant_flat.admin.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/variant_flat.admin.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.admin.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/variant_flat.admin.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 86 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-checked.logic.test.ts:36
src/tests/fixtures/surfaces/report/variant_flat.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/variant_flat.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/variant_flat.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/variant_flat.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/variant_flat.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.mobile.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/variant_flat.mobile.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 86 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-checked.logic.test.ts:36
src/tests/fixtures/surfaces/report/variant_flat.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/variant_flat.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/variant_flat.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.pdf.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/variant_flat.pdf.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/variant_flat.pdf.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.pdf.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/variant_flat.pdf.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 86 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-checked.logic.test.ts:36
src/tests/fixtures/surfaces/report/variant_flat.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/variant_flat.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/variant_flat.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/variant_flat.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/variant_flat.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.web.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/variant_flat.web.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 86 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-checked.logic.test.ts:36
src/tests/fixtures/surfaces/report/variant_flat.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/variant_flat.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/variant_flat.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 86 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-checked.logic.test.ts:36
src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 86 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-checked.logic.test.ts:36
src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 86 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-checked.logic.test.ts:36
src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/variant_pitched_a.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/variant_pitched_a.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.web.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/variant_pitched_a.web.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 86 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-checked.logic.test.ts:36
src/tests/fixtures/surfaces/report/variant_pitched_a.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/variant_pitched_a.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/variant_pitched_a.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 86 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-checked.logic.test.ts:36
src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 86 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-checked.logic.test.ts:36
src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 86 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-checked.logic.test.ts:36
src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/variant_pitched_b.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/variant_pitched_b.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.web.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/variant_pitched_b.web.json  scripts/surfaces/_schema/ad-contract.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 86 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-checked.logic.test.ts:36
src/tests/fixtures/surfaces/report/variant_pitched_b.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/variant_pitched_b.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/variant_pitched_b.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_account_delete/error.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/web_account_delete/error.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/web_account_delete/error.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:592 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/web_account_delete/static.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/web_account_delete/static.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/web_account_delete/unauthorized.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/web_account_delete/unauthorized.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/web_account/degraded.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/web_account/degraded.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/web_account/degraded.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:592 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/web_account/empty.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/web_account/empty.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/web_account/error.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/web_account/error.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/web_account/hit.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/web_account/hit.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/web_account/miss.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/web_account/miss.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/web_account/partial.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/web_account/partial.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/web_account/unauthorized.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/web_account/unauthorized.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/web_checkout_cancel/static.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/web_checkout_cancel/static.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/web_checkout_cancel/static.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:592 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/hit.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/web_checkout_success/hit.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/hit.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:592 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/loading.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/web_checkout_success/loading.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/miss.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/web_checkout_success/miss.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/static.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/web_checkout_success/static.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/web_help/static.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/web_help/static.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/web_landing/degraded.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/web_landing/degraded.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/web_landing/static.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/web_landing/static.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:158 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/web_landing/static.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/web_maxbld_error/error.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/web_maxbld_error/error.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/web_maxbld_error/miss.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/web_maxbld_error/miss.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/web_plans/degraded.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/web_plans/degraded.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/web_plans/empty.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/web_plans/empty.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/web_plans/error.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/web_plans/error.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/web_plans/hit.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/web_plans/hit.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/web_plans/partial.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/web_plans/partial.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/web_plans/static.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/web_plans/static.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/web_plans/unauthorized.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/web_plans/unauthorized.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/web_privacy/static.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/web_privacy/static.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/web_terms/static.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/web_terms/static.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 14 Files paths)
src/tests/fixtures/surfaces/web_terms/static.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:566 (a reader of 14 Files paths)
src/tests/steps/enrich_centreline/fixtures/legacy-enrich-centreline.js.txt  docs/reports/2026-09-30-batch2-p3-10-enrich-centreline-assessment.md  read at src/tests/steps/enrich_centreline/violations.test.ts:43
src/tests/steps/load_heritage/fixtures/heritage-features.json  docs/reports/2026-09-30-batch2-p3-4-load-heritage-assessment.md  read at src/tests/steps/load_heritage/violations.test.ts:32
src/tests/steps/load_wsib/fixtures/wsib-sample.csv  docs/reports/2026-09-29-batch2-p3-5-load-wsib-assessment.md  read at src/tests/steps/load_wsib/violations.test.ts:42
src/tests/steps/load_zoning/fixtures/zoning-records.json  docs/reports/2026-10-02-batch2-p3-3-load-zoning-assessment.md  read at src/tests/steps/load_zoning/violations.test.ts:22

## count or pin (294)
mobile/__tests__/reportChecked.behaviour.test.tsx:52  src/tests/fixtures/report-page/props/ready.mobile.json  names it as a string
mobile/__tests__/reportChecked.behaviour.test.tsx:55  src/tests/fixtures/report-page/props/page_v21.mobile.json  names it as a string
mobile/__tests__/reportChecked.behaviour.test.tsx:56  scripts/surfaces/_schema/report-presentation.json  names it as a string
mobile/__tests__/reportChecked.behaviour.test.tsx:80  src/tests/fixtures/report-page/props/ready.mobile.json  names it as a string
mobile/__tests__/reportChecked.behaviour.test.tsx:508  src/tests/fixtures/report-page/props/page_renovation.mobile.json  names it as a string
mobile/__tests__/reportPage.behaviour.test.tsx:44  scripts/surfaces/_schema/report-presentation.json  names it as a string
mobile/__tests__/reportPage.behaviour.test.tsx:53  scripts/surfaces/_schema/report-presentation.json  names it as a string
mobile/__tests__/reportPage.behaviour.test.tsx:433  scripts/surfaces/_schema/report-presentation.json  names it as a string
mobile/__tests__/reportPage.behaviour.test.tsx:498  src/tests/fixtures/report-page/props/ready.mobile.json  names it as a string
mobile/__tests__/reportPage.behaviour.test.tsx:1003  src/tests/fixtures/report-page/props/page_gallery.mobile.json  names it as a string
mobile/__tests__/reportPage.behaviour.test.tsx:1138  src/tests/fixtures/report-page/props/page_gallery.mobile.json  names it as a string
mobile/__tests__/reportPage.behaviour.test.tsx:1169  src/tests/fixtures/report-page/props/page_gallery.mobile.json  names it as a string
mobile/__tests__/reportPage.behaviour.test.tsx:1280  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  names it as a string
mobile/__tests__/reportScreen.gateStability.behaviour.test.tsx:35  src/tests/fixtures/report-page/props/page_v21.mobile.json  names it as a string
mobile/__tests__/reportScreen.gateStability.behaviour.test.tsx:36  src/tests/fixtures/report-page/props/ready.mobile.json  names it as a string
mobile/__tests__/reportScreen.mount.behaviour.test.tsx:56  src/tests/fixtures/report-page/props/page_v21.mobile.json  names it as a string
mobile/__tests__/reportScreen.mount.behaviour.test.tsx:57  scripts/surfaces/_schema/report-presentation.json  names it as a string
mobile/__tests__/reportScreen.mount.behaviour.test.tsx:79  scripts/surfaces/_schema/report-presentation.json  names it as a string
mobile/__tests__/reportScreen.mount.behaviour.test.tsx:275  src/tests/fixtures/report-page/props/ready.mobile.json  names it as a string
mobile/__tests__/reportScreen.mount.behaviour.test.tsx:352  src/tests/fixtures/report-page/props/ready.mobile.json  names it as a string
mobile/__tests__/reportScreens.golden.test.ts:888  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  names it as a string
mobile/__tests__/useParcelLookup.test.ts:177  src/tests/fixtures/report-page/props/page_v21.mobile.json  names it as a string
src/tests/admin-placements-seed.logic.test.ts:27  scripts/surfaces/_schema/ad-contract.json  names it as a string
src/tests/admin-placements-seed.logic.test.ts:28  scripts/surfaces/_schema/report-presentation.json  names it as a string
src/tests/admin-report-preview-live.logic.test.ts:328  scripts/surfaces/_schema/report-presentation.json  names it as a string
src/tests/backlog/backlog-fold.logic.test.ts:85  scripts/surfaces/_schema/report-v2.decl.json  names it as a string
src/tests/backlog/backlog-fold.logic.test.ts:97  scripts/surfaces/_schema/seed-report-v2.mjs  names it as a string
src/tests/backlog/backlog-fold.logic.test.ts:1073  scripts/surfaces/_schema/seed-report-v2.mjs  names it as a string
src/tests/backlog/check-lane-close.logic.test.ts:2641  src/tests/fixtures/report-page/props/ready.mobile.json  names it as a string
src/tests/backlog/check-task-files.logic.test.ts:185  scripts/surfaces/_schema/report-presentation.json  names it as a string
src/tests/backlog/check-task-files.logic.test.ts:186  scripts/surfaces/_schema/report-v2.decl.json  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:38  docs/reports/generated/127-surface-registry.md  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:99  scripts/surfaces/_schema/census/contracts.json  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:138  src/app/api/parcels/tracked/route.ts  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:158  docs/reports/generated/127-surface-registry.md  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:158  docs/reports/generated/127-surface-review-queue.md  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:158  src/tests/fixtures/report-page/entered.pdf.json  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:158  src/tests/fixtures/report-page/entered.web.json  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:158  src/tests/fixtures/report-page/props/error.mobile.json  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:158  src/tests/fixtures/report-page/v21.admin.json  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:158  src/tests/fixtures/report-page/v21.mobile.json  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:165  src/tests/fixtures/surfaces/report/states.json  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:178  docs/reports/2026-09-11-batch1-i1-assert-global-coverage-assessment.md  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:567  docs/reports/generated/127-surface-registry.md  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:570  scripts/surfaces/_schema/report-presentation.json  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:570  scripts/surfaces/_schema/report-v2.decl.json  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:570  scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json  names it as a string
src/tests/bylaw-code-link.logic.test.ts:70  src/lib/db/generated/schema.ts  names it as a string
src/tests/consumer-parcel-lookup.infra.test.ts:139  scripts/surfaces/_schema/census/contracts.json  names it as a string
src/tests/customer-report-read.logic.test.ts:776  src/lib/parcels/tracked.ts  names it as a string
src/tests/customer-report-read.logic.test.ts:909  scripts/surfaces/_schema/report-presentation.json  names it as a string
src/tests/customer-report-read.logic.test.ts:928  scripts/surfaces/_schema/report-presentation.json  names it as a string
src/tests/db/admin-placements.db.test.ts:36  scripts/surfaces/_schema/ad-contract.json  names it as a string
src/tests/db/admin-placements.db.test.ts:37  scripts/surfaces/_schema/report-presentation.json  names it as a string
src/tests/gate-consumer-registry.infra.test.ts:382  scripts/steps/_schema/src-sql-ledger.json  names it as a string
src/tests/gate-registries.infra.test.ts:239  docs/reports/2026-08-25-pilot1-assert-schema-assessment.md  names it as a string
src/tests/gate-registries.infra.test.ts:250  docs/reports/2026-08-25-pilot1-assert-schema-assessment.md  names it as a string
src/tests/gate-registries.infra.test.ts:287  docs/reports/2026-09-24-batch2-p3-6-massing-assessment.md  names it as a string
src/tests/hooks-composition.infra.test.ts:712  src/tests/surfaces/surface-conformance.logic.test.ts  names it as a string
src/tests/hooks-composition.infra.test.ts:715  src/tests/fixtures/report-page/gallery.web.json  names it as a string
src/tests/mctest/sweep.logic.test.ts:35  src/tests/fixtures/report-page/props/page_v21.mobile.json  names it as a string
src/tests/non-null-assertion-comment.logic.test.ts:44  mobile/src/lib/trackedLots.ts  names it as a string
src/tests/parcel-cost-scenario.logic.test.ts:381  scripts/surfaces/_schema/report-v2.decl.json  names it as a string
src/tests/parcel-tool-meter.logic.test.ts:241  scripts/surfaces/parcel_product/F17/contracts/contract_parcels_tracked.descriptor.json  names it as a string
src/tests/parcels-lookup-page.logic.test.ts:73  src/tests/fixtures/report-page/props/page_v21.mobile.json  names it as a string
src/tests/parcels-lookup-page.logic.test.ts:281  src/tests/fixtures/report-page/gallery.mobile.json  names it as a string
src/tests/parcels-lookup-page.logic.test.ts:297  src/tests/fixtures/report-page/gallery.mobile.json  names it as a string
src/tests/placements-preview.logic.test.ts:55  src/tests/fixtures/surfaces/report/ad_slot_present.web.json  names it as a string
src/tests/report-fields.infra.test.ts:82  mobile/src/lib/trackedLots.ts  names it as a string
src/tests/report-lot-size-rule.logic.test.ts:42  scripts/surfaces/_schema/report-presentation.json  names it as a string
src/tests/report-page-expiry-floor.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:63)  src/tests/fixtures/report-page/entered_used.admin.json  pin row
src/tests/report-page-expiry-floor.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:63)  src/tests/fixtures/report-page/entered_used.mobile.json  pin row
src/tests/report-page-expiry-floor.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:63)  src/tests/fixtures/report-page/entered_used.pdf.json  pin row
src/tests/report-page-expiry-floor.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:63)  src/tests/fixtures/report-page/entered_used.web.json  pin row
src/tests/report-page-expiry-floor.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:63)  src/tests/fixtures/report-page/entered.admin.json  pin row
src/tests/report-page-expiry-floor.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:63)  src/tests/fixtures/report-page/entered.mobile.json  pin row
src/tests/report-page-expiry-floor.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:63)  src/tests/fixtures/report-page/entered.pdf.json  pin row
src/tests/report-page-expiry-floor.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:63)  src/tests/fixtures/report-page/entered.web.json  pin row
src/tests/report-page-expiry-floor.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:63)  src/tests/fixtures/report-page/entry_off.admin.json  pin row
src/tests/report-page-expiry-floor.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:63)  src/tests/fixtures/report-page/entry_off.mobile.json  pin row
src/tests/report-page-expiry-floor.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:63)  src/tests/fixtures/report-page/entry_off.pdf.json  pin row
src/tests/report-page-expiry-floor.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:63)  src/tests/fixtures/report-page/entry_off.web.json  pin row
src/tests/report-page-expiry-floor.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:63)  src/tests/fixtures/report-page/gallery.admin.json  pin row
src/tests/report-page-expiry-floor.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:63)  src/tests/fixtures/report-page/gallery.mobile.json  pin row
src/tests/report-page-expiry-floor.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:63)  src/tests/fixtures/report-page/gallery.pdf.json  pin row
src/tests/report-page-expiry-floor.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:63)  src/tests/fixtures/report-page/gallery.web.json  pin row
src/tests/report-page-expiry-floor.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:63)  src/tests/fixtures/report-page/lot_view_drawn.admin.json  pin row
src/tests/report-page-expiry-floor.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:63)  src/tests/fixtures/report-page/lot_view_drawn.mobile.json  pin row
src/tests/report-page-expiry-floor.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:63)  src/tests/fixtures/report-page/lot_view_drawn.pdf.json  pin row
src/tests/report-page-expiry-floor.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:63)  src/tests/fixtures/report-page/lot_view_drawn.web.json  pin row
src/tests/report-page-expiry-floor.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:63)  src/tests/fixtures/report-page/lot_view_edges.admin.json  pin row
src/tests/report-page-expiry-floor.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:63)  src/tests/fixtures/report-page/lot_view_edges.mobile.json  pin row
src/tests/report-page-expiry-floor.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:63)  src/tests/fixtures/report-page/lot_view_edges.pdf.json  pin row
src/tests/report-page-expiry-floor.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:63)  src/tests/fixtures/report-page/lot_view_edges.web.json  pin row
src/tests/report-page-expiry-floor.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:63)  src/tests/fixtures/report-page/lot_view_shape.admin.json  pin row
src/tests/report-page-expiry-floor.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:63)  src/tests/fixtures/report-page/lot_view_shape.mobile.json  pin row
src/tests/report-page-expiry-floor.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:63)  src/tests/fixtures/report-page/lot_view_shape.pdf.json  pin row
src/tests/report-page-expiry-floor.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:63)  src/tests/fixtures/report-page/lot_view_shape.web.json  pin row
src/tests/report-page-expiry-floor.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:63)  src/tests/fixtures/report-page/lot_view_unevaluated.admin.json  pin row
src/tests/report-page-expiry-floor.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:63)  src/tests/fixtures/report-page/lot_view_unevaluated.mobile.json  pin row
src/tests/report-page-expiry-floor.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:63)  src/tests/fixtures/report-page/lot_view_unevaluated.pdf.json  pin row
src/tests/report-page-expiry-floor.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:63)  src/tests/fixtures/report-page/lot_view_unevaluated.web.json  pin row
src/tests/report-page-expiry-floor.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:63)  src/tests/fixtures/report-page/props/checking.mobile.json  pin row
src/tests/report-page-expiry-floor.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:63)  src/tests/fixtures/report-page/props/error_lines.mobile.json  pin row
src/tests/report-page-expiry-floor.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:63)  src/tests/fixtures/report-page/props/error.mobile.json  pin row
src/tests/report-page-expiry-floor.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:63)  src/tests/fixtures/report-page/props/holding.mobile.json  pin row
src/tests/report-page-expiry-floor.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:63)  src/tests/fixtures/report-page/props/loading.mobile.json  pin row
src/tests/report-page-expiry-floor.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:63)  src/tests/fixtures/report-page/props/miss_lines.mobile.json  pin row
src/tests/report-page-expiry-floor.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:63)  src/tests/fixtures/report-page/props/miss.mobile.json  pin row
src/tests/report-page-expiry-floor.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:63)  src/tests/fixtures/report-page/props/page_all_null.mobile.json  pin row
src/tests/report-page-expiry-floor.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:63)  src/tests/fixtures/report-page/props/page_gallery.mobile.json  pin row
src/tests/report-page-expiry-floor.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:63)  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  pin row
src/tests/report-page-expiry-floor.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:63)  src/tests/fixtures/report-page/props/page_no_ad.mobile.json  pin row
src/tests/report-page-expiry-floor.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:63)  src/tests/fixtures/report-page/props/page_not_evaluated.mobile.json  pin row
src/tests/report-page-expiry-floor.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:63)  src/tests/fixtures/report-page/props/page_option_hidden.mobile.json  pin row
src/tests/report-page-expiry-floor.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:63)  src/tests/fixtures/report-page/props/page_renovation.mobile.json  pin row
src/tests/report-page-expiry-floor.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:63)  src/tests/fixtures/report-page/props/page_v21.mobile.json  pin row
src/tests/report-page-expiry-floor.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:63)  src/tests/fixtures/report-page/props/ready.mobile.json  pin row
src/tests/report-page-expiry-floor.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:63)  src/tests/fixtures/report-page/renovation.admin.json  pin row
src/tests/report-page-expiry-floor.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:63)  src/tests/fixtures/report-page/renovation.mobile.json  pin row
src/tests/report-page-expiry-floor.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:63)  src/tests/fixtures/report-page/renovation.pdf.json  pin row
src/tests/report-page-expiry-floor.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:63)  src/tests/fixtures/report-page/renovation.web.json  pin row
src/tests/report-page-expiry-floor.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:63)  src/tests/fixtures/report-page/v21.admin.json  pin row
src/tests/report-page-expiry-floor.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:63)  src/tests/fixtures/report-page/v21.mobile.json  pin row
src/tests/report-page-expiry-floor.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:63)  src/tests/fixtures/report-page/v21.pdf.json  pin row
src/tests/report-page-expiry-floor.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:63)  src/tests/fixtures/report-page/v21.web.json  pin row
src/tests/report-pictures.logic.test.ts:604  scripts/surfaces/_schema/report-presentation.json  names it as a string
src/tests/report-roof-pair.logic.test.ts:192  scripts/surfaces/_schema/report-presentation.json  names it as a string
src/tests/report-schema.logic.test.ts:270  scripts/surfaces/_schema/seed-report-v2.mjs  names it as a string
src/tests/report-schema.logic.test.ts:275  scripts/surfaces/_schema/seed-report-v2.mjs  names it as a string
src/tests/report-schema.logic.test.ts:281  docs/reference/maxbld-report-v2-schema.md  names it as a string
src/tests/report-schema.logic.test.ts:362  docs/reference/maxbld-report-v2-schema.md  names it as a string
src/tests/spec-notes-1b.logic.test.ts:19  scripts/surfaces/_schema/census/contracts.json  names it as a string
src/tests/src-sql-ledger.logic.test.ts:130  src/lib/db/generated/schema.ts  names it as a string
src/tests/steps/address_points/violations.test.ts:42  docs/reports/2026-09-23-batch2-p3-1-address-points-assessment.md  names it as a string
src/tests/steps/assert_data_bounds/violations.test.ts:68  docs/reports/2026-09-12-batch1-i2-assert-data-bounds-assessment.md  names it as a string
src/tests/steps/assert_engine_health/violations.test.ts:52  docs/reports/2026-09-14-batch1-i3-assert-engine-health-assessment.md  names it as a string
src/tests/steps/assert_global_coverage/violations.test.ts:57  docs/reports/2026-09-11-batch1-i1-assert-global-coverage-assessment.md  names it as a string
src/tests/steps/assert_schema/violations.test.ts:53  docs/reports/2026-08-25-pilot1-assert-schema-assessment.md  names it as a string
src/tests/steps/compute_centroids/violations.test.ts:97  docs/reports/2026-08-29-pilot6-compute-centroids-assessment.md  names it as a string
src/tests/steps/enrich_centreline/violations.test.ts:49  docs/reports/2026-09-30-batch2-p3-10-enrich-centreline-assessment.md  names it as a string
src/tests/steps/enrich_parcels/violations.test.ts:93  docs/reports/2026-09-04-pilot9-enrich-parcels-assessment.md  names it as a string
src/tests/steps/link_massing/violations.test.ts:90  docs/reports/2026-08-27-pilot3-link-massing-assessment.md  names it as a string
src/tests/steps/link_parcel_addresses/violations.test.ts:90  docs/reports/2026-08-29-pilot5-link-parcel-addresses-assessment.md  names it as a string
src/tests/steps/link_parcel_addresses/violations.test.ts:806  docs/reports/2026-08-29-pilot5-link-parcel-addresses-assessment.md  names it as a string
src/tests/steps/link_parcels/violations.test.ts:106  docs/reports/2026-08-30-pilot7-link-parcels-assessment.md  names it as a string
src/tests/steps/link_parcels/violations.test.ts:230  docs/reports/2026-08-30-pilot7-link-parcels-assessment.md  names it as a string
src/tests/steps/link_wsib/violations.test.ts:72  docs/reports/2026-08-28-pilot4-link-wsib-assessment.md  names it as a string
src/tests/steps/load_centreline/violations.test.ts:726  docs/reports/2026-09-24-batch2-p3-2-load-centreline-assessment.md  names it as a string
src/tests/steps/load_heritage/violations.test.ts:39  docs/reports/2026-09-30-batch2-p3-4-load-heritage-assessment.md  names it as a string
src/tests/steps/load_ravines/violations.test.ts:83  docs/reports/2026-08-25-pilot2-load-ravines-assessment.md  names it as a string
src/tests/steps/load_wsib/violations.test.ts:39  docs/reports/2026-09-29-batch2-p3-5-load-wsib-assessment.md  names it as a string
src/tests/steps/load_zoning/violations.test.ts:29  docs/reports/2026-10-02-batch2-p3-3-load-zoning-assessment.md  names it as a string
src/tests/steps/massing/violations.test.ts:859  docs/reports/2026-09-24-batch2-p3-6-massing-assessment.md  names it as a string
src/tests/steps/neighbourhoods/violations.test.ts:47  docs/reports/2026-09-28-batch2-p3-8-neighbourhoods-assessment.md  names it as a string
src/tests/steps/parcels/violations.test.ts:44  docs/reports/2026-09-24-batch2-p3-7-parcels-assessment.md  names it as a string
src/tests/supabase-report-media-signer.security.test.ts:34  src/lib/report-projection/pictures.ts  names it as a string
src/tests/supabase-report-media-signer.security.test.ts:36  src/lib/report-projection/pictures.ts  names it as a string
src/tests/surface-registry.infra.test.ts:27  docs/reports/generated/127-surface-registry.md  names it as a string
src/tests/surface-registry.infra.test.ts:28  docs/reports/generated/127-surface-review-queue.md  names it as a string
src/tests/surfaces/ad-slot.golden.test.ts:191  scripts/surfaces/_schema/ad-contract.json  names it as a string
src/tests/surfaces/contract-binding.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:53)  scripts/surfaces/_schema/ad-contract.json  pin row
src/tests/surfaces/contract-binding.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:53)  scripts/surfaces/_schema/census/admin-new.json  pin row
src/tests/surfaces/contract-binding.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:53)  scripts/surfaces/_schema/census/contracts.json  pin row
src/tests/surfaces/contract-binding.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:53)  scripts/surfaces/_schema/placements-contract.json  pin row
src/tests/surfaces/contract-binding.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:53)  scripts/surfaces/_schema/report-presentation.json  pin row
src/tests/surfaces/contract-binding.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:53)  scripts/surfaces/_schema/report-v2.decl.json  pin row
src/tests/surfaces/contract-binding.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:53)  scripts/surfaces/_schema/seed-report-v2.mjs  pin row
src/tests/surfaces/engine-inputs-bind.logic.test.ts:42  scripts/surfaces/_schema/report-presentation.json  names it as a string
src/tests/surfaces/mcfront-proof.infra.test.ts:52  docs/reference/maxbld-report-v2-schema.md  names it as a string
src/tests/surfaces/render-smoke.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:58)  scripts/surfaces/_schema/ad-contract.json  pin row
src/tests/surfaces/render-smoke.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:58)  scripts/surfaces/_schema/census/admin-new.json  pin row
src/tests/surfaces/render-smoke.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:58)  scripts/surfaces/_schema/census/contracts.json  pin row
src/tests/surfaces/render-smoke.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:58)  scripts/surfaces/_schema/placements-contract.json  pin row
src/tests/surfaces/render-smoke.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:58)  scripts/surfaces/_schema/report-presentation.json  pin row
src/tests/surfaces/render-smoke.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:58)  scripts/surfaces/_schema/report-v2.decl.json  pin row
src/tests/surfaces/render-smoke.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:58)  scripts/surfaces/_schema/seed-report-v2.mjs  pin row
src/tests/surfaces/report-binding.logic.test.ts:39  scripts/surfaces/_schema/seed-report-v2.mjs  names it as a string
src/tests/surfaces/report-binding.logic.test.ts:40  scripts/surfaces/_schema/report-v2.decl.json  names it as a string
src/tests/surfaces/report-binding.logic.test.ts:42  scripts/surfaces/_schema/report-presentation.json  names it as a string
src/tests/surfaces/report-checked.logic.test.ts:364  scripts/surfaces/_schema/report-presentation.json  names it as a string
src/tests/surfaces/report-favourite.logic.test.ts:80  mobile/src/hooks/useTrackedLots.ts  names it as a string
src/tests/surfaces/report-footer-date.logic.test.ts:78  scripts/surfaces/_schema/report-presentation.json  names it as a string
src/tests/surfaces/report-footer-date.logic.test.ts:115  scripts/surfaces/_schema/report-v2.decl.json  names it as a string
src/tests/surfaces/report-footer-date.logic.test.ts:141  scripts/surfaces/_schema/report-presentation.json  names it as a string
src/tests/surfaces/report-golden-parity.logic.test.ts:52  scripts/surfaces/_schema/report-v2.decl.json  names it as a string
src/tests/surfaces/report-golden-parity.logic.test.ts:68  scripts/surfaces/_schema/report-presentation.json  names it as a string
src/tests/surfaces/report-honest-k2.logic.test.ts:16  scripts/surfaces/_schema/report-presentation.json  names it as a string
src/tests/surfaces/report-honest.logic.test.ts:20  scripts/surfaces/_schema/report-presentation.json  names it as a string
src/tests/surfaces/report-mobile.logic.test.ts:23  scripts/surfaces/_schema/report-presentation.json  names it as a string
src/tests/surfaces/report-neighbourhood-source.logic.test.ts:46  scripts/surfaces/_schema/report-v2.decl.json  names it as a string
src/tests/surfaces/report-neighbourhood-source.logic.test.ts:125  src/tests/fixtures/report-page/v21.web.json  names it as a string
src/tests/surfaces/report-neighbourhood-source.logic.test.ts:129  scripts/surfaces/_schema/report-presentation.json  names it as a string
src/tests/surfaces/report-page.logic.test.ts:601  scripts/surfaces/_schema/report-presentation.json  names it as a string
src/tests/surfaces/report-page.logic.test.ts:619  scripts/surfaces/_schema/report-presentation.json  names it as a string
src/tests/surfaces/report-page.logic.test.ts:927  scripts/surfaces/_schema/report-presentation.json  names it as a string
src/tests/surfaces/report-page.logic.test.ts:1587  scripts/surfaces/_schema/report-presentation.json  names it as a string
src/tests/surfaces/report-page.logic.test.ts:1884  scripts/surfaces/_schema/report-presentation.json  names it as a string
src/tests/surfaces/report-page.logic.test.ts:1950  scripts/surfaces/_schema/report-presentation.json  names it as a string
src/tests/surfaces/report-page.logic.test.ts:2353  scripts/surfaces/_schema/report-presentation.json  names it as a string
src/tests/surfaces/report-projects-part.logic.test.ts:27  src/tests/fixtures/report-page/v21.web.json  names it as a string
src/tests/surfaces/report-shell-fields.logic.test.ts:68  src/tests/fixtures/report-page/v21.web.json  names it as a string
src/tests/surfaces/search-reports-left.logic.test.ts:145  scripts/surfaces/_schema/census/contracts.json  names it as a string
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  scripts/surfaces/_schema/ad-contract.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  scripts/surfaces/_schema/census/admin-new.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  scripts/surfaces/_schema/census/contracts.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  scripts/surfaces/_schema/placements-contract.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  scripts/surfaces/_schema/report-presentation.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  scripts/surfaces/_schema/report-v2.decl.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  scripts/surfaces/_schema/seed-report-v2.mjs  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  scripts/surfaces/parcel_admin/F04/surfaces/admin_offers.content.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  scripts/surfaces/parcel_admin/F04/surfaces/admin_offers.descriptor.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  scripts/surfaces/parcel_admin/F04/surfaces/admin_placements.content.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  scripts/surfaces/parcel_product/F17/contracts/contract_parcels_tracked_favourite.descriptor.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  scripts/surfaces/parcel_product/F17/contracts/contract_parcels_tracked.descriptor.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  src/tests/fixtures/surfaces/report/ad_slot_absent.web.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  src/tests/fixtures/surfaces/report/ad_slot_present.admin.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  src/tests/fixtures/surfaces/report/ad_slot_present.web.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  src/tests/fixtures/surfaces/report/at_least.admin.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  src/tests/fixtures/surfaces/report/at_least.mobile.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  src/tests/fixtures/surfaces/report/at_least.pdf.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  src/tests/fixtures/surfaces/report/at_least.web.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  src/tests/fixtures/surfaces/report/error.admin.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  src/tests/fixtures/surfaces/report/error.mobile.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  src/tests/fixtures/surfaces/report/error.pdf.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  src/tests/fixtures/surfaces/report/error.web.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  src/tests/fixtures/surfaces/report/images_empty.admin.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  src/tests/fixtures/surfaces/report/images_empty.mobile.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  src/tests/fixtures/surfaces/report/images_empty.pdf.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  src/tests/fixtures/surfaces/report/images_empty.web.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  src/tests/fixtures/surfaces/report/images_present.admin.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  src/tests/fixtures/surfaces/report/images_present.mobile.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  src/tests/fixtures/surfaces/report/images_present.pdf.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  src/tests/fixtures/surfaces/report/images_present.web.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  src/tests/fixtures/surfaces/report/loading_checked_gated.web.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  src/tests/fixtures/surfaces/report/loading_checked.admin.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  src/tests/fixtures/surfaces/report/loading_checked.mobile.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  src/tests/fixtures/surfaces/report/loading_checked.pdf.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  src/tests/fixtures/surfaces/report/loading_checked.web.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  src/tests/fixtures/surfaces/report/loading.admin.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  src/tests/fixtures/surfaces/report/loading.mobile.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  src/tests/fixtures/surfaces/report/loading.pdf.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  src/tests/fixtures/surfaces/report/loading.web.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  src/tests/fixtures/surfaces/report/miss.admin.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  src/tests/fixtures/surfaces/report/miss.mobile.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  src/tests/fixtures/surfaces/report/miss.pdf.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  src/tests/fixtures/surfaces/report/miss.web.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  src/tests/fixtures/surfaces/report/not_buildable.admin.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  src/tests/fixtures/surfaces/report/not_buildable.mobile.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  src/tests/fixtures/surfaces/report/not_buildable.pdf.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  src/tests/fixtures/surfaces/report/not_buildable.web.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  src/tests/fixtures/surfaces/report/not_evaluated.admin.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  src/tests/fixtures/surfaces/report/not_evaluated.mobile.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  src/tests/fixtures/surfaces/report/not_evaluated.pdf.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  src/tests/fixtures/surfaces/report/not_evaluated.web.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  src/tests/fixtures/surfaces/report/not_modelled.admin.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  src/tests/fixtures/surfaces/report/not_modelled.mobile.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  src/tests/fixtures/surfaces/report/not_modelled.pdf.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  src/tests/fixtures/surfaces/report/not_modelled.web.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  src/tests/fixtures/surfaces/report/not_permitted.admin.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  src/tests/fixtures/surfaces/report/not_permitted.mobile.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  src/tests/fixtures/surfaces/report/not_permitted.pdf.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  src/tests/fixtures/surfaces/report/not_permitted.web.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  src/tests/fixtures/surfaces/report/permitted.admin.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  src/tests/fixtures/surfaces/report/permitted.mobile.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  src/tests/fixtures/surfaces/report/permitted.pdf.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  src/tests/fixtures/surfaces/report/permitted.web.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  src/tests/fixtures/surfaces/report/states.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  src/tests/fixtures/surfaces/report/variant_flat.admin.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  src/tests/fixtures/surfaces/report/variant_flat.mobile.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  src/tests/fixtures/surfaces/report/variant_flat.pdf.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  src/tests/fixtures/surfaces/report/variant_flat.web.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  src/tests/fixtures/surfaces/report/variant_pitched_a.web.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  src/tests/fixtures/surfaces/report/variant_pitched_b.web.json  pin row
src/tests/surfaces/user-input-provenance.logic.test.ts:89  scripts/surfaces/_schema/report-presentation.json  names it as a string
src/tests/surfaces/user-input-provenance.logic.test.ts:101  scripts/surfaces/_schema/report-v2.decl.json  names it as a string
src/tests/surfaces/web-landing.logic.test.ts:54  scripts/surfaces/_schema/report-presentation.json  names it as a string
src/tests/surfaces/web-landing.logic.test.ts:139  scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json  names it as a string
src/tests/surfaces/web-landing.logic.test.ts:453  src/tests/fixtures/report-page/gallery.web.json  names it as a string

## generated output (144)
docs/reference/maxbld-report-v2-schema.md  docs/reference/maxbld-report-v2-schema.md  an output of scripts/analysis/report-schema.mjs: run node scripts/analysis/report-schema.mjs --write; check node scripts/analysis/report-schema.mjs --check
scripts/surfaces/_schema/report-presentation.json  scripts/surfaces/_schema/report-presentation.json  an output of scripts/surfaces/_schema/seed-report-v2.mjs: run node scripts/surfaces/_schema/seed-report-v2.mjs --write; check node scripts/surfaces/_schema/seed-report-v2.mjs --check
scripts/surfaces/_schema/report-v2.decl.json  scripts/surfaces/_schema/report-v2.decl.json  an output of scripts/surfaces/_schema/seed-report-v2.mjs: run node scripts/surfaces/_schema/seed-report-v2.mjs --write; check node scripts/surfaces/_schema/seed-report-v2.mjs --check
scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json  scripts/surfaces/_schema/ad-contract.json  written by scripts/surfaces/report-page-capture.ts (run npx tsx scripts/surfaces/report-page-capture.ts; check npx tsx scripts/surfaces/report-page-capture.ts --check), which reaches it at src/lib/surfaces/report/data.ts:10
scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json  scripts/surfaces/_schema/report-presentation.json  written by scripts/surfaces/report-page-capture.ts (run npx tsx scripts/surfaces/report-page-capture.ts; check npx tsx scripts/surfaces/report-page-capture.ts --check), which reaches it at src/lib/surfaces/report/data.ts:8
scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json  scripts/surfaces/_schema/report-v2.decl.json  written by scripts/surfaces/report-page-capture.ts (run npx tsx scripts/surfaces/report-page-capture.ts; check npx tsx scripts/surfaces/report-page-capture.ts --check), which reaches it at src/lib/surfaces/report/data.ts:7
scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json  scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json  an output of scripts/surfaces/report-page-capture.ts: run npx tsx scripts/surfaces/report-page-capture.ts; check npx tsx scripts/surfaces/report-page-capture.ts --check
scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json  src/lib/report-projection/pictures.ts  written by scripts/surfaces/report-page-capture.ts (run npx tsx scripts/surfaces/report-page-capture.ts; check npx tsx scripts/surfaces/report-page-capture.ts --check), which reaches it at src/lib/report-projection/project.ts:43
src/tests/fixtures/report-page/  scripts/surfaces/_schema/ad-contract.json  written by scripts/surfaces/report-page-capture.ts (run npx tsx scripts/surfaces/report-page-capture.ts; check npx tsx scripts/surfaces/report-page-capture.ts --check), which reaches it at src/lib/surfaces/report/data.ts:10
src/tests/fixtures/report-page/  scripts/surfaces/_schema/report-presentation.json  written by scripts/surfaces/report-page-capture.ts (run npx tsx scripts/surfaces/report-page-capture.ts; check npx tsx scripts/surfaces/report-page-capture.ts --check), which reaches it at src/lib/surfaces/report/data.ts:8
src/tests/fixtures/report-page/  scripts/surfaces/_schema/report-v2.decl.json  written by scripts/surfaces/report-page-capture.ts (run npx tsx scripts/surfaces/report-page-capture.ts; check npx tsx scripts/surfaces/report-page-capture.ts --check), which reaches it at src/lib/surfaces/report/data.ts:7
src/tests/fixtures/report-page/  src/lib/report-projection/pictures.ts  written by scripts/surfaces/report-page-capture.ts (run npx tsx scripts/surfaces/report-page-capture.ts; check npx tsx scripts/surfaces/report-page-capture.ts --check), which reaches it at src/lib/report-projection/project.ts:43
src/tests/fixtures/report-page/entered_used.admin.json  src/tests/fixtures/report-page/entered_used.admin.json  an output of scripts/surfaces/report-page-capture.ts: run npx tsx scripts/surfaces/report-page-capture.ts; check npx tsx scripts/surfaces/report-page-capture.ts --check
src/tests/fixtures/report-page/entered_used.mobile.json  src/tests/fixtures/report-page/entered_used.mobile.json  an output of scripts/surfaces/report-page-capture.ts: run npx tsx scripts/surfaces/report-page-capture.ts; check npx tsx scripts/surfaces/report-page-capture.ts --check
src/tests/fixtures/report-page/entered_used.pdf.json  src/tests/fixtures/report-page/entered_used.pdf.json  an output of scripts/surfaces/report-page-capture.ts: run npx tsx scripts/surfaces/report-page-capture.ts; check npx tsx scripts/surfaces/report-page-capture.ts --check
src/tests/fixtures/report-page/entered_used.web.json  src/tests/fixtures/report-page/entered_used.web.json  an output of scripts/surfaces/report-page-capture.ts: run npx tsx scripts/surfaces/report-page-capture.ts; check npx tsx scripts/surfaces/report-page-capture.ts --check
src/tests/fixtures/report-page/entered.admin.json  src/tests/fixtures/report-page/entered.admin.json  an output of scripts/surfaces/report-page-capture.ts: run npx tsx scripts/surfaces/report-page-capture.ts; check npx tsx scripts/surfaces/report-page-capture.ts --check
src/tests/fixtures/report-page/entered.mobile.json  src/tests/fixtures/report-page/entered.mobile.json  an output of scripts/surfaces/report-page-capture.ts: run npx tsx scripts/surfaces/report-page-capture.ts; check npx tsx scripts/surfaces/report-page-capture.ts --check
src/tests/fixtures/report-page/entered.pdf.json  src/tests/fixtures/report-page/entered.pdf.json  an output of scripts/surfaces/report-page-capture.ts: run npx tsx scripts/surfaces/report-page-capture.ts; check npx tsx scripts/surfaces/report-page-capture.ts --check
src/tests/fixtures/report-page/entered.web.json  src/tests/fixtures/report-page/entered.web.json  an output of scripts/surfaces/report-page-capture.ts: run npx tsx scripts/surfaces/report-page-capture.ts; check npx tsx scripts/surfaces/report-page-capture.ts --check
src/tests/fixtures/report-page/entry_off.admin.json  src/tests/fixtures/report-page/entry_off.admin.json  an output of scripts/surfaces/report-page-capture.ts: run npx tsx scripts/surfaces/report-page-capture.ts; check npx tsx scripts/surfaces/report-page-capture.ts --check
src/tests/fixtures/report-page/entry_off.mobile.json  src/tests/fixtures/report-page/entry_off.mobile.json  an output of scripts/surfaces/report-page-capture.ts: run npx tsx scripts/surfaces/report-page-capture.ts; check npx tsx scripts/surfaces/report-page-capture.ts --check
src/tests/fixtures/report-page/entry_off.pdf.json  src/tests/fixtures/report-page/entry_off.pdf.json  an output of scripts/surfaces/report-page-capture.ts: run npx tsx scripts/surfaces/report-page-capture.ts; check npx tsx scripts/surfaces/report-page-capture.ts --check
src/tests/fixtures/report-page/entry_off.web.json  src/tests/fixtures/report-page/entry_off.web.json  an output of scripts/surfaces/report-page-capture.ts: run npx tsx scripts/surfaces/report-page-capture.ts; check npx tsx scripts/surfaces/report-page-capture.ts --check
src/tests/fixtures/report-page/gallery.admin.json  src/tests/fixtures/report-page/gallery.admin.json  an output of scripts/surfaces/report-page-capture.ts: run npx tsx scripts/surfaces/report-page-capture.ts; check npx tsx scripts/surfaces/report-page-capture.ts --check
src/tests/fixtures/report-page/gallery.mobile.json  src/tests/fixtures/report-page/gallery.mobile.json  an output of scripts/surfaces/report-page-capture.ts: run npx tsx scripts/surfaces/report-page-capture.ts; check npx tsx scripts/surfaces/report-page-capture.ts --check
src/tests/fixtures/report-page/gallery.pdf.json  src/tests/fixtures/report-page/gallery.pdf.json  an output of scripts/surfaces/report-page-capture.ts: run npx tsx scripts/surfaces/report-page-capture.ts; check npx tsx scripts/surfaces/report-page-capture.ts --check
src/tests/fixtures/report-page/gallery.web.json  src/tests/fixtures/report-page/gallery.web.json  an output of scripts/surfaces/report-page-capture.ts: run npx tsx scripts/surfaces/report-page-capture.ts; check npx tsx scripts/surfaces/report-page-capture.ts --check
src/tests/fixtures/report-page/lot_view_drawn.admin.json  src/tests/fixtures/report-page/lot_view_drawn.admin.json  an output of scripts/surfaces/report-page-capture.ts: run npx tsx scripts/surfaces/report-page-capture.ts; check npx tsx scripts/surfaces/report-page-capture.ts --check
src/tests/fixtures/report-page/lot_view_drawn.mobile.json  src/tests/fixtures/report-page/lot_view_drawn.mobile.json  an output of scripts/surfaces/report-page-capture.ts: run npx tsx scripts/surfaces/report-page-capture.ts; check npx tsx scripts/surfaces/report-page-capture.ts --check
src/tests/fixtures/report-page/lot_view_drawn.pdf.json  src/tests/fixtures/report-page/lot_view_drawn.pdf.json  an output of scripts/surfaces/report-page-capture.ts: run npx tsx scripts/surfaces/report-page-capture.ts; check npx tsx scripts/surfaces/report-page-capture.ts --check
src/tests/fixtures/report-page/lot_view_drawn.web.json  src/tests/fixtures/report-page/lot_view_drawn.web.json  an output of scripts/surfaces/report-page-capture.ts: run npx tsx scripts/surfaces/report-page-capture.ts; check npx tsx scripts/surfaces/report-page-capture.ts --check
src/tests/fixtures/report-page/lot_view_edges.admin.json  src/tests/fixtures/report-page/lot_view_edges.admin.json  an output of scripts/surfaces/report-page-capture.ts: run npx tsx scripts/surfaces/report-page-capture.ts; check npx tsx scripts/surfaces/report-page-capture.ts --check
src/tests/fixtures/report-page/lot_view_edges.mobile.json  src/tests/fixtures/report-page/lot_view_edges.mobile.json  an output of scripts/surfaces/report-page-capture.ts: run npx tsx scripts/surfaces/report-page-capture.ts; check npx tsx scripts/surfaces/report-page-capture.ts --check
src/tests/fixtures/report-page/lot_view_edges.pdf.json  src/tests/fixtures/report-page/lot_view_edges.pdf.json  an output of scripts/surfaces/report-page-capture.ts: run npx tsx scripts/surfaces/report-page-capture.ts; check npx tsx scripts/surfaces/report-page-capture.ts --check
src/tests/fixtures/report-page/lot_view_edges.web.json  src/tests/fixtures/report-page/lot_view_edges.web.json  an output of scripts/surfaces/report-page-capture.ts: run npx tsx scripts/surfaces/report-page-capture.ts; check npx tsx scripts/surfaces/report-page-capture.ts --check
src/tests/fixtures/report-page/lot_view_shape.admin.json  src/tests/fixtures/report-page/lot_view_shape.admin.json  an output of scripts/surfaces/report-page-capture.ts: run npx tsx scripts/surfaces/report-page-capture.ts; check npx tsx scripts/surfaces/report-page-capture.ts --check
src/tests/fixtures/report-page/lot_view_shape.mobile.json  src/tests/fixtures/report-page/lot_view_shape.mobile.json  an output of scripts/surfaces/report-page-capture.ts: run npx tsx scripts/surfaces/report-page-capture.ts; check npx tsx scripts/surfaces/report-page-capture.ts --check
src/tests/fixtures/report-page/lot_view_shape.pdf.json  src/tests/fixtures/report-page/lot_view_shape.pdf.json  an output of scripts/surfaces/report-page-capture.ts: run npx tsx scripts/surfaces/report-page-capture.ts; check npx tsx scripts/surfaces/report-page-capture.ts --check
src/tests/fixtures/report-page/lot_view_shape.web.json  src/tests/fixtures/report-page/lot_view_shape.web.json  an output of scripts/surfaces/report-page-capture.ts: run npx tsx scripts/surfaces/report-page-capture.ts; check npx tsx scripts/surfaces/report-page-capture.ts --check
src/tests/fixtures/report-page/lot_view_unevaluated.admin.json  src/tests/fixtures/report-page/lot_view_unevaluated.admin.json  an output of scripts/surfaces/report-page-capture.ts: run npx tsx scripts/surfaces/report-page-capture.ts; check npx tsx scripts/surfaces/report-page-capture.ts --check
src/tests/fixtures/report-page/lot_view_unevaluated.mobile.json  src/tests/fixtures/report-page/lot_view_unevaluated.mobile.json  an output of scripts/surfaces/report-page-capture.ts: run npx tsx scripts/surfaces/report-page-capture.ts; check npx tsx scripts/surfaces/report-page-capture.ts --check
src/tests/fixtures/report-page/lot_view_unevaluated.pdf.json  src/tests/fixtures/report-page/lot_view_unevaluated.pdf.json  an output of scripts/surfaces/report-page-capture.ts: run npx tsx scripts/surfaces/report-page-capture.ts; check npx tsx scripts/surfaces/report-page-capture.ts --check
src/tests/fixtures/report-page/lot_view_unevaluated.web.json  src/tests/fixtures/report-page/lot_view_unevaluated.web.json  an output of scripts/surfaces/report-page-capture.ts: run npx tsx scripts/surfaces/report-page-capture.ts; check npx tsx scripts/surfaces/report-page-capture.ts --check
src/tests/fixtures/report-page/props/checking.mobile.json  src/tests/fixtures/report-page/props/checking.mobile.json  an output of scripts/surfaces/report-page-capture.ts: run npx tsx scripts/surfaces/report-page-capture.ts; check npx tsx scripts/surfaces/report-page-capture.ts --check
src/tests/fixtures/report-page/props/error_lines.mobile.json  src/tests/fixtures/report-page/props/error_lines.mobile.json  an output of scripts/surfaces/report-page-capture.ts: run npx tsx scripts/surfaces/report-page-capture.ts; check npx tsx scripts/surfaces/report-page-capture.ts --check
src/tests/fixtures/report-page/props/error.mobile.json  src/tests/fixtures/report-page/props/error.mobile.json  an output of scripts/surfaces/report-page-capture.ts: run npx tsx scripts/surfaces/report-page-capture.ts; check npx tsx scripts/surfaces/report-page-capture.ts --check
src/tests/fixtures/report-page/props/holding.mobile.json  src/tests/fixtures/report-page/props/holding.mobile.json  an output of scripts/surfaces/report-page-capture.ts: run npx tsx scripts/surfaces/report-page-capture.ts; check npx tsx scripts/surfaces/report-page-capture.ts --check
src/tests/fixtures/report-page/props/loading.mobile.json  src/tests/fixtures/report-page/props/loading.mobile.json  an output of scripts/surfaces/report-page-capture.ts: run npx tsx scripts/surfaces/report-page-capture.ts; check npx tsx scripts/surfaces/report-page-capture.ts --check
src/tests/fixtures/report-page/props/miss_lines.mobile.json  src/tests/fixtures/report-page/props/miss_lines.mobile.json  an output of scripts/surfaces/report-page-capture.ts: run npx tsx scripts/surfaces/report-page-capture.ts; check npx tsx scripts/surfaces/report-page-capture.ts --check
src/tests/fixtures/report-page/props/miss.mobile.json  src/tests/fixtures/report-page/props/miss.mobile.json  an output of scripts/surfaces/report-page-capture.ts: run npx tsx scripts/surfaces/report-page-capture.ts; check npx tsx scripts/surfaces/report-page-capture.ts --check
src/tests/fixtures/report-page/props/page_all_null.mobile.json  src/tests/fixtures/report-page/props/page_all_null.mobile.json  an output of scripts/surfaces/report-page-capture.ts: run npx tsx scripts/surfaces/report-page-capture.ts; check npx tsx scripts/surfaces/report-page-capture.ts --check
src/tests/fixtures/report-page/props/page_gallery.mobile.json  src/tests/fixtures/report-page/props/page_gallery.mobile.json  an output of scripts/surfaces/report-page-capture.ts: run npx tsx scripts/surfaces/report-page-capture.ts; check npx tsx scripts/surfaces/report-page-capture.ts --check
src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  an output of scripts/surfaces/report-page-capture.ts: run npx tsx scripts/surfaces/report-page-capture.ts; check npx tsx scripts/surfaces/report-page-capture.ts --check
src/tests/fixtures/report-page/props/page_no_ad.mobile.json  src/tests/fixtures/report-page/props/page_no_ad.mobile.json  an output of scripts/surfaces/report-page-capture.ts: run npx tsx scripts/surfaces/report-page-capture.ts; check npx tsx scripts/surfaces/report-page-capture.ts --check
src/tests/fixtures/report-page/props/page_not_evaluated.mobile.json  src/tests/fixtures/report-page/props/page_not_evaluated.mobile.json  an output of scripts/surfaces/report-page-capture.ts: run npx tsx scripts/surfaces/report-page-capture.ts; check npx tsx scripts/surfaces/report-page-capture.ts --check
src/tests/fixtures/report-page/props/page_option_hidden.mobile.json  src/tests/fixtures/report-page/props/page_option_hidden.mobile.json  an output of scripts/surfaces/report-page-capture.ts: run npx tsx scripts/surfaces/report-page-capture.ts; check npx tsx scripts/surfaces/report-page-capture.ts --check
src/tests/fixtures/report-page/props/page_renovation.mobile.json  src/tests/fixtures/report-page/props/page_renovation.mobile.json  an output of scripts/surfaces/report-page-capture.ts: run npx tsx scripts/surfaces/report-page-capture.ts; check npx tsx scripts/surfaces/report-page-capture.ts --check
src/tests/fixtures/report-page/props/page_v21.mobile.json  src/tests/fixtures/report-page/props/page_v21.mobile.json  an output of scripts/surfaces/report-page-capture.ts: run npx tsx scripts/surfaces/report-page-capture.ts; check npx tsx scripts/surfaces/report-page-capture.ts --check
src/tests/fixtures/report-page/props/ready.mobile.json  src/tests/fixtures/report-page/props/ready.mobile.json  an output of scripts/surfaces/report-page-capture.ts: run npx tsx scripts/surfaces/report-page-capture.ts; check npx tsx scripts/surfaces/report-page-capture.ts --check
src/tests/fixtures/report-page/renovation.admin.json  src/tests/fixtures/report-page/renovation.admin.json  an output of scripts/surfaces/report-page-capture.ts: run npx tsx scripts/surfaces/report-page-capture.ts; check npx tsx scripts/surfaces/report-page-capture.ts --check
src/tests/fixtures/report-page/renovation.mobile.json  src/tests/fixtures/report-page/renovation.mobile.json  an output of scripts/surfaces/report-page-capture.ts: run npx tsx scripts/surfaces/report-page-capture.ts; check npx tsx scripts/surfaces/report-page-capture.ts --check
src/tests/fixtures/report-page/renovation.pdf.json  src/tests/fixtures/report-page/renovation.pdf.json  an output of scripts/surfaces/report-page-capture.ts: run npx tsx scripts/surfaces/report-page-capture.ts; check npx tsx scripts/surfaces/report-page-capture.ts --check
src/tests/fixtures/report-page/renovation.web.json  src/tests/fixtures/report-page/renovation.web.json  an output of scripts/surfaces/report-page-capture.ts: run npx tsx scripts/surfaces/report-page-capture.ts; check npx tsx scripts/surfaces/report-page-capture.ts --check
src/tests/fixtures/report-page/v21.admin.json  src/tests/fixtures/report-page/v21.admin.json  an output of scripts/surfaces/report-page-capture.ts: run npx tsx scripts/surfaces/report-page-capture.ts; check npx tsx scripts/surfaces/report-page-capture.ts --check
src/tests/fixtures/report-page/v21.mobile.json  src/tests/fixtures/report-page/v21.mobile.json  an output of scripts/surfaces/report-page-capture.ts: run npx tsx scripts/surfaces/report-page-capture.ts; check npx tsx scripts/surfaces/report-page-capture.ts --check
src/tests/fixtures/report-page/v21.pdf.json  src/tests/fixtures/report-page/v21.pdf.json  an output of scripts/surfaces/report-page-capture.ts: run npx tsx scripts/surfaces/report-page-capture.ts; check npx tsx scripts/surfaces/report-page-capture.ts --check
src/tests/fixtures/report-page/v21.web.json  src/tests/fixtures/report-page/v21.web.json  an output of scripts/surfaces/report-page-capture.ts: run npx tsx scripts/surfaces/report-page-capture.ts; check npx tsx scripts/surfaces/report-page-capture.ts --check
src/tests/fixtures/surfaces/report/  scripts/surfaces/_schema/ad-contract.json  written by scripts/surfaces/report-capture.ts (run npx tsx scripts/surfaces/report-capture.ts; check npx tsx scripts/surfaces/report-capture.ts --check), which reaches it at src/lib/surfaces/report/data.ts:10
src/tests/fixtures/surfaces/report/  scripts/surfaces/_schema/report-presentation.json  written by scripts/surfaces/report-capture.ts (run npx tsx scripts/surfaces/report-capture.ts; check npx tsx scripts/surfaces/report-capture.ts --check), which reaches it at src/lib/surfaces/report/data.ts:8
src/tests/fixtures/surfaces/report/  scripts/surfaces/_schema/report-v2.decl.json  written by scripts/surfaces/report-capture.ts (run npx tsx scripts/surfaces/report-capture.ts; check npx tsx scripts/surfaces/report-capture.ts --check), which reaches it at src/lib/surfaces/report/data.ts:7
src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json  src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json  an output of scripts/surfaces/report-capture.ts: run npx tsx scripts/surfaces/report-capture.ts; check npx tsx scripts/surfaces/report-capture.ts --check
src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json  src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json  an output of scripts/surfaces/report-capture.ts: run npx tsx scripts/surfaces/report-capture.ts; check npx tsx scripts/surfaces/report-capture.ts --check
src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json  src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json  an output of scripts/surfaces/report-capture.ts: run npx tsx scripts/surfaces/report-capture.ts; check npx tsx scripts/surfaces/report-capture.ts --check
src/tests/fixtures/surfaces/report/ad_slot_absent.web.json  src/tests/fixtures/surfaces/report/ad_slot_absent.web.json  an output of scripts/surfaces/report-capture.ts: run npx tsx scripts/surfaces/report-capture.ts; check npx tsx scripts/surfaces/report-capture.ts --check
src/tests/fixtures/surfaces/report/ad_slot_present.admin.json  src/tests/fixtures/surfaces/report/ad_slot_present.admin.json  an output of scripts/surfaces/report-capture.ts: run npx tsx scripts/surfaces/report-capture.ts; check npx tsx scripts/surfaces/report-capture.ts --check
src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json  src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json  an output of scripts/surfaces/report-capture.ts: run npx tsx scripts/surfaces/report-capture.ts; check npx tsx scripts/surfaces/report-capture.ts --check
src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json  src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json  an output of scripts/surfaces/report-capture.ts: run npx tsx scripts/surfaces/report-capture.ts; check npx tsx scripts/surfaces/report-capture.ts --check
src/tests/fixtures/surfaces/report/ad_slot_present.web.json  src/tests/fixtures/surfaces/report/ad_slot_present.web.json  an output of scripts/surfaces/report-capture.ts: run npx tsx scripts/surfaces/report-capture.ts; check npx tsx scripts/surfaces/report-capture.ts --check
src/tests/fixtures/surfaces/report/at_least.admin.json  src/tests/fixtures/surfaces/report/at_least.admin.json  an output of scripts/surfaces/report-capture.ts: run npx tsx scripts/surfaces/report-capture.ts; check npx tsx scripts/surfaces/report-capture.ts --check
src/tests/fixtures/surfaces/report/at_least.mobile.json  src/tests/fixtures/surfaces/report/at_least.mobile.json  an output of scripts/surfaces/report-capture.ts: run npx tsx scripts/surfaces/report-capture.ts; check npx tsx scripts/surfaces/report-capture.ts --check
src/tests/fixtures/surfaces/report/at_least.pdf.json  src/tests/fixtures/surfaces/report/at_least.pdf.json  an output of scripts/surfaces/report-capture.ts: run npx tsx scripts/surfaces/report-capture.ts; check npx tsx scripts/surfaces/report-capture.ts --check
src/tests/fixtures/surfaces/report/at_least.web.json  src/tests/fixtures/surfaces/report/at_least.web.json  an output of scripts/surfaces/report-capture.ts: run npx tsx scripts/surfaces/report-capture.ts; check npx tsx scripts/surfaces/report-capture.ts --check
src/tests/fixtures/surfaces/report/error.admin.json  src/tests/fixtures/surfaces/report/error.admin.json  an output of scripts/surfaces/report-capture.ts: run npx tsx scripts/surfaces/report-capture.ts; check npx tsx scripts/surfaces/report-capture.ts --check
src/tests/fixtures/surfaces/report/error.mobile.json  src/tests/fixtures/surfaces/report/error.mobile.json  an output of scripts/surfaces/report-capture.ts: run npx tsx scripts/surfaces/report-capture.ts; check npx tsx scripts/surfaces/report-capture.ts --check
src/tests/fixtures/surfaces/report/error.pdf.json  src/tests/fixtures/surfaces/report/error.pdf.json  an output of scripts/surfaces/report-capture.ts: run npx tsx scripts/surfaces/report-capture.ts; check npx tsx scripts/surfaces/report-capture.ts --check
src/tests/fixtures/surfaces/report/error.web.json  src/tests/fixtures/surfaces/report/error.web.json  an output of scripts/surfaces/report-capture.ts: run npx tsx scripts/surfaces/report-capture.ts; check npx tsx scripts/surfaces/report-capture.ts --check
src/tests/fixtures/surfaces/report/images_empty.admin.json  src/tests/fixtures/surfaces/report/images_empty.admin.json  an output of scripts/surfaces/report-capture.ts: run npx tsx scripts/surfaces/report-capture.ts; check npx tsx scripts/surfaces/report-capture.ts --check
src/tests/fixtures/surfaces/report/images_empty.mobile.json  src/tests/fixtures/surfaces/report/images_empty.mobile.json  an output of scripts/surfaces/report-capture.ts: run npx tsx scripts/surfaces/report-capture.ts; check npx tsx scripts/surfaces/report-capture.ts --check
src/tests/fixtures/surfaces/report/images_empty.pdf.json  src/tests/fixtures/surfaces/report/images_empty.pdf.json  an output of scripts/surfaces/report-capture.ts: run npx tsx scripts/surfaces/report-capture.ts; check npx tsx scripts/surfaces/report-capture.ts --check
src/tests/fixtures/surfaces/report/images_empty.web.json  src/tests/fixtures/surfaces/report/images_empty.web.json  an output of scripts/surfaces/report-capture.ts: run npx tsx scripts/surfaces/report-capture.ts; check npx tsx scripts/surfaces/report-capture.ts --check
src/tests/fixtures/surfaces/report/images_present.admin.json  src/tests/fixtures/surfaces/report/images_present.admin.json  an output of scripts/surfaces/report-capture.ts: run npx tsx scripts/surfaces/report-capture.ts; check npx tsx scripts/surfaces/report-capture.ts --check
src/tests/fixtures/surfaces/report/images_present.mobile.json  src/tests/fixtures/surfaces/report/images_present.mobile.json  an output of scripts/surfaces/report-capture.ts: run npx tsx scripts/surfaces/report-capture.ts; check npx tsx scripts/surfaces/report-capture.ts --check
src/tests/fixtures/surfaces/report/images_present.pdf.json  src/tests/fixtures/surfaces/report/images_present.pdf.json  an output of scripts/surfaces/report-capture.ts: run npx tsx scripts/surfaces/report-capture.ts; check npx tsx scripts/surfaces/report-capture.ts --check
src/tests/fixtures/surfaces/report/images_present.web.json  src/tests/fixtures/surfaces/report/images_present.web.json  an output of scripts/surfaces/report-capture.ts: run npx tsx scripts/surfaces/report-capture.ts; check npx tsx scripts/surfaces/report-capture.ts --check
src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json  src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json  an output of scripts/surfaces/report-capture.ts: run npx tsx scripts/surfaces/report-capture.ts; check npx tsx scripts/surfaces/report-capture.ts --check
src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json  src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json  an output of scripts/surfaces/report-capture.ts: run npx tsx scripts/surfaces/report-capture.ts; check npx tsx scripts/surfaces/report-capture.ts --check
src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json  src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json  an output of scripts/surfaces/report-capture.ts: run npx tsx scripts/surfaces/report-capture.ts; check npx tsx scripts/surfaces/report-capture.ts --check
src/tests/fixtures/surfaces/report/loading_checked_gated.web.json  src/tests/fixtures/surfaces/report/loading_checked_gated.web.json  an output of scripts/surfaces/report-capture.ts: run npx tsx scripts/surfaces/report-capture.ts; check npx tsx scripts/surfaces/report-capture.ts --check
src/tests/fixtures/surfaces/report/loading_checked.admin.json  src/tests/fixtures/surfaces/report/loading_checked.admin.json  an output of scripts/surfaces/report-capture.ts: run npx tsx scripts/surfaces/report-capture.ts; check npx tsx scripts/surfaces/report-capture.ts --check
src/tests/fixtures/surfaces/report/loading_checked.mobile.json  src/tests/fixtures/surfaces/report/loading_checked.mobile.json  an output of scripts/surfaces/report-capture.ts: run npx tsx scripts/surfaces/report-capture.ts; check npx tsx scripts/surfaces/report-capture.ts --check
src/tests/fixtures/surfaces/report/loading_checked.pdf.json  src/tests/fixtures/surfaces/report/loading_checked.pdf.json  an output of scripts/surfaces/report-capture.ts: run npx tsx scripts/surfaces/report-capture.ts; check npx tsx scripts/surfaces/report-capture.ts --check
src/tests/fixtures/surfaces/report/loading_checked.web.json  src/tests/fixtures/surfaces/report/loading_checked.web.json  an output of scripts/surfaces/report-capture.ts: run npx tsx scripts/surfaces/report-capture.ts; check npx tsx scripts/surfaces/report-capture.ts --check
src/tests/fixtures/surfaces/report/loading.admin.json  src/tests/fixtures/surfaces/report/loading.admin.json  an output of scripts/surfaces/report-capture.ts: run npx tsx scripts/surfaces/report-capture.ts; check npx tsx scripts/surfaces/report-capture.ts --check
src/tests/fixtures/surfaces/report/loading.mobile.json  src/tests/fixtures/surfaces/report/loading.mobile.json  an output of scripts/surfaces/report-capture.ts: run npx tsx scripts/surfaces/report-capture.ts; check npx tsx scripts/surfaces/report-capture.ts --check
src/tests/fixtures/surfaces/report/loading.pdf.json  src/tests/fixtures/surfaces/report/loading.pdf.json  an output of scripts/surfaces/report-capture.ts: run npx tsx scripts/surfaces/report-capture.ts; check npx tsx scripts/surfaces/report-capture.ts --check
src/tests/fixtures/surfaces/report/loading.web.json  src/tests/fixtures/surfaces/report/loading.web.json  an output of scripts/surfaces/report-capture.ts: run npx tsx scripts/surfaces/report-capture.ts; check npx tsx scripts/surfaces/report-capture.ts --check
src/tests/fixtures/surfaces/report/miss.admin.json  src/tests/fixtures/surfaces/report/miss.admin.json  an output of scripts/surfaces/report-capture.ts: run npx tsx scripts/surfaces/report-capture.ts; check npx tsx scripts/surfaces/report-capture.ts --check
src/tests/fixtures/surfaces/report/miss.mobile.json  src/tests/fixtures/surfaces/report/miss.mobile.json  an output of scripts/surfaces/report-capture.ts: run npx tsx scripts/surfaces/report-capture.ts; check npx tsx scripts/surfaces/report-capture.ts --check
src/tests/fixtures/surfaces/report/miss.pdf.json  src/tests/fixtures/surfaces/report/miss.pdf.json  an output of scripts/surfaces/report-capture.ts: run npx tsx scripts/surfaces/report-capture.ts; check npx tsx scripts/surfaces/report-capture.ts --check
src/tests/fixtures/surfaces/report/miss.web.json  src/tests/fixtures/surfaces/report/miss.web.json  an output of scripts/surfaces/report-capture.ts: run npx tsx scripts/surfaces/report-capture.ts; check npx tsx scripts/surfaces/report-capture.ts --check
src/tests/fixtures/surfaces/report/not_buildable.admin.json  src/tests/fixtures/surfaces/report/not_buildable.admin.json  an output of scripts/surfaces/report-capture.ts: run npx tsx scripts/surfaces/report-capture.ts; check npx tsx scripts/surfaces/report-capture.ts --check
src/tests/fixtures/surfaces/report/not_buildable.mobile.json  src/tests/fixtures/surfaces/report/not_buildable.mobile.json  an output of scripts/surfaces/report-capture.ts: run npx tsx scripts/surfaces/report-capture.ts; check npx tsx scripts/surfaces/report-capture.ts --check
src/tests/fixtures/surfaces/report/not_buildable.pdf.json  src/tests/fixtures/surfaces/report/not_buildable.pdf.json  an output of scripts/surfaces/report-capture.ts: run npx tsx scripts/surfaces/report-capture.ts; check npx tsx scripts/surfaces/report-capture.ts --check
src/tests/fixtures/surfaces/report/not_buildable.web.json  src/tests/fixtures/surfaces/report/not_buildable.web.json  an output of scripts/surfaces/report-capture.ts: run npx tsx scripts/surfaces/report-capture.ts; check npx tsx scripts/surfaces/report-capture.ts --check
src/tests/fixtures/surfaces/report/not_evaluated.admin.json  src/tests/fixtures/surfaces/report/not_evaluated.admin.json  an output of scripts/surfaces/report-capture.ts: run npx tsx scripts/surfaces/report-capture.ts; check npx tsx scripts/surfaces/report-capture.ts --check
src/tests/fixtures/surfaces/report/not_evaluated.mobile.json  src/tests/fixtures/surfaces/report/not_evaluated.mobile.json  an output of scripts/surfaces/report-capture.ts: run npx tsx scripts/surfaces/report-capture.ts; check npx tsx scripts/surfaces/report-capture.ts --check
src/tests/fixtures/surfaces/report/not_evaluated.pdf.json  src/tests/fixtures/surfaces/report/not_evaluated.pdf.json  an output of scripts/surfaces/report-capture.ts: run npx tsx scripts/surfaces/report-capture.ts; check npx tsx scripts/surfaces/report-capture.ts --check
src/tests/fixtures/surfaces/report/not_evaluated.web.json  src/tests/fixtures/surfaces/report/not_evaluated.web.json  an output of scripts/surfaces/report-capture.ts: run npx tsx scripts/surfaces/report-capture.ts; check npx tsx scripts/surfaces/report-capture.ts --check
src/tests/fixtures/surfaces/report/not_modelled.admin.json  src/tests/fixtures/surfaces/report/not_modelled.admin.json  an output of scripts/surfaces/report-capture.ts: run npx tsx scripts/surfaces/report-capture.ts; check npx tsx scripts/surfaces/report-capture.ts --check
src/tests/fixtures/surfaces/report/not_modelled.mobile.json  src/tests/fixtures/surfaces/report/not_modelled.mobile.json  an output of scripts/surfaces/report-capture.ts: run npx tsx scripts/surfaces/report-capture.ts; check npx tsx scripts/surfaces/report-capture.ts --check
src/tests/fixtures/surfaces/report/not_modelled.pdf.json  src/tests/fixtures/surfaces/report/not_modelled.pdf.json  an output of scripts/surfaces/report-capture.ts: run npx tsx scripts/surfaces/report-capture.ts; check npx tsx scripts/surfaces/report-capture.ts --check
src/tests/fixtures/surfaces/report/not_modelled.web.json  src/tests/fixtures/surfaces/report/not_modelled.web.json  an output of scripts/surfaces/report-capture.ts: run npx tsx scripts/surfaces/report-capture.ts; check npx tsx scripts/surfaces/report-capture.ts --check
src/tests/fixtures/surfaces/report/not_permitted.admin.json  src/tests/fixtures/surfaces/report/not_permitted.admin.json  an output of scripts/surfaces/report-capture.ts: run npx tsx scripts/surfaces/report-capture.ts; check npx tsx scripts/surfaces/report-capture.ts --check
src/tests/fixtures/surfaces/report/not_permitted.mobile.json  src/tests/fixtures/surfaces/report/not_permitted.mobile.json  an output of scripts/surfaces/report-capture.ts: run npx tsx scripts/surfaces/report-capture.ts; check npx tsx scripts/surfaces/report-capture.ts --check
src/tests/fixtures/surfaces/report/not_permitted.pdf.json  src/tests/fixtures/surfaces/report/not_permitted.pdf.json  an output of scripts/surfaces/report-capture.ts: run npx tsx scripts/surfaces/report-capture.ts; check npx tsx scripts/surfaces/report-capture.ts --check
src/tests/fixtures/surfaces/report/not_permitted.web.json  src/tests/fixtures/surfaces/report/not_permitted.web.json  an output of scripts/surfaces/report-capture.ts: run npx tsx scripts/surfaces/report-capture.ts; check npx tsx scripts/surfaces/report-capture.ts --check
src/tests/fixtures/surfaces/report/permitted.admin.json  src/tests/fixtures/surfaces/report/permitted.admin.json  an output of scripts/surfaces/report-capture.ts: run npx tsx scripts/surfaces/report-capture.ts; check npx tsx scripts/surfaces/report-capture.ts --check
src/tests/fixtures/surfaces/report/permitted.mobile.json  src/tests/fixtures/surfaces/report/permitted.mobile.json  an output of scripts/surfaces/report-capture.ts: run npx tsx scripts/surfaces/report-capture.ts; check npx tsx scripts/surfaces/report-capture.ts --check
src/tests/fixtures/surfaces/report/permitted.pdf.json  src/tests/fixtures/surfaces/report/permitted.pdf.json  an output of scripts/surfaces/report-capture.ts: run npx tsx scripts/surfaces/report-capture.ts; check npx tsx scripts/surfaces/report-capture.ts --check
src/tests/fixtures/surfaces/report/permitted.web.json  src/tests/fixtures/surfaces/report/permitted.web.json  an output of scripts/surfaces/report-capture.ts: run npx tsx scripts/surfaces/report-capture.ts; check npx tsx scripts/surfaces/report-capture.ts --check
src/tests/fixtures/surfaces/report/states.json  src/tests/fixtures/surfaces/report/states.json  an output of scripts/surfaces/report-capture.ts: run npx tsx scripts/surfaces/report-capture.ts; check npx tsx scripts/surfaces/report-capture.ts --check
src/tests/fixtures/surfaces/report/variant_flat.admin.json  src/tests/fixtures/surfaces/report/variant_flat.admin.json  an output of scripts/surfaces/report-capture.ts: run npx tsx scripts/surfaces/report-capture.ts; check npx tsx scripts/surfaces/report-capture.ts --check
src/tests/fixtures/surfaces/report/variant_flat.mobile.json  src/tests/fixtures/surfaces/report/variant_flat.mobile.json  an output of scripts/surfaces/report-capture.ts: run npx tsx scripts/surfaces/report-capture.ts; check npx tsx scripts/surfaces/report-capture.ts --check
src/tests/fixtures/surfaces/report/variant_flat.pdf.json  src/tests/fixtures/surfaces/report/variant_flat.pdf.json  an output of scripts/surfaces/report-capture.ts: run npx tsx scripts/surfaces/report-capture.ts; check npx tsx scripts/surfaces/report-capture.ts --check
src/tests/fixtures/surfaces/report/variant_flat.web.json  src/tests/fixtures/surfaces/report/variant_flat.web.json  an output of scripts/surfaces/report-capture.ts: run npx tsx scripts/surfaces/report-capture.ts; check npx tsx scripts/surfaces/report-capture.ts --check
src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json  src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json  an output of scripts/surfaces/report-capture.ts: run npx tsx scripts/surfaces/report-capture.ts; check npx tsx scripts/surfaces/report-capture.ts --check
src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json  src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json  an output of scripts/surfaces/report-capture.ts: run npx tsx scripts/surfaces/report-capture.ts; check npx tsx scripts/surfaces/report-capture.ts --check
src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json  src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json  an output of scripts/surfaces/report-capture.ts: run npx tsx scripts/surfaces/report-capture.ts; check npx tsx scripts/surfaces/report-capture.ts --check
src/tests/fixtures/surfaces/report/variant_pitched_a.web.json  src/tests/fixtures/surfaces/report/variant_pitched_a.web.json  an output of scripts/surfaces/report-capture.ts: run npx tsx scripts/surfaces/report-capture.ts; check npx tsx scripts/surfaces/report-capture.ts --check
src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json  src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json  an output of scripts/surfaces/report-capture.ts: run npx tsx scripts/surfaces/report-capture.ts; check npx tsx scripts/surfaces/report-capture.ts --check
src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json  src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json  an output of scripts/surfaces/report-capture.ts: run npx tsx scripts/surfaces/report-capture.ts; check npx tsx scripts/surfaces/report-capture.ts --check
src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json  src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json  an output of scripts/surfaces/report-capture.ts: run npx tsx scripts/surfaces/report-capture.ts; check npx tsx scripts/surfaces/report-capture.ts --check
src/tests/fixtures/surfaces/report/variant_pitched_b.web.json  src/tests/fixtures/surfaces/report/variant_pitched_b.web.json  an output of scripts/surfaces/report-capture.ts: run npx tsx scripts/surfaces/report-capture.ts; check npx tsx scripts/surfaces/report-capture.ts --check

## cites (5)
src/lib/placements/preview.ts:39: export function previewResponse(o: PreviewOffer, base: PreviewBase): Json {
  export: previewResponse at line 39
  importer: src/tests/placements-preview.logic.test.ts:19
mobile/__tests__/useTrackedLots.test.ts:79: expect({ ...next.lots[0], favourite: undefined }).toEqual({ ...row(), favourite: undefined });
  export: none above the line
src/tests/surfaces/surface-validate.logic.test.ts:115: expect(r.stdout).toBe('surface-validate current; S-gen ok · S-golden ok (18 states x 4; owed 13 states / 52 files) · S-parity ok · binding ok · closed-status ok · budget WAITS MF-08 · S-desc ok (examined 41 in scope: converted 27, pending 3, parked 7, report 4) · S-screen ok (27 surfaces, 160 goldens) · S-sbind ok (27 surfaces, 734 strings) · S-page ok (4 of 4 screens)\n'); // task-556 (dated 2026-12-21; MF-144, route ruling Sonnet-Route-556-C2 amendment A1): + the six mobile goldens of report_house_details_entry (154 -> 160 goldens, measured); prior pin '27 surfaces, 154 goldens'. // task-271 McApp card 2 (dated 2026-11-26; PLAN-271-v2 section 4; RR-0525, RR-0526): the Account S-073 converted (converted 19 -> 20, parked 9 -> 8; 7 goldens and 18 strings) and the Opening's 3 goldens and 11 strings (108 -> 118 goldens, 450 -> 479 strings; S-page 3 -> 4); prior pin: converted 19, parked 9, 19 surfaces, 108 goldens, 450 strings, 3 of 3 screens. // MF-19 plan v3 (2026-11-15): + the area form (report_lot_size_entry_area: 6 web goldens, content strings 398 -> 417); MF-19: +2 FORM surfaces; SEMI-B (dated 2026-11-13): + the one-question page (8 mobile goldens, 15 strings; red: docs/reports/red-evidence/SEMI-B/count-locks-red.txt) (red: docs/reports/red-evidence/MF-19/count-locks-red.txt) // task-474 output review r6 p10#1 (dated 2026-11-30): S-sbind 667 -> 669 strings, the pin surface-conformance.logic.test.ts already holds after the board merge 503fdee31; prior pin 667 strings.
  export: none above the line
src/tests/surfaces/surface-conformance.logic.test.ts:348: expect([screenArm(ctx), sbindArm(ctx)]).toEqual([{ findings: [], note: 'S-screen ok (27 surfaces, 160 goldens)' }, { findings: [], note: 'S-sbind ok (27 surfaces, 734 strings)' }]); // task-484 commit 4 (dated 2026-12-01; MF-106, plan fold 6, fold 8): + tracked.option_name_o4 (commit 3, 265e79167, whose related run did not reach this pin) and tracked.option_name_o5 to o8 and tracked.favourite (668 -> 674), each now used by the edge_rows golden; prior pin 668. // task-480 commit 6a (dated 2026-12-01; RR-0587 D2): + nav.account (667 -> 668), measured with surface-validate --check on the tree; prior pin 667. // task-480 commit 6 (dated 2026-12-01; item 5, RR-0575): + search.recent.title (666 -> 667), measured with surface-validate --check on the tree; prior pin 666. // task-480 commit 2 (dated 2026-12-01; RR-0516 item 1): the three Continue strings of the semi page off (669 -> 666), measured with surface-validate --check on the tree; prior pin 669. // task-474 merge of wf2/board e20b5974f (dated 2026-11-30): measured with surface-validate --check on the merged tree, 669 strings (667 -> 669; the board moved no web string, the two are the lane's sessions 17-19 content moves: the ruled trial tick off, the paid-plan rows, the Account rows; this pin was not in those commits' related runs); prior pin 667. // task-474 session 15 RR-0620 item 2 (dated 2026-11-30): the six Help mail link labels off (673 -> 667); prior pin 673. // task-474 session 15 (dated 2026-11-30; RR-0586 item 2 plans reachable signed out; RR-0594 only /subscribe goes public): + the web_plans static golden (147 -> 148) and its strings (656 -> 673, measured with the arm on the tree); prior pin 147 goldens, 656 strings. // task-468 B5 part 2 (dated 2026-11-28; D-93): + nav.account on the three plans pages, hit.account and plans.cancel (576 -> 581). // task-468 McWeb card 8 (dated 2026-11-28; PLAN-468-v1 T8; RR-0547): + the 7 web goldens and 24 content strings of web_account (prior 23 surfaces, 129 goldens, 552 strings). // task-466 B4 (dated 2026-11-28): + 6 landing price strings (546 -> 552); task-466 McWeb card 7 (dated 2026-11-28; PLAN-466-v1 T9; RR-0541): + 11 web goldens and 67 content strings of the three pages (prior 20 surfaces, 118 goldens, 479 strings). // SEMI-B (dated 2026-11-13): + the one-question page (8 goldens, 15 strings); MF-19: +2 FORM surfaces, +12 web goldens, +29 strings
  export: vendorProblems at line 270
docs/reports/2026-08-25-pilot1-assert-schema-assessment.md:510: | 52 | (registry) | PASS | PRECOMMIT-BUDGET (R-EC): docs-only 24.23 s <= 25.3 s; registry-input 35.02 s <= 37.5 s; measured 2026-12-11T19:50:55.397Z on Bretts-Mac-Mini.local (darwin arm64, 12 cpu), hook sha matches |
  export: none above the line

Stated limit: a reader is found by grep, one hop; a path built at run time from strings or constants, a basename-only mention and a reader of a reader are not listed; the writers are the fold's generated set only; the list does not judge a reader.
