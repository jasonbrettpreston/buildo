READERS at HEAD of 150 Files path(s) (scripts/analysis/plan-readers.mjs; task-541 P1)
scripts/analysis/bylaw-validation/coa-expected/prereg-MF-145-1.json: absent at HEAD
docs/reports/panels/MF-145.json: absent at HEAD
docs/reports/red-evidence/MF-145/: absent at HEAD
src/lib/report-projection/counts.ts: absent at HEAD
src/tests/report-categories.logic.test.ts: absent at HEAD

## importer (103)
.husky/pre-commit-checks.sh:35  scripts/analysis/report-schema.mjs  reads as text
mobile/app/(app)/[flight-job].tsx:16  mobile/src/lib/schemas.ts  imports it
mobile/app/(app)/flight-board.tsx:34  mobile/src/lib/schemas.ts  imports it
mobile/app/(app)/index.tsx:28  mobile/src/lib/schemas.ts  imports it
mobile/app/(app)/index.tsx:29  mobile/src/lib/schemas.ts  imports it
mobile/app/(app)/map.tsx:17  mobile/src/lib/schemas.ts  imports it
mobile/src/components/feed/FlightCard.tsx:23  mobile/src/lib/schemas.ts  imports it
mobile/src/components/feed/LeadCard.tsx:9  mobile/src/lib/schemas.ts  imports it
mobile/src/components/feed/LeadMapPane.tsx:13  mobile/src/lib/schemas.ts  imports it
mobile/src/components/feed/SearchPermitsSheet.tsx:14  mobile/src/lib/schemas.ts  imports it
mobile/src/hooks/useFlightBoard.ts:7  mobile/src/lib/schemas.ts  imports it
mobile/src/hooks/useFlightBoard.ts:8  mobile/src/lib/schemas.ts  imports it
mobile/src/hooks/useFlightJobDetail.ts:20  mobile/src/lib/schemas.ts  imports it
mobile/src/hooks/useLeadDetail.ts:24  mobile/src/lib/schemas.ts  imports it
mobile/src/hooks/useLeadFeed.ts:7  mobile/src/lib/schemas.ts  imports it
mobile/src/hooks/useLeadFeed.ts:8  mobile/src/lib/schemas.ts  imports it
mobile/src/hooks/useParcelLookup.ts:31  mobile/src/lib/schemas.ts  imports it
mobile/src/hooks/useSaveLead.ts:13  mobile/src/lib/schemas.ts  imports it
mobile/src/hooks/useSearchPermits.ts:6  mobile/src/lib/schemas.ts  imports it
mobile/src/hooks/useSearchPermits.ts:7  mobile/src/lib/schemas.ts  imports it
mobile/src/lib/lotForm.ts:11  mobile/src/lib/schemas.ts  imports it
mobile/src/lib/lotMap.ts:15  mobile/src/lib/schemas.ts  imports it
mobile/src/lib/parcelCostFormat.ts:9  mobile/src/lib/schemas.ts  imports it
mobile/src/lib/parcelSearchMatch.ts:48  mobile/src/lib/schemas.ts  imports it
mobile/src/lib/semiQuestion.ts:13  mobile/src/lib/schemas.ts  imports it
scripts/analysis/gates/rule-map.mjs:25  docs/specs/02-web-admin/136_mcfrontend_handbook.md  reads as text
scripts/analysis/mcbylaws/mcbylaws-queue-check.mjs:25  docs/specs/02-web-admin/135_mcfrontend_decisions_register.md  reads as text
scripts/analysis/report-compare.mjs:393  scripts/surfaces/_schema/report-page.json  reads as text
scripts/analysis/report-schema.mjs:46  scripts/surfaces/_schema/report-v2.decl.json  reads as text
scripts/analysis/report-schema.mjs:49  scripts/surfaces/_schema/report-page.json  reads as text
scripts/surfaces/emit-mobile-surfaces.mjs:21  scripts/surfaces/_schema/report-presentation.json  reads as text
scripts/surfaces/generate-surface-handbook.mjs:35  docs/specs/02-web-admin/135_mcfrontend_decisions_register.md  reads as text
scripts/surfaces/house-details-golden-capture.ts:26  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  reads as text
scripts/surfaces/lotmap-golden-capture.ts:17  mobile/src/lib/schemas.ts  imports it
scripts/surfaces/report-capture.ts:11  src/lib/surfaces/report/core.ts  imports it
scripts/surfaces/report-page-capture.ts:19  src/lib/surfaces/report/core.ts  imports it
scripts/surfaces/report-page-capture.ts:22  src/lib/report-projection/project.ts  imports it
scripts/surfaces/report-page-capture.ts:61  scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json  reads as text
scripts/surfaces/report-page-capture.ts:229  src/tests/fixtures/surfaces/report/loading_checked.mobile.json  reads as text
scripts/surfaces/semi-question-golden-capture.ts:17  mobile/src/lib/schemas.ts  imports it
src/app/(maxbld)/parcel-tool/[parcelId]/page.tsx:8  src/app/api/parcels/lookup/types.ts  imports it
src/app/admin/placements-preview/page.tsx:9  src/lib/surfaces/report/core.ts  imports it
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
src/app/admin/report-preview/page.tsx:15  src/lib/surfaces/report/core.ts  imports it
src/app/api/parcels/lookup/route.ts:65  src/lib/parcels/lookup-flow.ts  imports it
src/app/api/parcels/lookup/route.ts:68  src/app/api/parcels/lookup/types.ts  imports it
src/components/report/ReportPage.tsx:16  src/lib/surfaces/report/core.ts  imports it
src/components/report/ReportView.tsx:9  src/lib/surfaces/report/core.ts  imports it
src/components/report/ReportView.tsx:10  scripts/surfaces/_schema/report-presentation.json  imports it
src/components/surfaces/web/LandingSampleAnimation.tsx:16  src/lib/surfaces/report/core.ts  imports it
src/components/surfaces/web/sampleScene.ts:16  src/lib/surfaces/report/core.ts  imports it
src/components/surfaces/web/StaticBinding.tsx:84  src/lib/surfaces/report/core.ts  imports it
src/components/surfaces/web/StaticBinding.tsx:86  scripts/surfaces/_schema/report-presentation.json  imports it
src/lib/admin/report-preview-live/stored-page.ts:18  src/lib/report-projection/project.ts  imports it
src/lib/parcels/consumer-lookup.ts:24  src/app/api/parcels/lookup/types.ts  imports it
src/lib/parcels/consumer-lookup.ts:27  src/lib/report-projection/project.ts  imports it
src/lib/parcels/lookup-flow.ts:33  src/lib/surfaces/report/core.ts  imports it
src/lib/parcels/lookup-flow.ts:37  src/app/api/parcels/lookup/types.ts  imports it
src/lib/parcels/lot-form.ts:11  src/app/api/parcels/lookup/types.ts  imports it
src/lib/parcels/lot-size-entry.ts:23  scripts/surfaces/_schema/report-presentation.json  imports it
src/lib/parcels/lot-view-rule.ts:14  scripts/surfaces/_schema/report-page.json  imports it
src/lib/parcels/report-compute.ts:37  src/lib/report-projection/project.ts  imports it
src/lib/parcels/report-page.ts:30  src/lib/surfaces/report/core.ts  imports it
src/lib/parcels/report-page.ts:32  src/app/api/parcels/lookup/types.ts  imports it
src/lib/parcels/report-record.ts:28  src/lib/report-projection/project.ts  imports it
src/lib/parcels/tracked.ts:58  src/lib/report-projection/project.ts  imports it
src/lib/parcels/what-we-checked.ts:29  src/lib/report-projection/project.ts  imports it
src/lib/placements/contract.ts:14  scripts/surfaces/_schema/report-presentation.json  imports it
src/lib/placements/preview.ts:13  src/lib/surfaces/report/core.ts  imports it
src/lib/placements/preview.ts:15  src/tests/fixtures/surfaces/report/ad_slot_present.web.json  imports it
src/lib/placements/preview.ts:16  src/tests/fixtures/surfaces/report/not_permitted.web.json  imports it
src/lib/report-projection/pictures.ts:20  src/lib/surfaces/report/core.ts  imports it
src/lib/report-projection/project.ts:24  scripts/surfaces/_schema/report-page.json  imports it
src/lib/report-projection/project.ts:25  scripts/surfaces/_schema/report-v2.decl.json  imports it
src/lib/report-projection/project.ts:26  scripts/surfaces/_schema/report-presentation.json  imports it
src/lib/report-projection/project.ts:28  src/lib/surfaces/report/core.ts  imports it
src/lib/report-projection/read-stored.ts:30  src/lib/report-projection/project.ts  imports it
src/lib/surfaces/maxbld-landing.ts:35  scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json  imports it
src/lib/surfaces/maxbld-landing.ts:41  src/lib/surfaces/report/core.ts  imports it
src/lib/surfaces/report/data.ts:7  scripts/surfaces/_schema/report-v2.decl.json  imports it
src/lib/surfaces/report/data.ts:8  scripts/surfaces/_schema/report-presentation.json  imports it
src/lib/surfaces/report/data.ts:12  scripts/surfaces/_schema/report-page.schema.json  imports it
src/lib/surfaces/report/data.ts:13  scripts/surfaces/_schema/report-page.json  imports it
src/lib/surfaces/report/data.ts:14  src/lib/surfaces/report/core.ts  imports it

## test (89)
mobile/__tests__/flightCardSwipe.ui.test.tsx:14  mobile/src/lib/schemas.ts  imports it
mobile/__tests__/lotForm.test.ts:8  mobile/src/lib/schemas.ts  imports it
mobile/__tests__/lotMapScreens.golden.test.ts:19  mobile/src/lib/schemas.ts  imports it
mobile/__tests__/parcelCostFormat.test.ts:17  mobile/src/lib/schemas.ts  imports it
mobile/__tests__/parcelSearchMatch.test.ts:37  mobile/src/lib/schemas.ts  imports it
mobile/__tests__/reportPage.behaviour.test.tsx:22  mobile/src/lib/schemas.ts  imports it
mobile/__tests__/schemas.test.ts:9  mobile/src/lib/schemas.ts  imports it
mobile/__tests__/schemas.test.ts:326  mobile/src/lib/schemas.ts  imports it
mobile/__tests__/schemas.test.ts:347  mobile/src/lib/schemas.ts  imports it
mobile/__tests__/semiQuestionScreens.golden.test.ts:20  mobile/src/lib/schemas.ts  imports it
mobile/__tests__/useFlightBoard.test.ts:4  mobile/src/lib/schemas.ts  imports it
mobile/__tests__/useLeadFeed.test.ts:7  mobile/src/lib/schemas.ts  imports it
mobile/__tests__/useParcelLookup.test.ts:25  mobile/src/lib/schemas.ts  imports it
src/tests/admin-report-preview-live.logic.test.ts:28  src/lib/report-projection/project.ts  imports it
src/tests/admin-report-preview-live.logic.test.ts:35  src/lib/surfaces/report/core.ts  imports it
src/tests/consumer-parcel-lookup-legacy-hide.logic.test.ts:15  src/app/api/parcels/lookup/types.ts  imports it
src/tests/consumer-parcel-lookup.infra.test.ts:15  src/app/api/parcels/lookup/types.ts  imports it
src/tests/consumer-parcel-lookup.infra.test.ts:108  src/lib/parcels/lookup-flow.ts  imports it
src/tests/customer-report-compute.logic.test.ts:65  src/lib/report-projection/project.ts  imports it
src/tests/customer-report-read.logic.test.ts:84  src/lib/report-projection/project.ts  imports it
src/tests/customer-report-read.logic.test.ts:86  src/lib/surfaces/report/core.ts  imports it
src/tests/customer-report-read.logic.test.ts:89  src/lib/report-projection/project.ts  imports it
src/tests/customer-report-read.logic.test.ts:825  src/lib/report-projection/project.ts  imports it
src/tests/db/coa-neighbours.db.test.ts:16  src/lib/report-projection/project.ts  imports it
src/tests/db/consumer-parcel-lookup.db.test.ts:13  src/app/api/parcels/lookup/types.ts  imports it
src/tests/factories.ts:869  src/lib/report-projection/project.ts  imports it
src/tests/format.logic.test.ts:19  src/lib/report-projection/project.ts  imports it
src/tests/parcel-lookup-gate.infra.test.ts:708  src/app/api/parcels/lookup/types.ts  imports it
src/tests/parcel-lot-form.logic.test.ts:21  src/app/api/parcels/lookup/types.ts  imports it
src/tests/parcels-lookup-page.logic.test.ts:61  src/app/api/parcels/lookup/types.ts  imports it
src/tests/parcels-lookup-page.logic.test.ts:64  src/lib/surfaces/report/core.ts  imports it
src/tests/parcels-lookup-page.logic.test.ts:217  src/lib/surfaces/report/core.ts  imports it
src/tests/parcels-tracked.infra.test.ts:99  src/lib/report-projection/project.ts  imports it
src/tests/parcels-tracked.infra.test.ts:100  scripts/surfaces/_schema/report-page.json  imports it
src/tests/placements-preview.logic.test.ts:17  src/lib/surfaces/report/core.ts  imports it
src/tests/property/report-card-format.property.test.ts:15  src/lib/report-projection/project.ts  imports it
src/tests/property/report-length.property.test.ts:17  src/lib/report-projection/project.ts  imports it
src/tests/property/report-most-space.property.test.ts:7  src/lib/report-projection/project.ts  imports it
src/tests/property/report-neighbours.property.test.ts:12  src/lib/report-projection/project.ts  imports it
src/tests/property/report-sqft-rounding.property.test.ts:13  src/lib/report-projection/project.ts  imports it
src/tests/report-checked-producer.logic.test.ts:28  src/lib/surfaces/report/core.ts  imports it
src/tests/report-compute-phases.logic.test.ts:53  src/lib/parcels/lookup-flow.ts  imports it
src/tests/report-house-details-flags.logic.test.ts:13  src/lib/report-projection/project.ts  imports it
src/tests/report-lot-size-rule.logic.test.ts:28  src/lib/report-projection/project.ts  imports it
src/tests/report-lot-size-rule.logic.test.ts:29  src/lib/report-projection/project.ts  imports it
src/tests/report-lot-size-rule.logic.test.ts:32  src/lib/surfaces/report/core.ts  imports it
src/tests/report-most-space.logic.test.ts:9  src/lib/report-projection/project.ts  imports it
src/tests/report-most-space.logic.test.ts:11  src/lib/surfaces/report/core.ts  imports it
src/tests/report-pictures.logic.test.ts:10  src/lib/report-projection/project.ts  imports it
src/tests/report-projection-settings.logic.test.ts:13  src/lib/report-projection/project.ts  imports it
src/tests/report-record.infra.test.ts:50  src/lib/report-projection/project.ts  imports it
src/tests/report-record.logic.test.ts:28  src/lib/report-projection/project.ts  imports it
src/tests/report-roof-pair.logic.test.ts:17  src/lib/report-projection/project.ts  imports it
src/tests/report-roof-pair.logic.test.ts:19  src/lib/surfaces/report/core.ts  imports it
src/tests/report-roof-pair.logic.test.ts:21  src/lib/report-projection/project.ts  imports it
src/tests/surfaces/ad-slot.golden.test.ts:17  src/lib/surfaces/report/core.ts  imports it
src/tests/surfaces/engine-inputs-bind.logic.test.ts:14  src/lib/report-projection/project.ts  imports it
src/tests/surfaces/mcfront-proof.infra.test.ts:223  src/lib/surfaces/report/core.ts  imports it
src/tests/surfaces/new-row-zero-code.golden.test.ts:11  src/lib/surfaces/report/core.ts  imports it
src/tests/surfaces/parity.golden.test.ts:22  src/lib/surfaces/report/core.ts  imports it
src/tests/surfaces/report-bylaw-results-source.logic.test.ts:20  src/lib/report-projection/project.ts  imports it
src/tests/surfaces/report-checked.logic.test.ts:29  src/lib/surfaces/report/core.ts  imports it
src/tests/surfaces/report-compare.logic.test.ts:85  src/tests/fixtures/report-page/props/page_v21.mobile.json  imports it
src/tests/surfaces/report-favourite.logic.test.ts:17  src/lib/surfaces/report/core.ts  imports it
src/tests/surfaces/report-footer-date.logic.test.ts:20  src/lib/report-projection/project.ts  imports it
src/tests/surfaces/report-gallery.logic.test.ts:8  src/lib/surfaces/report/core.ts  imports it
src/tests/surfaces/report-honest-k2b.logic.test.ts:12  src/lib/report-projection/project.ts  imports it
src/tests/surfaces/report-image-select.logic.test.ts:14  scripts/analysis/report-schema.mjs  imports it
src/tests/surfaces/report-mobile.logic.test.ts:13  src/lib/surfaces/report/core.ts  imports it
src/tests/surfaces/report-mobile.logic.test.ts:15  src/lib/surfaces/report/core.ts  imports it
src/tests/surfaces/report-neighbourhood-source.logic.test.ts:23  src/lib/report-projection/project.ts  imports it
src/tests/surfaces/report-neighbourhood-source.logic.test.ts:26  src/lib/surfaces/report/core.ts  imports it
src/tests/surfaces/report-neighbours-source.logic.test.ts:16  src/lib/report-projection/project.ts  imports it
src/tests/surfaces/report-page.logic.test.ts:14  src/lib/surfaces/report/core.ts  imports it
src/tests/surfaces/report-page.logic.test.ts:18  src/lib/report-projection/project.ts  imports it
src/tests/surfaces/report-page.logic.test.ts:1315  scripts/surfaces/_schema/report-presentation.json  imports it
src/tests/surfaces/report-page.logic.test.ts:1316  scripts/surfaces/_schema/report-presentation.json  imports it
src/tests/surfaces/report-page.logic.test.ts:1317  src/lib/report-projection/project.ts  imports it
src/tests/surfaces/report-page.ui.test.tsx:13  src/lib/surfaces/report/core.ts  imports it
src/tests/surfaces/report-projects-part.logic.test.ts:12  src/lib/surfaces/report/core.ts  imports it
src/tests/surfaces/report-render.logic.test.ts:11  src/lib/surfaces/report/core.ts  imports it
src/tests/surfaces/report-sheet-a11y.ui.test.tsx:17  src/lib/surfaces/report/core.ts  imports it
src/tests/surfaces/report-shell-fields.logic.test.ts:14  src/lib/surfaces/report/core.ts  imports it
src/tests/surfaces/report-view.ui.test.tsx:12  src/lib/surfaces/report/core.ts  imports it
src/tests/surfaces/site-footer-route.ui.test.tsx:25  src/lib/surfaces/report/core.ts  imports it
src/tests/surfaces/site-footer.ui.test.tsx:23  src/lib/surfaces/report/core.ts  imports it
src/tests/surfaces/web-landing.logic.test.ts:40  src/lib/surfaces/report/core.ts  imports it
tests/e2e/api-journeys.spec.ts:9  src/app/api/parcels/lookup/types.ts  imports it
tests/e2e/lot-sweep.spec.ts:15  src/app/api/parcels/lookup/types.ts  imports it

## snapshot or golden (2890)
mobile/__tests__/fixtures/account.situations.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:590 (a reader of 11 Files paths)
mobile/__tests__/fixtures/lotMap.situations.json  mobile/src/lib/schemas.ts  read at mobile/__tests__/lotMapScreens.golden.test.ts:26
mobile/__tests__/fixtures/lotMap.situations.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:181 (a reader of 2 Files paths)
mobile/__tests__/fixtures/parcelSearch.situations.json  mobile/src/lib/schemas.ts  read at mobile/__tests__/parcelSearchMatch.test.ts:390
mobile/__tests__/fixtures/parcelSearch.situations.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-reports-left.logic.test.ts:107
mobile/__tests__/fixtures/parcelSearch.situations.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/site-footer.ui.test.tsx:31
mobile/__tests__/fixtures/parcelSearch.situations.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:165 (a reader of 11 Files paths)
mobile/__tests__/fixtures/semiQuestion.situations.json  mobile/src/lib/schemas.ts  read at mobile/__tests__/semiQuestionScreens.golden.test.ts:27
mobile/__tests__/fixtures/surfaces/mobile_parcel_account.goldens.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
mobile/__tests__/fixtures/surfaces/mobile_parcel_account.goldens.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:57 (a reader of 3 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_account.goldens.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_account.goldens.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:590 (a reader of 11 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_disambiguation_map.goldens.json  mobile/src/lib/schemas.ts  read at mobile/__tests__/lotMapScreens.golden.test.ts:27
mobile/__tests__/fixtures/surfaces/mobile_parcel_disambiguation_map.goldens.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
mobile/__tests__/fixtures/surfaces/mobile_parcel_disambiguation_map.goldens.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:57 (a reader of 3 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_disambiguation_map.goldens.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:158 (a reader of 11 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_disambiguation_map.goldens.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_opening.goldens.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
mobile/__tests__/fixtures/surfaces/mobile_parcel_opening.goldens.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:57 (a reader of 3 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_opening.goldens.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_search.goldens.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
mobile/__tests__/fixtures/surfaces/mobile_parcel_search.goldens.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:57 (a reader of 3 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_search.goldens.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:158 (a reader of 11 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_search.goldens.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:261 (a reader of 11 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_search.goldens.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_semi_question.goldens.json  mobile/src/lib/schemas.ts  read at mobile/__tests__/semiQuestionScreens.golden.test.ts:28
mobile/__tests__/fixtures/surfaces/mobile_parcel_semi_question.goldens.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
mobile/__tests__/fixtures/surfaces/mobile_parcel_semi_question.goldens.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:57 (a reader of 3 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_semi_question.goldens.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:158 (a reader of 11 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_semi_question.goldens.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_wall.goldens.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
mobile/__tests__/fixtures/surfaces/mobile_parcel_wall.goldens.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:57 (a reader of 3 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_wall.goldens.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:158 (a reader of 11 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_wall.goldens.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_wall.goldens.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:595 (a reader of 11 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_tracked_lots.goldens.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
mobile/__tests__/fixtures/surfaces/mobile_tracked_lots.goldens.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:57 (a reader of 3 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_tracked_lots.goldens.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
mobile/__tests__/fixtures/surfaces/report_house_details_entry.goldens.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
mobile/__tests__/fixtures/surfaces/report_house_details_entry.goldens.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:57 (a reader of 3 Files paths)
mobile/__tests__/fixtures/surfaces/report_house_details_entry.goldens.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
mobile/__tests__/fixtures/surfaces/report_house_details_entry.goldens.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:885
mobile/__tests__/fixtures/wall.situations.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:595 (a reader of 11 Files paths)
src/tests/fixtures/cost/golden-25-cost-key.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/parcel-cost-scenario.logic.test.ts:26 (a reader of 2 Files paths)
src/tests/fixtures/cost/golden-25-scenario-areas.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/parcel-cost-scenario.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/layer3/golden-25/addon-key-v2.1-suite.json  src/lib/report-projection/project.ts  read at src/tests/admin-report-preview-live.logic.test.ts:52 (a reader of 4 Files paths)
src/tests/fixtures/layer3/golden-25/expected.jsonl  src/lib/report-projection/project.ts  read at src/tests/admin-report-preview-live.logic.test.ts:52 (a reader of 4 Files paths)
src/tests/fixtures/layer3/golden-25/flag-corrections.json  src/lib/report-projection/project.ts  read at src/tests/admin-report-preview-live.logic.test.ts:52 (a reader of 4 Files paths)
src/tests/fixtures/layer3/golden-25/inputs.jsonl  src/lib/report-projection/project.ts  read at src/tests/admin-report-preview-live.logic.test.ts:52 (a reader of 4 Files paths)
src/tests/fixtures/layer3/golden-25/manifest.json  src/lib/report-projection/project.ts  read at src/tests/admin-report-preview-live.logic.test.ts:52 (a reader of 4 Files paths)
src/tests/fixtures/layer3/golden-25/mcproof-e25.json  src/lib/report-projection/project.ts  read at src/tests/admin-report-preview-live.logic.test.ts:52 (a reader of 4 Files paths)
src/tests/fixtures/layer3/golden-25/mode-b-derivation.md  src/lib/report-projection/project.ts  read at src/tests/admin-report-preview-live.logic.test.ts:52 (a reader of 4 Files paths)
src/tests/fixtures/layer3/golden-25/parcels-rows.json  src/lib/report-projection/project.ts  read at src/tests/admin-report-preview-live.logic.test.ts:52 (a reader of 4 Files paths)
src/tests/fixtures/layer3/golden-25/refusals.json  src/lib/report-projection/project.ts  read at src/tests/admin-report-preview-live.logic.test.ts:52 (a reader of 4 Files paths)
src/tests/fixtures/layer3/golden-25/source-inputs.jsonl  src/lib/report-projection/project.ts  read at src/tests/admin-report-preview-live.logic.test.ts:52 (a reader of 4 Files paths)
src/tests/fixtures/mcbylaws-gate/gate-driver.mjs  docs/specs/02-web-admin/135_mcfrontend_decisions_register.md  read at src/tests/mcbylaws-frontend.logic.test.ts:327
src/tests/fixtures/mcbylaws-gate/gate-driver.mjs  docs/specs/02-web-admin/135_mcfrontend_decisions_register.md  read at src/tests/mcbylaws-gate.logic.test.ts:22
src/tests/fixtures/report-page/entered_used.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/entered_used.admin.json  src/lib/report-projection/project.ts  read at src/tests/report-roof-pair.logic.test.ts:261 (a reader of 4 Files paths)
src/tests/fixtures/report-page/entered_used.admin.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/entered_used.admin.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/entered_used.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/entered_used.mobile.json  src/lib/report-projection/project.ts  read at src/tests/report-roof-pair.logic.test.ts:261 (a reader of 4 Files paths)
src/tests/fixtures/report-page/entered_used.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/entered_used.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/entered_used.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/entered_used.pdf.json  src/lib/report-projection/project.ts  read at src/tests/report-roof-pair.logic.test.ts:261 (a reader of 4 Files paths)
src/tests/fixtures/report-page/entered_used.pdf.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/entered_used.pdf.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/entered_used.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/entered_used.web.json  src/lib/report-projection/project.ts  read at src/tests/report-roof-pair.logic.test.ts:261 (a reader of 4 Files paths)
src/tests/fixtures/report-page/entered_used.web.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/entered_used.web.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/entered.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/entered.admin.json  src/lib/report-projection/project.ts  read at src/tests/report-roof-pair.logic.test.ts:261 (a reader of 4 Files paths)
src/tests/fixtures/report-page/entered.admin.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/entered.admin.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/entered.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/entered.mobile.json  src/lib/report-projection/project.ts  read at src/tests/report-roof-pair.logic.test.ts:261 (a reader of 4 Files paths)
src/tests/fixtures/report-page/entered.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/entered.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/entered.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/entered.pdf.json  src/lib/report-projection/project.ts  read at src/tests/report-roof-pair.logic.test.ts:261 (a reader of 4 Files paths)
src/tests/fixtures/report-page/entered.pdf.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/entered.pdf.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:158 (a reader of 11 Files paths)
src/tests/fixtures/report-page/entered.pdf.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/entered.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/entered.web.json  src/lib/report-projection/project.ts  read at src/tests/report-roof-pair.logic.test.ts:261 (a reader of 4 Files paths)
src/tests/fixtures/report-page/entered.web.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/entered.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:158 (a reader of 11 Files paths)
src/tests/fixtures/report-page/entered.web.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/entry_off.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/entry_off.admin.json  src/lib/report-projection/project.ts  read at src/tests/report-roof-pair.logic.test.ts:261 (a reader of 4 Files paths)
src/tests/fixtures/report-page/entry_off.admin.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/entry_off.admin.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/entry_off.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/entry_off.mobile.json  src/lib/report-projection/project.ts  read at src/tests/report-roof-pair.logic.test.ts:261 (a reader of 4 Files paths)
src/tests/fixtures/report-page/entry_off.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/entry_off.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/entry_off.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/entry_off.pdf.json  src/lib/report-projection/project.ts  read at src/tests/report-roof-pair.logic.test.ts:261 (a reader of 4 Files paths)
src/tests/fixtures/report-page/entry_off.pdf.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/entry_off.pdf.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/entry_off.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/entry_off.web.json  src/lib/report-projection/project.ts  read at src/tests/report-roof-pair.logic.test.ts:261 (a reader of 4 Files paths)
src/tests/fixtures/report-page/entry_off.web.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/entry_off.web.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/gallery.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/gallery.admin.json  src/lib/report-projection/project.ts  read at src/tests/report-roof-pair.logic.test.ts:261 (a reader of 4 Files paths)
src/tests/fixtures/report-page/gallery.admin.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/gallery.admin.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/gallery.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/gallery.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/parcels-lookup-page.logic.test.ts:281 (a reader of 5 Files paths)
src/tests/fixtures/report-page/gallery.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/parcels-lookup-page.logic.test.ts:297 (a reader of 5 Files paths)
src/tests/fixtures/report-page/gallery.mobile.json  src/lib/report-projection/project.ts  read at src/tests/report-roof-pair.logic.test.ts:261 (a reader of 4 Files paths)
src/tests/fixtures/report-page/gallery.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/gallery.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/gallery.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/gallery.pdf.json  src/lib/report-projection/project.ts  read at src/tests/report-roof-pair.logic.test.ts:261 (a reader of 4 Files paths)
src/tests/fixtures/report-page/gallery.pdf.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/gallery.pdf.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/gallery.web.json  scripts/analysis/report-schema.mjs  read at src/tests/hooks-composition.infra.test.ts:715 (a reader of 2 Files paths)
src/tests/fixtures/report-page/gallery.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/gallery.web.json  src/lib/report-projection/project.ts  read at src/tests/report-roof-pair.logic.test.ts:261 (a reader of 4 Files paths)
src/tests/fixtures/report-page/gallery.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/web-landing.logic.test.ts:453 (a reader of 4 Files paths)
src/tests/fixtures/report-page/gallery.web.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/gallery.web.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/lot_view_drawn.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/lot_view_drawn.admin.json  src/lib/report-projection/project.ts  read at src/tests/report-roof-pair.logic.test.ts:261 (a reader of 4 Files paths)
src/tests/fixtures/report-page/lot_view_drawn.admin.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/lot_view_drawn.admin.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/lot_view_drawn.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/lot_view_drawn.mobile.json  src/lib/report-projection/project.ts  read at src/tests/report-roof-pair.logic.test.ts:261 (a reader of 4 Files paths)
src/tests/fixtures/report-page/lot_view_drawn.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/lot_view_drawn.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/lot_view_drawn.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/lot_view_drawn.pdf.json  src/lib/report-projection/project.ts  read at src/tests/report-roof-pair.logic.test.ts:261 (a reader of 4 Files paths)
src/tests/fixtures/report-page/lot_view_drawn.pdf.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/lot_view_drawn.pdf.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/lot_view_drawn.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/lot_view_drawn.web.json  src/lib/report-projection/project.ts  read at src/tests/report-roof-pair.logic.test.ts:261 (a reader of 4 Files paths)
src/tests/fixtures/report-page/lot_view_drawn.web.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/lot_view_drawn.web.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/lot_view_edges.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/lot_view_edges.admin.json  src/lib/report-projection/project.ts  read at src/tests/report-roof-pair.logic.test.ts:261 (a reader of 4 Files paths)
src/tests/fixtures/report-page/lot_view_edges.admin.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/lot_view_edges.admin.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/lot_view_edges.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/lot_view_edges.mobile.json  src/lib/report-projection/project.ts  read at src/tests/report-roof-pair.logic.test.ts:261 (a reader of 4 Files paths)
src/tests/fixtures/report-page/lot_view_edges.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/lot_view_edges.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/lot_view_edges.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/lot_view_edges.pdf.json  src/lib/report-projection/project.ts  read at src/tests/report-roof-pair.logic.test.ts:261 (a reader of 4 Files paths)
src/tests/fixtures/report-page/lot_view_edges.pdf.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/lot_view_edges.pdf.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/lot_view_edges.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/lot_view_edges.web.json  src/lib/report-projection/project.ts  read at src/tests/report-roof-pair.logic.test.ts:261 (a reader of 4 Files paths)
src/tests/fixtures/report-page/lot_view_edges.web.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/lot_view_edges.web.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/lot_view_shape.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/lot_view_shape.admin.json  src/lib/report-projection/project.ts  read at src/tests/report-roof-pair.logic.test.ts:261 (a reader of 4 Files paths)
src/tests/fixtures/report-page/lot_view_shape.admin.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/lot_view_shape.admin.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/lot_view_shape.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/lot_view_shape.mobile.json  src/lib/report-projection/project.ts  read at src/tests/report-roof-pair.logic.test.ts:261 (a reader of 4 Files paths)
src/tests/fixtures/report-page/lot_view_shape.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/lot_view_shape.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/lot_view_shape.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/lot_view_shape.pdf.json  src/lib/report-projection/project.ts  read at src/tests/report-roof-pair.logic.test.ts:261 (a reader of 4 Files paths)
src/tests/fixtures/report-page/lot_view_shape.pdf.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/lot_view_shape.pdf.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/lot_view_shape.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/lot_view_shape.web.json  src/lib/report-projection/project.ts  read at src/tests/report-roof-pair.logic.test.ts:261 (a reader of 4 Files paths)
src/tests/fixtures/report-page/lot_view_shape.web.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/lot_view_shape.web.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/lot_view_unevaluated.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/lot_view_unevaluated.admin.json  src/lib/report-projection/project.ts  read at src/tests/report-roof-pair.logic.test.ts:261 (a reader of 4 Files paths)
src/tests/fixtures/report-page/lot_view_unevaluated.admin.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/lot_view_unevaluated.admin.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/lot_view_unevaluated.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/lot_view_unevaluated.mobile.json  src/lib/report-projection/project.ts  read at src/tests/report-roof-pair.logic.test.ts:261 (a reader of 4 Files paths)
src/tests/fixtures/report-page/lot_view_unevaluated.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/lot_view_unevaluated.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/lot_view_unevaluated.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/lot_view_unevaluated.pdf.json  src/lib/report-projection/project.ts  read at src/tests/report-roof-pair.logic.test.ts:261 (a reader of 4 Files paths)
src/tests/fixtures/report-page/lot_view_unevaluated.pdf.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/lot_view_unevaluated.pdf.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/lot_view_unevaluated.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/lot_view_unevaluated.web.json  src/lib/report-projection/project.ts  read at src/tests/report-roof-pair.logic.test.ts:261 (a reader of 4 Files paths)
src/tests/fixtures/report-page/lot_view_unevaluated.web.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/lot_view_unevaluated.web.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/props/checking.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/props/checking.mobile.json  src/lib/report-projection/project.ts  read at src/tests/report-roof-pair.logic.test.ts:261 (a reader of 4 Files paths)
src/tests/fixtures/report-page/props/checking.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/props/checking.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:25
src/tests/fixtures/report-page/props/checking.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/props/checking.mobile.json  src/tests/fixtures/report-page/props/ready.mobile.json  read at src/tests/backlog/check-lane-close.logic.test.ts:2652
src/tests/fixtures/report-page/props/error_lines.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/props/error_lines.mobile.json  src/lib/report-projection/project.ts  read at src/tests/report-roof-pair.logic.test.ts:261 (a reader of 4 Files paths)
src/tests/fixtures/report-page/props/error_lines.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/props/error_lines.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:25
src/tests/fixtures/report-page/props/error_lines.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/props/error_lines.mobile.json  src/tests/fixtures/report-page/props/ready.mobile.json  read at src/tests/backlog/check-lane-close.logic.test.ts:2652
src/tests/fixtures/report-page/props/error.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/props/error.mobile.json  src/lib/report-projection/project.ts  read at src/tests/report-roof-pair.logic.test.ts:261 (a reader of 4 Files paths)
src/tests/fixtures/report-page/props/error.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/props/error.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:158 (a reader of 11 Files paths)
src/tests/fixtures/report-page/props/error.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:25
src/tests/fixtures/report-page/props/error.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/props/error.mobile.json  src/tests/fixtures/report-page/props/ready.mobile.json  read at src/tests/backlog/check-lane-close.logic.test.ts:2652
src/tests/fixtures/report-page/props/holding.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/props/holding.mobile.json  src/lib/report-projection/project.ts  read at src/tests/report-roof-pair.logic.test.ts:261 (a reader of 4 Files paths)
src/tests/fixtures/report-page/props/holding.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/props/holding.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:25
src/tests/fixtures/report-page/props/holding.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/props/holding.mobile.json  src/tests/fixtures/report-page/props/ready.mobile.json  read at src/tests/backlog/check-lane-close.logic.test.ts:2652
src/tests/fixtures/report-page/props/loading.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/props/loading.mobile.json  src/lib/report-projection/project.ts  read at src/tests/report-roof-pair.logic.test.ts:261 (a reader of 4 Files paths)
src/tests/fixtures/report-page/props/loading.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/props/loading.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:25
src/tests/fixtures/report-page/props/loading.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/props/loading.mobile.json  src/tests/fixtures/report-page/props/ready.mobile.json  read at src/tests/backlog/check-lane-close.logic.test.ts:2652
src/tests/fixtures/report-page/props/miss_lines.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/props/miss_lines.mobile.json  src/lib/report-projection/project.ts  read at src/tests/report-roof-pair.logic.test.ts:261 (a reader of 4 Files paths)
src/tests/fixtures/report-page/props/miss_lines.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/props/miss_lines.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:25
src/tests/fixtures/report-page/props/miss_lines.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/props/miss_lines.mobile.json  src/tests/fixtures/report-page/props/ready.mobile.json  read at src/tests/backlog/check-lane-close.logic.test.ts:2652
src/tests/fixtures/report-page/props/miss.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/props/miss.mobile.json  src/lib/report-projection/project.ts  read at src/tests/report-roof-pair.logic.test.ts:261 (a reader of 4 Files paths)
src/tests/fixtures/report-page/props/miss.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/props/miss.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:25
src/tests/fixtures/report-page/props/miss.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/props/miss.mobile.json  src/tests/fixtures/report-page/props/ready.mobile.json  read at src/tests/backlog/check-lane-close.logic.test.ts:2652
src/tests/fixtures/report-page/props/page_all_null.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/props/page_all_null.mobile.json  src/lib/report-projection/project.ts  read at src/tests/report-roof-pair.logic.test.ts:261 (a reader of 4 Files paths)
src/tests/fixtures/report-page/props/page_all_null.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/props/page_all_null.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:25
src/tests/fixtures/report-page/props/page_all_null.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/props/page_all_null.mobile.json  src/tests/fixtures/report-page/props/ready.mobile.json  read at src/tests/backlog/check-lane-close.logic.test.ts:2652
src/tests/fixtures/report-page/props/page_gallery.mobile.json  mobile/src/lib/schemas.ts  read at mobile/__tests__/reportPage.behaviour.test.tsx:1003 (a reader of 5 Files paths)
src/tests/fixtures/report-page/props/page_gallery.mobile.json  mobile/src/lib/schemas.ts  read at mobile/__tests__/reportPage.behaviour.test.tsx:1138 (a reader of 5 Files paths)
src/tests/fixtures/report-page/props/page_gallery.mobile.json  mobile/src/lib/schemas.ts  read at mobile/__tests__/reportPage.behaviour.test.tsx:1169 (a reader of 5 Files paths)
src/tests/fixtures/report-page/props/page_gallery.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/props/page_gallery.mobile.json  src/lib/report-projection/project.ts  read at src/tests/report-roof-pair.logic.test.ts:261 (a reader of 4 Files paths)
src/tests/fixtures/report-page/props/page_gallery.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/props/page_gallery.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:25
src/tests/fixtures/report-page/props/page_gallery.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/props/page_gallery.mobile.json  src/tests/fixtures/report-page/props/ready.mobile.json  read at src/tests/backlog/check-lane-close.logic.test.ts:2652
src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  mobile/src/lib/schemas.ts  read at mobile/__tests__/reportPage.behaviour.test.tsx:1280 (a reader of 5 Files paths)
src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  src/lib/report-projection/project.ts  read at src/tests/report-roof-pair.logic.test.ts:261 (a reader of 4 Files paths)
src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:25
src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:888
src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  src/tests/fixtures/report-page/props/ready.mobile.json  read at src/tests/backlog/check-lane-close.logic.test.ts:2652
src/tests/fixtures/report-page/props/page_no_ad.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/props/page_no_ad.mobile.json  src/lib/report-projection/project.ts  read at src/tests/report-roof-pair.logic.test.ts:261 (a reader of 4 Files paths)
src/tests/fixtures/report-page/props/page_no_ad.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/props/page_no_ad.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:25
src/tests/fixtures/report-page/props/page_no_ad.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/props/page_no_ad.mobile.json  src/tests/fixtures/report-page/props/ready.mobile.json  read at src/tests/backlog/check-lane-close.logic.test.ts:2652
src/tests/fixtures/report-page/props/page_not_evaluated.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/props/page_not_evaluated.mobile.json  src/lib/report-projection/project.ts  read at src/tests/report-roof-pair.logic.test.ts:261 (a reader of 4 Files paths)
src/tests/fixtures/report-page/props/page_not_evaluated.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/props/page_not_evaluated.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:25
src/tests/fixtures/report-page/props/page_not_evaluated.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/props/page_not_evaluated.mobile.json  src/tests/fixtures/report-page/props/ready.mobile.json  read at src/tests/backlog/check-lane-close.logic.test.ts:2652
src/tests/fixtures/report-page/props/page_option_hidden.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/props/page_option_hidden.mobile.json  src/lib/report-projection/project.ts  read at src/tests/report-roof-pair.logic.test.ts:261 (a reader of 4 Files paths)
src/tests/fixtures/report-page/props/page_option_hidden.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/props/page_option_hidden.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:25
src/tests/fixtures/report-page/props/page_option_hidden.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/props/page_option_hidden.mobile.json  src/tests/fixtures/report-page/props/ready.mobile.json  read at src/tests/backlog/check-lane-close.logic.test.ts:2652
src/tests/fixtures/report-page/props/page_renovation.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/props/page_renovation.mobile.json  src/lib/report-projection/project.ts  read at src/tests/report-roof-pair.logic.test.ts:261 (a reader of 4 Files paths)
src/tests/fixtures/report-page/props/page_renovation.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/props/page_renovation.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:25
src/tests/fixtures/report-page/props/page_renovation.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/props/page_renovation.mobile.json  src/tests/fixtures/report-page/props/ready.mobile.json  read at mobile/__tests__/reportChecked.behaviour.test.tsx:508 (a reader of 4 Files paths)
src/tests/fixtures/report-page/props/page_renovation.mobile.json  src/tests/fixtures/report-page/props/ready.mobile.json  read at src/tests/backlog/check-lane-close.logic.test.ts:2652
src/tests/fixtures/report-page/props/page_v21.mobile.json  mobile/src/lib/schemas.ts  read at mobile/__tests__/useParcelLookup.test.ts:177 (a reader of 2 Files paths)
src/tests/fixtures/report-page/props/page_v21.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/props/page_v21.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/parcel-lookup-gate.infra.test.ts:106
src/tests/fixtures/report-page/props/page_v21.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/parcels-lookup-page.logic.test.ts:73 (a reader of 5 Files paths)
src/tests/fixtures/report-page/props/page_v21.mobile.json  src/lib/report-projection/project.ts  read at src/tests/report-roof-pair.logic.test.ts:261 (a reader of 4 Files paths)
src/tests/fixtures/report-page/props/page_v21.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/props/page_v21.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:25
src/tests/fixtures/report-page/props/page_v21.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/props/page_v21.mobile.json  src/tests/fixtures/report-page/props/page_v21.mobile.json  read at mobile/__tests__/reportScreen.gateStability.behaviour.test.tsx:35 (a reader of 2 Files paths)
src/tests/fixtures/report-page/props/page_v21.mobile.json  src/tests/fixtures/report-page/props/page_v21.mobile.json  read at mobile/__tests__/reportScreen.mount.behaviour.test.tsx:56 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/page_v21.mobile.json  src/tests/fixtures/report-page/props/page_v21.mobile.json  read at src/tests/mctest/sweep.logic.test.ts:35
src/tests/fixtures/report-page/props/page_v21.mobile.json  src/tests/fixtures/report-page/props/ready.mobile.json  read at mobile/__tests__/reportChecked.behaviour.test.tsx:55 (a reader of 4 Files paths)
src/tests/fixtures/report-page/props/page_v21.mobile.json  src/tests/fixtures/report-page/props/ready.mobile.json  read at src/tests/backlog/check-lane-close.logic.test.ts:2652
src/tests/fixtures/report-page/props/ready.mobile.json  mobile/src/lib/schemas.ts  read at mobile/__tests__/reportPage.behaviour.test.tsx:498 (a reader of 5 Files paths)
src/tests/fixtures/report-page/props/ready.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/props/ready.mobile.json  src/lib/report-projection/project.ts  read at src/tests/report-roof-pair.logic.test.ts:261 (a reader of 4 Files paths)
src/tests/fixtures/report-page/props/ready.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/props/ready.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:25
src/tests/fixtures/report-page/props/ready.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/props/ready.mobile.json  src/tests/fixtures/report-page/props/page_v21.mobile.json  read at mobile/__tests__/reportScreen.gateStability.behaviour.test.tsx:36 (a reader of 2 Files paths)
src/tests/fixtures/report-page/props/ready.mobile.json  src/tests/fixtures/report-page/props/page_v21.mobile.json  read at mobile/__tests__/reportScreen.mount.behaviour.test.tsx:275 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/ready.mobile.json  src/tests/fixtures/report-page/props/page_v21.mobile.json  read at mobile/__tests__/reportScreen.mount.behaviour.test.tsx:352 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/ready.mobile.json  src/tests/fixtures/report-page/props/ready.mobile.json  read at mobile/__tests__/reportChecked.behaviour.test.tsx:52 (a reader of 4 Files paths)
src/tests/fixtures/report-page/props/ready.mobile.json  src/tests/fixtures/report-page/props/ready.mobile.json  read at mobile/__tests__/reportChecked.behaviour.test.tsx:80 (a reader of 4 Files paths)
src/tests/fixtures/report-page/props/ready.mobile.json  src/tests/fixtures/report-page/props/ready.mobile.json  read at src/tests/backlog/check-lane-close.logic.test.ts:2641
src/tests/fixtures/report-page/props/ready.mobile.json  src/tests/fixtures/report-page/props/ready.mobile.json  read at src/tests/backlog/check-lane-close.logic.test.ts:2652
src/tests/fixtures/report-page/renovation.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/renovation.admin.json  src/lib/report-projection/project.ts  read at src/tests/report-roof-pair.logic.test.ts:261 (a reader of 4 Files paths)
src/tests/fixtures/report-page/renovation.admin.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/renovation.admin.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/renovation.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/renovation.mobile.json  src/lib/report-projection/project.ts  read at src/tests/report-roof-pair.logic.test.ts:261 (a reader of 4 Files paths)
src/tests/fixtures/report-page/renovation.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/renovation.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/renovation.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/renovation.pdf.json  src/lib/report-projection/project.ts  read at src/tests/report-roof-pair.logic.test.ts:261 (a reader of 4 Files paths)
src/tests/fixtures/report-page/renovation.pdf.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/renovation.pdf.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/renovation.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/renovation.web.json  src/lib/report-projection/project.ts  read at src/tests/report-roof-pair.logic.test.ts:261 (a reader of 4 Files paths)
src/tests/fixtures/report-page/renovation.web.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/renovation.web.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/v21.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/v21.admin.json  src/lib/report-projection/project.ts  read at src/tests/report-roof-pair.logic.test.ts:261 (a reader of 4 Files paths)
src/tests/fixtures/report-page/v21.admin.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/v21.admin.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:158 (a reader of 11 Files paths)
src/tests/fixtures/report-page/v21.admin.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/v21.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/v21.mobile.json  src/lib/report-projection/project.ts  read at src/tests/report-roof-pair.logic.test.ts:261 (a reader of 4 Files paths)
src/tests/fixtures/report-page/v21.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/v21.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:158 (a reader of 11 Files paths)
src/tests/fixtures/report-page/v21.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/v21.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/v21.pdf.json  src/lib/report-projection/project.ts  read at src/tests/report-roof-pair.logic.test.ts:261 (a reader of 4 Files paths)
src/tests/fixtures/report-page/v21.pdf.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/v21.pdf.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/v21.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/report-page/v21.web.json  src/lib/report-projection/project.ts  read at src/tests/report-roof-pair.logic.test.ts:261 (a reader of 4 Files paths)
src/tests/fixtures/report-page/v21.web.json  src/lib/report-projection/project.ts  read at src/tests/surfaces/report-neighbourhood-source.logic.test.ts:125 (a reader of 7 Files paths)
src/tests/fixtures/report-page/v21.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-projects-part.logic.test.ts:27 (a reader of 2 Files paths)
src/tests/fixtures/report-page/v21.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-shell-fields.logic.test.ts:68 (a reader of 2 Files paths)
src/tests/fixtures/report-page/v21.web.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/v21.web.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/surfaces/admin_advertiser_entry/error.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/error.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/admin_advertiser_entry/error.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/admin_advertiser_entry/error.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/admin_advertiser_entry/error.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/admin_advertiser_entry/error.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/error.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/hit.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/hit.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/admin_advertiser_entry/hit.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/admin_advertiser_entry/hit.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/admin_advertiser_entry/hit.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/admin_advertiser_entry/hit.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/hit.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/loading.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/loading.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/admin_advertiser_entry/loading.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/admin_advertiser_entry/loading.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/admin_advertiser_entry/loading.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/admin_advertiser_entry/loading.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/loading.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/offline.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/offline.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/admin_advertiser_entry/offline.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/admin_advertiser_entry/offline.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/admin_advertiser_entry/offline.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/admin_advertiser_entry/offline.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/offline.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/static.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/static.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/admin_advertiser_entry/static.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/admin_advertiser_entry/static.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/admin_advertiser_entry/static.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/admin_advertiser_entry/static.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/static.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/unauthorized.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/unauthorized.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/admin_advertiser_entry/unauthorized.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/admin_advertiser_entry/unauthorized.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/admin_advertiser_entry/unauthorized.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/admin_advertiser_entry/unauthorized.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/unauthorized.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/error.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/error.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/admin_lot_size_revert/error.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/admin_lot_size_revert/error.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/admin_lot_size_revert/error.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/admin_lot_size_revert/error.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/error.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/hit.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/hit.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/admin_lot_size_revert/hit.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/admin_lot_size_revert/hit.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/admin_lot_size_revert/hit.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/admin_lot_size_revert/hit.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/hit.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/loading.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/loading.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/admin_lot_size_revert/loading.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/admin_lot_size_revert/loading.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/admin_lot_size_revert/loading.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/admin_lot_size_revert/loading.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/loading.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/offline.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/offline.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/admin_lot_size_revert/offline.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/admin_lot_size_revert/offline.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/admin_lot_size_revert/offline.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/admin_lot_size_revert/offline.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/offline.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/static.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/static.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/admin_lot_size_revert/static.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/admin_lot_size_revert/static.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/admin_lot_size_revert/static.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/admin_lot_size_revert/static.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/static.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/unauthorized.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/unauthorized.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/admin_lot_size_revert/unauthorized.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/admin_lot_size_revert/unauthorized.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/admin_lot_size_revert/unauthorized.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/admin_lot_size_revert/unauthorized.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/unauthorized.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/error.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/error.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/admin_media_delete/error.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/admin_media_delete/error.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/admin_media_delete/error.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/admin_media_delete/error.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/error.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/hit.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/hit.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/admin_media_delete/hit.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/admin_media_delete/hit.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/admin_media_delete/hit.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/admin_media_delete/hit.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/hit.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/loading.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/loading.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/admin_media_delete/loading.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/admin_media_delete/loading.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/admin_media_delete/loading.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/admin_media_delete/loading.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/loading.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/static.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/static.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/admin_media_delete/static.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/admin_media_delete/static.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/admin_media_delete/static.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/admin_media_delete/static.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/static.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/error.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/error.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/admin_media_upload/error.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/admin_media_upload/error.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/admin_media_upload/error.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/admin_media_upload/error.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/error.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/hit.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/hit.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/admin_media_upload/hit.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/admin_media_upload/hit.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/admin_media_upload/hit.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/admin_media_upload/hit.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/hit.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/loading.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/loading.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/admin_media_upload/loading.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/admin_media_upload/loading.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/admin_media_upload/loading.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/admin_media_upload/loading.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/loading.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/offline.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/offline.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/admin_media_upload/offline.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/admin_media_upload/offline.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/admin_media_upload/offline.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/admin_media_upload/offline.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/offline.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/static.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/static.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/admin_media_upload/static.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/admin_media_upload/static.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/admin_media_upload/static.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/admin_media_upload/static.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/static.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/unauthorized.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/unauthorized.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/admin_media_upload/unauthorized.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/admin_media_upload/unauthorized.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/admin_media_upload/unauthorized.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/admin_media_upload/unauthorized.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/unauthorized.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/admin_media/degraded.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media/degraded.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/admin_media/degraded.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/admin_media/degraded.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/admin_media/degraded.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/admin_media/degraded.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media/degraded.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/admin_media/empty.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media/empty.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/admin_media/empty.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/admin_media/empty.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/admin_media/empty.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/admin_media/empty.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media/empty.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/admin_media/error.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media/error.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/admin_media/error.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/admin_media/error.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/admin_media/error.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/admin_media/error.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media/error.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/admin_media/hit.web.json  docs/specs/02-web-admin/135_mcfrontend_decisions_register.md  read at src/tests/mcbylaws-frontend.logic.test.ts:462
src/tests/fixtures/surfaces/admin_media/hit.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media/hit.web.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/contract-binding.logic.test.ts:64 (a reader of 7 Files paths)
src/tests/fixtures/surfaces/admin_media/hit.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/admin_media/hit.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/admin_media/hit.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/admin_media/hit.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/admin_media/hit.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media/hit.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:158 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/admin_media/hit.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/admin_media/offline.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media/offline.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/admin_media/offline.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/admin_media/offline.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/admin_media/offline.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/admin_media/offline.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media/offline.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/admin_media/partial.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media/partial.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/admin_media/partial.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/admin_media/partial.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/admin_media/partial.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/admin_media/partial.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media/partial.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/admin_media/unauthorized.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_media/unauthorized.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/admin_media/unauthorized.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/admin_media/unauthorized.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/admin_media/unauthorized.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/admin_media/unauthorized.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media/unauthorized.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/admin_offers/empty.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_offers/empty.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/admin_offers/empty.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/admin_offers/empty.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/admin_offers/empty.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/admin_offers/empty.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_offers/empty.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/admin_offers/error.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_offers/error.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/admin_offers/error.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/admin_offers/error.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/admin_offers/error.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/admin_offers/error.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_offers/error.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/admin_offers/hit.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_offers/hit.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/admin_offers/hit.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/admin_offers/hit.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/admin_offers/hit.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/admin_offers/hit.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_offers/hit.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/admin_offers/offline.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_offers/offline.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/admin_offers/offline.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/admin_offers/offline.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/admin_offers/offline.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/admin_offers/offline.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_offers/offline.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/admin_offers/unauthorized.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_offers/unauthorized.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/admin_offers/unauthorized.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/admin_offers/unauthorized.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/admin_offers/unauthorized.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/admin_offers/unauthorized.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_offers/unauthorized.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/admin_placements/error.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_placements/error.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/admin_placements/error.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/admin_placements/error.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/admin_placements/error.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/admin_placements/error.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_placements/error.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/admin_placements/hit.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_placements/hit.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/admin_placements/hit.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/admin_placements/hit.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/admin_placements/hit.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/admin_placements/hit.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_placements/hit.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/admin_placements/loading.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_placements/loading.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/admin_placements/loading.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/admin_placements/loading.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/admin_placements/loading.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/admin_placements/loading.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_placements/loading.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/admin_placements/offline.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_placements/offline.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/admin_placements/offline.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/admin_placements/offline.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/admin_placements/offline.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/admin_placements/offline.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_placements/offline.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/admin_placements/static.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_placements/static.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/admin_placements/static.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/admin_placements/static.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/admin_placements/static.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/admin_placements/static.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_placements/static.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/admin_placements/unauthorized.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/admin_placements/unauthorized.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/admin_placements/unauthorized.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/admin_placements/unauthorized.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/admin_placements/unauthorized.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/admin_placements/unauthorized.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_placements/unauthorized.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/degraded.mobile.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/degraded.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_account/degraded.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_account/degraded.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_account/degraded.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_account/degraded.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/degraded.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/degraded.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:593 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/empty.mobile.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/empty.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_account/empty.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_account/empty.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_account/empty.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_account/empty.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/empty.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/error.mobile.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/error.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_account/error.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_account/error.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_account/error.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_account/error.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/error.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/hit.mobile.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/hit.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_account/hit.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_account/hit.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_account/hit.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_account/hit.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/hit.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/loading.mobile.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/loading.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_account/loading.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_account/loading.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_account/loading.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_account/loading.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/loading.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/plan_only.mobile.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/plan_only.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_account/plan_only.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_account/plan_only.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_account/plan_only.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_account/plan_only.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/plan_only.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/static.mobile.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/static.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_account/static.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_account/static.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_account/static.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_account/static.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/static.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/error.mobile.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/error.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/error.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/error.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/error.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/error.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/error.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/intersection.mobile.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/intersection.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/intersection.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/intersection.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/intersection.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/intersection.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/intersection.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/loading.mobile.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/loading.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/loading.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/loading.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/loading.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/loading.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/loading.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_2.mobile.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_2.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_2.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_2.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_2.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_2.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_2.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_3plus.mobile.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_3plus.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_3plus.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_3plus.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_3plus.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_3plus.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_3plus.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/rate_limited.mobile.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/rate_limited.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/rate_limited.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/rate_limited.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/rate_limited.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/rate_limited.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/rate_limited.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/redirect.mobile.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/redirect.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/redirect.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/redirect.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/redirect.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/redirect.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/redirect.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/schema_drift.mobile.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/schema_drift.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/schema_drift.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/schema_drift.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/schema_drift.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/schema_drift.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/schema_drift.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/too_many_lots.mobile.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/too_many_lots.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/too_many_lots.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/too_many_lots.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/too_many_lots.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/too_many_lots.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/too_many_lots.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unauthorized.mobile.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unauthorized.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unauthorized.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unauthorized.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unauthorized.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unauthorized.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unauthorized.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unlinked.mobile.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unlinked.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unlinked.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unlinked.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unlinked.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unlinked.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unlinked.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/empty.mobile.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/empty.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_opening/empty.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_opening/empty.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_opening/empty.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_opening/empty.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/empty.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/error.mobile.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/error.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_opening/error.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_opening/error.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_opening/error.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_opening/error.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/error.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/loading.mobile.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/loading.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_opening/loading.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_opening/loading.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_opening/loading.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_opening/loading.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/loading.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/miss.mobile.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/miss.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_opening/miss.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_opening/miss.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_opening/miss.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_opening/miss.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/miss.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/offline.mobile.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/offline.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_opening/offline.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_opening/offline.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_opening/offline.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_opening/offline.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/offline.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/unauthorized.mobile.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/unauthorized.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_opening/unauthorized.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_opening/unauthorized.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_opening/unauthorized.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_opening/unauthorized.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/unauthorized.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.mobile.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.mobile.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/empty.mobile.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/empty.mobile.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/empty.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_search/empty.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_search/empty.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_search/empty.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_search/empty.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/empty.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/empty.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/empty.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/empty.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_search/empty.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_search/empty.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_search/empty.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_search/empty.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/empty.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/error.mobile.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/error.mobile.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/error.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_search/error.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_search/error.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_search/error.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_search/error.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/error.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/error.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/error.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/error.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_search/error.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_search/error.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_search/error.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_search/error.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/error.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/loading.mobile.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/loading.mobile.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/loading.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_search/loading.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_search/loading.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_search/loading.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_search/loading.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/loading.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/loading.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/loading.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/loading.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_search/loading.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_search/loading.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_search/loading.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_search/loading.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/loading.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/miss.mobile.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/miss.mobile.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/miss.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_search/miss.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_search/miss.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_search/miss.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_search/miss.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/miss.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/miss.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/miss.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/miss.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_search/miss.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_search/miss.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_search/miss.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_search/miss.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/miss.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.mobile.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.mobile.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.mobile.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.mobile.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.mobile.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.mobile.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.mobile.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.mobile.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/static.mobile.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/static.mobile.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/static.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_search/static.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_search/static.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_search/static.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_search/static.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/static.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/static.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/static.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/static.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_search/static.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_search/static.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_search/static.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_search/static.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/static.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.mobile.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.mobile.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.mobile.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.mobile.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/answered.mobile.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/answered.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_semi_question/answered.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_semi_question/answered.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_semi_question/answered.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_semi_question/answered.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/answered.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/ask.mobile.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/ask.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_semi_question/ask.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_semi_question/ask.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_semi_question/ask.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_semi_question/ask.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/ask.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/error.mobile.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/error.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_semi_question/error.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_semi_question/error.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_semi_question/error.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_semi_question/error.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/error.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/loading.mobile.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/loading.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_semi_question/loading.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_semi_question/loading.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_semi_question/loading.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_semi_question/loading.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/loading.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/rate_limited.mobile.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/rate_limited.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_semi_question/rate_limited.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_semi_question/rate_limited.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_semi_question/rate_limited.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_semi_question/rate_limited.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/rate_limited.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/redirect.mobile.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/redirect.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_semi_question/redirect.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_semi_question/redirect.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_semi_question/redirect.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_semi_question/redirect.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/redirect.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/schema_drift.mobile.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/schema_drift.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_semi_question/schema_drift.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_semi_question/schema_drift.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_semi_question/schema_drift.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_semi_question/schema_drift.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/schema_drift.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/unauthorized.mobile.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/unauthorized.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_semi_question/unauthorized.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_semi_question/unauthorized.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_semi_question/unauthorized.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_semi_question/unauthorized.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/unauthorized.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/error.mobile.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/error.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_wall/error.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_wall/error.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_wall/error.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_wall/error.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/error.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/error.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:595 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/rate_limited.mobile.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/rate_limited.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_wall/rate_limited.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_wall/rate_limited.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_wall/rate_limited.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_wall/rate_limited.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/rate_limited.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/unauthorized.mobile.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/unauthorized.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_wall/unauthorized.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_wall/unauthorized.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_wall/unauthorized.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_wall/unauthorized.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/unauthorized.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/edge_rows.mobile.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/edge_rows.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_tracked_lots/edge_rows.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_tracked_lots/edge_rows.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_tracked_lots/edge_rows.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_tracked_lots/edge_rows.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/edge_rows.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/empty.mobile.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/empty.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_tracked_lots/empty.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_tracked_lots/empty.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_tracked_lots/empty.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_tracked_lots/empty.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/empty.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/error.mobile.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/error.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_tracked_lots/error.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_tracked_lots/error.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_tracked_lots/error.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_tracked_lots/error.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/error.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/loading.mobile.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/loading.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_tracked_lots/loading.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_tracked_lots/loading.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_tracked_lots/loading.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_tracked_lots/loading.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/loading.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/lots.mobile.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/lots.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_tracked_lots/lots.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_tracked_lots/lots.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_tracked_lots/lots.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_tracked_lots/lots.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/lots.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/manage.mobile.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/manage.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_tracked_lots/manage.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_tracked_lots/manage.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_tracked_lots/manage.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_tracked_lots/manage.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/manage.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/offline.mobile.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/offline.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_tracked_lots/offline.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_tracked_lots/offline.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_tracked_lots/offline.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_tracked_lots/offline.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/offline.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/remove_failed.mobile.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/remove_failed.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_tracked_lots/remove_failed.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_tracked_lots/remove_failed.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_tracked_lots/remove_failed.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_tracked_lots/remove_failed.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/remove_failed.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/error.mobile.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/error.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report_house_details_entry/error.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report_house_details_entry/error.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report_house_details_entry/error.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report_house_details_entry/error.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/error.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/error.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/error.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report_house_details_entry/error.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report_house_details_entry/error.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report_house_details_entry/error.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report_house_details_entry/error.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/error.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/hit.mobile.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/hit.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report_house_details_entry/hit.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report_house_details_entry/hit.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report_house_details_entry/hit.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report_house_details_entry/hit.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/hit.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/hit.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/hit.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report_house_details_entry/hit.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report_house_details_entry/hit.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report_house_details_entry/hit.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report_house_details_entry/hit.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/hit.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/loading.mobile.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/loading.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report_house_details_entry/loading.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report_house_details_entry/loading.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report_house_details_entry/loading.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report_house_details_entry/loading.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/loading.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/loading.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/loading.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report_house_details_entry/loading.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report_house_details_entry/loading.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report_house_details_entry/loading.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report_house_details_entry/loading.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/loading.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/offline.mobile.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/offline.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report_house_details_entry/offline.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report_house_details_entry/offline.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report_house_details_entry/offline.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report_house_details_entry/offline.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/offline.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/offline.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/offline.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report_house_details_entry/offline.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report_house_details_entry/offline.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report_house_details_entry/offline.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report_house_details_entry/offline.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/offline.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/static.mobile.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/static.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report_house_details_entry/static.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report_house_details_entry/static.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report_house_details_entry/static.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report_house_details_entry/static.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/static.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/static.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/static.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report_house_details_entry/static.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report_house_details_entry/static.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report_house_details_entry/static.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report_house_details_entry/static.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/static.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/unauthorized.mobile.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/unauthorized.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report_house_details_entry/unauthorized.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report_house_details_entry/unauthorized.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report_house_details_entry/unauthorized.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report_house_details_entry/unauthorized.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/unauthorized.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/unauthorized.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/unauthorized.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report_house_details_entry/unauthorized.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report_house_details_entry/unauthorized.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report_house_details_entry/unauthorized.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report_house_details_entry/unauthorized.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/unauthorized.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/error.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/error.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report_lot_size_entry_area/error.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report_lot_size_entry_area/error.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report_lot_size_entry_area/error.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report_lot_size_entry_area/error.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/error.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/hit.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/hit.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report_lot_size_entry_area/hit.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report_lot_size_entry_area/hit.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report_lot_size_entry_area/hit.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report_lot_size_entry_area/hit.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/hit.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/loading.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/loading.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report_lot_size_entry_area/loading.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report_lot_size_entry_area/loading.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report_lot_size_entry_area/loading.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report_lot_size_entry_area/loading.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/loading.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/offline.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/offline.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report_lot_size_entry_area/offline.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report_lot_size_entry_area/offline.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report_lot_size_entry_area/offline.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report_lot_size_entry_area/offline.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/offline.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/static.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/static.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report_lot_size_entry_area/static.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report_lot_size_entry_area/static.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report_lot_size_entry_area/static.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report_lot_size_entry_area/static.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/static.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/unauthorized.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/unauthorized.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report_lot_size_entry_area/unauthorized.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report_lot_size_entry_area/unauthorized.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report_lot_size_entry_area/unauthorized.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report_lot_size_entry_area/unauthorized.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/unauthorized.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/error.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/error.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report_lot_size_entry/error.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report_lot_size_entry/error.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report_lot_size_entry/error.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report_lot_size_entry/error.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/error.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/hit.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/hit.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report_lot_size_entry/hit.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report_lot_size_entry/hit.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report_lot_size_entry/hit.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report_lot_size_entry/hit.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/hit.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/loading.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/loading.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report_lot_size_entry/loading.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report_lot_size_entry/loading.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report_lot_size_entry/loading.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report_lot_size_entry/loading.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/loading.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/offline.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/offline.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report_lot_size_entry/offline.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report_lot_size_entry/offline.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report_lot_size_entry/offline.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report_lot_size_entry/offline.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/offline.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/static.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/static.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report_lot_size_entry/static.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report_lot_size_entry/static.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report_lot_size_entry/static.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report_lot_size_entry/static.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/static.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/unauthorized.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/unauthorized.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report_lot_size_entry/unauthorized.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report_lot_size_entry/unauthorized.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report_lot_size_entry/unauthorized.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report_lot_size_entry/unauthorized.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/unauthorized.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 80 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/parity.golden.test.ts:32
src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-checked.logic.test.ts:36 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-render.logic.test.ts:18
src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-view.ui.test.tsx:19
src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 80 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/parity.golden.test.ts:32
src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-checked.logic.test.ts:36 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-render.logic.test.ts:18
src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-view.ui.test.tsx:19
src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 80 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/parity.golden.test.ts:32
src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-checked.logic.test.ts:36 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-render.logic.test.ts:18
src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-view.ui.test.tsx:19
src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.web.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/ad_slot_absent.web.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 80 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/ad_slot_absent.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/ad_slot_absent.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/ad_slot_absent.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/ad_slot_absent.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/ad_slot_absent.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/ad_slot_absent.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/ad_slot_absent.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/parity.golden.test.ts:32
src/tests/fixtures/surfaces/report/ad_slot_absent.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-checked.logic.test.ts:36 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-render.logic.test.ts:18
src/tests/fixtures/surfaces/report/ad_slot_absent.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-view.ui.test.tsx:19
src/tests/fixtures/surfaces/report/ad_slot_absent.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.admin.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.admin.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/ad_slot_present.admin.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 80 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/ad_slot_present.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/ad_slot_present.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.admin.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/ad_slot_present.admin.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/ad_slot_present.admin.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/ad_slot_present.admin.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/ad_slot_present.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/ad_slot_present.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/parity.golden.test.ts:32
src/tests/fixtures/surfaces/report/ad_slot_present.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-checked.logic.test.ts:36 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-render.logic.test.ts:18
src/tests/fixtures/surfaces/report/ad_slot_present.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-view.ui.test.tsx:19
src/tests/fixtures/surfaces/report/ad_slot_present.admin.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 80 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/parity.golden.test.ts:32
src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-checked.logic.test.ts:36 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-render.logic.test.ts:18
src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-view.ui.test.tsx:19
src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 80 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/parity.golden.test.ts:32
src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-checked.logic.test.ts:36 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-render.logic.test.ts:18
src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-view.ui.test.tsx:19
src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.web.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/ad_slot_present.web.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 80 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/ad_slot_present.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/ad_slot_present.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/ad_slot_present.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/ad_slot_present.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/ad_slot_present.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/ad_slot_present.web.json  src/lib/surfaces/report/core.ts  read at src/tests/placements-preview.logic.test.ts:55 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/ad_slot_present.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/parity.golden.test.ts:32
src/tests/fixtures/surfaces/report/ad_slot_present.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-checked.logic.test.ts:36 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-render.logic.test.ts:18
src/tests/fixtures/surfaces/report/ad_slot_present.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-view.ui.test.tsx:19
src/tests/fixtures/surfaces/report/ad_slot_present.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report/at_least.admin.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/at_least.admin.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/at_least.admin.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 80 Files paths)
src/tests/fixtures/surfaces/report/at_least.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/at_least.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/at_least.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/at_least.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/at_least.admin.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/at_least.admin.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/at_least.admin.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/at_least.admin.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/at_least.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/at_least.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/at_least.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/at_least.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/parity.golden.test.ts:32
src/tests/fixtures/surfaces/report/at_least.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-checked.logic.test.ts:36 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/at_least.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-render.logic.test.ts:18
src/tests/fixtures/surfaces/report/at_least.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-view.ui.test.tsx:19
src/tests/fixtures/surfaces/report/at_least.admin.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report/at_least.mobile.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/at_least.mobile.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/at_least.mobile.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 80 Files paths)
src/tests/fixtures/surfaces/report/at_least.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/at_least.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/at_least.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/at_least.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/at_least.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/at_least.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/at_least.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/at_least.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/at_least.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/at_least.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/at_least.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/at_least.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/parity.golden.test.ts:32
src/tests/fixtures/surfaces/report/at_least.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-checked.logic.test.ts:36 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/at_least.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-render.logic.test.ts:18
src/tests/fixtures/surfaces/report/at_least.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-view.ui.test.tsx:19
src/tests/fixtures/surfaces/report/at_least.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report/at_least.pdf.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/at_least.pdf.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/at_least.pdf.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 80 Files paths)
src/tests/fixtures/surfaces/report/at_least.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/at_least.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/at_least.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/at_least.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/at_least.pdf.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/at_least.pdf.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/at_least.pdf.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/at_least.pdf.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/at_least.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/at_least.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/at_least.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/at_least.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/parity.golden.test.ts:32
src/tests/fixtures/surfaces/report/at_least.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-checked.logic.test.ts:36 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/at_least.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-render.logic.test.ts:18
src/tests/fixtures/surfaces/report/at_least.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-view.ui.test.tsx:19
src/tests/fixtures/surfaces/report/at_least.pdf.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report/at_least.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/at_least.web.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/at_least.web.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 80 Files paths)
src/tests/fixtures/surfaces/report/at_least.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/at_least.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/at_least.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/at_least.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/at_least.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/at_least.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/at_least.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/at_least.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/at_least.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/at_least.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/at_least.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/at_least.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/parity.golden.test.ts:32
src/tests/fixtures/surfaces/report/at_least.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-checked.logic.test.ts:36 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/at_least.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-render.logic.test.ts:18
src/tests/fixtures/surfaces/report/at_least.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-view.ui.test.tsx:19
src/tests/fixtures/surfaces/report/at_least.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report/error.admin.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/error.admin.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/error.admin.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 80 Files paths)
src/tests/fixtures/surfaces/report/error.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/error.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/error.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/error.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/error.admin.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/error.admin.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/error.admin.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/error.admin.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/error.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/error.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/error.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/error.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/parity.golden.test.ts:32
src/tests/fixtures/surfaces/report/error.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-checked.logic.test.ts:36 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/error.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-render.logic.test.ts:18
src/tests/fixtures/surfaces/report/error.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-view.ui.test.tsx:19
src/tests/fixtures/surfaces/report/error.admin.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report/error.mobile.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/error.mobile.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/error.mobile.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 80 Files paths)
src/tests/fixtures/surfaces/report/error.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/error.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/error.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/error.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/error.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/error.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/error.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/error.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/error.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/error.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/error.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/error.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/parity.golden.test.ts:32
src/tests/fixtures/surfaces/report/error.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-checked.logic.test.ts:36 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/error.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-render.logic.test.ts:18
src/tests/fixtures/surfaces/report/error.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-view.ui.test.tsx:19
src/tests/fixtures/surfaces/report/error.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report/error.pdf.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/error.pdf.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/error.pdf.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 80 Files paths)
src/tests/fixtures/surfaces/report/error.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/error.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/error.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/error.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/error.pdf.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/error.pdf.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/error.pdf.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/error.pdf.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/error.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/error.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/error.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/error.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/parity.golden.test.ts:32
src/tests/fixtures/surfaces/report/error.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-checked.logic.test.ts:36 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/error.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-render.logic.test.ts:18
src/tests/fixtures/surfaces/report/error.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-view.ui.test.tsx:19
src/tests/fixtures/surfaces/report/error.pdf.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report/error.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/error.web.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/error.web.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 80 Files paths)
src/tests/fixtures/surfaces/report/error.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/error.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/error.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/error.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/error.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/error.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/error.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/error.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/error.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/error.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/error.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/error.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/parity.golden.test.ts:32
src/tests/fixtures/surfaces/report/error.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-checked.logic.test.ts:36 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/error.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-render.logic.test.ts:18
src/tests/fixtures/surfaces/report/error.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-view.ui.test.tsx:19
src/tests/fixtures/surfaces/report/error.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report/images_empty.admin.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_empty.admin.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/images_empty.admin.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 80 Files paths)
src/tests/fixtures/surfaces/report/images_empty.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/images_empty.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/images_empty.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_empty.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_empty.admin.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/images_empty.admin.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/images_empty.admin.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/images_empty.admin.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/images_empty.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/images_empty.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_empty.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_empty.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/parity.golden.test.ts:32
src/tests/fixtures/surfaces/report/images_empty.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-checked.logic.test.ts:36 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_empty.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-render.logic.test.ts:18
src/tests/fixtures/surfaces/report/images_empty.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-view.ui.test.tsx:19
src/tests/fixtures/surfaces/report/images_empty.admin.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report/images_empty.mobile.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_empty.mobile.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/images_empty.mobile.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 80 Files paths)
src/tests/fixtures/surfaces/report/images_empty.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/images_empty.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/images_empty.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_empty.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_empty.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/images_empty.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/images_empty.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/images_empty.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/images_empty.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/images_empty.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_empty.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_empty.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/parity.golden.test.ts:32
src/tests/fixtures/surfaces/report/images_empty.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-checked.logic.test.ts:36 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_empty.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-render.logic.test.ts:18
src/tests/fixtures/surfaces/report/images_empty.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-view.ui.test.tsx:19
src/tests/fixtures/surfaces/report/images_empty.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report/images_empty.pdf.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_empty.pdf.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/images_empty.pdf.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 80 Files paths)
src/tests/fixtures/surfaces/report/images_empty.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/images_empty.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/images_empty.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_empty.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_empty.pdf.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/images_empty.pdf.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/images_empty.pdf.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/images_empty.pdf.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/images_empty.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/images_empty.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_empty.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_empty.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/parity.golden.test.ts:32
src/tests/fixtures/surfaces/report/images_empty.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-checked.logic.test.ts:36 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_empty.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-render.logic.test.ts:18
src/tests/fixtures/surfaces/report/images_empty.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-view.ui.test.tsx:19
src/tests/fixtures/surfaces/report/images_empty.pdf.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report/images_empty.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_empty.web.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/images_empty.web.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 80 Files paths)
src/tests/fixtures/surfaces/report/images_empty.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/images_empty.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/images_empty.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_empty.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_empty.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/images_empty.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/images_empty.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/images_empty.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/images_empty.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/images_empty.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_empty.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_empty.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/parity.golden.test.ts:32
src/tests/fixtures/surfaces/report/images_empty.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-checked.logic.test.ts:36 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_empty.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-render.logic.test.ts:18
src/tests/fixtures/surfaces/report/images_empty.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-view.ui.test.tsx:19
src/tests/fixtures/surfaces/report/images_empty.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report/images_present.admin.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_present.admin.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/images_present.admin.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 80 Files paths)
src/tests/fixtures/surfaces/report/images_present.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/images_present.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/images_present.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_present.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_present.admin.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/images_present.admin.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/images_present.admin.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/images_present.admin.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/images_present.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/images_present.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_present.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_present.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/parity.golden.test.ts:32
src/tests/fixtures/surfaces/report/images_present.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-checked.logic.test.ts:36 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_present.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-render.logic.test.ts:18
src/tests/fixtures/surfaces/report/images_present.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-view.ui.test.tsx:19
src/tests/fixtures/surfaces/report/images_present.admin.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report/images_present.mobile.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_present.mobile.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/images_present.mobile.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 80 Files paths)
src/tests/fixtures/surfaces/report/images_present.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/images_present.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/images_present.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_present.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_present.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/images_present.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/images_present.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/images_present.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/images_present.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/images_present.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_present.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_present.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/parity.golden.test.ts:32
src/tests/fixtures/surfaces/report/images_present.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-checked.logic.test.ts:36 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_present.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-render.logic.test.ts:18
src/tests/fixtures/surfaces/report/images_present.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-view.ui.test.tsx:19
src/tests/fixtures/surfaces/report/images_present.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report/images_present.pdf.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_present.pdf.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/images_present.pdf.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 80 Files paths)
src/tests/fixtures/surfaces/report/images_present.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/images_present.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/images_present.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_present.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_present.pdf.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/images_present.pdf.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/images_present.pdf.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/images_present.pdf.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/images_present.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/images_present.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_present.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_present.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/parity.golden.test.ts:32
src/tests/fixtures/surfaces/report/images_present.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-checked.logic.test.ts:36 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_present.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-render.logic.test.ts:18
src/tests/fixtures/surfaces/report/images_present.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-view.ui.test.tsx:19
src/tests/fixtures/surfaces/report/images_present.pdf.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report/images_present.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_present.web.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/images_present.web.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 80 Files paths)
src/tests/fixtures/surfaces/report/images_present.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/images_present.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/images_present.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_present.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_present.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/images_present.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/images_present.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/images_present.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/images_present.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/images_present.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_present.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_present.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/parity.golden.test.ts:32
src/tests/fixtures/surfaces/report/images_present.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-checked.logic.test.ts:36 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_present.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-render.logic.test.ts:18
src/tests/fixtures/surfaces/report/images_present.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-view.ui.test.tsx:19
src/tests/fixtures/surfaces/report/images_present.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 80 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/parity.golden.test.ts:32
src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-checked.logic.test.ts:36 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-render.logic.test.ts:18
src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-view.ui.test.tsx:19
src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 80 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/parity.golden.test.ts:32
src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-checked.logic.test.ts:36 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-render.logic.test.ts:18
src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-view.ui.test.tsx:19
src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 80 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/parity.golden.test.ts:32
src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-checked.logic.test.ts:36 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-render.logic.test.ts:18
src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-view.ui.test.tsx:19
src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.web.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/loading_checked_gated.web.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 80 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/loading_checked_gated.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/loading_checked_gated.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/loading_checked_gated.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/loading_checked_gated.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/loading_checked_gated.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/loading_checked_gated.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/loading_checked_gated.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/parity.golden.test.ts:32
src/tests/fixtures/surfaces/report/loading_checked_gated.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-checked.logic.test.ts:36 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-render.logic.test.ts:18
src/tests/fixtures/surfaces/report/loading_checked_gated.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-view.ui.test.tsx:19
src/tests/fixtures/surfaces/report/loading_checked_gated.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.admin.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.admin.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/loading_checked.admin.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 80 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/loading_checked.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/loading_checked.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.admin.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/loading_checked.admin.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/loading_checked.admin.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/loading_checked.admin.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/loading_checked.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/loading_checked.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/parity.golden.test.ts:32
src/tests/fixtures/surfaces/report/loading_checked.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-checked.logic.test.ts:36 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-render.logic.test.ts:18
src/tests/fixtures/surfaces/report/loading_checked.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-view.ui.test.tsx:19
src/tests/fixtures/surfaces/report/loading_checked.admin.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.mobile.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.mobile.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/loading_checked.mobile.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 80 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/loading_checked.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/loading_checked.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/parcel-lookup-gate.infra.test.ts:523
src/tests/fixtures/surfaces/report/loading_checked.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/loading_checked.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/loading_checked.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/loading_checked.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/loading_checked.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/loading_checked.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/parity.golden.test.ts:32
src/tests/fixtures/surfaces/report/loading_checked.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-checked.logic.test.ts:36 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-render.logic.test.ts:18
src/tests/fixtures/surfaces/report/loading_checked.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-view.ui.test.tsx:19
src/tests/fixtures/surfaces/report/loading_checked.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.pdf.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.pdf.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/loading_checked.pdf.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 80 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/loading_checked.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/loading_checked.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.pdf.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/loading_checked.pdf.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/loading_checked.pdf.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/loading_checked.pdf.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/loading_checked.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/loading_checked.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/parity.golden.test.ts:32
src/tests/fixtures/surfaces/report/loading_checked.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-checked.logic.test.ts:36 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-render.logic.test.ts:18
src/tests/fixtures/surfaces/report/loading_checked.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-view.ui.test.tsx:19
src/tests/fixtures/surfaces/report/loading_checked.pdf.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.web.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/loading_checked.web.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 80 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/loading_checked.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/loading_checked.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/loading_checked.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/loading_checked.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/loading_checked.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/loading_checked.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/loading_checked.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/parity.golden.test.ts:32
src/tests/fixtures/surfaces/report/loading_checked.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-checked.logic.test.ts:36 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-render.logic.test.ts:18
src/tests/fixtures/surfaces/report/loading_checked.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-view.ui.test.tsx:19
src/tests/fixtures/surfaces/report/loading_checked.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report/loading.admin.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading.admin.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/loading.admin.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 80 Files paths)
src/tests/fixtures/surfaces/report/loading.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/loading.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/loading.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading.admin.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/loading.admin.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/loading.admin.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/loading.admin.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/loading.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/loading.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/parity.golden.test.ts:32
src/tests/fixtures/surfaces/report/loading.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-checked.logic.test.ts:36 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-render.logic.test.ts:18
src/tests/fixtures/surfaces/report/loading.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-view.ui.test.tsx:19
src/tests/fixtures/surfaces/report/loading.admin.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report/loading.mobile.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading.mobile.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/loading.mobile.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 80 Files paths)
src/tests/fixtures/surfaces/report/loading.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/loading.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/loading.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/loading.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/loading.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/loading.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/loading.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/loading.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/parity.golden.test.ts:32
src/tests/fixtures/surfaces/report/loading.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-checked.logic.test.ts:36 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-render.logic.test.ts:18
src/tests/fixtures/surfaces/report/loading.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-view.ui.test.tsx:19
src/tests/fixtures/surfaces/report/loading.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report/loading.pdf.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading.pdf.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/loading.pdf.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 80 Files paths)
src/tests/fixtures/surfaces/report/loading.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/loading.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/loading.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading.pdf.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/loading.pdf.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/loading.pdf.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/loading.pdf.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/loading.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/loading.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/parity.golden.test.ts:32
src/tests/fixtures/surfaces/report/loading.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-checked.logic.test.ts:36 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-render.logic.test.ts:18
src/tests/fixtures/surfaces/report/loading.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-view.ui.test.tsx:19
src/tests/fixtures/surfaces/report/loading.pdf.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report/loading.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading.web.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/loading.web.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 80 Files paths)
src/tests/fixtures/surfaces/report/loading.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/loading.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/loading.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/loading.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/loading.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/loading.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/loading.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/loading.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/parity.golden.test.ts:32
src/tests/fixtures/surfaces/report/loading.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-checked.logic.test.ts:36 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-render.logic.test.ts:18
src/tests/fixtures/surfaces/report/loading.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-view.ui.test.tsx:19
src/tests/fixtures/surfaces/report/loading.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report/miss.admin.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/miss.admin.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/miss.admin.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 80 Files paths)
src/tests/fixtures/surfaces/report/miss.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/miss.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/miss.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/miss.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/miss.admin.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/miss.admin.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/miss.admin.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/miss.admin.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/miss.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/miss.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/miss.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/miss.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/parity.golden.test.ts:32
src/tests/fixtures/surfaces/report/miss.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-checked.logic.test.ts:36 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/miss.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-render.logic.test.ts:18
src/tests/fixtures/surfaces/report/miss.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-view.ui.test.tsx:19
src/tests/fixtures/surfaces/report/miss.admin.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report/miss.mobile.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/miss.mobile.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/miss.mobile.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 80 Files paths)
src/tests/fixtures/surfaces/report/miss.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/miss.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/miss.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/miss.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/miss.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/miss.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/miss.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/miss.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/miss.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/miss.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/miss.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/miss.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/parity.golden.test.ts:32
src/tests/fixtures/surfaces/report/miss.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-checked.logic.test.ts:36 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/miss.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-render.logic.test.ts:18
src/tests/fixtures/surfaces/report/miss.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-view.ui.test.tsx:19
src/tests/fixtures/surfaces/report/miss.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report/miss.pdf.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/miss.pdf.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/miss.pdf.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 80 Files paths)
src/tests/fixtures/surfaces/report/miss.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/miss.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/miss.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/miss.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/miss.pdf.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/miss.pdf.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/miss.pdf.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/miss.pdf.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/miss.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/miss.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/miss.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/miss.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/parity.golden.test.ts:32
src/tests/fixtures/surfaces/report/miss.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-checked.logic.test.ts:36 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/miss.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-render.logic.test.ts:18
src/tests/fixtures/surfaces/report/miss.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-view.ui.test.tsx:19
src/tests/fixtures/surfaces/report/miss.pdf.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report/miss.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/miss.web.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/miss.web.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 80 Files paths)
src/tests/fixtures/surfaces/report/miss.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/miss.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/miss.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/miss.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/miss.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/miss.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/miss.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/miss.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/miss.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/miss.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/miss.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/miss.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/parity.golden.test.ts:32
src/tests/fixtures/surfaces/report/miss.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-checked.logic.test.ts:36 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/miss.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-render.logic.test.ts:18
src/tests/fixtures/surfaces/report/miss.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-view.ui.test.tsx:19
src/tests/fixtures/surfaces/report/miss.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.admin.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.admin.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/not_buildable.admin.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 80 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/not_buildable.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/not_buildable.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.admin.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/not_buildable.admin.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/not_buildable.admin.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/not_buildable.admin.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/not_buildable.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/not_buildable.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/parity.golden.test.ts:32
src/tests/fixtures/surfaces/report/not_buildable.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-checked.logic.test.ts:36 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-render.logic.test.ts:18
src/tests/fixtures/surfaces/report/not_buildable.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-view.ui.test.tsx:19
src/tests/fixtures/surfaces/report/not_buildable.admin.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.mobile.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.mobile.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/not_buildable.mobile.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 80 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/not_buildable.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/not_buildable.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/not_buildable.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/not_buildable.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/not_buildable.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/not_buildable.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/not_buildable.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/parity.golden.test.ts:32
src/tests/fixtures/surfaces/report/not_buildable.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-checked.logic.test.ts:36 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-render.logic.test.ts:18
src/tests/fixtures/surfaces/report/not_buildable.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-view.ui.test.tsx:19
src/tests/fixtures/surfaces/report/not_buildable.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.pdf.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.pdf.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/not_buildable.pdf.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 80 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/not_buildable.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/not_buildable.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.pdf.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/not_buildable.pdf.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/not_buildable.pdf.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/not_buildable.pdf.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/not_buildable.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/not_buildable.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/parity.golden.test.ts:32
src/tests/fixtures/surfaces/report/not_buildable.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-checked.logic.test.ts:36 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-render.logic.test.ts:18
src/tests/fixtures/surfaces/report/not_buildable.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-view.ui.test.tsx:19
src/tests/fixtures/surfaces/report/not_buildable.pdf.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.web.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/not_buildable.web.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 80 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/not_buildable.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/not_buildable.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/not_buildable.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/not_buildable.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/not_buildable.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/not_buildable.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/not_buildable.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/parity.golden.test.ts:32
src/tests/fixtures/surfaces/report/not_buildable.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-checked.logic.test.ts:36 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-render.logic.test.ts:18
src/tests/fixtures/surfaces/report/not_buildable.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-view.ui.test.tsx:19
src/tests/fixtures/surfaces/report/not_buildable.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.admin.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.admin.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/not_evaluated.admin.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 80 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/not_evaluated.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/not_evaluated.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.admin.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/not_evaluated.admin.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/not_evaluated.admin.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/not_evaluated.admin.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/not_evaluated.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/not_evaluated.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/parity.golden.test.ts:32
src/tests/fixtures/surfaces/report/not_evaluated.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-checked.logic.test.ts:36 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-render.logic.test.ts:18
src/tests/fixtures/surfaces/report/not_evaluated.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-view.ui.test.tsx:19
src/tests/fixtures/surfaces/report/not_evaluated.admin.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.mobile.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.mobile.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/not_evaluated.mobile.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 80 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/not_evaluated.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/not_evaluated.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/not_evaluated.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/not_evaluated.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/not_evaluated.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/not_evaluated.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/not_evaluated.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/parity.golden.test.ts:32
src/tests/fixtures/surfaces/report/not_evaluated.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-checked.logic.test.ts:36 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-render.logic.test.ts:18
src/tests/fixtures/surfaces/report/not_evaluated.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-view.ui.test.tsx:19
src/tests/fixtures/surfaces/report/not_evaluated.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.pdf.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.pdf.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/not_evaluated.pdf.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 80 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/not_evaluated.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/not_evaluated.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.pdf.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/not_evaluated.pdf.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/not_evaluated.pdf.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/not_evaluated.pdf.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/not_evaluated.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/not_evaluated.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/parity.golden.test.ts:32
src/tests/fixtures/surfaces/report/not_evaluated.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-checked.logic.test.ts:36 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-render.logic.test.ts:18
src/tests/fixtures/surfaces/report/not_evaluated.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-view.ui.test.tsx:19
src/tests/fixtures/surfaces/report/not_evaluated.pdf.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.web.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/not_evaluated.web.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 80 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/not_evaluated.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/not_evaluated.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/not_evaluated.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/not_evaluated.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/not_evaluated.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/not_evaluated.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/not_evaluated.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/parity.golden.test.ts:32
src/tests/fixtures/surfaces/report/not_evaluated.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-checked.logic.test.ts:36 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-render.logic.test.ts:18
src/tests/fixtures/surfaces/report/not_evaluated.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-view.ui.test.tsx:19
src/tests/fixtures/surfaces/report/not_evaluated.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.admin.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.admin.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/not_modelled.admin.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 80 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/not_modelled.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/not_modelled.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.admin.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/not_modelled.admin.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/not_modelled.admin.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/not_modelled.admin.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/not_modelled.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/not_modelled.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/parity.golden.test.ts:32
src/tests/fixtures/surfaces/report/not_modelled.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-checked.logic.test.ts:36 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-render.logic.test.ts:18
src/tests/fixtures/surfaces/report/not_modelled.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-view.ui.test.tsx:19
src/tests/fixtures/surfaces/report/not_modelled.admin.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.mobile.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.mobile.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/not_modelled.mobile.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 80 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/not_modelled.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/not_modelled.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/not_modelled.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/not_modelled.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/not_modelled.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/not_modelled.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/not_modelled.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/parity.golden.test.ts:32
src/tests/fixtures/surfaces/report/not_modelled.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-checked.logic.test.ts:36 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-render.logic.test.ts:18
src/tests/fixtures/surfaces/report/not_modelled.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-view.ui.test.tsx:19
src/tests/fixtures/surfaces/report/not_modelled.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.pdf.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.pdf.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/not_modelled.pdf.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 80 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/not_modelled.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/not_modelled.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.pdf.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/not_modelled.pdf.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/not_modelled.pdf.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/not_modelled.pdf.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/not_modelled.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/not_modelled.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/parity.golden.test.ts:32
src/tests/fixtures/surfaces/report/not_modelled.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-checked.logic.test.ts:36 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-render.logic.test.ts:18
src/tests/fixtures/surfaces/report/not_modelled.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-view.ui.test.tsx:19
src/tests/fixtures/surfaces/report/not_modelled.pdf.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.web.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/not_modelled.web.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 80 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/not_modelled.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/not_modelled.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/not_modelled.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/not_modelled.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/not_modelled.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/not_modelled.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/not_modelled.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/parity.golden.test.ts:32
src/tests/fixtures/surfaces/report/not_modelled.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-checked.logic.test.ts:36 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-render.logic.test.ts:18
src/tests/fixtures/surfaces/report/not_modelled.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-view.ui.test.tsx:19
src/tests/fixtures/surfaces/report/not_modelled.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.admin.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.admin.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/not_permitted.admin.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 80 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/not_permitted.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/not_permitted.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.admin.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/not_permitted.admin.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/not_permitted.admin.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/not_permitted.admin.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/not_permitted.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/not_permitted.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/parity.golden.test.ts:32
src/tests/fixtures/surfaces/report/not_permitted.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-checked.logic.test.ts:36 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-render.logic.test.ts:18
src/tests/fixtures/surfaces/report/not_permitted.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-view.ui.test.tsx:19
src/tests/fixtures/surfaces/report/not_permitted.admin.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.mobile.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.mobile.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/not_permitted.mobile.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 80 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/not_permitted.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/not_permitted.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/not_permitted.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/not_permitted.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/not_permitted.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/not_permitted.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/not_permitted.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/parity.golden.test.ts:32
src/tests/fixtures/surfaces/report/not_permitted.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-checked.logic.test.ts:36 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-render.logic.test.ts:18
src/tests/fixtures/surfaces/report/not_permitted.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-view.ui.test.tsx:19
src/tests/fixtures/surfaces/report/not_permitted.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.pdf.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.pdf.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/not_permitted.pdf.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 80 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/not_permitted.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/not_permitted.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.pdf.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/not_permitted.pdf.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/not_permitted.pdf.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/not_permitted.pdf.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/not_permitted.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/not_permitted.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/parity.golden.test.ts:32
src/tests/fixtures/surfaces/report/not_permitted.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-checked.logic.test.ts:36 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-render.logic.test.ts:18
src/tests/fixtures/surfaces/report/not_permitted.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-view.ui.test.tsx:19
src/tests/fixtures/surfaces/report/not_permitted.pdf.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.web.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/not_permitted.web.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 80 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/not_permitted.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/not_permitted.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/not_permitted.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/not_permitted.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/not_permitted.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/not_permitted.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/not_permitted.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/parity.golden.test.ts:32
src/tests/fixtures/surfaces/report/not_permitted.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-checked.logic.test.ts:36 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-render.logic.test.ts:18
src/tests/fixtures/surfaces/report/not_permitted.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-view.ui.test.tsx:19
src/tests/fixtures/surfaces/report/not_permitted.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report/permitted.admin.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/permitted.admin.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/permitted.admin.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 80 Files paths)
src/tests/fixtures/surfaces/report/permitted.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/permitted.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/permitted.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/permitted.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/permitted.admin.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/permitted.admin.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/permitted.admin.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/permitted.admin.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/permitted.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/permitted.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/permitted.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/permitted.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/parity.golden.test.ts:32
src/tests/fixtures/surfaces/report/permitted.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-checked.logic.test.ts:36 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/permitted.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-render.logic.test.ts:18
src/tests/fixtures/surfaces/report/permitted.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-view.ui.test.tsx:19
src/tests/fixtures/surfaces/report/permitted.admin.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report/permitted.mobile.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/permitted.mobile.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/permitted.mobile.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 80 Files paths)
src/tests/fixtures/surfaces/report/permitted.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/permitted.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/permitted.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/permitted.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/permitted.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/permitted.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/permitted.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/permitted.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/permitted.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/permitted.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/permitted.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/permitted.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/parity.golden.test.ts:32
src/tests/fixtures/surfaces/report/permitted.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-checked.logic.test.ts:36 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/permitted.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-render.logic.test.ts:18
src/tests/fixtures/surfaces/report/permitted.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-view.ui.test.tsx:19
src/tests/fixtures/surfaces/report/permitted.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report/permitted.pdf.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/permitted.pdf.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/permitted.pdf.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 80 Files paths)
src/tests/fixtures/surfaces/report/permitted.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/permitted.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/permitted.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/permitted.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/permitted.pdf.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/permitted.pdf.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/permitted.pdf.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/permitted.pdf.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/permitted.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/permitted.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/permitted.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/permitted.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/parity.golden.test.ts:32
src/tests/fixtures/surfaces/report/permitted.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-checked.logic.test.ts:36 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/permitted.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-render.logic.test.ts:18
src/tests/fixtures/surfaces/report/permitted.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-view.ui.test.tsx:19
src/tests/fixtures/surfaces/report/permitted.pdf.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report/permitted.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/permitted.web.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/permitted.web.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 80 Files paths)
src/tests/fixtures/surfaces/report/permitted.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/permitted.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/permitted.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/permitted.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/permitted.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/permitted.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/permitted.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/permitted.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/permitted.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/permitted.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/permitted.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/permitted.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/parity.golden.test.ts:32
src/tests/fixtures/surfaces/report/permitted.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-checked.logic.test.ts:36 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/permitted.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-render.logic.test.ts:18
src/tests/fixtures/surfaces/report/permitted.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-view.ui.test.tsx:19
src/tests/fixtures/surfaces/report/permitted.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report/states.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/states.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/states.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 80 Files paths)
src/tests/fixtures/surfaces/report/states.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/states.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/states.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/states.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/states.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/states.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/states.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/states.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/states.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/states.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/states.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/states.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/parity.golden.test.ts:32
src/tests/fixtures/surfaces/report/states.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-checked.logic.test.ts:36 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/states.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-render.logic.test.ts:18
src/tests/fixtures/surfaces/report/states.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-view.ui.test.tsx:19
src/tests/fixtures/surfaces/report/states.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:165 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report/states.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.admin.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.admin.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/variant_flat.admin.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 80 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/variant_flat.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/variant_flat.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.admin.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/variant_flat.admin.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/variant_flat.admin.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/variant_flat.admin.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/variant_flat.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/variant_flat.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/parity.golden.test.ts:32
src/tests/fixtures/surfaces/report/variant_flat.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-checked.logic.test.ts:36 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-render.logic.test.ts:18
src/tests/fixtures/surfaces/report/variant_flat.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-view.ui.test.tsx:19
src/tests/fixtures/surfaces/report/variant_flat.admin.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.mobile.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.mobile.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/variant_flat.mobile.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 80 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/variant_flat.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/variant_flat.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/variant_flat.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/variant_flat.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/variant_flat.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/variant_flat.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/variant_flat.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/parity.golden.test.ts:32
src/tests/fixtures/surfaces/report/variant_flat.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-checked.logic.test.ts:36 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-render.logic.test.ts:18
src/tests/fixtures/surfaces/report/variant_flat.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-view.ui.test.tsx:19
src/tests/fixtures/surfaces/report/variant_flat.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.pdf.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.pdf.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/variant_flat.pdf.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 80 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/variant_flat.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/variant_flat.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.pdf.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/variant_flat.pdf.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/variant_flat.pdf.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/variant_flat.pdf.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/variant_flat.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/variant_flat.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/parity.golden.test.ts:32
src/tests/fixtures/surfaces/report/variant_flat.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-checked.logic.test.ts:36 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-render.logic.test.ts:18
src/tests/fixtures/surfaces/report/variant_flat.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-view.ui.test.tsx:19
src/tests/fixtures/surfaces/report/variant_flat.pdf.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.web.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/variant_flat.web.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 80 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/variant_flat.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/variant_flat.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/variant_flat.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/variant_flat.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/variant_flat.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/variant_flat.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/variant_flat.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/parity.golden.test.ts:32
src/tests/fixtures/surfaces/report/variant_flat.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-checked.logic.test.ts:36 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-render.logic.test.ts:18
src/tests/fixtures/surfaces/report/variant_flat.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-view.ui.test.tsx:19
src/tests/fixtures/surfaces/report/variant_flat.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 80 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/parity.golden.test.ts:32
src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-checked.logic.test.ts:36 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-render.logic.test.ts:18
src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-view.ui.test.tsx:19
src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 80 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/parity.golden.test.ts:32
src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-checked.logic.test.ts:36 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-render.logic.test.ts:18
src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-view.ui.test.tsx:19
src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 80 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/parity.golden.test.ts:32
src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-checked.logic.test.ts:36 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-render.logic.test.ts:18
src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-view.ui.test.tsx:19
src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.web.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/variant_pitched_a.web.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 80 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/variant_pitched_a.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/variant_pitched_a.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/variant_pitched_a.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/variant_pitched_a.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/variant_pitched_a.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/variant_pitched_a.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/variant_pitched_a.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/parity.golden.test.ts:32
src/tests/fixtures/surfaces/report/variant_pitched_a.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-checked.logic.test.ts:36 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-render.logic.test.ts:18
src/tests/fixtures/surfaces/report/variant_pitched_a.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-view.ui.test.tsx:19
src/tests/fixtures/surfaces/report/variant_pitched_a.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 80 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/parity.golden.test.ts:32
src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-checked.logic.test.ts:36 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-render.logic.test.ts:18
src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-view.ui.test.tsx:19
src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 80 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/parity.golden.test.ts:32
src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-checked.logic.test.ts:36 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-render.logic.test.ts:18
src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-view.ui.test.tsx:19
src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 80 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/parity.golden.test.ts:32
src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-checked.logic.test.ts:36 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-render.logic.test.ts:18
src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-view.ui.test.tsx:19
src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.web.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/variant_pitched_b.web.json  scripts/analysis/report-schema.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 80 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:17
src/tests/fixtures/surfaces/report/variant_pitched_b.web.json  scripts/surfaces/_schema/report-presentation.json  read at src/tests/surfaces/report-honest.logic.test.ts:35
src/tests/fixtures/surfaces/report/variant_pitched_b.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/backlog/backlog-fold.logic.test.ts:84 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.web.json  scripts/surfaces/_schema/report-v2.decl.json  read at src/tests/surfaces/report-golden-parity.logic.test.ts:17 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/variant_pitched_b.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/variant_pitched_b.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/variant_pitched_b.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/variant_pitched_b.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/ad-slot.golden.test.ts:23
src/tests/fixtures/surfaces/report/variant_pitched_b.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:35 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/parity.golden.test.ts:32
src/tests/fixtures/surfaces/report/variant_pitched_b.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-checked.logic.test.ts:36 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-render.logic.test.ts:18
src/tests/fixtures/surfaces/report/variant_pitched_b.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/report-view.ui.test.tsx:19
src/tests/fixtures/surfaces/report/variant_pitched_b.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/web_account_delete/error.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_account_delete/error.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/web_account_delete/error.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/web_account_delete/error.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/web_account_delete/error.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/web_account_delete/error.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account_delete/error.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/web_account_delete/error.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:592 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/web_account_delete/static.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_account_delete/static.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/web_account_delete/static.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/web_account_delete/static.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/web_account_delete/static.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/web_account_delete/static.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account_delete/static.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/web_account_delete/unauthorized.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_account_delete/unauthorized.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/web_account_delete/unauthorized.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/web_account_delete/unauthorized.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/web_account_delete/unauthorized.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/web_account_delete/unauthorized.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account_delete/unauthorized.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/web_account/degraded.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_account/degraded.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/web_account/degraded.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/web_account/degraded.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/web_account/degraded.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/web_account/degraded.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account/degraded.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/web_account/degraded.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:592 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/web_account/empty.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_account/empty.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/web_account/empty.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/web_account/empty.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/web_account/empty.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/web_account/empty.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account/empty.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/web_account/error.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_account/error.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/web_account/error.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/web_account/error.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/web_account/error.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/web_account/error.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account/error.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/web_account/hit.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_account/hit.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/web_account/hit.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/web_account/hit.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/web_account/hit.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/web_account/hit.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account/hit.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/web_account/miss.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_account/miss.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/web_account/miss.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/web_account/miss.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/web_account/miss.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/web_account/miss.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account/miss.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/web_account/partial.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_account/partial.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/web_account/partial.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/web_account/partial.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/web_account/partial.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/web_account/partial.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account/partial.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/web_account/unauthorized.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_account/unauthorized.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/web_account/unauthorized.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/web_account/unauthorized.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/web_account/unauthorized.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/web_account/unauthorized.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account/unauthorized.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/web_checkout_cancel/static.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_checkout_cancel/static.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/web_checkout_cancel/static.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/web_checkout_cancel/static.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/web_checkout_cancel/static.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/web_checkout_cancel/static.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_checkout_cancel/static.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/web_checkout_cancel/static.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:592 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/hit.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/hit.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/web_checkout_success/hit.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/web_checkout_success/hit.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/web_checkout_success/hit.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/web_checkout_success/hit.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/hit.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/hit.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:592 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/loading.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/loading.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/web_checkout_success/loading.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/web_checkout_success/loading.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/web_checkout_success/loading.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/web_checkout_success/loading.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/loading.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/miss.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/miss.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/web_checkout_success/miss.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/web_checkout_success/miss.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/web_checkout_success/miss.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/web_checkout_success/miss.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/miss.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/static.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/static.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/web_checkout_success/static.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/web_checkout_success/static.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/web_checkout_success/static.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/web_checkout_success/static.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/static.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/web_help/static.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_help/static.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/web_help/static.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/web_help/static.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/web_help/static.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/web_help/static.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_help/static.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/web_landing/degraded.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_landing/degraded.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/web_landing/degraded.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/web_landing/degraded.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/web_landing/degraded.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/web_landing/degraded.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_landing/degraded.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/web_landing/static.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_landing/static.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/web_landing/static.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/web_landing/static.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/web_landing/static.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/web_landing/static.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_landing/static.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:158 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/web_landing/static.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/web_maxbld_error/error.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_maxbld_error/error.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/web_maxbld_error/error.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/web_maxbld_error/error.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/web_maxbld_error/error.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/web_maxbld_error/error.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_maxbld_error/error.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/web_maxbld_error/miss.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_maxbld_error/miss.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/web_maxbld_error/miss.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/web_maxbld_error/miss.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/web_maxbld_error/miss.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/web_maxbld_error/miss.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_maxbld_error/miss.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/web_plans/degraded.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_plans/degraded.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/web_plans/degraded.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/web_plans/degraded.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/web_plans/degraded.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/web_plans/degraded.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_plans/degraded.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/web_plans/empty.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_plans/empty.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/web_plans/empty.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/web_plans/empty.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/web_plans/empty.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/web_plans/empty.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_plans/empty.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/web_plans/error.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_plans/error.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/web_plans/error.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/web_plans/error.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/web_plans/error.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/web_plans/error.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_plans/error.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/web_plans/hit.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_plans/hit.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/web_plans/hit.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/web_plans/hit.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/web_plans/hit.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/web_plans/hit.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_plans/hit.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/web_plans/partial.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_plans/partial.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/web_plans/partial.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/web_plans/partial.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/web_plans/partial.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/web_plans/partial.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_plans/partial.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/web_plans/static.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_plans/static.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/web_plans/static.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/web_plans/static.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/web_plans/static.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/web_plans/static.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_plans/static.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/web_plans/unauthorized.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_plans/unauthorized.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/web_plans/unauthorized.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/web_plans/unauthorized.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/web_plans/unauthorized.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/web_plans/unauthorized.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_plans/unauthorized.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/web_privacy/static.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_privacy/static.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/web_privacy/static.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/web_privacy/static.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/web_privacy/static.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/web_privacy/static.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_privacy/static.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/web_terms/static.web.json  mobile/src/lib/schemas.ts  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_terms/static.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/web_terms/static.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/web_terms/static.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/web_terms/static.web.json  src/app/api/parcels/lookup/types.ts  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/web_terms/static.web.json  src/lib/surfaces/report/core.ts  read at src/tests/surfaces/mcfront-proof.infra.test.ts:53 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_terms/static.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 11 Files paths)
src/tests/fixtures/surfaces/web_terms/static.web.json  src/tests/fixtures/report-page/entered.pdf.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:566 (a reader of 11 Files paths)

## count or pin (308)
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
src/tests/admin-placements-seed.logic.test.ts:32  scripts/surfaces/_schema/report-presentation.json  names it as a string
src/tests/admin-report-preview-live.logic.test.ts:48  scripts/surfaces/_schema/report-page.json  names it as a string
src/tests/admin-report-preview-live.logic.test.ts:328  scripts/surfaces/_schema/report-presentation.json  names it as a string
src/tests/backlog/backlog-fold.logic.test.ts:85  scripts/surfaces/_schema/report-v2.decl.json  names it as a string
src/tests/backlog/backlog-fold.logic.test.ts:99  scripts/analysis/report-schema.mjs  names it as a string
src/tests/backlog/check-lane-close.logic.test.ts:2641  src/tests/fixtures/report-page/props/ready.mobile.json  names it as a string
src/tests/backlog/check-task-files.logic.test.ts:184  scripts/surfaces/_schema/report-v2-seed/page-text.json  names it as a string
src/tests/backlog/check-task-files.logic.test.ts:185  scripts/surfaces/_schema/report-presentation.json  names it as a string
src/tests/backlog/check-task-files.logic.test.ts:186  scripts/surfaces/_schema/report-v2.decl.json  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:158  src/tests/fixtures/report-page/entered.pdf.json  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:158  src/tests/fixtures/report-page/entered.web.json  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:158  src/tests/fixtures/report-page/props/error.mobile.json  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:158  src/tests/fixtures/report-page/v21.admin.json  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:158  src/tests/fixtures/report-page/v21.mobile.json  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:165  src/tests/fixtures/surfaces/report/states.json  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:563  scripts/surfaces/_schema/report-page.json  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:563  src/lib/surfaces/report/core.ts  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:570  scripts/surfaces/_schema/report-presentation.json  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:570  scripts/surfaces/_schema/report-v2.decl.json  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:570  scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json  names it as a string
src/tests/customer-report-read.logic.test.ts:776  src/lib/parcels/lookup-flow.ts  names it as a string
src/tests/customer-report-read.logic.test.ts:909  scripts/surfaces/_schema/report-presentation.json  names it as a string
src/tests/customer-report-read.logic.test.ts:911  scripts/surfaces/_schema/report-page.json  names it as a string
src/tests/customer-report-read.logic.test.ts:928  scripts/surfaces/_schema/report-presentation.json  names it as a string
src/tests/customer-report-read.logic.test.ts:988  scripts/surfaces/_schema/report-page.json  names it as a string
src/tests/db/admin-placements.db.test.ts:37  scripts/surfaces/_schema/report-presentation.json  names it as a string
src/tests/fix-tune.logic.test.ts:77  src/app/api/parcels/lookup/types.ts  names it as a string
src/tests/hooks-composition.infra.test.ts:350  scripts/analysis/report-schema.mjs  names it as a string
src/tests/hooks-composition.infra.test.ts:715  src/tests/fixtures/report-page/gallery.web.json  names it as a string
src/tests/mcbylaws-frontend.logic.test.ts:279  docs/specs/02-web-admin/135_mcfrontend_decisions_register.md  names it as a string
src/tests/mcbylaws-frontend.logic.test.ts:347  docs/specs/02-web-admin/135_mcfrontend_decisions_register.md  names it as a string
src/tests/mcbylaws-frontend.logic.test.ts:432  docs/specs/02-web-admin/135_mcfrontend_decisions_register.md  names it as a string
src/tests/mcbylaws-frontend.logic.test.ts:439  docs/specs/02-web-admin/135_mcfrontend_decisions_register.md  names it as a string
src/tests/mcbylaws-gate.logic.test.ts:566  docs/specs/02-web-admin/135_mcfrontend_decisions_register.md  names it as a string
src/tests/mctest/sweep.logic.test.ts:35  src/tests/fixtures/report-page/props/page_v21.mobile.json  names it as a string
src/tests/media-contract.logic.test.ts:37  scripts/surfaces/_schema/report-page.json  names it as a string
src/tests/non-null-assertion-comment.logic.test.ts:93  src/lib/surfaces/report/core.ts  names it as a string
src/tests/parcel-cost-scenario.logic.test.ts:381  scripts/surfaces/_schema/report-v2.decl.json  names it as a string
src/tests/parcel-cost-scenario.logic.test.ts:405  scripts/surfaces/_schema/report-page.json  names it as a string
src/tests/parcel-lot-view.logic.test.ts:27  scripts/surfaces/_schema/report-page.json  names it as a string
src/tests/parcels-lookup-page.logic.test.ts:73  src/tests/fixtures/report-page/props/page_v21.mobile.json  names it as a string
src/tests/parcels-lookup-page.logic.test.ts:214  src/lib/parcels/lookup-flow.ts  names it as a string
src/tests/parcels-lookup-page.logic.test.ts:215  src/lib/parcels/lookup-flow.ts  names it as a string
src/tests/parcels-lookup-page.logic.test.ts:281  src/tests/fixtures/report-page/gallery.mobile.json  names it as a string
src/tests/parcels-lookup-page.logic.test.ts:297  src/tests/fixtures/report-page/gallery.mobile.json  names it as a string
src/tests/placements-preview.logic.test.ts:55  src/tests/fixtures/surfaces/report/ad_slot_present.web.json  names it as a string
src/tests/placements-serving-tripwire.logic.test.ts:33  src/lib/surfaces/report/core.ts  names it as a string
src/tests/placements-serving-tripwire.logic.test.ts:34  src/lib/surfaces/report/core.ts  names it as a string
src/tests/report-lot-size-rule.logic.test.ts:42  scripts/surfaces/_schema/report-presentation.json  names it as a string
src/tests/report-mock-manifest.logic.test.ts:38  scripts/surfaces/_schema/report-page.json  names it as a string
src/tests/report-mock-manifest.logic.test.ts:39  scripts/surfaces/_schema/report-v2-seed/page-text.json  names it as a string
src/tests/report-mock-manifest.logic.test.ts:40  scripts/surfaces/_schema/report-v2.decl.json  names it as a string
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
src/tests/report-projection-settings.logic.test.ts:29  src/lib/report-projection/project.ts  names it as a string
src/tests/report-projection-settings.logic.test.ts:46  src/lib/report-projection/project.ts  names it as a string
src/tests/report-roof-pair.logic.test.ts:28  scripts/surfaces/_schema/report-page.json  names it as a string
src/tests/report-roof-pair.logic.test.ts:192  scripts/surfaces/_schema/report-presentation.json  names it as a string
src/tests/report-schema.logic.test.ts:26  scripts/analysis/report-schema.mjs  names it as a string
src/tests/report-schema.logic.test.ts:284  docs/reference/maxbld-report-v2-schema.md  names it as a string
src/tests/report-schema.logic.test.ts:365  docs/reference/maxbld-report-v2-schema.md  names it as a string
src/tests/report-schema.logic.test.ts:379  scripts/surfaces/_schema/report-page.json  names it as a string
src/tests/spec-notes-1b.logic.test.ts:22  docs/specs/02-web-admin/135_mcfrontend_decisions_register.md  names it as a string
src/tests/steps/compute_maxbld_scenarios/increment5-fitted-family.logic.test.ts:24  scripts/surfaces/_schema/report-page.json  names it as a string
src/tests/surfaces/ad-targeting-keys.logic.test.ts:202  scripts/surfaces/_schema/report-v2-seed/page-text.json  names it as a string
src/tests/surfaces/build-animation-content.logic.test.ts:30  scripts/surfaces/_schema/report-v2-seed/page-text.json  names it as a string
src/tests/surfaces/contract-binding.logic.test.ts:27  scripts/analysis/report-schema.mjs  names it as a string
src/tests/surfaces/contract-binding.logic.test.ts:151  docs/specs/02-web-admin/135_mcfrontend_decisions_register.md  names it as a string
src/tests/surfaces/contract-binding.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:53)  docs/specs/02-web-admin/135_mcfrontend_decisions_register.md  pin row
src/tests/surfaces/contract-binding.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:53)  scripts/surfaces/_schema/report-page.json  pin row
src/tests/surfaces/contract-binding.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:53)  scripts/surfaces/_schema/report-page.schema.json  pin row
src/tests/surfaces/contract-binding.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:53)  scripts/surfaces/_schema/report-presentation.json  pin row
src/tests/surfaces/contract-binding.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:53)  scripts/surfaces/_schema/report-v2-seed/page-text.json  pin row
src/tests/surfaces/contract-binding.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:53)  scripts/surfaces/_schema/report-v2.decl.json  pin row
src/tests/surfaces/engine-inputs-bind.logic.test.ts:42  scripts/surfaces/_schema/report-presentation.json  names it as a string
src/tests/surfaces/handbook-rule-map.logic.test.ts:494  docs/specs/02-web-admin/136_mcfrontend_handbook.md  names it as a string
src/tests/surfaces/mcadopt-cards.logic.test.ts:18  docs/specs/02-web-admin/mcadopt-standard.md  names it as a string
src/tests/surfaces/mcfront-proof.infra.test.ts:33  src/lib/surfaces/report/core.ts  names it as a string
src/tests/surfaces/mcfront-proof.infra.test.ts:50  scripts/analysis/report-schema.mjs  names it as a string
src/tests/surfaces/mcfront-proof.infra.test.ts:52  docs/reference/maxbld-report-v2-schema.md  names it as a string
src/tests/surfaces/register-locks-resolve.infra.test.ts:18  docs/specs/02-web-admin/135_mcfrontend_decisions_register.md  names it as a string
src/tests/surfaces/render-smoke.logic.test.ts:161  docs/specs/02-web-admin/135_mcfrontend_decisions_register.md  names it as a string
src/tests/surfaces/render-smoke.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:58)  docs/specs/02-web-admin/135_mcfrontend_decisions_register.md  pin row
src/tests/surfaces/render-smoke.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:58)  scripts/surfaces/_schema/report-page.json  pin row
src/tests/surfaces/render-smoke.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:58)  scripts/surfaces/_schema/report-page.schema.json  pin row
src/tests/surfaces/render-smoke.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:58)  scripts/surfaces/_schema/report-presentation.json  pin row
src/tests/surfaces/render-smoke.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:58)  scripts/surfaces/_schema/report-v2-seed/page-text.json  pin row
src/tests/surfaces/render-smoke.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:58)  scripts/surfaces/_schema/report-v2.decl.json  pin row
src/tests/surfaces/report-binding.logic.test.ts:16  scripts/analysis/report-schema.mjs  names it as a string
src/tests/surfaces/report-binding.logic.test.ts:40  scripts/surfaces/_schema/report-v2.decl.json  names it as a string
src/tests/surfaces/report-binding.logic.test.ts:42  scripts/surfaces/_schema/report-presentation.json  names it as a string
src/tests/surfaces/report-binding.logic.test.ts:44  scripts/analysis/report-schema.mjs  names it as a string
src/tests/surfaces/report-bylaw-results-source.logic.test.ts:27  scripts/analysis/report-schema.mjs  names it as a string
src/tests/surfaces/report-checked.logic.test.ts:364  scripts/surfaces/_schema/report-presentation.json  names it as a string
src/tests/surfaces/report-checked.logic.test.ts:364  scripts/surfaces/_schema/report-v2-seed/page-text.json  names it as a string
src/tests/surfaces/report-favourite.logic.test.ts:36  scripts/surfaces/_schema/report-page.json  names it as a string
src/tests/surfaces/report-favourite.logic.test.ts:36  scripts/surfaces/_schema/report-page.schema.json  names it as a string
src/tests/surfaces/report-footer-date.logic.test.ts:30  scripts/analysis/report-schema.mjs  names it as a string
src/tests/surfaces/report-footer-date.logic.test.ts:75  scripts/surfaces/_schema/report-page.json  names it as a string
src/tests/surfaces/report-footer-date.logic.test.ts:78  scripts/surfaces/_schema/report-presentation.json  names it as a string
src/tests/surfaces/report-footer-date.logic.test.ts:115  scripts/surfaces/_schema/report-v2.decl.json  names it as a string
src/tests/surfaces/report-footer-date.logic.test.ts:141  scripts/surfaces/_schema/report-presentation.json  names it as a string
src/tests/surfaces/report-generator-fields.logic.test.ts:235  scripts/analysis/report-schema.mjs  names it as a string
src/tests/surfaces/report-golden-parity.logic.test.ts:52  scripts/surfaces/_schema/report-v2.decl.json  names it as a string
src/tests/surfaces/report-golden-parity.logic.test.ts:68  scripts/surfaces/_schema/report-presentation.json  names it as a string
src/tests/surfaces/report-honest-k2.logic.test.ts:15  scripts/surfaces/_schema/report-page.json  names it as a string
src/tests/surfaces/report-honest-k2.logic.test.ts:16  scripts/surfaces/_schema/report-presentation.json  names it as a string
src/tests/surfaces/report-honest-k2.logic.test.ts:17  scripts/surfaces/_schema/report-v2-seed/page-text.json  names it as a string
src/tests/surfaces/report-honest-k2b.logic.test.ts:17  scripts/surfaces/_schema/report-page.json  names it as a string
src/tests/surfaces/report-honest.logic.test.ts:20  scripts/surfaces/_schema/report-presentation.json  names it as a string
src/tests/surfaces/report-mobile.logic.test.ts:23  scripts/surfaces/_schema/report-presentation.json  names it as a string
src/tests/surfaces/report-neighbourhood-source.logic.test.ts:37  scripts/analysis/report-schema.mjs  names it as a string
src/tests/surfaces/report-neighbourhood-source.logic.test.ts:46  scripts/surfaces/_schema/report-v2.decl.json  names it as a string
src/tests/surfaces/report-neighbourhood-source.logic.test.ts:53  scripts/surfaces/_schema/report-page.json  names it as a string
src/tests/surfaces/report-neighbourhood-source.logic.test.ts:119  scripts/surfaces/_schema/report-page.json  names it as a string
src/tests/surfaces/report-neighbourhood-source.logic.test.ts:125  src/tests/fixtures/report-page/v21.web.json  names it as a string
src/tests/surfaces/report-neighbourhood-source.logic.test.ts:129  scripts/surfaces/_schema/report-presentation.json  names it as a string
src/tests/surfaces/report-neighbours-source.logic.test.ts:20  scripts/analysis/report-schema.mjs  names it as a string
src/tests/surfaces/report-neighbours-source.logic.test.ts:212  scripts/surfaces/_schema/report-v2-seed/page-text.json  names it as a string
src/tests/surfaces/report-no-maths.logic.test.ts:175  src/lib/surfaces/report/core.ts  names it as a string
src/tests/surfaces/report-no-maths.logic.test.ts:178  src/lib/surfaces/report/core.ts  names it as a string
src/tests/surfaces/report-no-maths.logic.test.ts:184  src/lib/surfaces/report/core.ts  names it as a string
src/tests/surfaces/report-no-maths.logic.test.ts:187  src/lib/surfaces/report/core.ts  names it as a string
src/tests/surfaces/report-no-maths.logic.test.ts:188  src/lib/surfaces/report/core.ts  names it as a string
src/tests/surfaces/report-no-maths.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:38)  src/lib/surfaces/report/core.ts  pin row
src/tests/surfaces/report-page.logic.test.ts:643  scripts/surfaces/_schema/report-presentation.json  names it as a string
src/tests/surfaces/report-page.logic.test.ts:661  scripts/surfaces/_schema/report-presentation.json  names it as a string
src/tests/surfaces/report-page.logic.test.ts:972  scripts/surfaces/_schema/report-presentation.json  names it as a string
src/tests/surfaces/report-page.logic.test.ts:1632  scripts/surfaces/_schema/report-presentation.json  names it as a string
src/tests/surfaces/report-page.logic.test.ts:1929  scripts/surfaces/_schema/report-presentation.json  names it as a string
src/tests/surfaces/report-page.logic.test.ts:1995  scripts/surfaces/_schema/report-presentation.json  names it as a string
src/tests/surfaces/report-page.logic.test.ts:2398  scripts/surfaces/_schema/report-presentation.json  names it as a string
src/tests/surfaces/report-projects-part.logic.test.ts:27  src/tests/fixtures/report-page/v21.web.json  names it as a string
src/tests/surfaces/report-shell-fields.logic.test.ts:68  src/tests/fixtures/report-page/v21.web.json  names it as a string
src/tests/surfaces/rules-acc-notes.logic.test.ts:19  docs/specs/02-web-admin/135_mcfrontend_decisions_register.md  names it as a string
src/tests/surfaces/search-follow-ups.logic.test.ts:195  mobile/src/lib/schemas.ts  names it as a string
src/tests/surfaces/search-follow-ups.logic.test.ts:198  src/app/api/parcels/lookup/types.ts  names it as a string
src/tests/surfaces/search-reports-left.logic.test.ts:158  mobile/src/lib/schemas.ts  names it as a string
src/tests/surfaces/spec-paths.infra.test.ts:13  docs/specs/02-web-admin/135_mcfrontend_decisions_register.md  names it as a string
src/tests/surfaces/spec-paths.infra.test.ts:14  docs/specs/02-web-admin/136_mcfrontend_handbook.md  names it as a string
src/tests/surfaces/surface-conformance.logic.test.ts:1243  src/app/api/parcels/lookup/types.ts  names it as a string
src/tests/surfaces/surface-conformance.logic.test.ts:1244  src/app/api/parcels/lookup/types.ts  names it as a string
src/tests/surfaces/surface-validate.infra.test.ts:26  scripts/analysis/report-schema.mjs  names it as a string
src/tests/surfaces/surface-validate.logic.test.ts:23  scripts/analysis/report-schema.mjs  names it as a string
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  scripts/analysis/report-schema.mjs  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  scripts/surfaces/_schema/report-page.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  scripts/surfaces/_schema/report-page.schema.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  scripts/surfaces/_schema/report-presentation.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  scripts/surfaces/_schema/report-v2-seed/page-text.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  scripts/surfaces/_schema/report-v2.decl.json  pin row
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
src/tests/surfaces/user-input-provenance.logic.test.ts:89  scripts/surfaces/_schema/report-presentation.json  names it as a string
src/tests/surfaces/user-input-provenance.logic.test.ts:101  scripts/surfaces/_schema/report-v2.decl.json  names it as a string
src/tests/surfaces/user-input-provenance.logic.test.ts:107  scripts/surfaces/_schema/report-page.json  names it as a string
src/tests/surfaces/web-landing.logic.test.ts:54  scripts/surfaces/_schema/report-presentation.json  names it as a string
src/tests/surfaces/web-landing.logic.test.ts:139  scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json  names it as a string
src/tests/surfaces/web-landing.logic.test.ts:453  src/tests/fixtures/report-page/gallery.web.json  names it as a string
tests/e2e/report-compare.measure.ts:31  scripts/surfaces/_schema/report-presentation.json  names it as a string

## generated output (151)
docs/reference/maxbld-report-v2-schema.md  docs/reference/maxbld-report-v2-schema.md  an output of scripts/analysis/report-schema.mjs: run node scripts/analysis/report-schema.mjs --write; check node scripts/analysis/report-schema.mjs --check
docs/specs/02-web-admin/136_mcfrontend_handbook.md  docs/specs/02-web-admin/136_mcfrontend_handbook.md  an output of scripts/surfaces/generate-surface-handbook.mjs: run node scripts/surfaces/generate-surface-handbook.mjs --write; check none
scripts/surfaces/_schema/report-presentation.json  scripts/surfaces/_schema/report-presentation.json  an output of scripts/surfaces/_schema/seed-report-v2.mjs: run node scripts/surfaces/_schema/seed-report-v2.mjs --write; check node scripts/surfaces/_schema/seed-report-v2.mjs --check
scripts/surfaces/_schema/report-v2.decl.json  scripts/surfaces/_schema/report-v2.decl.json  an output of scripts/surfaces/_schema/seed-report-v2.mjs: run node scripts/surfaces/_schema/seed-report-v2.mjs --write; check node scripts/surfaces/_schema/seed-report-v2.mjs --check
scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json  scripts/surfaces/_schema/report-page.json  written by scripts/surfaces/report-page-capture.ts (run npx tsx scripts/surfaces/report-page-capture.ts; check npx tsx scripts/surfaces/report-page-capture.ts --check), which reaches it at src/lib/surfaces/report/data.ts:13
scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json  scripts/surfaces/_schema/report-page.schema.json  written by scripts/surfaces/report-page-capture.ts (run npx tsx scripts/surfaces/report-page-capture.ts; check npx tsx scripts/surfaces/report-page-capture.ts --check), which reaches it at src/lib/surfaces/report/data.ts:12
scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json  scripts/surfaces/_schema/report-presentation.json  written by scripts/surfaces/report-page-capture.ts (run npx tsx scripts/surfaces/report-page-capture.ts; check npx tsx scripts/surfaces/report-page-capture.ts --check), which reaches it at src/lib/surfaces/report/data.ts:8
scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json  scripts/surfaces/_schema/report-v2.decl.json  written by scripts/surfaces/report-page-capture.ts (run npx tsx scripts/surfaces/report-page-capture.ts; check npx tsx scripts/surfaces/report-page-capture.ts --check), which reaches it at src/lib/surfaces/report/data.ts:7
scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json  scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json  an output of scripts/surfaces/report-page-capture.ts: run npx tsx scripts/surfaces/report-page-capture.ts; check npx tsx scripts/surfaces/report-page-capture.ts --check
scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json  src/lib/report-projection/project.ts  written by scripts/surfaces/report-page-capture.ts (run npx tsx scripts/surfaces/report-page-capture.ts; check npx tsx scripts/surfaces/report-page-capture.ts --check), which reaches it at scripts/surfaces/report-page-capture.ts:22
scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json  src/lib/surfaces/report/core.ts  written by scripts/surfaces/report-page-capture.ts (run npx tsx scripts/surfaces/report-page-capture.ts; check npx tsx scripts/surfaces/report-page-capture.ts --check), which reaches it at scripts/surfaces/report-page-capture.ts:19
src/tests/fixtures/report-page/  scripts/surfaces/_schema/report-page.json  written by scripts/surfaces/report-page-capture.ts (run npx tsx scripts/surfaces/report-page-capture.ts; check npx tsx scripts/surfaces/report-page-capture.ts --check), which reaches it at src/lib/surfaces/report/data.ts:13
src/tests/fixtures/report-page/  scripts/surfaces/_schema/report-page.schema.json  written by scripts/surfaces/report-page-capture.ts (run npx tsx scripts/surfaces/report-page-capture.ts; check npx tsx scripts/surfaces/report-page-capture.ts --check), which reaches it at src/lib/surfaces/report/data.ts:12
src/tests/fixtures/report-page/  scripts/surfaces/_schema/report-presentation.json  written by scripts/surfaces/report-page-capture.ts (run npx tsx scripts/surfaces/report-page-capture.ts; check npx tsx scripts/surfaces/report-page-capture.ts --check), which reaches it at src/lib/surfaces/report/data.ts:8
src/tests/fixtures/report-page/  scripts/surfaces/_schema/report-v2.decl.json  written by scripts/surfaces/report-page-capture.ts (run npx tsx scripts/surfaces/report-page-capture.ts; check npx tsx scripts/surfaces/report-page-capture.ts --check), which reaches it at src/lib/surfaces/report/data.ts:7
src/tests/fixtures/report-page/  src/lib/report-projection/project.ts  written by scripts/surfaces/report-page-capture.ts (run npx tsx scripts/surfaces/report-page-capture.ts; check npx tsx scripts/surfaces/report-page-capture.ts --check), which reaches it at scripts/surfaces/report-page-capture.ts:22
src/tests/fixtures/report-page/  src/lib/surfaces/report/core.ts  written by scripts/surfaces/report-page-capture.ts (run npx tsx scripts/surfaces/report-page-capture.ts; check npx tsx scripts/surfaces/report-page-capture.ts --check), which reaches it at scripts/surfaces/report-page-capture.ts:19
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
src/tests/fixtures/surfaces/report/  scripts/surfaces/_schema/report-page.schema.json  written by scripts/surfaces/report-capture.ts (run npx tsx scripts/surfaces/report-capture.ts; check npx tsx scripts/surfaces/report-capture.ts --check), which reaches it at src/lib/surfaces/report/data.ts:12
src/tests/fixtures/surfaces/report/  scripts/surfaces/_schema/report-presentation.json  written by scripts/surfaces/report-capture.ts (run npx tsx scripts/surfaces/report-capture.ts; check npx tsx scripts/surfaces/report-capture.ts --check), which reaches it at src/lib/surfaces/report/data.ts:8
src/tests/fixtures/surfaces/report/  scripts/surfaces/_schema/report-v2.decl.json  written by scripts/surfaces/report-capture.ts (run npx tsx scripts/surfaces/report-capture.ts; check npx tsx scripts/surfaces/report-capture.ts --check), which reaches it at src/lib/surfaces/report/data.ts:7
src/tests/fixtures/surfaces/report/  src/lib/surfaces/report/core.ts  written by scripts/surfaces/report-capture.ts (run npx tsx scripts/surfaces/report-capture.ts; check npx tsx scripts/surfaces/report-capture.ts --check), which reaches it at scripts/surfaces/report-capture.ts:11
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

## cites (1)
src/tests/admin-report-preview-live.logic.test.ts:557: expect(Object.keys(response).sort()).toEqual(['flags', 'hidden', 'not_evaluated', 'page', 'values']); // task-484: + the Most space flags
  export: none above the line

Stated limit: a reader is found by grep, one hop; a path built at run time from strings or constants, a basename-only mention and a reader of a reader are not listed; the writers are the fold's generated set only; the list does not judge a reader.
