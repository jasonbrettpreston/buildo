READERS at HEAD of 164 Files path(s) (scripts/analysis/plan-readers.mjs; task-541 P1)
scripts/analysis/bylaw-validation/coa-expected/prereg-MF-158-1.json: absent at HEAD
docs/reports/panels/MF-158.json: absent at HEAD
docs/reports/red-evidence/MF-158/: absent at HEAD
src/lib/media/write.ts: absent at HEAD
scripts/surfaces/media-import.ts: absent at HEAD
scripts/surfaces/media-import-rules.json: absent at HEAD
src/tests/surfaces/media-import.logic.test.ts: absent at HEAD

## importer (45)
mobile/app/(app)/parcel-tool/[parcelId].tsx:26  mobile/src/hooks/useParcelLookup.ts  imports it
mobile/app/(app)/parcel-tool/account.tsx:21  mobile/src/hooks/useParcelLookup.ts  imports it
mobile/app/(app)/parcel-tool/delete-account.tsx:14  mobile/src/hooks/useParcelLookup.ts  imports it
mobile/app/(app)/parcel-tool/disambiguate.tsx:16  mobile/src/hooks/useParcelLookup.ts  imports it
mobile/app/(app)/parcel-tool/index.tsx:29  mobile/src/hooks/useParcelLookup.ts  imports it
mobile/app/(app)/parcel-tool/semi-question.tsx:22  mobile/src/hooks/useParcelLookup.ts  imports it
mobile/scripts/check-spec99-matrix.mjs:28  docs/specs/03-mobile/99_mobile_state_architecture.md  reads as text
mobile/src/components/parcel/MaxbldAppGate.tsx:24  mobile/src/hooks/useParcelLookup.ts  imports it
mobile/src/hooks/useTrackedLots.ts:36  mobile/src/hooks/useParcelLookup.ts  imports it
mobile/src/hooks/useWallState.ts:14  mobile/src/hooks/useParcelLookup.ts  imports it
scripts/analysis/src-sql-ledger.mjs:65  scripts/steps/_schema/src-sql-ledger.json  reads as text
scripts/surfaces/house-details-golden-capture.ts:26  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  reads as text
scripts/surfaces/report-page-capture.ts:229  src/tests/fixtures/surfaces/report/loading_checked.mobile.json  reads as text
scripts/surfaces/report-pictures.ts:224  scripts/surfaces/_schema/report-images.json  reads as text
scripts/violations/generate-surface-registry.mjs:74  docs/reports/generated/127-surface-registry.md  reads as text
scripts/violations/generate-surface-registry.mjs:92  docs/specs/02-web-admin/126_maxbld_surface_standard.md  reads as text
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
src/lib/media/contract.ts:15  scripts/surfaces/_schema/media-contract.json  imports it
src/lib/media/list.ts:19  scripts/surfaces/_schema/report-images.json  imports it
src/lib/media/surfaces.ts:9  scripts/surfaces/parcel_admin/F08/surfaces/admin_media_upload.content.json  imports it
src/lib/media/surfaces.ts:11  scripts/surfaces/_schema/media-contract.json  imports it
src/lib/placements/preview.ts:15  src/tests/fixtures/surfaces/report/ad_slot_present.web.json  imports it
src/lib/placements/preview.ts:16  src/tests/fixtures/surfaces/report/not_permitted.web.json  imports it
src/lib/report-projection/pictures.ts:15  scripts/surfaces/_schema/report-images.json  imports it
src/lib/report-projection/pictures.ts:16  scripts/surfaces/_schema/report-side-labels.json  imports it
src/lib/surfaces/report/core.ts:20  scripts/surfaces/_schema/report-images.json  imports it

## test (16)
mobile/__tests__/accountPage.behaviour.test.tsx:21  mobile/src/hooks/useParcelLookup.ts  imports it
mobile/__tests__/lotMapPage.behaviour.test.tsx:38  mobile/src/hooks/useParcelLookup.ts  imports it
mobile/__tests__/maxbldAppGate.behaviour.test.tsx:42  mobile/src/hooks/useParcelLookup.ts  imports it
mobile/__tests__/parcelSearchScreen.behaviour.test.tsx:45  mobile/src/hooks/useParcelLookup.ts  imports it
mobile/__tests__/reportChecked.behaviour.test.tsx:39  mobile/src/hooks/useParcelLookup.ts  imports it
mobile/__tests__/reportScreen.gateStability.behaviour.test.tsx:28  mobile/src/hooks/useParcelLookup.ts  imports it
mobile/__tests__/reportScreen.mount.behaviour.test.tsx:40  mobile/src/hooks/useParcelLookup.ts  imports it
mobile/__tests__/semiQuestionPage.behaviour.test.tsx:42  mobile/src/hooks/useParcelLookup.ts  imports it
mobile/__tests__/useAnswerParcelLookup.hook.test.tsx:19  mobile/src/hooks/useParcelLookup.ts  imports it
mobile/__tests__/useParcelLookup.test.ts:43  mobile/src/hooks/useParcelLookup.ts  imports it
src/tests/admin-media.infra.test.ts:71  src/app/api/admin/media/route.ts  imports it
src/tests/admin-media.security.test.ts:51  src/app/api/admin/media/route.ts  imports it
src/tests/report-pictures.logic.test.ts:13  scripts/surfaces/_schema/report-images.json  imports it
src/tests/surfaces/report-compare.logic.test.ts:85  src/tests/fixtures/report-page/props/page_v21.mobile.json  imports it
src/tests/surfaces/report-pictures-render.logic.test.ts:20  scripts/surfaces/_schema/report-images.json  imports it
src/tests/surfaces/report-pictures-render.logic.test.ts:23  scripts/surfaces/report-pictures.ts  imports it

## snapshot or golden (1257)
docs/reports/golden/link_massing/post/cohort-heal.json  scripts/steps/_schema/src-sql-ledger.json  read at src/tests/gate-consumer-registry.infra.test.ts:223
docs/reports/golden/link_massing/post/sources-full-forced-1.json  scripts/steps/_schema/src-sql-ledger.json  read at src/tests/gate-consumer-registry.infra.test.ts:223
docs/reports/golden/link_massing/post/sources-full.json  scripts/steps/_schema/src-sql-ledger.json  read at src/tests/gate-consumer-registry.infra.test.ts:223
docs/reports/golden/link_massing/post/standalone.json  scripts/steps/_schema/src-sql-ledger.json  read at src/tests/gate-consumer-registry.infra.test.ts:223
mobile/__tests__/fixtures/account.situations.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:590 (a reader of 9 Files paths)
mobile/__tests__/fixtures/lotMap.situations.json  mobile/src/hooks/useParcelLookup.ts  read at mobile/__tests__/lotMapPage.behaviour.test.tsx:55
mobile/__tests__/fixtures/parcelSearch.situations.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:165 (a reader of 9 Files paths)
mobile/__tests__/fixtures/parcelSearch.situations.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/search-reports-left.logic.test.ts:107 (a reader of 3 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_account.goldens.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_account.goldens.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:590 (a reader of 9 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_disambiguation_map.goldens.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:158 (a reader of 9 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_disambiguation_map.goldens.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_opening.goldens.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_search.goldens.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:158 (a reader of 9 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_search.goldens.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:261 (a reader of 9 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_search.goldens.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_semi_question.goldens.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:158 (a reader of 9 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_semi_question.goldens.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_wall.goldens.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:158 (a reader of 9 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_wall.goldens.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_wall.goldens.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:595 (a reader of 9 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_tracked_lots.goldens.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
mobile/__tests__/fixtures/surfaces/report_house_details_entry.goldens.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
mobile/__tests__/fixtures/surfaces/report_house_details_entry.goldens.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:885
mobile/__tests__/fixtures/wall.situations.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:595 (a reader of 9 Files paths)
src/tests/fixtures/report-page/entered_used.admin.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/entered_used.admin.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/entered_used.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/entered_used.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/entered_used.pdf.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/entered_used.pdf.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/entered_used.web.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/entered_used.web.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/entered.admin.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/entered.admin.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/entered.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/entered.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/entered.pdf.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:158 (a reader of 9 Files paths)
src/tests/fixtures/report-page/entered.pdf.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/entered.pdf.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/entered.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:158 (a reader of 9 Files paths)
src/tests/fixtures/report-page/entered.web.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/entered.web.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/entry_off.admin.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/entry_off.admin.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/entry_off.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/entry_off.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/entry_off.pdf.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/entry_off.pdf.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/entry_off.web.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/entry_off.web.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/gallery.admin.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/gallery.admin.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/gallery.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/gallery.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/gallery.mobile.json  src/tests/fixtures/report-page/props/page_v21.mobile.json  read at src/tests/parcels-lookup-page.logic.test.ts:281 (a reader of 2 Files paths)
src/tests/fixtures/report-page/gallery.mobile.json  src/tests/fixtures/report-page/props/page_v21.mobile.json  read at src/tests/parcels-lookup-page.logic.test.ts:297 (a reader of 2 Files paths)
src/tests/fixtures/report-page/gallery.pdf.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/gallery.pdf.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/gallery.web.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/gallery.web.json  src/tests/fixtures/report-page/gallery.web.json  read at src/tests/hooks-composition.infra.test.ts:715
src/tests/fixtures/report-page/gallery.web.json  src/tests/fixtures/report-page/gallery.web.json  read at src/tests/surfaces/web-landing.logic.test.ts:453
src/tests/fixtures/report-page/gallery.web.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/lot_view_drawn.admin.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/lot_view_drawn.admin.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/lot_view_drawn.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/lot_view_drawn.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/lot_view_drawn.pdf.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/lot_view_drawn.pdf.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/lot_view_drawn.web.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/lot_view_drawn.web.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/lot_view_edges.admin.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/lot_view_edges.admin.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/lot_view_edges.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/lot_view_edges.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/lot_view_edges.pdf.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/lot_view_edges.pdf.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/lot_view_edges.web.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/lot_view_edges.web.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/lot_view_shape.admin.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/lot_view_shape.admin.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/lot_view_shape.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/lot_view_shape.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/lot_view_shape.pdf.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/lot_view_shape.pdf.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/lot_view_shape.web.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/lot_view_shape.web.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/lot_view_unevaluated.admin.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/lot_view_unevaluated.admin.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/lot_view_unevaluated.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/lot_view_unevaluated.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/lot_view_unevaluated.pdf.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/lot_view_unevaluated.pdf.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/lot_view_unevaluated.web.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/lot_view_unevaluated.web.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/props/checking.mobile.json  mobile/__tests__/reportPage.behaviour.test.tsx  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/checking.mobile.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/backlog/rule-lists.logic.test.ts:1463
src/tests/fixtures/report-page/props/checking.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/props/checking.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:25
src/tests/fixtures/report-page/props/checking.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/props/error_lines.mobile.json  mobile/__tests__/reportPage.behaviour.test.tsx  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/error_lines.mobile.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/backlog/rule-lists.logic.test.ts:1463
src/tests/fixtures/report-page/props/error_lines.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/props/error_lines.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:25
src/tests/fixtures/report-page/props/error_lines.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/props/error.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:158 (a reader of 9 Files paths)
src/tests/fixtures/report-page/props/error.mobile.json  mobile/__tests__/reportPage.behaviour.test.tsx  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/error.mobile.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/backlog/rule-lists.logic.test.ts:1463
src/tests/fixtures/report-page/props/error.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/props/error.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:25
src/tests/fixtures/report-page/props/error.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/props/holding.mobile.json  mobile/__tests__/reportPage.behaviour.test.tsx  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/holding.mobile.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/backlog/rule-lists.logic.test.ts:1463
src/tests/fixtures/report-page/props/holding.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/props/holding.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:25
src/tests/fixtures/report-page/props/holding.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/props/loading.mobile.json  mobile/__tests__/reportPage.behaviour.test.tsx  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/loading.mobile.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/backlog/rule-lists.logic.test.ts:1463
src/tests/fixtures/report-page/props/loading.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/props/loading.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:25
src/tests/fixtures/report-page/props/loading.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/props/miss_lines.mobile.json  mobile/__tests__/reportPage.behaviour.test.tsx  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/miss_lines.mobile.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/backlog/rule-lists.logic.test.ts:1463
src/tests/fixtures/report-page/props/miss_lines.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/props/miss_lines.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:25
src/tests/fixtures/report-page/props/miss_lines.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/props/miss.mobile.json  mobile/__tests__/reportPage.behaviour.test.tsx  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/miss.mobile.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/backlog/rule-lists.logic.test.ts:1463
src/tests/fixtures/report-page/props/miss.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/props/miss.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:25
src/tests/fixtures/report-page/props/miss.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/props/page_all_null.mobile.json  mobile/__tests__/reportPage.behaviour.test.tsx  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/page_all_null.mobile.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/backlog/rule-lists.logic.test.ts:1463
src/tests/fixtures/report-page/props/page_all_null.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/props/page_all_null.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:25
src/tests/fixtures/report-page/props/page_all_null.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/props/page_gallery.mobile.json  mobile/__tests__/reportPage.behaviour.test.tsx  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/page_gallery.mobile.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/backlog/rule-lists.logic.test.ts:1463
src/tests/fixtures/report-page/props/page_gallery.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/props/page_gallery.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:25
src/tests/fixtures/report-page/props/page_gallery.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/props/page_gallery.mobile.json  src/tests/fixtures/report-page/props/ready.mobile.json  read at mobile/__tests__/reportPage.behaviour.test.tsx:1003 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/page_gallery.mobile.json  src/tests/fixtures/report-page/props/ready.mobile.json  read at mobile/__tests__/reportPage.behaviour.test.tsx:1138 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/page_gallery.mobile.json  src/tests/fixtures/report-page/props/ready.mobile.json  read at mobile/__tests__/reportPage.behaviour.test.tsx:1169 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  mobile/__tests__/reportPage.behaviour.test.tsx  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/backlog/rule-lists.logic.test.ts:1463
src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:25
src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:888
src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  src/tests/fixtures/report-page/props/ready.mobile.json  read at mobile/__tests__/reportPage.behaviour.test.tsx:1280 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/page_no_ad.mobile.json  mobile/__tests__/reportPage.behaviour.test.tsx  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/page_no_ad.mobile.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/backlog/rule-lists.logic.test.ts:1463
src/tests/fixtures/report-page/props/page_no_ad.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/props/page_no_ad.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:25
src/tests/fixtures/report-page/props/page_no_ad.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/props/page_not_evaluated.mobile.json  mobile/__tests__/reportPage.behaviour.test.tsx  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/page_not_evaluated.mobile.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/backlog/rule-lists.logic.test.ts:1463
src/tests/fixtures/report-page/props/page_not_evaluated.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/props/page_not_evaluated.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:25
src/tests/fixtures/report-page/props/page_not_evaluated.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/props/page_option_hidden.mobile.json  mobile/__tests__/reportPage.behaviour.test.tsx  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/page_option_hidden.mobile.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/backlog/rule-lists.logic.test.ts:1463
src/tests/fixtures/report-page/props/page_option_hidden.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/props/page_option_hidden.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:25
src/tests/fixtures/report-page/props/page_option_hidden.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/props/page_renovation.mobile.json  mobile/__tests__/reportPage.behaviour.test.tsx  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/page_renovation.mobile.json  mobile/src/hooks/useParcelLookup.ts  read at mobile/__tests__/reportChecked.behaviour.test.tsx:508 (a reader of 4 Files paths)
src/tests/fixtures/report-page/props/page_renovation.mobile.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/backlog/rule-lists.logic.test.ts:1463
src/tests/fixtures/report-page/props/page_renovation.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/props/page_renovation.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:25
src/tests/fixtures/report-page/props/page_renovation.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/props/page_v21.mobile.json  mobile/__tests__/reportPage.behaviour.test.tsx  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/page_v21.mobile.json  mobile/src/hooks/useParcelLookup.ts  read at mobile/__tests__/reportChecked.behaviour.test.tsx:55 (a reader of 4 Files paths)
src/tests/fixtures/report-page/props/page_v21.mobile.json  mobile/src/hooks/useParcelLookup.ts  read at mobile/__tests__/reportScreen.gateStability.behaviour.test.tsx:35 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/page_v21.mobile.json  mobile/src/hooks/useParcelLookup.ts  read at mobile/__tests__/reportScreen.mount.behaviour.test.tsx:56 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/page_v21.mobile.json  mobile/src/hooks/useParcelLookup.ts  read at mobile/__tests__/useParcelLookup.test.ts:177 (a reader of 2 Files paths)
src/tests/fixtures/report-page/props/page_v21.mobile.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/backlog/rule-lists.logic.test.ts:1463
src/tests/fixtures/report-page/props/page_v21.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/props/page_v21.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:25
src/tests/fixtures/report-page/props/page_v21.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/props/page_v21.mobile.json  src/tests/fixtures/report-page/props/page_v21.mobile.json  read at src/tests/mctest/sweep.logic.test.ts:35
src/tests/fixtures/report-page/props/page_v21.mobile.json  src/tests/fixtures/report-page/props/page_v21.mobile.json  read at src/tests/parcels-lookup-page.logic.test.ts:73 (a reader of 2 Files paths)
src/tests/fixtures/report-page/props/ready.mobile.json  mobile/__tests__/reportPage.behaviour.test.tsx  read at src/tests/backlog/check-lane-close.logic.test.ts:2641 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/ready.mobile.json  mobile/__tests__/reportPage.behaviour.test.tsx  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/ready.mobile.json  mobile/src/hooks/useParcelLookup.ts  read at mobile/__tests__/reportChecked.behaviour.test.tsx:52 (a reader of 4 Files paths)
src/tests/fixtures/report-page/props/ready.mobile.json  mobile/src/hooks/useParcelLookup.ts  read at mobile/__tests__/reportChecked.behaviour.test.tsx:80 (a reader of 4 Files paths)
src/tests/fixtures/report-page/props/ready.mobile.json  mobile/src/hooks/useParcelLookup.ts  read at mobile/__tests__/reportScreen.gateStability.behaviour.test.tsx:36 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/ready.mobile.json  mobile/src/hooks/useParcelLookup.ts  read at mobile/__tests__/reportScreen.mount.behaviour.test.tsx:275 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/ready.mobile.json  mobile/src/hooks/useParcelLookup.ts  read at mobile/__tests__/reportScreen.mount.behaviour.test.tsx:352 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/ready.mobile.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/backlog/rule-lists.logic.test.ts:1463
src/tests/fixtures/report-page/props/ready.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/props/ready.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:25
src/tests/fixtures/report-page/props/ready.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/props/ready.mobile.json  src/tests/fixtures/report-page/props/ready.mobile.json  read at mobile/__tests__/reportPage.behaviour.test.tsx:498 (a reader of 3 Files paths)
src/tests/fixtures/report-page/renovation.admin.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/renovation.admin.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/renovation.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/renovation.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/renovation.pdf.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/renovation.pdf.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/renovation.web.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/renovation.web.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/v21.admin.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:158 (a reader of 9 Files paths)
src/tests/fixtures/report-page/v21.admin.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/v21.admin.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/v21.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:158 (a reader of 9 Files paths)
src/tests/fixtures/report-page/v21.mobile.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/v21.mobile.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/v21.pdf.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/v21.pdf.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/v21.web.json  src/tests/fixtures/report-page/entered.admin.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 56 Files paths)
src/tests/fixtures/report-page/v21.web.json  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  read at mobile/__tests__/reportScreens.golden.test.ts:402
src/tests/fixtures/report-page/v21.web.json  src/tests/fixtures/report-page/v21.web.json  read at src/tests/surfaces/report-neighbourhood-source.logic.test.ts:125
src/tests/fixtures/report-page/v21.web.json  src/tests/fixtures/report-page/v21.web.json  read at src/tests/surfaces/report-projects-part.logic.test.ts:27
src/tests/fixtures/report-page/v21.web.json  src/tests/fixtures/report-page/v21.web.json  read at src/tests/surfaces/report-shell-fields.logic.test.ts:68
src/tests/fixtures/surfaces/admin_advertiser_entry/error.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/admin_advertiser_entry/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/admin_advertiser_entry/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/admin_advertiser_entry/hit.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/admin_advertiser_entry/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/admin_advertiser_entry/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/admin_advertiser_entry/loading.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/admin_advertiser_entry/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/admin_advertiser_entry/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/admin_advertiser_entry/offline.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/offline.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/admin_advertiser_entry/offline.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/admin_advertiser_entry/offline.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/admin_advertiser_entry/static.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/admin_advertiser_entry/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/admin_advertiser_entry/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/admin_advertiser_entry/unauthorized.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/admin_advertiser_entry/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/admin_advertiser_entry/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/admin_lot_size_revert/error.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/admin_lot_size_revert/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/admin_lot_size_revert/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/admin_lot_size_revert/hit.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/admin_lot_size_revert/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/admin_lot_size_revert/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/admin_lot_size_revert/loading.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/admin_lot_size_revert/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/admin_lot_size_revert/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/admin_lot_size_revert/offline.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/offline.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/admin_lot_size_revert/offline.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/admin_lot_size_revert/offline.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/admin_lot_size_revert/static.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/admin_lot_size_revert/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/admin_lot_size_revert/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/admin_lot_size_revert/unauthorized.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/admin_lot_size_revert/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/admin_lot_size_revert/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/admin_media_delete/error.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/admin_media_delete/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/admin_media_delete/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/admin_media_delete/hit.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/admin_media_delete/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/admin_media_delete/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/admin_media_delete/loading.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/admin_media_delete/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/admin_media_delete/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/admin_media_delete/static.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/admin_media_delete/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/admin_media_delete/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/admin_media_upload/error.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/admin_media_upload/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/admin_media_upload/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/admin_media_upload/hit.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/admin_media_upload/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/admin_media_upload/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/admin_media_upload/loading.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/admin_media_upload/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/admin_media_upload/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/admin_media_upload/offline.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/offline.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/admin_media_upload/offline.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/admin_media_upload/offline.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/admin_media_upload/static.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/admin_media_upload/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/admin_media_upload/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/admin_media_upload/unauthorized.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/admin_media_upload/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/admin_media_upload/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/admin_media/degraded.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/admin_media/degraded.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/admin_media/degraded.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/admin_media/degraded.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/admin_media/empty.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/admin_media/empty.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/admin_media/empty.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/admin_media/empty.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/admin_media/error.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/admin_media/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/admin_media/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/admin_media/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/admin_media/hit.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:158 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/admin_media/hit.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/admin_media/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/admin_media/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/admin_media/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/admin_media/hit.web.json  scripts/surfaces/_schema/media-contract.json  read at src/tests/surfaces/contract-binding.logic.test.ts:64 (a reader of 4 Files paths)
src/tests/fixtures/surfaces/admin_media/offline.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/admin_media/offline.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/admin_media/offline.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/admin_media/offline.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/admin_media/partial.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/admin_media/partial.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/admin_media/partial.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/admin_media/partial.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/admin_media/unauthorized.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/admin_media/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/admin_media/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/admin_media/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/admin_offers/empty.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/admin_offers/empty.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/admin_offers/empty.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/admin_offers/empty.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/admin_offers/error.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/admin_offers/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/admin_offers/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/admin_offers/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/admin_offers/hit.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/admin_offers/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/admin_offers/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/admin_offers/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/admin_offers/offline.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/admin_offers/offline.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/admin_offers/offline.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/admin_offers/offline.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/admin_offers/unauthorized.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/admin_offers/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/admin_offers/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/admin_offers/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/admin_placements/error.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/admin_placements/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/admin_placements/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/admin_placements/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/admin_placements/hit.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/admin_placements/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/admin_placements/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/admin_placements/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/admin_placements/loading.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/admin_placements/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/admin_placements/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/admin_placements/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/admin_placements/offline.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/admin_placements/offline.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/admin_placements/offline.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/admin_placements/offline.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/admin_placements/static.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/admin_placements/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/admin_placements/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/admin_placements/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/admin_placements/unauthorized.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/admin_placements/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/admin_placements/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/admin_placements/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_account/degraded.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/degraded.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:593 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/degraded.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_account/degraded.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_account/degraded.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_account/empty.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/empty.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_account/empty.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_account/empty.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_account/error.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/error.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_account/error.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_account/error.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_account/hit.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/hit.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_account/hit.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_account/hit.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_account/loading.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/loading.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_account/loading.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_account/loading.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_account/plan_only.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/plan_only.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_account/plan_only.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_account/plan_only.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_account/static.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/static.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_account/static.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_account/static.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/error.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/error.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/error.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/error.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/intersection.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/intersection.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/intersection.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/intersection.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/loading.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/loading.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/loading.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/loading.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_2.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_2.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_2.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_2.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_3plus.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_3plus.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_3plus.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_3plus.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/rate_limited.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/rate_limited.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/rate_limited.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/rate_limited.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/redirect.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/redirect.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/redirect.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/redirect.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/schema_drift.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/schema_drift.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/schema_drift.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/schema_drift.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/too_many_lots.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/too_many_lots.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/too_many_lots.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/too_many_lots.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unauthorized.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unauthorized.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unauthorized.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unauthorized.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unlinked.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unlinked.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unlinked.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unlinked.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_opening/empty.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/empty.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_opening/empty.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_opening/empty.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_opening/error.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/error.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_opening/error.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_opening/error.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_opening/loading.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/loading.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_opening/loading.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_opening/loading.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_opening/miss.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/miss.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_opening/miss.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_opening/miss.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_opening/offline.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/offline.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_opening/offline.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_opening/offline.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_opening/unauthorized.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/unauthorized.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_opening/unauthorized.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_opening/unauthorized.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.mobile.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/search-reports-left.logic.test.ts:29 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.web.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/search-reports-left.logic.test.ts:29 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/empty.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/empty.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_search/empty.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_search/empty.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_search/empty.mobile.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/search-reports-left.logic.test.ts:29 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/empty.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/empty.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_search/empty.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_search/empty.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_search/empty.web.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/search-reports-left.logic.test.ts:29 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/error.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/error.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_search/error.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_search/error.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_search/error.mobile.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/search-reports-left.logic.test.ts:29 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/error.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_search/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_search/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_search/error.web.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/search-reports-left.logic.test.ts:29 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/loading.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/loading.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_search/loading.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_search/loading.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_search/loading.mobile.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/search-reports-left.logic.test.ts:29 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/loading.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_search/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_search/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_search/loading.web.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/search-reports-left.logic.test.ts:29 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/miss.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/miss.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_search/miss.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_search/miss.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_search/miss.mobile.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/search-reports-left.logic.test.ts:29 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/miss.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/miss.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_search/miss.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_search/miss.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_search/miss.web.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/search-reports-left.logic.test.ts:29 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.mobile.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/search-reports-left.logic.test.ts:29 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.web.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/search-reports-left.logic.test.ts:29 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.mobile.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/search-reports-left.logic.test.ts:29 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.web.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/search-reports-left.logic.test.ts:29 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.mobile.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/search-reports-left.logic.test.ts:29 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.web.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/search-reports-left.logic.test.ts:29 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.mobile.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/search-reports-left.logic.test.ts:29 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.web.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/search-reports-left.logic.test.ts:29 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/static.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/static.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_search/static.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_search/static.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_search/static.mobile.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/search-reports-left.logic.test.ts:29 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/static.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_search/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_search/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_search/static.web.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/search-reports-left.logic.test.ts:29 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.mobile.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/search-reports-left.logic.test.ts:29 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.web.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/search-reports-left.logic.test.ts:29 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.mobile.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/search-reports-left.logic.test.ts:29 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.web.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/search-reports-left.logic.test.ts:29 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/answered.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/answered.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_semi_question/answered.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_semi_question/answered.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_semi_question/ask.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/ask.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_semi_question/ask.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_semi_question/ask.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_semi_question/error.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/error.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_semi_question/error.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_semi_question/error.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_semi_question/loading.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/loading.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_semi_question/loading.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_semi_question/loading.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_semi_question/rate_limited.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/rate_limited.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_semi_question/rate_limited.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_semi_question/rate_limited.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_semi_question/redirect.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/redirect.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_semi_question/redirect.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_semi_question/redirect.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_semi_question/schema_drift.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/schema_drift.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_semi_question/schema_drift.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_semi_question/schema_drift.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_semi_question/unauthorized.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/unauthorized.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_semi_question/unauthorized.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_semi_question/unauthorized.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_wall/error.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/error.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:595 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/error.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_wall/error.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_wall/error.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_wall/rate_limited.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/rate_limited.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_wall/rate_limited.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_wall/rate_limited.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_wall/unauthorized.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/unauthorized.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_wall/unauthorized.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_wall/unauthorized.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_tracked_lots/edge_rows.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/edge_rows.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_tracked_lots/edge_rows.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_tracked_lots/edge_rows.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_tracked_lots/empty.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/empty.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_tracked_lots/empty.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_tracked_lots/empty.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_tracked_lots/error.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/error.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_tracked_lots/error.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_tracked_lots/error.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_tracked_lots/loading.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/loading.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_tracked_lots/loading.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_tracked_lots/loading.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_tracked_lots/lots.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/lots.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_tracked_lots/lots.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_tracked_lots/lots.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_tracked_lots/manage.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/manage.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_tracked_lots/manage.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_tracked_lots/manage.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_tracked_lots/offline.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/offline.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_tracked_lots/offline.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_tracked_lots/offline.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_tracked_lots/remove_failed.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/remove_failed.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_tracked_lots/remove_failed.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_tracked_lots/remove_failed.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report_house_details_entry/error.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/error.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report_house_details_entry/error.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report_house_details_entry/error.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report_house_details_entry/error.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report_house_details_entry/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report_house_details_entry/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report_house_details_entry/hit.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/hit.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report_house_details_entry/hit.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report_house_details_entry/hit.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report_house_details_entry/hit.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report_house_details_entry/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report_house_details_entry/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report_house_details_entry/loading.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/loading.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report_house_details_entry/loading.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report_house_details_entry/loading.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report_house_details_entry/loading.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report_house_details_entry/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report_house_details_entry/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report_house_details_entry/offline.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/offline.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report_house_details_entry/offline.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report_house_details_entry/offline.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report_house_details_entry/offline.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/offline.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report_house_details_entry/offline.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report_house_details_entry/offline.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report_house_details_entry/static.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/static.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report_house_details_entry/static.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report_house_details_entry/static.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report_house_details_entry/static.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report_house_details_entry/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report_house_details_entry/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report_house_details_entry/unauthorized.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/unauthorized.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report_house_details_entry/unauthorized.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report_house_details_entry/unauthorized.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report_house_details_entry/unauthorized.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report_house_details_entry/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report_house_details_entry/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report_lot_size_entry_area/error.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report_lot_size_entry_area/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report_lot_size_entry_area/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report_lot_size_entry_area/hit.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report_lot_size_entry_area/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report_lot_size_entry_area/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report_lot_size_entry_area/loading.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report_lot_size_entry_area/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report_lot_size_entry_area/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report_lot_size_entry_area/offline.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/offline.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report_lot_size_entry_area/offline.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report_lot_size_entry_area/offline.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report_lot_size_entry_area/static.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report_lot_size_entry_area/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report_lot_size_entry_area/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report_lot_size_entry_area/unauthorized.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report_lot_size_entry_area/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report_lot_size_entry_area/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report_lot_size_entry/error.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report_lot_size_entry/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report_lot_size_entry/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report_lot_size_entry/hit.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report_lot_size_entry/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report_lot_size_entry/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report_lot_size_entry/loading.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report_lot_size_entry/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report_lot_size_entry/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report_lot_size_entry/offline.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/offline.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report_lot_size_entry/offline.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report_lot_size_entry/offline.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report_lot_size_entry/static.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report_lot_size_entry/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report_lot_size_entry/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report_lot_size_entry/unauthorized.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report_lot_size_entry/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report_lot_size_entry/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 83 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 83 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 83 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/ad_slot_absent.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/ad_slot_absent.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/ad_slot_absent.web.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 83 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.admin.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/ad_slot_present.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/ad_slot_present.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/ad_slot_present.admin.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 83 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 83 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 83 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/ad_slot_present.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/ad_slot_present.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/ad_slot_present.web.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 83 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.web.json  src/tests/fixtures/surfaces/report/ad_slot_present.web.json  read at src/tests/placements-preview.logic.test.ts:55
src/tests/fixtures/surfaces/report/at_least.admin.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/at_least.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/at_least.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/at_least.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/at_least.admin.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 83 Files paths)
src/tests/fixtures/surfaces/report/at_least.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/at_least.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/at_least.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/at_least.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/at_least.mobile.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 83 Files paths)
src/tests/fixtures/surfaces/report/at_least.pdf.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/at_least.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/at_least.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/at_least.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/at_least.pdf.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 83 Files paths)
src/tests/fixtures/surfaces/report/at_least.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/at_least.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/at_least.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/at_least.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/at_least.web.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 83 Files paths)
src/tests/fixtures/surfaces/report/error.admin.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/error.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/error.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/error.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/error.admin.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 83 Files paths)
src/tests/fixtures/surfaces/report/error.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/error.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/error.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/error.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/error.mobile.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 83 Files paths)
src/tests/fixtures/surfaces/report/error.pdf.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/error.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/error.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/error.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/error.pdf.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 83 Files paths)
src/tests/fixtures/surfaces/report/error.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/error.web.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 83 Files paths)
src/tests/fixtures/surfaces/report/images_empty.admin.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/images_empty.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/images_empty.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/images_empty.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/images_empty.admin.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 83 Files paths)
src/tests/fixtures/surfaces/report/images_empty.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/images_empty.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/images_empty.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/images_empty.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/images_empty.mobile.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 83 Files paths)
src/tests/fixtures/surfaces/report/images_empty.pdf.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/images_empty.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/images_empty.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/images_empty.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/images_empty.pdf.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 83 Files paths)
src/tests/fixtures/surfaces/report/images_empty.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/images_empty.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/images_empty.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/images_empty.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/images_empty.web.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 83 Files paths)
src/tests/fixtures/surfaces/report/images_present.admin.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/images_present.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/images_present.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/images_present.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/images_present.admin.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 83 Files paths)
src/tests/fixtures/surfaces/report/images_present.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/images_present.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/images_present.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/images_present.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/images_present.mobile.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 83 Files paths)
src/tests/fixtures/surfaces/report/images_present.pdf.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/images_present.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/images_present.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/images_present.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/images_present.pdf.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 83 Files paths)
src/tests/fixtures/surfaces/report/images_present.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/images_present.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/images_present.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/images_present.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/images_present.web.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 83 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 83 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 83 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 83 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/loading_checked_gated.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/loading_checked_gated.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/loading_checked_gated.web.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 83 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.admin.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/loading_checked.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/loading_checked.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/loading_checked.admin.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 83 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/loading_checked.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/loading_checked.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/loading_checked.mobile.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 83 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.pdf.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/loading_checked.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/loading_checked.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/loading_checked.pdf.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 83 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/loading_checked.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/loading_checked.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/loading_checked.web.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 83 Files paths)
src/tests/fixtures/surfaces/report/loading.admin.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/loading.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/loading.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/loading.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/loading.admin.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 83 Files paths)
src/tests/fixtures/surfaces/report/loading.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/loading.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/loading.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/loading.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/loading.mobile.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 83 Files paths)
src/tests/fixtures/surfaces/report/loading.pdf.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/loading.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/loading.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/loading.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/loading.pdf.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 83 Files paths)
src/tests/fixtures/surfaces/report/loading.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/loading.web.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 83 Files paths)
src/tests/fixtures/surfaces/report/miss.admin.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/miss.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/miss.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/miss.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/miss.admin.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 83 Files paths)
src/tests/fixtures/surfaces/report/miss.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/miss.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/miss.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/miss.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/miss.mobile.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 83 Files paths)
src/tests/fixtures/surfaces/report/miss.pdf.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/miss.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/miss.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/miss.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/miss.pdf.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 83 Files paths)
src/tests/fixtures/surfaces/report/miss.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/miss.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/miss.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/miss.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/miss.web.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 83 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.admin.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/not_buildable.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/not_buildable.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/not_buildable.admin.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 83 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/not_buildable.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/not_buildable.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/not_buildable.mobile.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 83 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.pdf.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/not_buildable.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/not_buildable.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/not_buildable.pdf.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 83 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/not_buildable.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/not_buildable.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/not_buildable.web.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 83 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.admin.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/not_evaluated.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/not_evaluated.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/not_evaluated.admin.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 83 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/not_evaluated.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/not_evaluated.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/not_evaluated.mobile.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 83 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.pdf.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/not_evaluated.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/not_evaluated.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/not_evaluated.pdf.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 83 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/not_evaluated.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/not_evaluated.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/not_evaluated.web.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 83 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.admin.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/not_modelled.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/not_modelled.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/not_modelled.admin.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 83 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/not_modelled.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/not_modelled.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/not_modelled.mobile.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 83 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.pdf.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/not_modelled.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/not_modelled.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/not_modelled.pdf.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 83 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/not_modelled.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/not_modelled.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/not_modelled.web.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 83 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.admin.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/not_permitted.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/not_permitted.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/not_permitted.admin.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 83 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/not_permitted.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/not_permitted.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/not_permitted.mobile.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 83 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.pdf.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/not_permitted.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/not_permitted.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/not_permitted.pdf.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 83 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/not_permitted.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/not_permitted.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/not_permitted.web.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 83 Files paths)
src/tests/fixtures/surfaces/report/permitted.admin.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/permitted.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/permitted.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/permitted.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/permitted.admin.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 83 Files paths)
src/tests/fixtures/surfaces/report/permitted.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/permitted.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/permitted.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/permitted.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/permitted.mobile.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 83 Files paths)
src/tests/fixtures/surfaces/report/permitted.pdf.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/permitted.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/permitted.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/permitted.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/permitted.pdf.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 83 Files paths)
src/tests/fixtures/surfaces/report/permitted.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/permitted.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/permitted.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/permitted.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/permitted.web.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 83 Files paths)
src/tests/fixtures/surfaces/report/states.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:165 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/states.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/states.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/states.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/states.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/states.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 83 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.admin.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/variant_flat.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/variant_flat.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/variant_flat.admin.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 83 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/variant_flat.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/variant_flat.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/variant_flat.mobile.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 83 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.pdf.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/variant_flat.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/variant_flat.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/variant_flat.pdf.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 83 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/variant_flat.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/variant_flat.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/variant_flat.web.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 83 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 83 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 83 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 83 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/variant_pitched_a.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/variant_pitched_a.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/variant_pitched_a.web.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 83 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 83 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 83 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 83 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/variant_pitched_b.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/variant_pitched_b.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/variant_pitched_b.web.json  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 83 Files paths)
src/tests/fixtures/surfaces/web_account_delete/error.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/web_account_delete/error.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:592 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/web_account_delete/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/web_account_delete/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/web_account_delete/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/web_account_delete/static.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/web_account_delete/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/web_account_delete/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/web_account_delete/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/web_account_delete/unauthorized.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/web_account_delete/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/web_account_delete/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/web_account_delete/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/web_account/degraded.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/web_account/degraded.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:592 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/web_account/degraded.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/web_account/degraded.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/web_account/degraded.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/web_account/empty.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/web_account/empty.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/web_account/empty.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/web_account/empty.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/web_account/error.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/web_account/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/web_account/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/web_account/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/web_account/hit.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/web_account/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/web_account/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/web_account/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/web_account/miss.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/web_account/miss.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/web_account/miss.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/web_account/miss.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/web_account/partial.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/web_account/partial.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/web_account/partial.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/web_account/partial.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/web_account/unauthorized.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/web_account/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/web_account/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/web_account/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/web_checkout_cancel/static.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/web_checkout_cancel/static.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:592 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/web_checkout_cancel/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/web_checkout_cancel/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/web_checkout_cancel/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/web_checkout_success/hit.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/hit.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:592 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/web_checkout_success/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/web_checkout_success/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/web_checkout_success/loading.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/web_checkout_success/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/web_checkout_success/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/web_checkout_success/miss.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/miss.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/web_checkout_success/miss.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/web_checkout_success/miss.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/web_checkout_success/static.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/web_checkout_success/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/web_checkout_success/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/web_help/static.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/web_help/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/web_help/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/web_help/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/web_landing/degraded.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/web_landing/degraded.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/web_landing/degraded.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/web_landing/degraded.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/web_landing/static.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:158 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/web_landing/static.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/web_landing/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/web_landing/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/web_landing/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/web_maxbld_error/error.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/web_maxbld_error/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/web_maxbld_error/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/web_maxbld_error/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/web_maxbld_error/miss.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/web_maxbld_error/miss.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/web_maxbld_error/miss.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/web_maxbld_error/miss.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/web_plans/degraded.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/web_plans/degraded.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/web_plans/degraded.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/web_plans/degraded.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/web_plans/empty.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/web_plans/empty.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/web_plans/empty.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/web_plans/empty.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/web_plans/error.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/web_plans/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/web_plans/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/web_plans/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/web_plans/hit.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/web_plans/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/web_plans/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/web_plans/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/web_plans/partial.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/web_plans/partial.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/web_plans/partial.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/web_plans/partial.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/web_plans/static.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/web_plans/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/web_plans/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/web_plans/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/web_plans/unauthorized.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/web_plans/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/web_plans/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/web_plans/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/web_privacy/static.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/web_privacy/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/web_privacy/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/web_privacy/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/web_terms/static.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/web_terms/static.web.json  docs/reports/generated/127-surface-registry.md  read at src/tests/backlog/rule-lists-table.logic.test.ts:566 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/web_terms/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/web_terms/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/web_terms/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156

## count or pin (220)
mobile/__tests__/reportChecked.behaviour.test.tsx:52  src/tests/fixtures/report-page/props/ready.mobile.json  names it as a string
mobile/__tests__/reportChecked.behaviour.test.tsx:55  src/tests/fixtures/report-page/props/page_v21.mobile.json  names it as a string
mobile/__tests__/reportChecked.behaviour.test.tsx:80  src/tests/fixtures/report-page/props/ready.mobile.json  names it as a string
mobile/__tests__/reportChecked.behaviour.test.tsx:508  src/tests/fixtures/report-page/props/page_renovation.mobile.json  names it as a string
mobile/__tests__/reportPage.behaviour.test.tsx:498  src/tests/fixtures/report-page/props/ready.mobile.json  names it as a string
mobile/__tests__/reportPage.behaviour.test.tsx:1003  src/tests/fixtures/report-page/props/page_gallery.mobile.json  names it as a string
mobile/__tests__/reportPage.behaviour.test.tsx:1138  src/tests/fixtures/report-page/props/page_gallery.mobile.json  names it as a string
mobile/__tests__/reportPage.behaviour.test.tsx:1169  src/tests/fixtures/report-page/props/page_gallery.mobile.json  names it as a string
mobile/__tests__/reportPage.behaviour.test.tsx:1280  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  names it as a string
mobile/__tests__/reportScreen.gateStability.behaviour.test.tsx:35  src/tests/fixtures/report-page/props/page_v21.mobile.json  names it as a string
mobile/__tests__/reportScreen.gateStability.behaviour.test.tsx:36  src/tests/fixtures/report-page/props/ready.mobile.json  names it as a string
mobile/__tests__/reportScreen.mount.behaviour.test.tsx:56  src/tests/fixtures/report-page/props/page_v21.mobile.json  names it as a string
mobile/__tests__/reportScreen.mount.behaviour.test.tsx:275  src/tests/fixtures/report-page/props/ready.mobile.json  names it as a string
mobile/__tests__/reportScreen.mount.behaviour.test.tsx:352  src/tests/fixtures/report-page/props/ready.mobile.json  names it as a string
mobile/__tests__/reportScreens.golden.test.ts:888  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  names it as a string
mobile/__tests__/spec99.mandates.lint.test.ts:32  docs/specs/03-mobile/99_mobile_state_architecture.md  names it as a string
mobile/__tests__/useParcelLookup.test.ts:177  src/tests/fixtures/report-page/props/page_v21.mobile.json  names it as a string
src/tests/admin-media.infra.test.ts:576  src/app/api/admin/media/route.ts  names it as a string
src/tests/backlog/check-lane-close.logic.test.ts:2639  mobile/__tests__/reportPage.behaviour.test.tsx  names it as a string
src/tests/backlog/check-lane-close.logic.test.ts:2640  mobile/src/hooks/useParcelLookup.ts  names it as a string
src/tests/backlog/check-lane-close.logic.test.ts:2641  src/tests/fixtures/report-page/props/ready.mobile.json  names it as a string
src/tests/backlog/check-lane-close.logic.test.ts:2662  mobile/src/hooks/useParcelLookup.ts  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:38  docs/reports/generated/127-surface-registry.md  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:99  scripts/surfaces/_schema/census/contracts.json  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:120  src/app/api/admin/media/route.ts  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:158  docs/reports/generated/127-surface-registry.md  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:158  src/tests/fixtures/report-page/entered.pdf.json  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:158  src/tests/fixtures/report-page/entered.web.json  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:158  src/tests/fixtures/report-page/props/error.mobile.json  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:158  src/tests/fixtures/report-page/v21.admin.json  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:158  src/tests/fixtures/report-page/v21.mobile.json  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:165  src/tests/fixtures/surfaces/report/states.json  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:567  docs/reports/generated/127-surface-registry.md  names it as a string
src/tests/backlog/rule-lists.logic.test.ts:65  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  names it as a string
src/tests/backlog/rule-lists.logic.test.ts:1230  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  names it as a string
src/tests/consumer-parcel-lookup.infra.test.ts:139  scripts/surfaces/_schema/census/contracts.json  names it as a string
src/tests/db/media-assets.db.test.ts:197  src/app/api/admin/media/route.ts  names it as a string
src/tests/fix-tune.logic.test.ts:29  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  names it as a string
src/tests/fix-tune.logic.test.ts:30  mobile/src/hooks/useParcelLookup.ts  names it as a string
src/tests/fix-tune.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:43)  mobile/src/hooks/useParcelLookup.ts  pin row
src/tests/gate-consumer-registry.infra.test.ts:382  scripts/steps/_schema/src-sql-ledger.json  names it as a string
src/tests/hooks-composition.infra.test.ts:715  src/tests/fixtures/report-page/gallery.web.json  names it as a string
src/tests/mctest/sweep.logic.test.ts:35  src/tests/fixtures/report-page/props/page_v21.mobile.json  names it as a string
src/tests/media-contract.logic.test.ts:36  scripts/surfaces/_schema/report-images.json  names it as a string
src/tests/media-contract.logic.test.ts:346  scripts/surfaces/parcel_admin/F08/surfaces/admin_media_upload.content.json  names it as a string
src/tests/migration-341-media-assets-picture-role.infra.test.ts:17  src/app/api/admin/media/route.ts  names it as a string
src/tests/non-null-assertion-comment.logic.test.ts:40  mobile/src/hooks/useParcelLookup.ts  names it as a string
src/tests/parcel-tool-meter.logic.test.ts:334  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  names it as a string
src/tests/parcels-lookup-page.logic.test.ts:73  src/tests/fixtures/report-page/props/page_v21.mobile.json  names it as a string
src/tests/parcels-lookup-page.logic.test.ts:281  src/tests/fixtures/report-page/gallery.mobile.json  names it as a string
src/tests/parcels-lookup-page.logic.test.ts:297  src/tests/fixtures/report-page/gallery.mobile.json  names it as a string
src/tests/placements-preview.logic.test.ts:55  src/tests/fixtures/surfaces/report/ad_slot_present.web.json  names it as a string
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
src/tests/report-pictures.logic.test.ts:554  scripts/surfaces/_schema/report-side-labels.json  names it as a string
src/tests/spec-notes-1b.logic.test.ts:17  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  names it as a string
src/tests/spec-notes-1b.logic.test.ts:19  scripts/surfaces/_schema/census/contracts.json  names it as a string
src/tests/spec-notes-1b.logic.test.ts:21  docs/specs/02-web-admin/126_maxbld_surface_standard.md  names it as a string
src/tests/surface-registry.infra.test.ts:27  docs/reports/generated/127-surface-registry.md  names it as a string
src/tests/surfaces/contract-binding.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:53)  scripts/surfaces/_schema/census/contracts.json  pin row
src/tests/surfaces/contract-binding.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:53)  scripts/surfaces/_schema/media-contract.json  pin row
src/tests/surfaces/contract-binding.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:53)  scripts/surfaces/_schema/report-images.json  pin row
src/tests/surfaces/contract-binding.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:53)  scripts/surfaces/_schema/report-side-labels.json  pin row
src/tests/surfaces/mcfrontend-status.infra.test.ts:13  docs/specs/02-web-admin/126_maxbld_surface_standard.md  names it as a string
src/tests/surfaces/render-smoke.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:58)  scripts/surfaces/_schema/census/contracts.json  pin row
src/tests/surfaces/render-smoke.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:58)  scripts/surfaces/_schema/media-contract.json  pin row
src/tests/surfaces/render-smoke.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:58)  scripts/surfaces/_schema/report-images.json  pin row
src/tests/surfaces/render-smoke.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:58)  scripts/surfaces/_schema/report-side-labels.json  pin row
src/tests/surfaces/report-image-select.logic.test.ts:18  scripts/surfaces/_schema/report-images.json  names it as a string
src/tests/surfaces/report-image-select.regression.test.ts:12  scripts/surfaces/_schema/report-images.json  names it as a string
src/tests/surfaces/report-neighbourhood-source.logic.test.ts:125  src/tests/fixtures/report-page/v21.web.json  names it as a string
src/tests/surfaces/report-projects-part.logic.test.ts:27  src/tests/fixtures/report-page/v21.web.json  names it as a string
src/tests/surfaces/report-shell-fields.logic.test.ts:68  src/tests/fixtures/report-page/v21.web.json  names it as a string
src/tests/surfaces/rules-acc-notes.logic.test.ts:17  docs/specs/02-web-admin/126_maxbld_surface_standard.md  names it as a string
src/tests/surfaces/screen-fixture.ts:48  docs/specs/02-web-admin/126_maxbld_surface_standard.md  names it as a string
src/tests/surfaces/search-reports-left.logic.test.ts:30  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  names it as a string
src/tests/surfaces/search-reports-left.logic.test.ts:138  mobile/src/hooks/useParcelLookup.ts  names it as a string
src/tests/surfaces/search-reports-left.logic.test.ts:140  mobile/src/hooks/useParcelLookup.ts  names it as a string
src/tests/surfaces/search-reports-left.logic.test.ts:141  mobile/src/hooks/useParcelLookup.ts  names it as a string
src/tests/surfaces/search-reports-left.logic.test.ts:145  scripts/surfaces/_schema/census/contracts.json  names it as a string
src/tests/surfaces/search-reports-left.logic.test.ts:167  mobile/src/hooks/useParcelLookup.ts  names it as a string
src/tests/surfaces/search-reports-left.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:48)  mobile/src/hooks/useParcelLookup.ts  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  scripts/surfaces/_schema/census/contracts.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  scripts/surfaces/_schema/media-contract.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  scripts/surfaces/_schema/report-images.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  scripts/surfaces/_schema/report-side-labels.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  scripts/surfaces/parcel_admin/F08/contracts/contract_admin_media_delete.descriptor.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  scripts/surfaces/parcel_admin/F08/contracts/contract_admin_media_list.descriptor.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  scripts/surfaces/parcel_admin/F08/contracts/contract_admin_media_upload.descriptor.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  scripts/surfaces/parcel_admin/F08/surfaces/admin_media_upload.content.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  scripts/surfaces/report-pictures.ts  pin row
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
src/tests/surfaces/web-landing.logic.test.ts:453  src/tests/fixtures/report-page/gallery.web.json  names it as a string

## generated output (136)
scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json  scripts/surfaces/_schema/media-contract.json  written by scripts/surfaces/report-page-capture.ts (run npx tsx scripts/surfaces/report-page-capture.ts; check npx tsx scripts/surfaces/report-page-capture.ts --check), which reaches it at src/lib/media/contract.ts:15
scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json  scripts/surfaces/_schema/report-images.json  written by scripts/surfaces/report-page-capture.ts (run npx tsx scripts/surfaces/report-page-capture.ts; check npx tsx scripts/surfaces/report-page-capture.ts --check), which reaches it at src/lib/surfaces/report/core.ts:20
scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json  scripts/surfaces/_schema/report-side-labels.json  written by scripts/surfaces/report-page-capture.ts (run npx tsx scripts/surfaces/report-page-capture.ts; check npx tsx scripts/surfaces/report-page-capture.ts --check), which reaches it at src/lib/report-projection/pictures.ts:16
src/tests/fixtures/report-page/  scripts/surfaces/_schema/media-contract.json  written by scripts/surfaces/report-page-capture.ts (run npx tsx scripts/surfaces/report-page-capture.ts; check npx tsx scripts/surfaces/report-page-capture.ts --check), which reaches it at src/lib/media/contract.ts:15
src/tests/fixtures/report-page/  scripts/surfaces/_schema/report-images.json  written by scripts/surfaces/report-page-capture.ts (run npx tsx scripts/surfaces/report-page-capture.ts; check npx tsx scripts/surfaces/report-page-capture.ts --check), which reaches it at src/lib/surfaces/report/core.ts:20
src/tests/fixtures/report-page/  scripts/surfaces/_schema/report-side-labels.json  written by scripts/surfaces/report-page-capture.ts (run npx tsx scripts/surfaces/report-page-capture.ts; check npx tsx scripts/surfaces/report-page-capture.ts --check), which reaches it at src/lib/report-projection/pictures.ts:16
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
src/tests/fixtures/surfaces/report/  scripts/surfaces/_schema/report-images.json  written by scripts/surfaces/report-capture.ts (run npx tsx scripts/surfaces/report-capture.ts; check npx tsx scripts/surfaces/report-capture.ts --check), which reaches it at src/lib/surfaces/report/core.ts:20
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

Stated limit: a reader is found by grep, one hop; a path built at run time from strings or constants, a basename-only mention and a reader of a reader are not listed; the writers are the fold's generated set only; the list does not judge a reader.
