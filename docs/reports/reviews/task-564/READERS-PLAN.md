READERS at HEAD of 150 Files path(s) (scripts/analysis/plan-readers.mjs; task-541 P1)
scripts/analysis/bylaw-validation/coa-expected/prereg-MF-152-1.json: absent at HEAD
docs/reports/panels/MF-152.json: absent at HEAD
docs/reports/red-evidence/MF-152/: absent at HEAD

## importer (44)
mobile/app/(app)/parcel-tool/[parcelId].tsx:24  mobile/src/components/surfaces/ReportPageHost.tsx  imports it
mobile/app/(app)/parcel-tool/[parcelId].tsx:25  mobile/src/components/surfaces/ReportBinding.tsx  imports it
mobile/app/(auth)/report-compare.tsx:21  mobile/src/components/surfaces/ReportPageHost.tsx  imports it
mobile/src/components/surfaces/BuildAnimation.tsx:43  mobile/src/constants/reportPage.ts  imports it
mobile/src/components/surfaces/ReportBinding.tsx:32  mobile/src/constants/reportPage.ts  imports it
mobile/src/components/surfaces/ReportBinding.tsx:33  mobile/src/generated/surfaces/mobile_parcel_detail.json  imports it
mobile/src/components/surfaces/ReportPageHost.tsx:45  mobile/src/components/surfaces/ReportBinding.tsx  imports it
mobile/src/components/surfaces/ReportPageHost.tsx:46  mobile/src/constants/reportPage.ts  imports it
mobile/src/components/surfaces/SearchBinding.tsx:26  mobile/src/constants/reportPage.ts  imports it
mobile/src/hooks/useTrackedLots.ts:39  mobile/src/components/surfaces/ReportBinding.tsx  imports it
scripts/analysis/proof-slice.mjs:21  scripts/analysis/proof-slices.json  reads as text
scripts/analysis/report-compare.mjs:393  scripts/surfaces/_schema/report-page.json  reads as text
scripts/analysis/report-schema.mjs:51  scripts/surfaces/_schema/report-page.json  reads as text
scripts/surfaces/house-details-golden-capture.ts:15  mobile/src/components/surfaces/ReportBinding.tsx  imports it
scripts/surfaces/house-details-golden-capture.ts:16  mobile/src/components/surfaces/ReportBinding.tsx  imports it
scripts/surfaces/house-details-golden-capture.ts:26  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  reads as text
scripts/surfaces/report-page-capture.ts:61  scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json  reads as text
scripts/surfaces/report-page-capture.ts:229  src/tests/fixtures/surfaces/report/loading_checked.mobile.json  reads as text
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
src/lib/parcels/lot-view-rule.ts:14  scripts/surfaces/_schema/report-page.json  imports it
src/lib/placements/preview.ts:15  src/tests/fixtures/surfaces/report/ad_slot_present.web.json  imports it
src/lib/placements/preview.ts:16  src/tests/fixtures/surfaces/report/not_permitted.web.json  imports it
src/lib/report-projection/project.ts:24  scripts/surfaces/_schema/report-page.json  imports it
src/lib/surfaces/maxbld-landing.ts:35  scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json  imports it
src/lib/surfaces/report/data.ts:13  scripts/surfaces/_schema/report-page.json  imports it

## test (18)
mobile/__tests__/buildAnimation.behaviour.test.tsx:35  mobile/src/constants/reportPage.ts  imports it
mobile/__tests__/buildAnimation.behaviour.test.tsx:36  mobile/src/components/surfaces/ReportBinding.tsx  imports it
mobile/__tests__/buildAnimation.behaviour.test.tsx:37  mobile/src/components/surfaces/ReportPageHost.tsx  imports it
mobile/__tests__/reportChecked.behaviour.test.tsx:41  mobile/src/components/surfaces/ReportBinding.tsx  imports it
mobile/__tests__/reportChecked.behaviour.test.tsx:44  mobile/src/constants/reportPage.ts  imports it
mobile/__tests__/reportPage.behaviour.test.tsx:19  mobile/src/components/surfaces/ReportPageHost.tsx  imports it
mobile/__tests__/reportPage.behaviour.test.tsx:21  mobile/src/components/surfaces/ReportBinding.tsx  imports it
mobile/__tests__/reportPage.behaviour.test.tsx:23  mobile/src/constants/reportPage.ts  imports it
mobile/__tests__/reportScreens.golden.test.ts:17  mobile/src/components/surfaces/ReportBinding.tsx  imports it
mobile/__tests__/reportScreens.golden.test.ts:19  mobile/src/constants/reportPage.ts  imports it
mobile/__tests__/schemas.test.ts:434  mobile/src/components/surfaces/ReportBinding.tsx  imports it
mobile/__tests__/semiQuestionPage.behaviour.test.tsx:49  mobile/src/components/surfaces/ReportPageHost.tsx  imports it
src/tests/parcels-tracked.infra.test.ts:100  scripts/surfaces/_schema/report-page.json  imports it
src/tests/property/report-counts.property.test.ts:11  scripts/surfaces/_schema/report-page.json  imports it
src/tests/report-categories.logic.test.ts:14  scripts/surfaces/_schema/report-page.json  imports it
src/tests/surfaces/report-compare.logic.test.ts:85  src/tests/fixtures/report-page/props/page_v21.mobile.json  imports it
src/tests/surfaces/report-failure.logic.test.ts:15  mobile/src/constants/reportPage.ts  imports it
src/tests/surfaces/surface-conformance.logic.test.ts:27  scripts/surfaces/emit-mobile-surfaces.mjs  imports it

## snapshot or golden (1925)
mobile/__tests__/fixtures/account.situations.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:590 (a reader of 12 Files paths)
mobile/__tests__/fixtures/parcelSearch.situations.json  mobile/__tests__/reportScreens.golden.test.ts  read at src/tests/surfaces/surface-goldens.ts:73
mobile/__tests__/fixtures/parcelSearch.situations.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:165 (a reader of 12 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_account.goldens.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:57
mobile/__tests__/fixtures/surfaces/mobile_parcel_account.goldens.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_account.goldens.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_account.goldens.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:590 (a reader of 12 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_disambiguation_map.goldens.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:57
mobile/__tests__/fixtures/surfaces/mobile_parcel_disambiguation_map.goldens.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_disambiguation_map.goldens.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:158 (a reader of 12 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_disambiguation_map.goldens.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_opening.goldens.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:57
mobile/__tests__/fixtures/surfaces/mobile_parcel_opening.goldens.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_opening.goldens.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_search.goldens.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:57
mobile/__tests__/fixtures/surfaces/mobile_parcel_search.goldens.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_search.goldens.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:158 (a reader of 12 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_search.goldens.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:261 (a reader of 12 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_search.goldens.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_semi_question.goldens.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:57
mobile/__tests__/fixtures/surfaces/mobile_parcel_semi_question.goldens.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_semi_question.goldens.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:158 (a reader of 12 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_semi_question.goldens.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_wall.goldens.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:57
mobile/__tests__/fixtures/surfaces/mobile_parcel_wall.goldens.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_wall.goldens.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:158 (a reader of 12 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_wall.goldens.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_wall.goldens.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:595 (a reader of 12 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_tracked_lots.goldens.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:57
mobile/__tests__/fixtures/surfaces/mobile_tracked_lots.goldens.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_tracked_lots.goldens.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
mobile/__tests__/fixtures/surfaces/report_house_details_entry.goldens.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:57
mobile/__tests__/fixtures/surfaces/report_house_details_entry.goldens.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:885 (a reader of 3 Files paths)
mobile/__tests__/fixtures/surfaces/report_house_details_entry.goldens.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
mobile/__tests__/fixtures/surfaces/report_house_details_entry.goldens.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
mobile/__tests__/fixtures/wall.situations.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:595 (a reader of 12 Files paths)
src/tests/fixtures/cost/golden-25-cost-key.json  scripts/surfaces/_schema/report-page.json  read at src/tests/parcel-cost-scenario.logic.test.ts:26
src/tests/fixtures/cost/golden-25-scenario-areas.json  scripts/surfaces/_schema/report-page.json  read at src/tests/parcel-cost-scenario.logic.test.ts:25
src/tests/fixtures/layer3/golden-25/addon-key-v2.1-suite.json  scripts/surfaces/_schema/report-page.json  read at src/tests/admin-report-preview-live.logic.test.ts:52
src/tests/fixtures/layer3/golden-25/expected.jsonl  scripts/surfaces/_schema/report-page.json  read at src/tests/admin-report-preview-live.logic.test.ts:52
src/tests/fixtures/layer3/golden-25/flag-corrections.json  scripts/surfaces/_schema/report-page.json  read at src/tests/admin-report-preview-live.logic.test.ts:52
src/tests/fixtures/layer3/golden-25/inputs.jsonl  scripts/surfaces/_schema/report-page.json  read at src/tests/admin-report-preview-live.logic.test.ts:52
src/tests/fixtures/layer3/golden-25/manifest.json  scripts/surfaces/_schema/report-page.json  read at src/tests/admin-report-preview-live.logic.test.ts:52
src/tests/fixtures/layer3/golden-25/mcproof-e25.json  scripts/surfaces/_schema/report-page.json  read at src/tests/admin-report-preview-live.logic.test.ts:52
src/tests/fixtures/layer3/golden-25/mode-b-derivation.md  scripts/surfaces/_schema/report-page.json  read at src/tests/admin-report-preview-live.logic.test.ts:52
src/tests/fixtures/layer3/golden-25/parcels-rows.json  scripts/surfaces/_schema/report-page.json  read at src/tests/admin-report-preview-live.logic.test.ts:52
src/tests/fixtures/layer3/golden-25/refusals.json  scripts/surfaces/_schema/report-page.json  read at src/tests/admin-report-preview-live.logic.test.ts:52
src/tests/fixtures/layer3/golden-25/source-inputs.jsonl  scripts/surfaces/_schema/report-page.json  read at src/tests/admin-report-preview-live.logic.test.ts:52
src/tests/fixtures/report-page/entered_used.admin.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:402 (a reader of 3 Files paths)
src/tests/fixtures/report-page/entered_used.admin.json  scripts/surfaces/_schema/report-page.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/entered_used.admin.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/entered_used.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:402 (a reader of 3 Files paths)
src/tests/fixtures/report-page/entered_used.mobile.json  scripts/surfaces/_schema/report-page.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/entered_used.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/entered_used.pdf.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:402 (a reader of 3 Files paths)
src/tests/fixtures/report-page/entered_used.pdf.json  scripts/surfaces/_schema/report-page.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/entered_used.pdf.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/entered_used.web.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:402 (a reader of 3 Files paths)
src/tests/fixtures/report-page/entered_used.web.json  scripts/surfaces/_schema/report-page.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/entered_used.web.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/entered.admin.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:402 (a reader of 3 Files paths)
src/tests/fixtures/report-page/entered.admin.json  scripts/surfaces/_schema/report-page.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/entered.admin.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/entered.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:402 (a reader of 3 Files paths)
src/tests/fixtures/report-page/entered.mobile.json  scripts/surfaces/_schema/report-page.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/entered.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/entered.pdf.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:402 (a reader of 3 Files paths)
src/tests/fixtures/report-page/entered.pdf.json  scripts/surfaces/_schema/report-page.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/entered.pdf.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/entered.pdf.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:158 (a reader of 12 Files paths)
src/tests/fixtures/report-page/entered.web.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:402 (a reader of 3 Files paths)
src/tests/fixtures/report-page/entered.web.json  scripts/surfaces/_schema/report-page.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/entered.web.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/entered.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:158 (a reader of 12 Files paths)
src/tests/fixtures/report-page/entry_off.admin.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:402 (a reader of 3 Files paths)
src/tests/fixtures/report-page/entry_off.admin.json  scripts/surfaces/_schema/report-page.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/entry_off.admin.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/entry_off.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:402 (a reader of 3 Files paths)
src/tests/fixtures/report-page/entry_off.mobile.json  scripts/surfaces/_schema/report-page.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/entry_off.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/entry_off.pdf.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:402 (a reader of 3 Files paths)
src/tests/fixtures/report-page/entry_off.pdf.json  scripts/surfaces/_schema/report-page.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/entry_off.pdf.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/entry_off.web.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:402 (a reader of 3 Files paths)
src/tests/fixtures/report-page/entry_off.web.json  scripts/surfaces/_schema/report-page.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/entry_off.web.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/gallery.admin.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:402 (a reader of 3 Files paths)
src/tests/fixtures/report-page/gallery.admin.json  scripts/surfaces/_schema/report-page.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/gallery.admin.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/gallery.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:402 (a reader of 3 Files paths)
src/tests/fixtures/report-page/gallery.mobile.json  scripts/surfaces/_schema/report-page.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/gallery.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/gallery.mobile.json  src/tests/fixtures/report-page/props/page_v21.mobile.json  read at src/tests/parcels-lookup-page.logic.test.ts:281 (a reader of 2 Files paths)
src/tests/fixtures/report-page/gallery.mobile.json  src/tests/fixtures/report-page/props/page_v21.mobile.json  read at src/tests/parcels-lookup-page.logic.test.ts:297 (a reader of 2 Files paths)
src/tests/fixtures/report-page/gallery.pdf.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:402 (a reader of 3 Files paths)
src/tests/fixtures/report-page/gallery.pdf.json  scripts/surfaces/_schema/report-page.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/gallery.pdf.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/gallery.web.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:402 (a reader of 3 Files paths)
src/tests/fixtures/report-page/gallery.web.json  scripts/surfaces/_schema/report-page.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/gallery.web.json  scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json  read at src/tests/surfaces/web-landing.logic.test.ts:453 (a reader of 3 Files paths)
src/tests/fixtures/report-page/gallery.web.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/gallery.web.json  src/tests/fixtures/report-page/gallery.web.json  read at src/tests/hooks-composition.infra.test.ts:715
src/tests/fixtures/report-page/lot_view_drawn.admin.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:402 (a reader of 3 Files paths)
src/tests/fixtures/report-page/lot_view_drawn.admin.json  scripts/surfaces/_schema/report-page.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/lot_view_drawn.admin.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/lot_view_drawn.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:402 (a reader of 3 Files paths)
src/tests/fixtures/report-page/lot_view_drawn.mobile.json  scripts/surfaces/_schema/report-page.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/lot_view_drawn.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/lot_view_drawn.pdf.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:402 (a reader of 3 Files paths)
src/tests/fixtures/report-page/lot_view_drawn.pdf.json  scripts/surfaces/_schema/report-page.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/lot_view_drawn.pdf.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/lot_view_drawn.web.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:402 (a reader of 3 Files paths)
src/tests/fixtures/report-page/lot_view_drawn.web.json  scripts/surfaces/_schema/report-page.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/lot_view_drawn.web.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/lot_view_edges.admin.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:402 (a reader of 3 Files paths)
src/tests/fixtures/report-page/lot_view_edges.admin.json  scripts/surfaces/_schema/report-page.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/lot_view_edges.admin.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/lot_view_edges.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:402 (a reader of 3 Files paths)
src/tests/fixtures/report-page/lot_view_edges.mobile.json  scripts/surfaces/_schema/report-page.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/lot_view_edges.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/lot_view_edges.pdf.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:402 (a reader of 3 Files paths)
src/tests/fixtures/report-page/lot_view_edges.pdf.json  scripts/surfaces/_schema/report-page.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/lot_view_edges.pdf.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/lot_view_edges.web.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:402 (a reader of 3 Files paths)
src/tests/fixtures/report-page/lot_view_edges.web.json  scripts/surfaces/_schema/report-page.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/lot_view_edges.web.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/lot_view_shape.admin.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:402 (a reader of 3 Files paths)
src/tests/fixtures/report-page/lot_view_shape.admin.json  scripts/surfaces/_schema/report-page.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/lot_view_shape.admin.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/lot_view_shape.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:402 (a reader of 3 Files paths)
src/tests/fixtures/report-page/lot_view_shape.mobile.json  scripts/surfaces/_schema/report-page.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/lot_view_shape.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/lot_view_shape.pdf.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:402 (a reader of 3 Files paths)
src/tests/fixtures/report-page/lot_view_shape.pdf.json  scripts/surfaces/_schema/report-page.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/lot_view_shape.pdf.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/lot_view_shape.web.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:402 (a reader of 3 Files paths)
src/tests/fixtures/report-page/lot_view_shape.web.json  scripts/surfaces/_schema/report-page.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/lot_view_shape.web.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/lot_view_unevaluated.admin.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:402 (a reader of 3 Files paths)
src/tests/fixtures/report-page/lot_view_unevaluated.admin.json  scripts/surfaces/_schema/report-page.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/lot_view_unevaluated.admin.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/lot_view_unevaluated.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:402 (a reader of 3 Files paths)
src/tests/fixtures/report-page/lot_view_unevaluated.mobile.json  scripts/surfaces/_schema/report-page.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/lot_view_unevaluated.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/lot_view_unevaluated.pdf.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:402 (a reader of 3 Files paths)
src/tests/fixtures/report-page/lot_view_unevaluated.pdf.json  scripts/surfaces/_schema/report-page.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/lot_view_unevaluated.pdf.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/lot_view_unevaluated.web.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:402 (a reader of 3 Files paths)
src/tests/fixtures/report-page/lot_view_unevaluated.web.json  scripts/surfaces/_schema/report-page.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/lot_view_unevaluated.web.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/props/checking.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:25 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/checking.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:402 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/checking.mobile.json  mobile/src/constants/reportPage.ts  read at src/tests/backlog/rule-lists.logic.test.ts:1463
src/tests/fixtures/report-page/props/checking.mobile.json  scripts/surfaces/_schema/report-page.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/props/checking.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 9 Files paths)
src/tests/fixtures/report-page/props/checking.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/props/error_lines.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:25 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/error_lines.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:402 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/error_lines.mobile.json  mobile/src/constants/reportPage.ts  read at src/tests/backlog/rule-lists.logic.test.ts:1463
src/tests/fixtures/report-page/props/error_lines.mobile.json  scripts/surfaces/_schema/report-page.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/props/error_lines.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 9 Files paths)
src/tests/fixtures/report-page/props/error_lines.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/props/error.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:25 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/error.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:402 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/error.mobile.json  mobile/src/constants/reportPage.ts  read at src/tests/backlog/rule-lists.logic.test.ts:1463
src/tests/fixtures/report-page/props/error.mobile.json  scripts/surfaces/_schema/report-page.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/props/error.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 9 Files paths)
src/tests/fixtures/report-page/props/error.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/props/error.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:158 (a reader of 12 Files paths)
src/tests/fixtures/report-page/props/holding.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:25 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/holding.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:402 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/holding.mobile.json  mobile/src/constants/reportPage.ts  read at src/tests/backlog/rule-lists.logic.test.ts:1463
src/tests/fixtures/report-page/props/holding.mobile.json  scripts/surfaces/_schema/report-page.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/props/holding.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 9 Files paths)
src/tests/fixtures/report-page/props/holding.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/props/loading.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:25 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/loading.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:402 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/loading.mobile.json  mobile/src/constants/reportPage.ts  read at src/tests/backlog/rule-lists.logic.test.ts:1463
src/tests/fixtures/report-page/props/loading.mobile.json  scripts/surfaces/_schema/report-page.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/props/loading.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 9 Files paths)
src/tests/fixtures/report-page/props/loading.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/props/miss_lines.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:25 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/miss_lines.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:402 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/miss_lines.mobile.json  mobile/src/constants/reportPage.ts  read at src/tests/backlog/rule-lists.logic.test.ts:1463
src/tests/fixtures/report-page/props/miss_lines.mobile.json  scripts/surfaces/_schema/report-page.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/props/miss_lines.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 9 Files paths)
src/tests/fixtures/report-page/props/miss_lines.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/props/miss.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:25 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/miss.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:402 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/miss.mobile.json  mobile/src/constants/reportPage.ts  read at src/tests/backlog/rule-lists.logic.test.ts:1463
src/tests/fixtures/report-page/props/miss.mobile.json  scripts/surfaces/_schema/report-page.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/props/miss.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 9 Files paths)
src/tests/fixtures/report-page/props/miss.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/props/page_all_null.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:25 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/page_all_null.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:402 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/page_all_null.mobile.json  mobile/src/constants/reportPage.ts  read at src/tests/backlog/rule-lists.logic.test.ts:1463
src/tests/fixtures/report-page/props/page_all_null.mobile.json  scripts/surfaces/_schema/report-page.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/props/page_all_null.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 9 Files paths)
src/tests/fixtures/report-page/props/page_all_null.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/props/page_gallery.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:25 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/page_gallery.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:402 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/page_gallery.mobile.json  mobile/src/components/surfaces/ReportPageHost.tsx  read at mobile/__tests__/reportPage.behaviour.test.tsx:1017 (a reader of 7 Files paths)
src/tests/fixtures/report-page/props/page_gallery.mobile.json  mobile/src/components/surfaces/ReportPageHost.tsx  read at mobile/__tests__/reportPage.behaviour.test.tsx:1152 (a reader of 7 Files paths)
src/tests/fixtures/report-page/props/page_gallery.mobile.json  mobile/src/components/surfaces/ReportPageHost.tsx  read at mobile/__tests__/reportPage.behaviour.test.tsx:1183 (a reader of 7 Files paths)
src/tests/fixtures/report-page/props/page_gallery.mobile.json  mobile/src/constants/reportPage.ts  read at src/tests/backlog/rule-lists.logic.test.ts:1463
src/tests/fixtures/report-page/props/page_gallery.mobile.json  scripts/surfaces/_schema/report-page.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/props/page_gallery.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 9 Files paths)
src/tests/fixtures/report-page/props/page_gallery.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:25 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:402 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:888 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  mobile/src/components/surfaces/ReportPageHost.tsx  read at mobile/__tests__/reportPage.behaviour.test.tsx:1294 (a reader of 7 Files paths)
src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  mobile/src/constants/reportPage.ts  read at src/tests/backlog/rule-lists.logic.test.ts:1463
src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  scripts/surfaces/_schema/report-page.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 9 Files paths)
src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/props/page_no_ad.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:25 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/page_no_ad.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:402 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/page_no_ad.mobile.json  mobile/src/constants/reportPage.ts  read at src/tests/backlog/rule-lists.logic.test.ts:1463
src/tests/fixtures/report-page/props/page_no_ad.mobile.json  scripts/surfaces/_schema/report-page.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/props/page_no_ad.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 9 Files paths)
src/tests/fixtures/report-page/props/page_no_ad.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/props/page_not_evaluated.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:25 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/page_not_evaluated.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:402 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/page_not_evaluated.mobile.json  mobile/src/constants/reportPage.ts  read at src/tests/backlog/rule-lists.logic.test.ts:1463
src/tests/fixtures/report-page/props/page_not_evaluated.mobile.json  scripts/surfaces/_schema/report-page.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/props/page_not_evaluated.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 9 Files paths)
src/tests/fixtures/report-page/props/page_not_evaluated.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/props/page_option_hidden.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:25 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/page_option_hidden.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:402 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/page_option_hidden.mobile.json  mobile/src/constants/reportPage.ts  read at src/tests/backlog/rule-lists.logic.test.ts:1463
src/tests/fixtures/report-page/props/page_option_hidden.mobile.json  scripts/surfaces/_schema/report-page.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/props/page_option_hidden.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 9 Files paths)
src/tests/fixtures/report-page/props/page_option_hidden.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/props/page_renovation.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportChecked.behaviour.test.tsx:508 (a reader of 6 Files paths)
src/tests/fixtures/report-page/props/page_renovation.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:25 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/page_renovation.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:402 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/page_renovation.mobile.json  mobile/src/constants/reportPage.ts  read at src/tests/backlog/rule-lists.logic.test.ts:1463
src/tests/fixtures/report-page/props/page_renovation.mobile.json  scripts/surfaces/_schema/report-page.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/props/page_renovation.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 9 Files paths)
src/tests/fixtures/report-page/props/page_renovation.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/props/page_v21.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportChecked.behaviour.test.tsx:55 (a reader of 6 Files paths)
src/tests/fixtures/report-page/props/page_v21.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:25 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/page_v21.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:402 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/page_v21.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/schemas.test.ts:435 (a reader of 2 Files paths)
src/tests/fixtures/report-page/props/page_v21.mobile.json  mobile/src/constants/reportPage.ts  read at src/tests/backlog/rule-lists.logic.test.ts:1463
src/tests/fixtures/report-page/props/page_v21.mobile.json  scripts/surfaces/_schema/report-page.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/props/page_v21.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 9 Files paths)
src/tests/fixtures/report-page/props/page_v21.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/props/page_v21.mobile.json  src/tests/fixtures/report-page/props/page_v21.mobile.json  read at mobile/__tests__/reportScreen.gateStability.behaviour.test.tsx:35 (a reader of 2 Files paths)
src/tests/fixtures/report-page/props/page_v21.mobile.json  src/tests/fixtures/report-page/props/page_v21.mobile.json  read at mobile/__tests__/reportScreen.mount.behaviour.test.tsx:56 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/page_v21.mobile.json  src/tests/fixtures/report-page/props/page_v21.mobile.json  read at mobile/__tests__/useParcelLookup.test.ts:177
src/tests/fixtures/report-page/props/page_v21.mobile.json  src/tests/fixtures/report-page/props/page_v21.mobile.json  read at src/tests/mctest/sweep.logic.test.ts:35
src/tests/fixtures/report-page/props/page_v21.mobile.json  src/tests/fixtures/report-page/props/page_v21.mobile.json  read at src/tests/parcels-lookup-page.logic.test.ts:73 (a reader of 2 Files paths)
src/tests/fixtures/report-page/props/ready.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportChecked.behaviour.test.tsx:52 (a reader of 6 Files paths)
src/tests/fixtures/report-page/props/ready.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportChecked.behaviour.test.tsx:80 (a reader of 6 Files paths)
src/tests/fixtures/report-page/props/ready.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:25 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/ready.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:402 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/ready.mobile.json  mobile/src/components/surfaces/ReportPageHost.tsx  read at mobile/__tests__/reportPage.behaviour.test.tsx:498 (a reader of 7 Files paths)
src/tests/fixtures/report-page/props/ready.mobile.json  mobile/src/constants/reportPage.ts  read at src/tests/backlog/rule-lists.logic.test.ts:1463
src/tests/fixtures/report-page/props/ready.mobile.json  scripts/surfaces/_schema/report-page.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/props/ready.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/backlog/check-lane-close.logic.test.ts:2641 (a reader of 9 Files paths)
src/tests/fixtures/report-page/props/ready.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 9 Files paths)
src/tests/fixtures/report-page/props/ready.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/props/ready.mobile.json  src/tests/fixtures/report-page/props/page_v21.mobile.json  read at mobile/__tests__/reportScreen.gateStability.behaviour.test.tsx:36 (a reader of 2 Files paths)
src/tests/fixtures/report-page/props/ready.mobile.json  src/tests/fixtures/report-page/props/page_v21.mobile.json  read at mobile/__tests__/reportScreen.mount.behaviour.test.tsx:275 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/ready.mobile.json  src/tests/fixtures/report-page/props/page_v21.mobile.json  read at mobile/__tests__/reportScreen.mount.behaviour.test.tsx:352 (a reader of 3 Files paths)
src/tests/fixtures/report-page/renovation.admin.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:402 (a reader of 3 Files paths)
src/tests/fixtures/report-page/renovation.admin.json  scripts/surfaces/_schema/report-page.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/renovation.admin.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/renovation.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:402 (a reader of 3 Files paths)
src/tests/fixtures/report-page/renovation.mobile.json  scripts/surfaces/_schema/report-page.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/renovation.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/renovation.pdf.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:402 (a reader of 3 Files paths)
src/tests/fixtures/report-page/renovation.pdf.json  scripts/surfaces/_schema/report-page.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/renovation.pdf.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/renovation.web.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:402 (a reader of 3 Files paths)
src/tests/fixtures/report-page/renovation.web.json  scripts/surfaces/_schema/report-page.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/renovation.web.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/v21.admin.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:402 (a reader of 3 Files paths)
src/tests/fixtures/report-page/v21.admin.json  scripts/surfaces/_schema/report-page.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/v21.admin.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/v21.admin.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:158 (a reader of 12 Files paths)
src/tests/fixtures/report-page/v21.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:402 (a reader of 3 Files paths)
src/tests/fixtures/report-page/v21.mobile.json  scripts/surfaces/_schema/report-page.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/v21.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/v21.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:158 (a reader of 12 Files paths)
src/tests/fixtures/report-page/v21.pdf.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:402 (a reader of 3 Files paths)
src/tests/fixtures/report-page/v21.pdf.json  scripts/surfaces/_schema/report-page.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/v21.pdf.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/v21.web.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:402 (a reader of 3 Files paths)
src/tests/fixtures/report-page/v21.web.json  scripts/surfaces/_schema/report-page.json  read at src/tests/report-roof-pair.logic.test.ts:261
src/tests/fixtures/report-page/v21.web.json  scripts/surfaces/_schema/report-page.json  read at src/tests/surfaces/report-neighbourhood-source.logic.test.ts:125 (a reader of 2 Files paths)
src/tests/fixtures/report-page/v21.web.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/v21.web.json  src/tests/fixtures/report-page/v21.web.json  read at src/tests/surfaces/report-projects-part.logic.test.ts:27
src/tests/fixtures/report-page/v21.web.json  src/tests/fixtures/report-page/v21.web.json  read at src/tests/surfaces/report-shell-fields.logic.test.ts:68
src/tests/fixtures/surfaces/admin_advertiser_entry/error.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_advertiser_entry/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/error.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/hit.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_advertiser_entry/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/hit.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/loading.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_advertiser_entry/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/loading.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/offline.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_advertiser_entry/offline.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/offline.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/offline.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/offline.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/offline.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/static.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_advertiser_entry/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/static.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/unauthorized.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_advertiser_entry/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/unauthorized.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/error.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_lot_size_revert/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/error.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/hit.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_lot_size_revert/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/hit.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/loading.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_lot_size_revert/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/loading.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/offline.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_lot_size_revert/offline.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/offline.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/offline.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/offline.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/offline.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/static.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_lot_size_revert/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/static.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/unauthorized.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_lot_size_revert/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/unauthorized.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/error.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_media_delete/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/error.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/hit.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_media_delete/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/hit.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/loading.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_media_delete/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/loading.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/static.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_media_delete/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/static.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/error.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_media_upload/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/error.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/hit.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_media_upload/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/hit.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/loading.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_media_upload/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/loading.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/offline.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_media_upload/offline.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/offline.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/offline.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/offline.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/offline.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/static.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_media_upload/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/static.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/unauthorized.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_media_upload/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/unauthorized.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/admin_media/degraded.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_media/degraded.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media/degraded.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media/degraded.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media/degraded.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media/degraded.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/admin_media/empty.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_media/empty.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media/empty.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media/empty.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media/empty.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media/empty.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/admin_media/error.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_media/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media/error.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/admin_media/hit.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_media/hit.web.json  scripts/surfaces/_schema/report-page.json  read at src/tests/surfaces/contract-binding.logic.test.ts:64
src/tests/fixtures/surfaces/admin_media/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media/hit.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:158 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/admin_media/hit.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/admin_media/offline.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_media/offline.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media/offline.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media/offline.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media/offline.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media/offline.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/admin_media/partial.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_media/partial.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media/partial.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media/partial.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media/partial.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media/partial.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/admin_media/unauthorized.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_media/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media/unauthorized.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/admin_offers/empty.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_offers/empty.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_offers/empty.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_offers/empty.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_offers/empty.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_offers/empty.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/admin_offers/error.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_offers/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_offers/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_offers/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_offers/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_offers/error.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/admin_offers/hit.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_offers/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_offers/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_offers/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_offers/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_offers/hit.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/admin_offers/offline.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_offers/offline.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_offers/offline.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_offers/offline.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_offers/offline.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_offers/offline.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/admin_offers/unauthorized.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_offers/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_offers/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_offers/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_offers/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_offers/unauthorized.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/admin_placements/error.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_placements/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_placements/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_placements/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_placements/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_placements/error.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/admin_placements/hit.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_placements/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_placements/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_placements/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_placements/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_placements/hit.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/admin_placements/loading.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_placements/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_placements/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_placements/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_placements/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_placements/loading.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/admin_placements/offline.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_placements/offline.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_placements/offline.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_placements/offline.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_placements/offline.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_placements/offline.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/admin_placements/static.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_placements/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_placements/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_placements/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_placements/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_placements/static.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/admin_placements/unauthorized.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/admin_placements/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_placements/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_placements/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_placements/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_placements/unauthorized.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/degraded.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_account/degraded.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/degraded.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/degraded.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/degraded.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/degraded.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/degraded.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:593 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/empty.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_account/empty.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/empty.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/empty.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/empty.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/empty.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/error.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_account/error.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/error.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/error.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/error.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/error.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/hit.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_account/hit.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/hit.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/hit.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/hit.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/hit.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/loading.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_account/loading.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/loading.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/loading.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/loading.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/loading.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/plan_only.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_account/plan_only.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/plan_only.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/plan_only.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/plan_only.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/plan_only.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/static.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_account/static.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/static.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/static.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/static.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/static.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/error.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/error.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/error.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/error.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/error.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/error.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/intersection.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/intersection.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/intersection.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/intersection.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/intersection.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/intersection.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/loading.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/loading.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/loading.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/loading.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/loading.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/loading.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_2.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_2.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_2.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_2.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_2.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_2.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_3plus.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_3plus.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_3plus.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_3plus.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_3plus.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_3plus.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/rate_limited.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/rate_limited.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/rate_limited.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/rate_limited.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/rate_limited.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/rate_limited.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/redirect.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/redirect.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/redirect.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/redirect.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/redirect.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/redirect.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/schema_drift.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/schema_drift.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/schema_drift.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/schema_drift.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/schema_drift.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/schema_drift.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/too_many_lots.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/too_many_lots.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/too_many_lots.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/too_many_lots.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/too_many_lots.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/too_many_lots.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unauthorized.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unauthorized.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unauthorized.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unauthorized.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unauthorized.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unauthorized.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unlinked.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unlinked.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unlinked.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unlinked.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unlinked.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unlinked.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/empty.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_opening/empty.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/empty.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/empty.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/empty.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/empty.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/error.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_opening/error.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/error.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/error.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/error.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/error.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/loading.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_opening/loading.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/loading.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/loading.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/loading.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/loading.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/miss.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_opening/miss.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/miss.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/miss.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/miss.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/miss.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/offline.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_opening/offline.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/offline.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/offline.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/offline.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/offline.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/unauthorized.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_opening/unauthorized.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/unauthorized.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/unauthorized.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/unauthorized.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/unauthorized.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/empty.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_search/empty.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/empty.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/empty.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/empty.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/empty.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/empty.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_search/empty.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/empty.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/empty.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/empty.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/empty.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/error.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_search/error.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/error.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/error.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/error.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/error.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/error.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_search/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/error.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/loading.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_search/loading.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/loading.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/loading.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/loading.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/loading.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/loading.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_search/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/loading.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/miss.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_search/miss.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/miss.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/miss.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/miss.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/miss.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/miss.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_search/miss.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/miss.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/miss.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/miss.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/miss.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/static.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_search/static.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/static.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/static.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/static.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/static.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/static.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_search/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/static.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/answered.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_semi_question/answered.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/answered.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/answered.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/answered.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/answered.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/ask.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_semi_question/ask.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/ask.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/ask.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/ask.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/ask.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/error.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_semi_question/error.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/error.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/error.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/error.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/error.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/loading.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_semi_question/loading.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/loading.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/loading.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/loading.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/loading.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/rate_limited.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_semi_question/rate_limited.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/rate_limited.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/rate_limited.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/rate_limited.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/rate_limited.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/redirect.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_semi_question/redirect.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/redirect.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/redirect.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/redirect.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/redirect.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/schema_drift.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_semi_question/schema_drift.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/schema_drift.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/schema_drift.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/schema_drift.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/schema_drift.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/unauthorized.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_semi_question/unauthorized.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/unauthorized.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/unauthorized.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/unauthorized.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/unauthorized.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/error.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_wall/error.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/error.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/error.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/error.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/error.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/error.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:595 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/rate_limited.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_wall/rate_limited.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/rate_limited.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/rate_limited.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/rate_limited.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/rate_limited.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/unauthorized.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_parcel_wall/unauthorized.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/unauthorized.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/unauthorized.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/unauthorized.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/unauthorized.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/edge_rows.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_tracked_lots/edge_rows.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/edge_rows.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/edge_rows.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/edge_rows.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/edge_rows.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/empty.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_tracked_lots/empty.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/empty.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/empty.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/empty.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/empty.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/error.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_tracked_lots/error.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/error.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/error.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/error.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/error.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/loading.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_tracked_lots/loading.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/loading.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/loading.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/loading.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/loading.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/lots.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_tracked_lots/lots.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/lots.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/lots.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/lots.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/lots.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/manage.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_tracked_lots/manage.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/manage.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/manage.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/manage.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/manage.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/offline.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_tracked_lots/offline.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/offline.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/offline.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/offline.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/offline.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/remove_failed.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/mobile_tracked_lots/remove_failed.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/remove_failed.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/remove_failed.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/remove_failed.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/remove_failed.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/error.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report_house_details_entry/error.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/error.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/error.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/error.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/error.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/error.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report_house_details_entry/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/error.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/hit.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report_house_details_entry/hit.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/hit.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/hit.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/hit.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/hit.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/hit.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report_house_details_entry/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/hit.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/loading.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report_house_details_entry/loading.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/loading.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/loading.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/loading.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/loading.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/loading.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report_house_details_entry/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/loading.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/offline.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report_house_details_entry/offline.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/offline.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/offline.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/offline.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/offline.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/offline.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report_house_details_entry/offline.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/offline.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/offline.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/offline.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/offline.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/static.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report_house_details_entry/static.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/static.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/static.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/static.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/static.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/static.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report_house_details_entry/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/static.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/unauthorized.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report_house_details_entry/unauthorized.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/unauthorized.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/unauthorized.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/unauthorized.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/unauthorized.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/unauthorized.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report_house_details_entry/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/unauthorized.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/error.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report_lot_size_entry_area/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/error.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/hit.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report_lot_size_entry_area/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/hit.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/loading.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report_lot_size_entry_area/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/loading.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/offline.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report_lot_size_entry_area/offline.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/offline.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/offline.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/offline.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/offline.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/static.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report_lot_size_entry_area/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/static.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/unauthorized.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report_lot_size_entry_area/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/unauthorized.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/error.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report_lot_size_entry/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/error.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/hit.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report_lot_size_entry/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/hit.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/loading.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report_lot_size_entry/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/loading.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/offline.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report_lot_size_entry/offline.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/offline.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/offline.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/offline.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/offline.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/static.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report_lot_size_entry/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/static.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/unauthorized.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report_lot_size_entry/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/unauthorized.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 77 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 77 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 77 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/ad_slot_absent.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/ad_slot_absent.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/ad_slot_absent.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 77 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.admin.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/ad_slot_present.admin.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/ad_slot_present.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/ad_slot_present.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 77 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.admin.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 77 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 77 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/ad_slot_present.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/ad_slot_present.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/ad_slot_present.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 77 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.web.json  src/tests/fixtures/surfaces/report/ad_slot_present.web.json  read at src/tests/placements-preview.logic.test.ts:55
src/tests/fixtures/surfaces/report/at_least.admin.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/at_least.admin.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/at_least.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/at_least.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/at_least.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/at_least.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/at_least.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/at_least.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 77 Files paths)
src/tests/fixtures/surfaces/report/at_least.admin.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report/at_least.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/at_least.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/at_least.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/at_least.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/at_least.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/at_least.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/at_least.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/at_least.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 77 Files paths)
src/tests/fixtures/surfaces/report/at_least.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report/at_least.pdf.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/at_least.pdf.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/at_least.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/at_least.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/at_least.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/at_least.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/at_least.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/at_least.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 77 Files paths)
src/tests/fixtures/surfaces/report/at_least.pdf.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report/at_least.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/at_least.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/at_least.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/at_least.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/at_least.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/at_least.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/at_least.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/at_least.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 77 Files paths)
src/tests/fixtures/surfaces/report/at_least.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report/error.admin.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/error.admin.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/error.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/error.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/error.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/error.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/error.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/error.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 77 Files paths)
src/tests/fixtures/surfaces/report/error.admin.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report/error.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/error.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/error.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/error.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/error.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/error.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/error.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/error.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 77 Files paths)
src/tests/fixtures/surfaces/report/error.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report/error.pdf.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/error.pdf.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/error.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/error.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/error.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/error.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/error.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/error.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 77 Files paths)
src/tests/fixtures/surfaces/report/error.pdf.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report/error.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/error.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 77 Files paths)
src/tests/fixtures/surfaces/report/error.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report/images_empty.admin.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/images_empty.admin.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/images_empty.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_empty.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_empty.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_empty.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_empty.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/images_empty.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 77 Files paths)
src/tests/fixtures/surfaces/report/images_empty.admin.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report/images_empty.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/images_empty.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/images_empty.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_empty.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_empty.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_empty.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_empty.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/images_empty.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 77 Files paths)
src/tests/fixtures/surfaces/report/images_empty.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report/images_empty.pdf.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/images_empty.pdf.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/images_empty.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_empty.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_empty.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_empty.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_empty.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/images_empty.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 77 Files paths)
src/tests/fixtures/surfaces/report/images_empty.pdf.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report/images_empty.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/images_empty.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/images_empty.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_empty.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_empty.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_empty.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_empty.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/images_empty.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 77 Files paths)
src/tests/fixtures/surfaces/report/images_empty.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report/images_present.admin.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/images_present.admin.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/images_present.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_present.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_present.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_present.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_present.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/images_present.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 77 Files paths)
src/tests/fixtures/surfaces/report/images_present.admin.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report/images_present.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/images_present.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/images_present.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_present.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_present.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_present.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_present.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/images_present.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 77 Files paths)
src/tests/fixtures/surfaces/report/images_present.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report/images_present.pdf.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/images_present.pdf.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/images_present.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_present.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_present.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_present.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_present.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/images_present.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 77 Files paths)
src/tests/fixtures/surfaces/report/images_present.pdf.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report/images_present.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/images_present.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/images_present.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_present.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_present.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_present.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_present.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/images_present.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 77 Files paths)
src/tests/fixtures/surfaces/report/images_present.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 77 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 77 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 77 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/loading_checked_gated.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/loading_checked_gated.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/loading_checked_gated.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 77 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.admin.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/loading_checked.admin.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/loading_checked.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/loading_checked.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 77 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.admin.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/loading_checked.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/loading_checked.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/loading_checked.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 77 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.pdf.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/loading_checked.pdf.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/loading_checked.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/loading_checked.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 77 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.pdf.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/loading_checked.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/loading_checked.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/loading_checked.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 77 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report/loading.admin.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/loading.admin.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/loading.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/loading.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 77 Files paths)
src/tests/fixtures/surfaces/report/loading.admin.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report/loading.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/loading.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/loading.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/loading.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 77 Files paths)
src/tests/fixtures/surfaces/report/loading.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report/loading.pdf.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/loading.pdf.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/loading.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/loading.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 77 Files paths)
src/tests/fixtures/surfaces/report/loading.pdf.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report/loading.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/loading.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 77 Files paths)
src/tests/fixtures/surfaces/report/loading.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report/miss.admin.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/miss.admin.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/miss.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/miss.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/miss.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/miss.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/miss.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/miss.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 77 Files paths)
src/tests/fixtures/surfaces/report/miss.admin.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report/miss.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/miss.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/miss.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/miss.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/miss.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/miss.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/miss.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/miss.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 77 Files paths)
src/tests/fixtures/surfaces/report/miss.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report/miss.pdf.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/miss.pdf.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/miss.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/miss.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/miss.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/miss.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/miss.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/miss.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 77 Files paths)
src/tests/fixtures/surfaces/report/miss.pdf.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report/miss.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/miss.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/miss.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/miss.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/miss.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/miss.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/miss.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/miss.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 77 Files paths)
src/tests/fixtures/surfaces/report/miss.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.admin.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/not_buildable.admin.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/not_buildable.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/not_buildable.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 77 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.admin.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/not_buildable.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/not_buildable.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/not_buildable.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 77 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.pdf.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/not_buildable.pdf.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/not_buildable.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/not_buildable.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 77 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.pdf.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/not_buildable.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/not_buildable.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/not_buildable.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 77 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.admin.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/not_evaluated.admin.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/not_evaluated.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/not_evaluated.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 77 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.admin.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/not_evaluated.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/not_evaluated.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/not_evaluated.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 77 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.pdf.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/not_evaluated.pdf.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/not_evaluated.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/not_evaluated.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 77 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.pdf.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/not_evaluated.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/not_evaluated.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/not_evaluated.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 77 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.admin.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/not_modelled.admin.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/not_modelled.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/not_modelled.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 77 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.admin.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/not_modelled.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/not_modelled.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/not_modelled.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 77 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.pdf.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/not_modelled.pdf.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/not_modelled.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/not_modelled.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 77 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.pdf.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/not_modelled.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/not_modelled.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/not_modelled.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 77 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.admin.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/not_permitted.admin.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/not_permitted.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/not_permitted.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 77 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.admin.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/not_permitted.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/not_permitted.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/not_permitted.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 77 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.pdf.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/not_permitted.pdf.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/not_permitted.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/not_permitted.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 77 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.pdf.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/not_permitted.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/not_permitted.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/not_permitted.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 77 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report/permitted.admin.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/permitted.admin.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/permitted.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/permitted.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/permitted.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/permitted.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/permitted.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/permitted.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 77 Files paths)
src/tests/fixtures/surfaces/report/permitted.admin.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report/permitted.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/permitted.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/permitted.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/permitted.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/permitted.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/permitted.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/permitted.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/permitted.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 77 Files paths)
src/tests/fixtures/surfaces/report/permitted.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report/permitted.pdf.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/permitted.pdf.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/permitted.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/permitted.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/permitted.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/permitted.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/permitted.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/permitted.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 77 Files paths)
src/tests/fixtures/surfaces/report/permitted.pdf.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report/permitted.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/permitted.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/permitted.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/permitted.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/permitted.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/permitted.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/permitted.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/permitted.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 77 Files paths)
src/tests/fixtures/surfaces/report/permitted.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report/states.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/states.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/states.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/states.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/states.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/states.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/states.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/states.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 77 Files paths)
src/tests/fixtures/surfaces/report/states.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:165 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report/states.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.admin.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/variant_flat.admin.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/variant_flat.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/variant_flat.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 77 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.admin.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/variant_flat.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/variant_flat.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/variant_flat.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 77 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.pdf.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/variant_flat.pdf.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/variant_flat.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/variant_flat.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 77 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.pdf.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/variant_flat.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/variant_flat.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/variant_flat.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 77 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 77 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 77 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 77 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/variant_pitched_a.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/variant_pitched_a.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/variant_pitched_a.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 77 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 77 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 77 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 77 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35
src/tests/fixtures/surfaces/report/variant_pitched_b.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/report/variant_pitched_b.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/variant_pitched_b.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 77 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/web_account_delete/error.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/web_account_delete/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account_delete/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account_delete/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account_delete/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account_delete/error.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/web_account_delete/error.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:592 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/web_account_delete/static.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/web_account_delete/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account_delete/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account_delete/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account_delete/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account_delete/static.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/web_account_delete/unauthorized.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/web_account_delete/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account_delete/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account_delete/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account_delete/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account_delete/unauthorized.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/web_account/degraded.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/web_account/degraded.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account/degraded.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account/degraded.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account/degraded.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account/degraded.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/web_account/degraded.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:592 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/web_account/empty.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/web_account/empty.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account/empty.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account/empty.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account/empty.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account/empty.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/web_account/error.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/web_account/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account/error.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/web_account/hit.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/web_account/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account/hit.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/web_account/miss.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/web_account/miss.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account/miss.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account/miss.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account/miss.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account/miss.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/web_account/partial.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/web_account/partial.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account/partial.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account/partial.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account/partial.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account/partial.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/web_account/unauthorized.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/web_account/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account/unauthorized.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/web_checkout_cancel/static.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/web_checkout_cancel/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_checkout_cancel/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_checkout_cancel/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_checkout_cancel/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_checkout_cancel/static.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/web_checkout_cancel/static.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:592 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/hit.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/web_checkout_success/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/hit.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/hit.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:592 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/loading.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/web_checkout_success/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/loading.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/miss.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/web_checkout_success/miss.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/miss.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/miss.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/miss.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/miss.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/static.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/web_checkout_success/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/static.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/web_help/static.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/web_help/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_help/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_help/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_help/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_help/static.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/web_landing/degraded.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/web_landing/degraded.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_landing/degraded.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_landing/degraded.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_landing/degraded.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_landing/degraded.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/web_landing/static.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/web_landing/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_landing/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_landing/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_landing/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_landing/static.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:158 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/web_landing/static.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/web_maxbld_error/error.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/web_maxbld_error/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_maxbld_error/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_maxbld_error/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_maxbld_error/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_maxbld_error/error.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/web_maxbld_error/miss.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/web_maxbld_error/miss.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_maxbld_error/miss.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_maxbld_error/miss.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_maxbld_error/miss.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_maxbld_error/miss.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/web_plans/degraded.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/web_plans/degraded.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_plans/degraded.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_plans/degraded.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_plans/degraded.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_plans/degraded.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/web_plans/empty.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/web_plans/empty.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_plans/empty.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_plans/empty.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_plans/empty.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_plans/empty.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/web_plans/error.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/web_plans/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_plans/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_plans/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_plans/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_plans/error.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/web_plans/hit.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/web_plans/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_plans/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_plans/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_plans/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_plans/hit.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/web_plans/partial.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/web_plans/partial.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_plans/partial.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_plans/partial.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_plans/partial.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_plans/partial.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/web_plans/static.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/web_plans/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_plans/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_plans/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_plans/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_plans/static.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/web_plans/unauthorized.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/web_plans/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_plans/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_plans/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_plans/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_plans/unauthorized.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/web_privacy/static.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/web_privacy/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_privacy/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_privacy/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_privacy/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_privacy/static.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/web_terms/static.web.json  docs/reference/maxbld-report-v2-schema.md  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53
src/tests/fixtures/surfaces/web_terms/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_terms/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_terms/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_terms/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_terms/static.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 12 Files paths)
src/tests/fixtures/surfaces/web_terms/static.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:566 (a reader of 12 Files paths)

## count or pin (261)
mobile/__tests__/reportChecked.behaviour.test.tsx:52  src/tests/fixtures/report-page/props/ready.mobile.json  names it as a string
mobile/__tests__/reportChecked.behaviour.test.tsx:55  src/tests/fixtures/report-page/props/page_v21.mobile.json  names it as a string
mobile/__tests__/reportChecked.behaviour.test.tsx:57  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  names it as a string
mobile/__tests__/reportChecked.behaviour.test.tsx:80  src/tests/fixtures/report-page/props/ready.mobile.json  names it as a string
mobile/__tests__/reportChecked.behaviour.test.tsx:508  src/tests/fixtures/report-page/props/page_renovation.mobile.json  names it as a string
mobile/__tests__/reportPage.behaviour.test.tsx:48  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  names it as a string
mobile/__tests__/reportPage.behaviour.test.tsx:498  src/tests/fixtures/report-page/props/ready.mobile.json  names it as a string
mobile/__tests__/reportPage.behaviour.test.tsx:1017  src/tests/fixtures/report-page/props/page_gallery.mobile.json  names it as a string
mobile/__tests__/reportPage.behaviour.test.tsx:1152  src/tests/fixtures/report-page/props/page_gallery.mobile.json  names it as a string
mobile/__tests__/reportPage.behaviour.test.tsx:1183  src/tests/fixtures/report-page/props/page_gallery.mobile.json  names it as a string
mobile/__tests__/reportPage.behaviour.test.tsx:1294  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  names it as a string
mobile/__tests__/reportScreen.gateStability.behaviour.test.tsx:35  src/tests/fixtures/report-page/props/page_v21.mobile.json  names it as a string
mobile/__tests__/reportScreen.gateStability.behaviour.test.tsx:36  src/tests/fixtures/report-page/props/ready.mobile.json  names it as a string
mobile/__tests__/reportScreen.mount.behaviour.test.tsx:56  src/tests/fixtures/report-page/props/page_v21.mobile.json  names it as a string
mobile/__tests__/reportScreen.mount.behaviour.test.tsx:58  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  names it as a string
mobile/__tests__/reportScreen.mount.behaviour.test.tsx:275  src/tests/fixtures/report-page/props/ready.mobile.json  names it as a string
mobile/__tests__/reportScreen.mount.behaviour.test.tsx:352  src/tests/fixtures/report-page/props/ready.mobile.json  names it as a string
mobile/__tests__/reportScreens.golden.test.ts:888  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  names it as a string
mobile/__tests__/schemas.test.ts:435  src/tests/fixtures/report-page/props/page_v21.mobile.json  names it as a string
mobile/__tests__/useParcelLookup.test.ts:177  src/tests/fixtures/report-page/props/page_v21.mobile.json  names it as a string
src/tests/admin-report-preview-live.logic.test.ts:48  scripts/surfaces/_schema/report-page.json  names it as a string
src/tests/backlog/backlog-brief.logic.test.ts:467  mobile/__tests__/reportScreens.golden.test.ts  names it as a string
src/tests/backlog/backlog-brief.logic.test.ts:467  mobile/src/constants/reportPage.ts  names it as a string
src/tests/backlog/backlog-lane.logic.test.ts:75  mobile/src/constants/reportPage.ts  names it as a string
src/tests/backlog/backlog-lane.logic.test.ts:2461  mobile/src/constants/reportPage.ts  names it as a string
src/tests/backlog/backlog-lane.logic.test.ts:2466  mobile/src/constants/reportPage.ts  names it as a string
src/tests/backlog/check-lane-close.logic.test.ts:2639  mobile/__tests__/reportPage.behaviour.test.tsx  names it as a string
src/tests/backlog/check-lane-close.logic.test.ts:2639  mobile/__tests__/reportScreens.golden.test.ts  names it as a string
src/tests/backlog/check-lane-close.logic.test.ts:2639  mobile/src/components/surfaces/ReportBinding.tsx  names it as a string
src/tests/backlog/check-lane-close.logic.test.ts:2639  mobile/src/components/surfaces/ReportPageHost.tsx  names it as a string
src/tests/backlog/check-lane-close.logic.test.ts:2639  mobile/src/constants/reportPage.ts  names it as a string
src/tests/backlog/check-lane-close.logic.test.ts:2639  mobile/src/generated/surfaces/mobile_parcel_detail.json  names it as a string
src/tests/backlog/check-lane-close.logic.test.ts:2639  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  names it as a string
src/tests/backlog/check-lane-close.logic.test.ts:2640  mobile/__tests__/buildAnimation.behaviour.test.tsx  names it as a string
src/tests/backlog/check-lane-close.logic.test.ts:2640  mobile/src/components/surfaces/ReportBinding.tsx  names it as a string
src/tests/backlog/check-lane-close.logic.test.ts:2640  mobile/src/components/surfaces/ReportPageHost.tsx  names it as a string
src/tests/backlog/check-lane-close.logic.test.ts:2640  mobile/src/constants/reportPage.ts  names it as a string
src/tests/backlog/check-lane-close.logic.test.ts:2641  src/tests/fixtures/report-page/props/ready.mobile.json  names it as a string
src/tests/backlog/check-task-files.logic.test.ts:187  mobile/src/constants/reportPage.ts  names it as a string
src/tests/backlog/plan-readers.logic.test.ts:78  mobile/src/constants/reportPage.ts  names it as a string
src/tests/backlog/plan-readers.logic.test.ts:79  mobile/src/constants/reportPage.ts  names it as a string
src/tests/backlog/plan-readers.logic.test.ts:81  mobile/src/constants/reportPage.ts  names it as a string
src/tests/backlog/plan-readers.logic.test.ts:83  mobile/__tests__/reportScreens.golden.test.ts  names it as a string
src/tests/backlog/plan-readers.logic.test.ts:83  mobile/src/constants/reportPage.ts  names it as a string
src/tests/backlog/plan-readers.logic.test.ts:84  mobile/src/constants/reportPage.ts  names it as a string
src/tests/backlog/plan-readers.logic.test.ts:87  mobile/__tests__/reportScreens.golden.test.ts  names it as a string
src/tests/backlog/plan-readers.logic.test.ts:89  mobile/src/constants/reportPage.ts  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:158  src/tests/fixtures/report-page/entered.pdf.json  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:158  src/tests/fixtures/report-page/entered.web.json  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:158  src/tests/fixtures/report-page/props/error.mobile.json  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:158  src/tests/fixtures/report-page/v21.admin.json  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:158  src/tests/fixtures/report-page/v21.mobile.json  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:165  src/tests/fixtures/surfaces/report/states.json  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:268  scripts/surfaces/emit-mobile-surfaces.mjs  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:563  scripts/surfaces/_schema/report-page.json  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:569  mobile/src/constants/reportPage.ts  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:570  scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:598  mobile/src/components/surfaces/ReportBinding.tsx  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:598  mobile/src/constants/reportPage.ts  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:599  mobile/__tests__/buildAnimation.behaviour.test.tsx  names it as a string
src/tests/backlog/rule-lists.logic.test.ts:1468  mobile/src/constants/reportPage.ts  names it as a string
src/tests/backlog/rule-lists.logic.test.ts:1469  mobile/src/constants/reportPage.ts  names it as a string
src/tests/customer-report-read.logic.test.ts:925  scripts/surfaces/_schema/report-page.json  names it as a string
src/tests/customer-report-read.logic.test.ts:1002  scripts/surfaces/_schema/report-page.json  names it as a string
src/tests/fix-tune.logic.test.ts:48  scripts/surfaces/emit-mobile-surfaces.mjs  names it as a string
src/tests/hooks-composition.infra.test.ts:715  src/tests/fixtures/report-page/gallery.web.json  names it as a string
src/tests/mctest/sweep.logic.test.ts:35  src/tests/fixtures/report-page/props/page_v21.mobile.json  names it as a string
src/tests/media-contract.logic.test.ts:37  scripts/surfaces/_schema/report-page.json  names it as a string
src/tests/non-null-assertion-comment.logic.test.ts:37  mobile/src/components/surfaces/ReportBinding.tsx  names it as a string
src/tests/parcel-cost-scenario.logic.test.ts:405  scripts/surfaces/_schema/report-page.json  names it as a string
src/tests/parcel-lot-view.logic.test.ts:27  scripts/surfaces/_schema/report-page.json  names it as a string
src/tests/parcels-lookup-page.logic.test.ts:73  src/tests/fixtures/report-page/props/page_v21.mobile.json  names it as a string
src/tests/parcels-lookup-page.logic.test.ts:281  src/tests/fixtures/report-page/gallery.mobile.json  names it as a string
src/tests/parcels-lookup-page.logic.test.ts:297  src/tests/fixtures/report-page/gallery.mobile.json  names it as a string
src/tests/placements-preview.logic.test.ts:55  src/tests/fixtures/surfaces/report/ad_slot_present.web.json  names it as a string
src/tests/proof-slice.logic.test.ts:28  scripts/analysis/proof-slices.json  names it as a string
src/tests/proof-slice.logic.test.ts:227  scripts/analysis/proof-slices.json  names it as a string
src/tests/proof-slice.logic.test.ts:237  scripts/analysis/proof-slices.json  names it as a string
src/tests/proof-slice.logic.test.ts:276  scripts/analysis/proof-slices.json  names it as a string
src/tests/report-mock-manifest.logic.test.ts:38  scripts/surfaces/_schema/report-page.json  names it as a string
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
src/tests/report-roof-pair.logic.test.ts:28  scripts/surfaces/_schema/report-page.json  names it as a string
src/tests/report-schema.logic.test.ts:285  docs/reference/maxbld-report-v2-schema.md  names it as a string
src/tests/report-schema.logic.test.ts:366  docs/reference/maxbld-report-v2-schema.md  names it as a string
src/tests/report-schema.logic.test.ts:380  scripts/surfaces/_schema/report-page.json  names it as a string
src/tests/report-schema.logic.test.ts:754  docs/reference/maxbld-report-v2-schema.md  names it as a string
src/tests/report-schema.logic.test.ts:756  docs/reference/maxbld-report-v2-schema.md  names it as a string
src/tests/steps/compute_maxbld_scenarios/increment5-fitted-family.logic.test.ts:24  scripts/surfaces/_schema/report-page.json  names it as a string
src/tests/surfaces/build-animation-content.logic.test.ts:28  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  names it as a string
src/tests/surfaces/build-animation-content.logic.test.ts:29  mobile/src/generated/surfaces/mobile_parcel_detail.json  names it as a string
src/tests/surfaces/contract-binding.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:53)  scripts/surfaces/_schema/report-page.json  pin row
src/tests/surfaces/mcfront-proof.infra.test.ts:52  docs/reference/maxbld-report-v2-schema.md  names it as a string
src/tests/surfaces/nav-by-route.logic.test.ts:541  mobile/src/components/surfaces/ReportBinding.tsx  names it as a string
src/tests/surfaces/option-literal-scan.logic.test.ts:55  mobile/src/components/surfaces/ReportBinding.tsx  names it as a string
src/tests/surfaces/render-smoke.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:58)  scripts/surfaces/_schema/report-page.json  pin row
src/tests/surfaces/report-colours.logic.test.ts:50  mobile/src/constants/reportPage.ts  names it as a string
src/tests/surfaces/report-colours.logic.test.ts:85  mobile/src/constants/reportPage.ts  names it as a string
src/tests/surfaces/report-colours.logic.test.ts:113  mobile/src/constants/reportPage.ts  names it as a string
src/tests/surfaces/report-colours.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:28)  mobile/src/constants/reportPage.ts  pin row
src/tests/surfaces/report-failure.logic.test.ts:17  mobile/src/generated/surfaces/mobile_parcel_detail.json  names it as a string
src/tests/surfaces/report-favourite.logic.test.ts:29  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  names it as a string
src/tests/surfaces/report-favourite.logic.test.ts:36  scripts/surfaces/_schema/report-page.json  names it as a string
src/tests/surfaces/report-favourite.logic.test.ts:68  mobile/src/components/surfaces/ReportBinding.tsx  names it as a string
src/tests/surfaces/report-footer-date.logic.test.ts:75  scripts/surfaces/_schema/report-page.json  names it as a string
src/tests/surfaces/report-honest-k2.logic.test.ts:15  scripts/surfaces/_schema/report-page.json  names it as a string
src/tests/surfaces/report-honest-k2b.logic.test.ts:17  scripts/surfaces/_schema/report-page.json  names it as a string
src/tests/surfaces/report-mobile.logic.test.ts:25  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  names it as a string
src/tests/surfaces/report-neighbourhood-source.logic.test.ts:53  scripts/surfaces/_schema/report-page.json  names it as a string
src/tests/surfaces/report-neighbourhood-source.logic.test.ts:119  scripts/surfaces/_schema/report-page.json  names it as a string
src/tests/surfaces/report-neighbourhood-source.logic.test.ts:125  src/tests/fixtures/report-page/v21.web.json  names it as a string
src/tests/surfaces/report-page.logic.test.ts:2415  mobile/__tests__/reportScreens.golden.test.ts  names it as a string
src/tests/surfaces/report-page.ui.test.tsx:295  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  names it as a string
src/tests/surfaces/report-page.ui.test.tsx:1254  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  names it as a string
src/tests/surfaces/report-projects-part.logic.test.ts:27  src/tests/fixtures/report-page/v21.web.json  names it as a string
src/tests/surfaces/report-shell-fields.logic.test.ts:68  src/tests/fixtures/report-page/v21.web.json  names it as a string
src/tests/surfaces/surface-conformance.logic.test.ts:875  mobile/src/components/surfaces/ReportPageHost.tsx  names it as a string
src/tests/surfaces/surface-conformance.logic.test.ts:953  mobile/src/components/surfaces/ReportBinding.tsx  names it as a string
src/tests/surfaces/surface-conformance.logic.test.ts:953  mobile/src/components/surfaces/ReportPageHost.tsx  names it as a string
src/tests/surfaces/surface-conformance.logic.test.ts:1008  mobile/src/components/surfaces/ReportPageHost.tsx  names it as a string
src/tests/surfaces/surface-conformance.logic.test.ts:1009  mobile/src/components/surfaces/ReportPageHost.tsx  names it as a string
src/tests/surfaces/surface-conformance.logic.test.ts:1327  scripts/surfaces/emit-mobile-surfaces.mjs  names it as a string
src/tests/surfaces/surface-goldens.ts:57  mobile/__tests__/reportScreens.golden.test.ts  names it as a string
src/tests/surfaces/surface-validate.infra.test.ts:26  scripts/surfaces/emit-mobile-surfaces.mjs  names it as a string
src/tests/surfaces/surface-validate.logic.test.ts:26  scripts/surfaces/emit-mobile-surfaces.mjs  names it as a string
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  scripts/surfaces/_schema/report-page.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  scripts/surfaces/emit-mobile-surfaces.mjs  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json  pin row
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
src/tests/surfaces/user-input-provenance.logic.test.ts:107  scripts/surfaces/_schema/report-page.json  names it as a string
src/tests/surfaces/web-landing.logic.test.ts:139  scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json  names it as a string
src/tests/surfaces/web-landing.logic.test.ts:453  src/tests/fixtures/report-page/gallery.web.json  names it as a string
src/tests/surfaces/web-landing.logic.test.ts:699  scripts/surfaces/_schema/report-page.json  names it as a string
tests/e2e/report-compare.measure.ts:32  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  names it as a string

## generated output (134)
docs/reference/maxbld-report-v2-schema.md  docs/reference/maxbld-report-v2-schema.md  an output of scripts/analysis/report-schema.mjs: run node scripts/analysis/report-schema.mjs --write; check node scripts/analysis/report-schema.mjs --check
scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json  scripts/surfaces/_schema/report-page.json  written by scripts/surfaces/report-page-capture.ts (run npx tsx scripts/surfaces/report-page-capture.ts; check npx tsx scripts/surfaces/report-page-capture.ts --check), which reaches it at src/lib/surfaces/report/data.ts:13
scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json  scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json  an output of scripts/surfaces/report-page-capture.ts: run npx tsx scripts/surfaces/report-page-capture.ts; check npx tsx scripts/surfaces/report-page-capture.ts --check
src/tests/fixtures/report-page/  scripts/surfaces/_schema/report-page.json  written by scripts/surfaces/report-page-capture.ts (run npx tsx scripts/surfaces/report-page-capture.ts; check npx tsx scripts/surfaces/report-page-capture.ts --check), which reaches it at src/lib/surfaces/report/data.ts:13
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
src/tests/fixtures/surfaces/report/  scripts/surfaces/_schema/report-page.json  written by scripts/surfaces/report-capture.ts (run npx tsx scripts/surfaces/report-capture.ts; check npx tsx scripts/surfaces/report-capture.ts --check), which reaches it at src/lib/surfaces/report/data.ts:13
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

## cites (2)
mobile/src/components/surfaces/ReportBinding.tsx:1169: const STORY_OPTION_KEYS = ['detached_pitched', 'detached_flat', 'houseplex_4', 'secondary_suite', 'garden_suite', 'laneway_suite', 'renovation', 'houseplex_6'] as const;
  export: backProps at line 1142
  importer: mobile/__tests__/reportScreens.golden.test.ts:17
  importer: mobile/src/components/surfaces/ReportPageHost.tsx:45
src/tests/surfaces/report-page.logic.test.ts:240: expect(openCardProblems(t, card)).toEqual([]);
  export: none above the line

Stated limit: a reader is found by grep, one hop; a path built at run time from strings or constants, a basename-only mention and a reader of a reader are not listed; the writers are the fold's generated set only; the list does not judge a reader.
