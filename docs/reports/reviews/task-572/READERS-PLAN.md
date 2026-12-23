READERS at HEAD of 23 Files path(s) (scripts/analysis/plan-readers.mjs; task-541 P1)
scripts/analysis/bylaw-validation/coa-expected/prereg-MF-159-1.json: absent at HEAD
docs/reports/panels/MF-159.json: absent at HEAD
docs/reports/red-evidence/MF-159/: absent at HEAD

## importer (40)
mobile/app/(app)/parcel-tool/[parcelId].tsx:24  mobile/src/components/surfaces/ReportPageHost.tsx  imports it
mobile/app/(app)/parcel-tool/[parcelId].tsx:25  mobile/src/components/surfaces/ReportBinding.tsx  imports it
mobile/app/(app)/parcel-tool/[parcelId].tsx:26  mobile/src/hooks/useParcelLookup.ts  imports it
mobile/app/(app)/parcel-tool/account.tsx:19  mobile/src/components/surfaces/SurfaceRenderer.tsx  imports it
mobile/app/(app)/parcel-tool/account.tsx:21  mobile/src/hooks/useParcelLookup.ts  imports it
mobile/app/(app)/parcel-tool/delete-account.tsx:12  mobile/src/components/surfaces/SurfaceRenderer.tsx  imports it
mobile/app/(app)/parcel-tool/delete-account.tsx:14  mobile/src/hooks/useParcelLookup.ts  imports it
mobile/app/(app)/parcel-tool/disambiguate.tsx:14  mobile/src/components/surfaces/SurfaceRenderer.tsx  imports it
mobile/app/(app)/parcel-tool/disambiguate.tsx:16  mobile/src/hooks/useParcelLookup.ts  imports it
mobile/app/(app)/parcel-tool/index.tsx:20  mobile/src/components/surfaces/SurfaceRenderer.tsx  imports it
mobile/app/(app)/parcel-tool/index.tsx:29  mobile/src/hooks/useParcelLookup.ts  imports it
mobile/app/(app)/parcel-tool/semi-question.tsx:20  mobile/src/components/surfaces/SurfaceRenderer.tsx  imports it
mobile/app/(app)/parcel-tool/semi-question.tsx:22  mobile/src/hooks/useParcelLookup.ts  imports it
mobile/app/(app)/parcel-tool/tracked.tsx:14  mobile/src/components/surfaces/SurfaceRenderer.tsx  imports it
mobile/app/(auth)/report-compare.tsx:21  mobile/src/components/surfaces/ReportPageHost.tsx  imports it
mobile/src/components/parcel/MaxbldAppGate.tsx:22  mobile/src/components/surfaces/SurfaceRenderer.tsx  imports it
mobile/src/components/parcel/MaxbldAppGate.tsx:24  mobile/src/hooks/useParcelLookup.ts  imports it
mobile/src/components/surfaces/BuildAnimation.tsx:42  mobile/src/constants/buildAnimation.ts  imports it
mobile/src/components/surfaces/BuildAnimation.tsx:43  mobile/src/constants/reportPage.ts  imports it
mobile/src/components/surfaces/BuildAnimation.tsx:47  mobile/src/lib/buildFrame.ts  imports it
mobile/src/components/surfaces/BuildAnimation.tsx:48  mobile/src/lib/buildFrame.ts  imports it
mobile/src/components/surfaces/ReportBinding.tsx:32  mobile/src/constants/reportPage.ts  imports it
mobile/src/components/surfaces/ReportBinding.tsx:33  mobile/src/generated/surfaces/mobile_parcel_detail.json  imports it
mobile/src/components/surfaces/ReportBinding.tsx:35  mobile/src/lib/buildFrame.ts  imports it
mobile/src/components/surfaces/ReportPageHost.tsx:41  mobile/src/components/surfaces/SurfaceRenderer.tsx  imports it
mobile/src/components/surfaces/ReportPageHost.tsx:42  mobile/src/components/surfaces/BuildAnimation.tsx  imports it
mobile/src/components/surfaces/ReportPageHost.tsx:43  mobile/src/lib/buildFrame.ts  imports it
mobile/src/components/surfaces/ReportPageHost.tsx:45  mobile/src/components/surfaces/ReportBinding.tsx  imports it
mobile/src/components/surfaces/ReportPageHost.tsx:46  mobile/src/constants/reportPage.ts  imports it
mobile/src/components/surfaces/SearchBinding.tsx:26  mobile/src/constants/reportPage.ts  imports it
mobile/src/hooks/useParcelLookup.ts:22  mobile/src/lib/buildFrame.ts  imports it
mobile/src/hooks/useTrackedLots.ts:36  mobile/src/hooks/useParcelLookup.ts  imports it
mobile/src/hooks/useTrackedLots.ts:39  mobile/src/components/surfaces/ReportBinding.tsx  imports it
mobile/src/hooks/useWallState.ts:12  mobile/src/components/surfaces/SurfaceRenderer.tsx  imports it
mobile/src/hooks/useWallState.ts:14  mobile/src/hooks/useParcelLookup.ts  imports it
mobile/src/lib/buildFrame.ts:35  mobile/src/constants/buildAnimation.ts  imports it
mobile/src/lib/buildScene.ts:15  mobile/src/constants/buildAnimation.ts  imports it
mobile/src/lib/buildSections.ts:11  mobile/src/constants/buildAnimation.ts  imports it
scripts/surfaces/house-details-golden-capture.ts:15  mobile/src/components/surfaces/ReportBinding.tsx  imports it
scripts/surfaces/house-details-golden-capture.ts:16  mobile/src/components/surfaces/ReportBinding.tsx  imports it

## test (57)
mobile/__tests__/accountPage.behaviour.test.tsx:21  mobile/src/hooks/useParcelLookup.ts  imports it
mobile/__tests__/buildAnimation.behaviour.test.tsx:34  mobile/src/constants/buildAnimation.ts  imports it
mobile/__tests__/buildAnimation.behaviour.test.tsx:35  mobile/src/constants/reportPage.ts  imports it
mobile/__tests__/buildAnimation.behaviour.test.tsx:36  mobile/src/components/surfaces/ReportBinding.tsx  imports it
mobile/__tests__/buildAnimation.behaviour.test.tsx:37  mobile/src/components/surfaces/ReportPageHost.tsx  imports it
mobile/__tests__/buildAnimation.behaviour.test.tsx:39  mobile/src/lib/buildFrame.ts  imports it
mobile/__tests__/buildAnimation.behaviour.test.tsx:40  mobile/src/lib/buildFrame.ts  imports it
mobile/__tests__/buildAnimation.behaviour.test.tsx:41  mobile/src/components/surfaces/BuildAnimation.tsx  imports it
mobile/__tests__/buildFrame.logic.test.ts:27  mobile/src/constants/buildAnimation.ts  imports it
mobile/__tests__/buildFrame.logic.test.ts:34  mobile/src/lib/buildFrame.ts  imports it
mobile/__tests__/buildScene.logic.test.ts:22  mobile/src/constants/buildAnimation.ts  imports it
mobile/__tests__/buildScene.logic.test.ts:24  mobile/src/lib/buildFrame.ts  imports it
mobile/__tests__/engineParity.logic.test.ts:14  mobile/src/constants/buildAnimation.ts  imports it
mobile/__tests__/engineParity.logic.test.ts:15  mobile/src/lib/buildFrame.ts  imports it
mobile/__tests__/lotMapPage.behaviour.test.tsx:38  mobile/src/hooks/useParcelLookup.ts  imports it
mobile/__tests__/lotMapPage.behaviour.test.tsx:44  mobile/src/components/surfaces/SurfaceRenderer.tsx  imports it
mobile/__tests__/maxbldAppGate.behaviour.test.tsx:42  mobile/src/hooks/useParcelLookup.ts  imports it
mobile/__tests__/parcelSearchScreen.behaviour.test.tsx:45  mobile/src/hooks/useParcelLookup.ts  imports it
mobile/__tests__/reportChecked.behaviour.test.tsx:39  mobile/src/hooks/useParcelLookup.ts  imports it
mobile/__tests__/reportChecked.behaviour.test.tsx:41  mobile/src/components/surfaces/ReportBinding.tsx  imports it
mobile/__tests__/reportChecked.behaviour.test.tsx:42  mobile/src/lib/buildFrame.ts  imports it
mobile/__tests__/reportChecked.behaviour.test.tsx:43  mobile/src/lib/buildFrame.ts  imports it
mobile/__tests__/reportChecked.behaviour.test.tsx:44  mobile/src/constants/reportPage.ts  imports it
mobile/__tests__/reportChecked.behaviour.test.tsx:47  mobile/app/(app)/parcel-tool/[parcelId].tsx  imports it
mobile/__tests__/reportChecked.behaviour.test.tsx:528  mobile/src/generated/surfaces/mobile_parcel_detail.json  imports it
mobile/__tests__/reportChecked.behaviour.test.tsx:535  mobile/src/components/surfaces/ReportBinding.tsx  imports it
mobile/__tests__/reportPage.behaviour.test.tsx:19  mobile/src/components/surfaces/ReportPageHost.tsx  imports it
mobile/__tests__/reportPage.behaviour.test.tsx:20  mobile/src/components/surfaces/SurfaceRenderer.tsx  imports it
mobile/__tests__/reportPage.behaviour.test.tsx:21  mobile/src/components/surfaces/ReportBinding.tsx  imports it
mobile/__tests__/reportPage.behaviour.test.tsx:22  mobile/src/constants/reportPage.ts  imports it
mobile/__tests__/reportPage.behaviour.test.tsx:24  mobile/src/constants/reportPage.ts  imports it
mobile/__tests__/reportPage.behaviour.test.tsx:1432  mobile/src/components/surfaces/ReportBinding.tsx  imports it
mobile/__tests__/reportPage.behaviour.test.tsx:1437  mobile/src/generated/surfaces/mobile_parcel_detail.json  imports it
mobile/__tests__/reportPage.behaviour.test.tsx:1444  mobile/src/components/surfaces/ReportBinding.tsx  imports it
mobile/__tests__/reportScreen.gateStability.behaviour.test.tsx:28  mobile/src/hooks/useParcelLookup.ts  imports it
mobile/__tests__/reportScreen.gateStability.behaviour.test.tsx:32  mobile/app/(app)/parcel-tool/[parcelId].tsx  imports it
mobile/__tests__/reportScreen.mount.behaviour.test.tsx:40  mobile/src/hooks/useParcelLookup.ts  imports it
mobile/__tests__/reportScreen.mount.behaviour.test.tsx:51  mobile/app/(app)/parcel-tool/[parcelId].tsx  imports it
mobile/__tests__/reportScreens.golden.test.ts:17  mobile/src/components/surfaces/ReportBinding.tsx  imports it
mobile/__tests__/reportScreens.golden.test.ts:18  mobile/src/components/surfaces/SurfaceRenderer.tsx  imports it
mobile/__tests__/reportScreens.golden.test.ts:19  mobile/src/components/surfaces/ReportBinding.tsx  imports it
mobile/__tests__/reportScreens.golden.test.ts:20  mobile/src/constants/reportPage.ts  imports it
mobile/__tests__/schemas.test.ts:434  mobile/src/components/surfaces/ReportBinding.tsx  imports it
mobile/__tests__/semiQuestionPage.behaviour.test.tsx:42  mobile/src/hooks/useParcelLookup.ts  imports it
mobile/__tests__/semiQuestionPage.behaviour.test.tsx:49  mobile/src/components/surfaces/ReportPageHost.tsx  imports it
mobile/__tests__/semiQuestionPage.behaviour.test.tsx:58  mobile/app/(app)/parcel-tool/[parcelId].tsx  imports it
mobile/__tests__/surfaceRenderer.smoke.test.tsx:15  mobile/src/components/surfaces/SurfaceRenderer.tsx  imports it
mobile/__tests__/trackedLotRowLegacyHide.behaviour.test.tsx:20  mobile/src/components/surfaces/SurfaceRenderer.tsx  imports it
mobile/__tests__/trackedScreens.golden.test.ts:22  mobile/src/components/surfaces/SurfaceRenderer.tsx  imports it
mobile/__tests__/trackedScreens.golden.test.ts:25  mobile/src/constants/buildAnimation.ts  imports it
mobile/__tests__/useAnswerParcelLookup.hook.test.tsx:19  mobile/src/hooks/useParcelLookup.ts  imports it
mobile/__tests__/useParcelLookup.test.ts:43  mobile/src/hooks/useParcelLookup.ts  imports it
mobile/__tests__/useParcelLookup.test.ts:44  mobile/src/lib/buildFrame.ts  imports it
mobile/__tests__/useParcelLookup.test.ts:472  mobile/src/hooks/useParcelLookup.ts  imports it
src/tests/surfaces/report-failure.logic.test.ts:15  mobile/src/constants/reportPage.ts  imports it
src/tests/surfaces/surface-conformance.logic.test.ts:27  scripts/surfaces/emit-mobile-surfaces.mjs  imports it
src/tests/surfaces/web-landing.ui.test.tsx:29  mobile/src/constants/buildAnimation.ts  imports it

## snapshot or golden (1756)
mobile/__tests__/fixtures/account.situations.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:590 (a reader of 9 Files paths)
mobile/__tests__/fixtures/engine/fit.parity.json  mobile/src/constants/buildAnimation.ts  read at mobile/__tests__/engineParity.logic.test.ts:29 (a reader of 2 Files paths)
mobile/__tests__/fixtures/engine/motion.parity.json  mobile/src/constants/buildAnimation.ts  read at mobile/__tests__/engineParity.logic.test.ts:29 (a reader of 2 Files paths)
mobile/__tests__/fixtures/engine/scene.parity.json  mobile/src/constants/buildAnimation.ts  read at mobile/__tests__/engineParity.logic.test.ts:29 (a reader of 2 Files paths)
mobile/__tests__/fixtures/engine/sections.parity.json  mobile/src/constants/buildAnimation.ts  read at mobile/__tests__/engineParity.logic.test.ts:29 (a reader of 2 Files paths)
mobile/__tests__/fixtures/lotMap.situations.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:181
mobile/__tests__/fixtures/lotMap.situations.json  mobile/app/(app)/parcel-tool/[parcelId].tsx  read at mobile/__tests__/lotMapScreens.golden.test.ts:26
mobile/__tests__/fixtures/lotMap.situations.json  mobile/src/hooks/useParcelLookup.ts  read at mobile/__tests__/lotMapPage.behaviour.test.tsx:55 (a reader of 2 Files paths)
mobile/__tests__/fixtures/parcelSearch.situations.json  mobile/__tests__/reportScreens.golden.test.ts  read at src/tests/surfaces/surface-goldens.ts:73
mobile/__tests__/fixtures/parcelSearch.situations.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at mobile/__tests__/surfaceRenderer.smoke.test.tsx:20
mobile/__tests__/fixtures/parcelSearch.situations.json  mobile/src/hooks/useParcelLookup.ts  read at src/tests/surfaces/search-reports-left.logic.test.ts:107
mobile/__tests__/fixtures/parcelSearch.situations.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:165 (a reader of 9 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_account.goldens.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_account.goldens.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:590 (a reader of 9 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_account.goldens.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_disambiguation_map.goldens.json  mobile/app/(app)/parcel-tool/[parcelId].tsx  read at mobile/__tests__/lotMapScreens.golden.test.ts:27
mobile/__tests__/fixtures/surfaces/mobile_parcel_disambiguation_map.goldens.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:158 (a reader of 9 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_disambiguation_map.goldens.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_disambiguation_map.goldens.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_opening.goldens.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_opening.goldens.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_search.goldens.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:158 (a reader of 9 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_search.goldens.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:261 (a reader of 9 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_search.goldens.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_search.goldens.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_semi_question.goldens.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:158 (a reader of 9 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_semi_question.goldens.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_semi_question.goldens.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_wall.goldens.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:158 (a reader of 9 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_wall.goldens.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_wall.goldens.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:595 (a reader of 9 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_wall.goldens.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_tracked_lots.goldens.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at mobile/__tests__/trackedScreens.golden.test.ts:32 (a reader of 2 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_tracked_lots.goldens.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_tracked_lots.goldens.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
mobile/__tests__/fixtures/surfaces/report_house_details_entry.goldens.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:886 (a reader of 3 Files paths)
mobile/__tests__/fixtures/surfaces/report_house_details_entry.goldens.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
mobile/__tests__/fixtures/surfaces/report_house_details_entry.goldens.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
mobile/__tests__/fixtures/tracked.situations.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at mobile/__tests__/trackedScreens.golden.test.ts:31 (a reader of 2 Files paths)
mobile/__tests__/fixtures/wall.situations.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:595 (a reader of 9 Files paths)
src/tests/fixtures/report-page/entered_used.admin.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:403 (a reader of 3 Files paths)
src/tests/fixtures/report-page/entered_used.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:403 (a reader of 3 Files paths)
src/tests/fixtures/report-page/entered_used.pdf.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:403 (a reader of 3 Files paths)
src/tests/fixtures/report-page/entered_used.web.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:403 (a reader of 3 Files paths)
src/tests/fixtures/report-page/entered.admin.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:403 (a reader of 3 Files paths)
src/tests/fixtures/report-page/entered.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:403 (a reader of 3 Files paths)
src/tests/fixtures/report-page/entered.pdf.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:403 (a reader of 3 Files paths)
src/tests/fixtures/report-page/entered.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:158 (a reader of 9 Files paths)
src/tests/fixtures/report-page/entered.web.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:403 (a reader of 3 Files paths)
src/tests/fixtures/report-page/entered.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:158 (a reader of 9 Files paths)
src/tests/fixtures/report-page/entry_off.admin.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:403 (a reader of 3 Files paths)
src/tests/fixtures/report-page/entry_off.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:403 (a reader of 3 Files paths)
src/tests/fixtures/report-page/entry_off.pdf.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:403 (a reader of 3 Files paths)
src/tests/fixtures/report-page/entry_off.web.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:403 (a reader of 3 Files paths)
src/tests/fixtures/report-page/gallery.admin.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:403 (a reader of 3 Files paths)
src/tests/fixtures/report-page/gallery.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:403 (a reader of 3 Files paths)
src/tests/fixtures/report-page/gallery.pdf.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:403 (a reader of 3 Files paths)
src/tests/fixtures/report-page/gallery.web.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:403 (a reader of 3 Files paths)
src/tests/fixtures/report-page/gallery.web.json  src/tests/surfaces/report-colours.logic.test.ts  read at src/tests/hooks-composition.infra.test.ts:715
src/tests/fixtures/report-page/lot_view_drawn.admin.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:403 (a reader of 3 Files paths)
src/tests/fixtures/report-page/lot_view_drawn.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:403 (a reader of 3 Files paths)
src/tests/fixtures/report-page/lot_view_drawn.pdf.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:403 (a reader of 3 Files paths)
src/tests/fixtures/report-page/lot_view_drawn.web.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:403 (a reader of 3 Files paths)
src/tests/fixtures/report-page/lot_view_edges.admin.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:403 (a reader of 3 Files paths)
src/tests/fixtures/report-page/lot_view_edges.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:403 (a reader of 3 Files paths)
src/tests/fixtures/report-page/lot_view_edges.pdf.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:403 (a reader of 3 Files paths)
src/tests/fixtures/report-page/lot_view_edges.web.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:403 (a reader of 3 Files paths)
src/tests/fixtures/report-page/lot_view_shape.admin.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:403 (a reader of 3 Files paths)
src/tests/fixtures/report-page/lot_view_shape.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:403 (a reader of 3 Files paths)
src/tests/fixtures/report-page/lot_view_shape.pdf.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:403 (a reader of 3 Files paths)
src/tests/fixtures/report-page/lot_view_shape.web.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:403 (a reader of 3 Files paths)
src/tests/fixtures/report-page/lot_view_unevaluated.admin.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:403 (a reader of 3 Files paths)
src/tests/fixtures/report-page/lot_view_unevaluated.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:403 (a reader of 3 Files paths)
src/tests/fixtures/report-page/lot_view_unevaluated.pdf.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:403 (a reader of 3 Files paths)
src/tests/fixtures/report-page/lot_view_unevaluated.web.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:403 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/checking.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:26 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/checking.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:403 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/checking.mobile.json  mobile/src/constants/reportPage.ts  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 16 Files paths)
src/tests/fixtures/report-page/props/checking.mobile.json  mobile/src/constants/reportPage.ts  read at src/tests/backlog/rule-lists.logic.test.ts:1463
src/tests/fixtures/report-page/props/error_lines.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:26 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/error_lines.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:403 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/error_lines.mobile.json  mobile/src/constants/reportPage.ts  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 16 Files paths)
src/tests/fixtures/report-page/props/error_lines.mobile.json  mobile/src/constants/reportPage.ts  read at src/tests/backlog/rule-lists.logic.test.ts:1463
src/tests/fixtures/report-page/props/error.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:26 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/error.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:403 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/error.mobile.json  mobile/src/constants/reportPage.ts  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 16 Files paths)
src/tests/fixtures/report-page/props/error.mobile.json  mobile/src/constants/reportPage.ts  read at src/tests/backlog/rule-lists.logic.test.ts:1463
src/tests/fixtures/report-page/props/error.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:158 (a reader of 9 Files paths)
src/tests/fixtures/report-page/props/holding.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:26 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/holding.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:403 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/holding.mobile.json  mobile/src/constants/reportPage.ts  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 16 Files paths)
src/tests/fixtures/report-page/props/holding.mobile.json  mobile/src/constants/reportPage.ts  read at src/tests/backlog/rule-lists.logic.test.ts:1463
src/tests/fixtures/report-page/props/loading.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:26 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/loading.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:403 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/loading.mobile.json  mobile/src/constants/reportPage.ts  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 16 Files paths)
src/tests/fixtures/report-page/props/loading.mobile.json  mobile/src/constants/reportPage.ts  read at src/tests/backlog/rule-lists.logic.test.ts:1463
src/tests/fixtures/report-page/props/miss_lines.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:26 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/miss_lines.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:403 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/miss_lines.mobile.json  mobile/src/constants/reportPage.ts  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 16 Files paths)
src/tests/fixtures/report-page/props/miss_lines.mobile.json  mobile/src/constants/reportPage.ts  read at src/tests/backlog/rule-lists.logic.test.ts:1463
src/tests/fixtures/report-page/props/miss.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:26 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/miss.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:403 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/miss.mobile.json  mobile/src/constants/reportPage.ts  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 16 Files paths)
src/tests/fixtures/report-page/props/miss.mobile.json  mobile/src/constants/reportPage.ts  read at src/tests/backlog/rule-lists.logic.test.ts:1463
src/tests/fixtures/report-page/props/page_all_null.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:26 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/page_all_null.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:403 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/page_all_null.mobile.json  mobile/src/constants/reportPage.ts  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 16 Files paths)
src/tests/fixtures/report-page/props/page_all_null.mobile.json  mobile/src/constants/reportPage.ts  read at src/tests/backlog/rule-lists.logic.test.ts:1463
src/tests/fixtures/report-page/props/page_gallery.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:26 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/page_gallery.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:403 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/page_gallery.mobile.json  mobile/src/components/surfaces/ReportPageHost.tsx  read at mobile/__tests__/reportPage.behaviour.test.tsx:1018 (a reader of 6 Files paths)
src/tests/fixtures/report-page/props/page_gallery.mobile.json  mobile/src/components/surfaces/ReportPageHost.tsx  read at mobile/__tests__/reportPage.behaviour.test.tsx:1153 (a reader of 6 Files paths)
src/tests/fixtures/report-page/props/page_gallery.mobile.json  mobile/src/components/surfaces/ReportPageHost.tsx  read at mobile/__tests__/reportPage.behaviour.test.tsx:1184 (a reader of 6 Files paths)
src/tests/fixtures/report-page/props/page_gallery.mobile.json  mobile/src/constants/reportPage.ts  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 16 Files paths)
src/tests/fixtures/report-page/props/page_gallery.mobile.json  mobile/src/constants/reportPage.ts  read at src/tests/backlog/rule-lists.logic.test.ts:1463
src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:26 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:403 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:889 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  mobile/src/components/surfaces/ReportPageHost.tsx  read at mobile/__tests__/reportPage.behaviour.test.tsx:1295 (a reader of 6 Files paths)
src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  mobile/src/constants/reportPage.ts  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 16 Files paths)
src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  mobile/src/constants/reportPage.ts  read at src/tests/backlog/rule-lists.logic.test.ts:1463
src/tests/fixtures/report-page/props/page_no_ad.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:26 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/page_no_ad.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:403 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/page_no_ad.mobile.json  mobile/src/constants/reportPage.ts  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 16 Files paths)
src/tests/fixtures/report-page/props/page_no_ad.mobile.json  mobile/src/constants/reportPage.ts  read at src/tests/backlog/rule-lists.logic.test.ts:1463
src/tests/fixtures/report-page/props/page_not_evaluated.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:26 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/page_not_evaluated.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:403 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/page_not_evaluated.mobile.json  mobile/src/constants/reportPage.ts  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 16 Files paths)
src/tests/fixtures/report-page/props/page_not_evaluated.mobile.json  mobile/src/constants/reportPage.ts  read at src/tests/backlog/rule-lists.logic.test.ts:1463
src/tests/fixtures/report-page/props/page_option_hidden.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:26 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/page_option_hidden.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:403 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/page_option_hidden.mobile.json  mobile/src/constants/reportPage.ts  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 16 Files paths)
src/tests/fixtures/report-page/props/page_option_hidden.mobile.json  mobile/src/constants/reportPage.ts  read at src/tests/backlog/rule-lists.logic.test.ts:1463
src/tests/fixtures/report-page/props/page_renovation.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:26 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/page_renovation.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:403 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/page_renovation.mobile.json  mobile/src/constants/reportPage.ts  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 16 Files paths)
src/tests/fixtures/report-page/props/page_renovation.mobile.json  mobile/src/constants/reportPage.ts  read at src/tests/backlog/rule-lists.logic.test.ts:1463
src/tests/fixtures/report-page/props/page_renovation.mobile.json  mobile/src/hooks/useParcelLookup.ts  read at mobile/__tests__/reportChecked.behaviour.test.tsx:508 (a reader of 7 Files paths)
src/tests/fixtures/report-page/props/page_v21.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:26 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/page_v21.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:403 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/page_v21.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/schemas.test.ts:435
src/tests/fixtures/report-page/props/page_v21.mobile.json  mobile/src/constants/reportPage.ts  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 16 Files paths)
src/tests/fixtures/report-page/props/page_v21.mobile.json  mobile/src/constants/reportPage.ts  read at src/tests/backlog/rule-lists.logic.test.ts:1463
src/tests/fixtures/report-page/props/page_v21.mobile.json  mobile/src/hooks/useParcelLookup.ts  read at mobile/__tests__/reportChecked.behaviour.test.tsx:55 (a reader of 7 Files paths)
src/tests/fixtures/report-page/props/page_v21.mobile.json  mobile/src/hooks/useParcelLookup.ts  read at mobile/__tests__/reportScreen.gateStability.behaviour.test.tsx:35 (a reader of 2 Files paths)
src/tests/fixtures/report-page/props/page_v21.mobile.json  mobile/src/hooks/useParcelLookup.ts  read at mobile/__tests__/reportScreen.mount.behaviour.test.tsx:56 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/page_v21.mobile.json  mobile/src/hooks/useParcelLookup.ts  read at mobile/__tests__/useParcelLookup.test.ts:177 (a reader of 2 Files paths)
src/tests/fixtures/report-page/props/ready.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:26 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/ready.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:403 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/ready.mobile.json  mobile/src/components/surfaces/ReportPageHost.tsx  read at mobile/__tests__/reportPage.behaviour.test.tsx:499 (a reader of 6 Files paths)
src/tests/fixtures/report-page/props/ready.mobile.json  mobile/src/constants/reportPage.ts  read at src/tests/backlog/check-lane-close.logic.test.ts:2641 (a reader of 16 Files paths)
src/tests/fixtures/report-page/props/ready.mobile.json  mobile/src/constants/reportPage.ts  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 16 Files paths)
src/tests/fixtures/report-page/props/ready.mobile.json  mobile/src/constants/reportPage.ts  read at src/tests/backlog/rule-lists.logic.test.ts:1463
src/tests/fixtures/report-page/props/ready.mobile.json  mobile/src/hooks/useParcelLookup.ts  read at mobile/__tests__/reportChecked.behaviour.test.tsx:52 (a reader of 7 Files paths)
src/tests/fixtures/report-page/props/ready.mobile.json  mobile/src/hooks/useParcelLookup.ts  read at mobile/__tests__/reportChecked.behaviour.test.tsx:80 (a reader of 7 Files paths)
src/tests/fixtures/report-page/props/ready.mobile.json  mobile/src/hooks/useParcelLookup.ts  read at mobile/__tests__/reportScreen.gateStability.behaviour.test.tsx:36 (a reader of 2 Files paths)
src/tests/fixtures/report-page/props/ready.mobile.json  mobile/src/hooks/useParcelLookup.ts  read at mobile/__tests__/reportScreen.mount.behaviour.test.tsx:275 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/ready.mobile.json  mobile/src/hooks/useParcelLookup.ts  read at mobile/__tests__/reportScreen.mount.behaviour.test.tsx:352 (a reader of 3 Files paths)
src/tests/fixtures/report-page/renovation.admin.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:403 (a reader of 3 Files paths)
src/tests/fixtures/report-page/renovation.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:403 (a reader of 3 Files paths)
src/tests/fixtures/report-page/renovation.pdf.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:403 (a reader of 3 Files paths)
src/tests/fixtures/report-page/renovation.web.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:403 (a reader of 3 Files paths)
src/tests/fixtures/report-page/v21.admin.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:403 (a reader of 3 Files paths)
src/tests/fixtures/report-page/v21.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:158 (a reader of 9 Files paths)
src/tests/fixtures/report-page/v21.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:403 (a reader of 3 Files paths)
src/tests/fixtures/report-page/v21.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:158 (a reader of 9 Files paths)
src/tests/fixtures/report-page/v21.pdf.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:403 (a reader of 3 Files paths)
src/tests/fixtures/report-page/v21.web.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:403 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/error.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/admin_advertiser_entry/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/hit.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/admin_advertiser_entry/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/loading.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/admin_advertiser_entry/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/offline.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/admin_advertiser_entry/offline.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/offline.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/offline.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/offline.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/offline.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/static.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/admin_advertiser_entry/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/unauthorized.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/admin_advertiser_entry/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/error.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/admin_lot_size_revert/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/hit.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/admin_lot_size_revert/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/loading.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/admin_lot_size_revert/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/offline.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/admin_lot_size_revert/offline.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/offline.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/offline.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/offline.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/offline.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/static.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/admin_lot_size_revert/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/unauthorized.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/admin_lot_size_revert/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/error.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/admin_media_delete/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/hit.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/admin_media_delete/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/loading.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/admin_media_delete/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/static.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/admin_media_delete/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/error.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/admin_media_upload/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/hit.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/admin_media_upload/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/loading.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/admin_media_upload/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/offline.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/admin_media_upload/offline.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/offline.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/offline.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/offline.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/offline.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/static.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/admin_media_upload/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/unauthorized.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/admin_media_upload/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media/degraded.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/admin_media/degraded.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/admin_media/degraded.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media/degraded.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media/degraded.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media/degraded.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media/empty.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/admin_media/empty.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/admin_media/empty.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media/empty.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media/empty.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media/empty.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media/error.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/admin_media/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/admin_media/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media/hit.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/admin_media/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:158 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/admin_media/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/admin_media/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media/offline.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/admin_media/offline.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/admin_media/offline.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media/offline.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media/offline.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media/offline.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media/partial.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/admin_media/partial.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/admin_media/partial.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media/partial.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media/partial.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media/partial.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media/unauthorized.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/admin_media/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/admin_media/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_offers/empty.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/admin_offers/empty.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/admin_offers/empty.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_offers/empty.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_offers/empty.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_offers/empty.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_offers/error.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/admin_offers/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/admin_offers/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_offers/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_offers/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_offers/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_offers/hit.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/admin_offers/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/admin_offers/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_offers/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_offers/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_offers/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_offers/offline.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/admin_offers/offline.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/admin_offers/offline.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_offers/offline.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_offers/offline.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_offers/offline.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_offers/unauthorized.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/admin_offers/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/admin_offers/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_offers/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_offers/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_offers/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_placements/error.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/admin_placements/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/admin_placements/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_placements/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_placements/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_placements/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_placements/hit.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/admin_placements/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/admin_placements/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_placements/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_placements/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_placements/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_placements/loading.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/admin_placements/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/admin_placements/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_placements/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_placements/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_placements/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_placements/offline.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/admin_placements/offline.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/admin_placements/offline.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_placements/offline.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_placements/offline.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_placements/offline.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_placements/static.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/admin_placements/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/admin_placements/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_placements/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_placements/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_placements/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_placements/unauthorized.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/admin_placements/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/admin_placements/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_placements/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_placements/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_placements/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/degraded.mobile.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_account/degraded.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/degraded.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:593 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/degraded.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/degraded.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/degraded.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/degraded.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/empty.mobile.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_account/empty.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/empty.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/empty.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/empty.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/empty.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/error.mobile.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_account/error.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/error.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/error.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/error.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/error.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/hit.mobile.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_account/hit.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/hit.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/hit.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/hit.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/hit.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/loading.mobile.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_account/loading.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/loading.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/loading.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/loading.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/loading.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/plan_only.mobile.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_account/plan_only.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/plan_only.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/plan_only.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/plan_only.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/plan_only.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/static.mobile.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_account/static.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/static.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/static.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/static.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/static.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/error.mobile.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/error.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/error.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/error.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/error.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/error.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/intersection.mobile.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/intersection.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/intersection.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/intersection.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/intersection.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/intersection.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/loading.mobile.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/loading.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/loading.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/loading.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/loading.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/loading.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_2.mobile.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_2.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_2.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_2.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_2.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_2.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_3plus.mobile.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_3plus.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_3plus.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_3plus.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_3plus.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_3plus.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/rate_limited.mobile.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/rate_limited.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/rate_limited.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/rate_limited.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/rate_limited.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/rate_limited.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/redirect.mobile.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/redirect.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/redirect.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/redirect.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/redirect.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/redirect.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/schema_drift.mobile.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/schema_drift.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/schema_drift.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/schema_drift.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/schema_drift.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/schema_drift.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/too_many_lots.mobile.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/too_many_lots.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/too_many_lots.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/too_many_lots.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/too_many_lots.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/too_many_lots.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unauthorized.mobile.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unauthorized.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unauthorized.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unauthorized.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unauthorized.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unauthorized.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unlinked.mobile.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unlinked.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unlinked.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unlinked.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unlinked.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unlinked.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/empty.mobile.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_opening/empty.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/empty.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/empty.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/empty.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/empty.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/error.mobile.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_opening/error.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/error.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/error.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/error.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/error.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/loading.mobile.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_opening/loading.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/loading.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/loading.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/loading.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/loading.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/miss.mobile.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_opening/miss.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/miss.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/miss.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/miss.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/miss.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/offline.mobile.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_opening/offline.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/offline.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/offline.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/offline.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/offline.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/unauthorized.mobile.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_opening/unauthorized.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/unauthorized.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/unauthorized.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/unauthorized.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/unauthorized.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.mobile.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.mobile.json  mobile/src/hooks/useParcelLookup.ts  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.web.json  mobile/src/hooks/useParcelLookup.ts  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/empty.mobile.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_search/empty.mobile.json  mobile/src/hooks/useParcelLookup.ts  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/empty.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/empty.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/empty.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/empty.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/empty.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/empty.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_search/empty.web.json  mobile/src/hooks/useParcelLookup.ts  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/empty.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/empty.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/empty.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/empty.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/empty.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/error.mobile.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_search/error.mobile.json  mobile/src/hooks/useParcelLookup.ts  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/error.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/error.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/error.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/error.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/error.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/error.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_search/error.web.json  mobile/src/hooks/useParcelLookup.ts  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/loading.mobile.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_search/loading.mobile.json  mobile/src/hooks/useParcelLookup.ts  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/loading.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/loading.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/loading.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/loading.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/loading.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/loading.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_search/loading.web.json  mobile/src/hooks/useParcelLookup.ts  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/miss.mobile.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_search/miss.mobile.json  mobile/src/hooks/useParcelLookup.ts  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/miss.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/miss.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/miss.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/miss.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/miss.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/miss.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_search/miss.web.json  mobile/src/hooks/useParcelLookup.ts  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/miss.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/miss.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/miss.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/miss.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/miss.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.mobile.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.mobile.json  mobile/src/hooks/useParcelLookup.ts  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.web.json  mobile/src/hooks/useParcelLookup.ts  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.mobile.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.mobile.json  mobile/src/hooks/useParcelLookup.ts  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.web.json  mobile/src/hooks/useParcelLookup.ts  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.mobile.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.mobile.json  mobile/src/hooks/useParcelLookup.ts  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.web.json  mobile/src/hooks/useParcelLookup.ts  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.mobile.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.mobile.json  mobile/src/hooks/useParcelLookup.ts  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.web.json  mobile/src/hooks/useParcelLookup.ts  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/static.mobile.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_search/static.mobile.json  mobile/src/hooks/useParcelLookup.ts  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/static.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/static.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/static.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/static.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/static.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/static.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_search/static.web.json  mobile/src/hooks/useParcelLookup.ts  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.mobile.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.mobile.json  mobile/src/hooks/useParcelLookup.ts  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.web.json  mobile/src/hooks/useParcelLookup.ts  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.mobile.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.mobile.json  mobile/src/hooks/useParcelLookup.ts  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.web.json  mobile/src/hooks/useParcelLookup.ts  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/answered.mobile.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_semi_question/answered.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/semi-question-design.logic.test.ts:22
src/tests/fixtures/surfaces/mobile_parcel_semi_question/answered.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/answered.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/answered.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/answered.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/answered.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/ask.mobile.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_semi_question/ask.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/semi-question-design.logic.test.ts:22
src/tests/fixtures/surfaces/mobile_parcel_semi_question/ask.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/ask.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/ask.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/ask.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/ask.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/error.mobile.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_semi_question/error.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/semi-question-design.logic.test.ts:22
src/tests/fixtures/surfaces/mobile_parcel_semi_question/error.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/error.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/error.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/error.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/error.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/loading.mobile.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_semi_question/loading.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/semi-question-design.logic.test.ts:22
src/tests/fixtures/surfaces/mobile_parcel_semi_question/loading.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/loading.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/loading.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/loading.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/loading.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/rate_limited.mobile.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_semi_question/rate_limited.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/semi-question-design.logic.test.ts:22
src/tests/fixtures/surfaces/mobile_parcel_semi_question/rate_limited.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/rate_limited.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/rate_limited.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/rate_limited.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/rate_limited.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/redirect.mobile.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_semi_question/redirect.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/semi-question-design.logic.test.ts:22
src/tests/fixtures/surfaces/mobile_parcel_semi_question/redirect.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/redirect.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/redirect.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/redirect.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/redirect.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/schema_drift.mobile.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_semi_question/schema_drift.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/semi-question-design.logic.test.ts:22
src/tests/fixtures/surfaces/mobile_parcel_semi_question/schema_drift.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/schema_drift.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/schema_drift.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/schema_drift.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/schema_drift.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/unauthorized.mobile.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_semi_question/unauthorized.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/semi-question-design.logic.test.ts:22
src/tests/fixtures/surfaces/mobile_parcel_semi_question/unauthorized.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/unauthorized.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/unauthorized.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/unauthorized.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/unauthorized.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/error.mobile.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_wall/error.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/error.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:595 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/error.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/error.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/error.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/error.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/rate_limited.mobile.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_wall/rate_limited.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/rate_limited.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/rate_limited.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/rate_limited.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/rate_limited.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/unauthorized.mobile.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_parcel_wall/unauthorized.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/unauthorized.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/unauthorized.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/unauthorized.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/unauthorized.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/edge_rows.mobile.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_tracked_lots/edge_rows.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/edge_rows.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/edge_rows.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/edge_rows.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/edge_rows.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/empty.mobile.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_tracked_lots/empty.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/empty.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/empty.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/empty.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/empty.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/error.mobile.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_tracked_lots/error.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/error.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/error.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/error.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/error.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/loading.mobile.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_tracked_lots/loading.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/loading.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/loading.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/loading.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/loading.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/lots.mobile.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_tracked_lots/lots.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/lots.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/lots.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/lots.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/lots.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/manage.mobile.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_tracked_lots/manage.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/manage.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/manage.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/manage.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/manage.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/offline.mobile.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_tracked_lots/offline.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/offline.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/offline.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/offline.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/offline.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/remove_failed.mobile.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/mobile_tracked_lots/remove_failed.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/remove_failed.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/remove_failed.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/remove_failed.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/remove_failed.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/error.mobile.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report_house_details_entry/error.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/error.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/error.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/error.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/error.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/error.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report_house_details_entry/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/hit.mobile.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report_house_details_entry/hit.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/hit.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/hit.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/hit.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/hit.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/hit.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report_house_details_entry/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/loading.mobile.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report_house_details_entry/loading.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/loading.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/loading.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/loading.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/loading.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/loading.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report_house_details_entry/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/offline.mobile.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report_house_details_entry/offline.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/offline.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/offline.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/offline.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/offline.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/offline.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report_house_details_entry/offline.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/offline.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/offline.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/offline.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/offline.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/static.mobile.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report_house_details_entry/static.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/static.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/static.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/static.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/static.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/static.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report_house_details_entry/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/unauthorized.mobile.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report_house_details_entry/unauthorized.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/unauthorized.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/unauthorized.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/unauthorized.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/unauthorized.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/unauthorized.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report_house_details_entry/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/error.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report_lot_size_entry_area/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/hit.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report_lot_size_entry_area/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/loading.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report_lot_size_entry_area/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/offline.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report_lot_size_entry_area/offline.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/offline.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/offline.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/offline.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/offline.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/static.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report_lot_size_entry_area/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/unauthorized.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report_lot_size_entry_area/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/error.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report_lot_size_entry/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/hit.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report_lot_size_entry/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/loading.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report_lot_size_entry/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/offline.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report_lot_size_entry/offline.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/offline.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/offline.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/offline.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/offline.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/static.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report_lot_size_entry/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/unauthorized.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report_lot_size_entry/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/ad_slot_absent.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/ad_slot_absent.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.admin.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/ad_slot_present.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/ad_slot_present.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/ad_slot_present.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/ad_slot_present.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/at_least.admin.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/at_least.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/at_least.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/at_least.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/at_least.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/at_least.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/at_least.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/at_least.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/at_least.mobile.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/at_least.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/at_least.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/at_least.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/at_least.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/at_least.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/at_least.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/at_least.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/at_least.pdf.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/at_least.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/at_least.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/at_least.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/at_least.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/at_least.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/at_least.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/at_least.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/at_least.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/at_least.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/at_least.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/at_least.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/at_least.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/at_least.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/at_least.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/at_least.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/error.admin.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/error.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/error.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/error.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/error.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/error.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/error.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/error.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/error.mobile.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/error.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/error.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/error.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/error.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/error.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/error.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/error.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/error.pdf.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/error.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/error.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/error.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/error.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/error.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/error.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/error.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/error.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_empty.admin.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/images_empty.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/images_empty.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/images_empty.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/images_empty.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/images_empty.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/images_empty.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/images_empty.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_empty.mobile.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/images_empty.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/images_empty.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/images_empty.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/images_empty.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/images_empty.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/images_empty.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/images_empty.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_empty.pdf.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/images_empty.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/images_empty.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/images_empty.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/images_empty.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/images_empty.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/images_empty.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/images_empty.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_empty.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/images_empty.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/images_empty.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/images_empty.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/images_empty.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/images_empty.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/images_empty.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/images_empty.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_present.admin.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/images_present.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/images_present.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/images_present.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/images_present.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/images_present.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/images_present.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/images_present.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_present.mobile.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/images_present.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/images_present.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/images_present.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/images_present.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/images_present.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/images_present.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/images_present.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_present.pdf.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/images_present.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/images_present.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/images_present.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/images_present.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/images_present.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/images_present.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/images_present.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/images_present.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/images_present.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/images_present.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/images_present.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/images_present.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/images_present.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/images_present.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/images_present.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/loading_checked_gated.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/loading_checked_gated.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.admin.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/loading_checked.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/loading_checked.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.mobile.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/loading_checked.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/loading_checked.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.pdf.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/loading_checked.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/loading_checked.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/loading_checked.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/loading_checked.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading.admin.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/loading.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/loading.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/loading.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/loading.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/loading.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/loading.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/loading.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading.mobile.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/loading.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/loading.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/loading.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/loading.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/loading.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/loading.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/loading.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading.pdf.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/loading.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/loading.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/loading.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/loading.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/loading.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/loading.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/loading.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/loading.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/miss.admin.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/miss.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/miss.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/miss.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/miss.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/miss.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/miss.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/miss.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/miss.mobile.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/miss.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/miss.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/miss.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/miss.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/miss.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/miss.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/miss.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/miss.pdf.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/miss.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/miss.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/miss.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/miss.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/miss.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/miss.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/miss.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/miss.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/miss.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/miss.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/miss.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/miss.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/miss.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/miss.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/miss.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.admin.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/not_buildable.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/not_buildable.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.mobile.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/not_buildable.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/not_buildable.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.pdf.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/not_buildable.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/not_buildable.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/not_buildable.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/not_buildable.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.admin.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/not_evaluated.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/not_evaluated.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.mobile.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/not_evaluated.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/not_evaluated.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.pdf.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/not_evaluated.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/not_evaluated.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/not_evaluated.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/not_evaluated.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.admin.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/not_modelled.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/not_modelled.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.mobile.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/not_modelled.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/not_modelled.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.pdf.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/not_modelled.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/not_modelled.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/not_modelled.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/not_modelled.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.admin.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/not_permitted.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/not_permitted.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.mobile.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/not_permitted.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/not_permitted.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.pdf.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/not_permitted.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/not_permitted.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/not_permitted.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/not_permitted.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/permitted.admin.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/permitted.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/permitted.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/permitted.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/permitted.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/permitted.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/permitted.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/permitted.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/permitted.mobile.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/permitted.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/permitted.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/permitted.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/permitted.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/permitted.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/permitted.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/permitted.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/permitted.pdf.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/permitted.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/permitted.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/permitted.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/permitted.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/permitted.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/permitted.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/permitted.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/permitted.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/permitted.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/permitted.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/permitted.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/permitted.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/permitted.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/permitted.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/permitted.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/states.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/states.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:165 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/states.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/states.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/states.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/states.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/states.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/states.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/states.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.admin.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/variant_flat.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/variant_flat.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.mobile.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/variant_flat.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/variant_flat.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.pdf.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/variant_flat.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/variant_flat.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/variant_flat.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/variant_flat.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/variant_pitched_a.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/variant_pitched_a.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/report/variant_pitched_b.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.infra.test.ts:25
src/tests/fixtures/surfaces/report/variant_pitched_b.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-validate.logic.test.ts:21 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_account_delete/error.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/web_account_delete/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/web_account_delete/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:592 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/web_account_delete/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_account_delete/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_account_delete/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_account_delete/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_account_delete/static.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/web_account_delete/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/web_account_delete/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_account_delete/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_account_delete/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_account_delete/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_account_delete/unauthorized.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/web_account_delete/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/web_account_delete/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_account_delete/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_account_delete/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_account_delete/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_account/degraded.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/web_account/degraded.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/web_account/degraded.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:592 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/web_account/degraded.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_account/degraded.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_account/degraded.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_account/degraded.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_account/empty.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/web_account/empty.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/web_account/empty.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_account/empty.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_account/empty.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_account/empty.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_account/error.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/web_account/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/web_account/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_account/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_account/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_account/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_account/hit.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/web_account/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/web_account/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_account/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_account/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_account/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_account/miss.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/web_account/miss.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/web_account/miss.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_account/miss.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_account/miss.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_account/miss.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_account/partial.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/web_account/partial.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/web_account/partial.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_account/partial.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_account/partial.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_account/partial.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_account/unauthorized.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/web_account/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/web_account/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_account/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_account/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_account/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_checkout_cancel/static.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/web_checkout_cancel/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/web_checkout_cancel/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:592 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/web_checkout_cancel/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_checkout_cancel/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_checkout_cancel/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_checkout_cancel/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/hit.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/web_checkout_success/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:592 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/loading.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/web_checkout_success/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/loading.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/miss.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/web_checkout_success/miss.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/miss.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/miss.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/miss.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/miss.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/static.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/web_checkout_success/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_help/static.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/web_help/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/web_help/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_help/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_help/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_help/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_landing/degraded.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/web_landing/degraded.web.json  mobile/src/constants/buildAnimation.ts  read at src/tests/surfaces/web-landing.ui.test.tsx:37
src/tests/fixtures/surfaces/web_landing/degraded.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/web_landing/degraded.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_landing/degraded.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_landing/degraded.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_landing/degraded.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_landing/static.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/web_landing/static.web.json  mobile/src/constants/buildAnimation.ts  read at src/tests/surfaces/web-landing.ui.test.tsx:37
src/tests/fixtures/surfaces/web_landing/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:158 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/web_landing/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/web_landing/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_landing/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_landing/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_landing/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_maxbld_error/error.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/web_maxbld_error/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/web_maxbld_error/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_maxbld_error/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_maxbld_error/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_maxbld_error/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_maxbld_error/miss.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/web_maxbld_error/miss.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/web_maxbld_error/miss.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_maxbld_error/miss.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_maxbld_error/miss.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_maxbld_error/miss.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_plans/degraded.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/web_plans/degraded.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/web_plans/degraded.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_plans/degraded.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_plans/degraded.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_plans/degraded.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_plans/empty.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/web_plans/empty.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/web_plans/empty.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_plans/empty.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_plans/empty.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_plans/empty.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_plans/error.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/web_plans/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/web_plans/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_plans/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_plans/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_plans/error.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_plans/hit.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/web_plans/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/web_plans/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_plans/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_plans/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_plans/hit.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_plans/partial.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/web_plans/partial.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/web_plans/partial.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_plans/partial.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_plans/partial.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_plans/partial.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_plans/static.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/web_plans/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/web_plans/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_plans/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_plans/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_plans/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_plans/unauthorized.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/web_plans/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/web_plans/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_plans/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_plans/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_plans/unauthorized.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_privacy/static.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/web_privacy/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/web_privacy/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_privacy/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_privacy/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_privacy/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_terms/static.web.json  mobile/__tests__/surfaceRenderer.smoke.test.tsx  read at src/tests/surfaces/search-follow-ups.logic.test.ts:25
src/tests/fixtures/surfaces/web_terms/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/web_terms/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/backlog/rule-lists-table.logic.test.ts:566 (a reader of 9 Files paths)
src/tests/fixtures/surfaces/web_terms/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_terms/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_terms/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_terms/static.web.json  scripts/surfaces/emit-mobile-surfaces.mjs  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 5 Files paths)

## count or pin (112)
mobile/__tests__/lotMapScreens.golden.test.ts:169  mobile/app/(app)/parcel-tool/[parcelId].tsx  names it as a string
mobile/__tests__/reportChecked.behaviour.test.tsx:57  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  names it as a string
mobile/__tests__/reportPage.behaviour.test.tsx:49  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  names it as a string
mobile/__tests__/reportScreen.mount.behaviour.test.tsx:58  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  names it as a string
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
src/tests/backlog/check-lane-close.logic.test.ts:2640  mobile/__tests__/buildFrame.logic.test.ts  names it as a string
src/tests/backlog/check-lane-close.logic.test.ts:2640  mobile/__tests__/buildScene.logic.test.ts  names it as a string
src/tests/backlog/check-lane-close.logic.test.ts:2640  mobile/app/(app)/parcel-tool/[parcelId].tsx  names it as a string
src/tests/backlog/check-lane-close.logic.test.ts:2640  mobile/src/components/surfaces/BuildAnimation.tsx  names it as a string
src/tests/backlog/check-lane-close.logic.test.ts:2640  mobile/src/components/surfaces/ReportBinding.tsx  names it as a string
src/tests/backlog/check-lane-close.logic.test.ts:2640  mobile/src/components/surfaces/ReportPageHost.tsx  names it as a string
src/tests/backlog/check-lane-close.logic.test.ts:2640  mobile/src/constants/buildAnimation.ts  names it as a string
src/tests/backlog/check-lane-close.logic.test.ts:2640  mobile/src/constants/reportPage.ts  names it as a string
src/tests/backlog/check-lane-close.logic.test.ts:2640  mobile/src/hooks/useParcelLookup.ts  names it as a string
src/tests/backlog/check-lane-close.logic.test.ts:2640  mobile/src/lib/buildFrame.ts  names it as a string
src/tests/backlog/check-lane-close.logic.test.ts:2640  src/tests/property/buildFrame.property.test.ts  names it as a string
src/tests/backlog/check-lane-close.logic.test.ts:2662  mobile/src/hooks/useParcelLookup.ts  names it as a string
src/tests/backlog/check-lane-close.logic.test.ts:2662  src/tests/property/buildFrame.property.test.ts  names it as a string
src/tests/backlog/check-task-files.logic.test.ts:187  mobile/src/constants/reportPage.ts  names it as a string
src/tests/backlog/plan-readers.logic.test.ts:78  mobile/src/constants/reportPage.ts  names it as a string
src/tests/backlog/plan-readers.logic.test.ts:79  mobile/src/constants/reportPage.ts  names it as a string
src/tests/backlog/plan-readers.logic.test.ts:81  mobile/src/constants/reportPage.ts  names it as a string
src/tests/backlog/plan-readers.logic.test.ts:83  mobile/__tests__/reportScreens.golden.test.ts  names it as a string
src/tests/backlog/plan-readers.logic.test.ts:83  mobile/src/constants/reportPage.ts  names it as a string
src/tests/backlog/plan-readers.logic.test.ts:84  mobile/src/constants/reportPage.ts  names it as a string
src/tests/backlog/plan-readers.logic.test.ts:87  mobile/__tests__/reportScreens.golden.test.ts  names it as a string
src/tests/backlog/plan-readers.logic.test.ts:89  mobile/src/constants/reportPage.ts  names it as a string
src/tests/backlog/plan-readers.logic.test.ts:89  src/tests/surfaces/report-colours.logic.test.ts  names it as a string
src/tests/backlog/plan-readers.logic.test.ts:98  src/tests/surfaces/report-colours.logic.test.ts  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:268  scripts/surfaces/emit-mobile-surfaces.mjs  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:569  mobile/src/components/surfaces/BuildAnimation.tsx  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:569  mobile/src/constants/reportPage.ts  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:569  mobile/src/lib/buildFrame.ts  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:598  mobile/src/components/surfaces/BuildAnimation.tsx  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:598  mobile/src/components/surfaces/ReportBinding.tsx  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:598  mobile/src/constants/buildAnimation.ts  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:598  mobile/src/constants/reportPage.ts  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:598  mobile/src/lib/buildFrame.ts  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:599  mobile/__tests__/buildAnimation.behaviour.test.tsx  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:599  mobile/__tests__/buildFrame.logic.test.ts  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:600  src/tests/surfaces/report-colours.logic.test.ts  names it as a string
src/tests/backlog/rule-lists.logic.test.ts:1468  mobile/src/constants/reportPage.ts  names it as a string
src/tests/backlog/rule-lists.logic.test.ts:1469  mobile/src/constants/reportPage.ts  names it as a string
src/tests/fix-tune.logic.test.ts:30  mobile/src/hooks/useParcelLookup.ts  names it as a string
src/tests/fix-tune.logic.test.ts:48  scripts/surfaces/emit-mobile-surfaces.mjs  names it as a string
src/tests/fix-tune.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:43)  mobile/src/hooks/useParcelLookup.ts  pin row
src/tests/hooks-composition.infra.test.ts:710  src/tests/surfaces/report-colours.logic.test.ts  names it as a string
src/tests/hooks-composition.infra.test.ts:714  src/tests/surfaces/report-colours.logic.test.ts  names it as a string
src/tests/hooks-composition.infra.test.ts:767  src/tests/surfaces/report-colours.logic.test.ts  names it as a string
src/tests/non-null-assertion-comment.logic.test.ts:37  mobile/src/components/surfaces/ReportBinding.tsx  names it as a string
src/tests/non-null-assertion-comment.logic.test.ts:40  mobile/src/hooks/useParcelLookup.ts  names it as a string
src/tests/property/buildFrame.property.test.ts:23  mobile/src/constants/buildAnimation.ts  names it as a string
src/tests/report-fields.infra.test.ts:73  mobile/app/(app)/parcel-tool/[parcelId].tsx  names it as a string
src/tests/semi-question-design.logic.test.ts:135  mobile/src/components/surfaces/SurfaceRenderer.tsx  names it as a string
src/tests/surfaces/build-animation-content.logic.test.ts:15  mobile/src/constants/buildAnimation.ts  names it as a string
src/tests/surfaces/build-animation-content.logic.test.ts:30  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  names it as a string
src/tests/surfaces/build-animation-content.logic.test.ts:31  mobile/src/generated/surfaces/mobile_parcel_detail.json  names it as a string
src/tests/surfaces/build-animation-content.logic.test.ts:101  mobile/src/lib/buildFrame.ts  names it as a string
src/tests/surfaces/nav-by-route.logic.test.ts:541  mobile/src/components/surfaces/ReportBinding.tsx  names it as a string
src/tests/surfaces/report-colours.logic.test.ts:50  mobile/src/constants/reportPage.ts  names it as a string
src/tests/surfaces/report-colours.logic.test.ts:85  mobile/src/constants/reportPage.ts  names it as a string
src/tests/surfaces/report-colours.logic.test.ts:113  mobile/src/constants/reportPage.ts  names it as a string
src/tests/surfaces/report-colours.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:28)  mobile/src/constants/reportPage.ts  pin row
src/tests/surfaces/report-failure.logic.test.ts:17  mobile/src/generated/surfaces/mobile_parcel_detail.json  names it as a string
src/tests/surfaces/report-favourite.logic.test.ts:29  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  names it as a string
src/tests/surfaces/report-favourite.logic.test.ts:68  mobile/src/components/surfaces/ReportBinding.tsx  names it as a string
src/tests/surfaces/report-favourite.logic.test.ts:75  mobile/src/components/surfaces/SurfaceRenderer.tsx  names it as a string
src/tests/surfaces/report-favourite.logic.test.ts:90  mobile/app/(app)/parcel-tool/[parcelId].tsx  names it as a string
src/tests/surfaces/report-mobile.logic.test.ts:25  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  names it as a string
src/tests/surfaces/report-page.logic.test.ts:2430  mobile/__tests__/reportScreens.golden.test.ts  names it as a string
src/tests/surfaces/report-page.ui.test.tsx:295  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  names it as a string
src/tests/surfaces/report-page.ui.test.tsx:1254  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  names it as a string
src/tests/surfaces/search-follow-ups.logic.test.ts:66  mobile/__tests__/surfaceRenderer.smoke.test.tsx  names it as a string
src/tests/surfaces/search-reports-left.logic.test.ts:138  mobile/src/hooks/useParcelLookup.ts  names it as a string
src/tests/surfaces/search-reports-left.logic.test.ts:140  mobile/src/hooks/useParcelLookup.ts  names it as a string
src/tests/surfaces/search-reports-left.logic.test.ts:141  mobile/src/hooks/useParcelLookup.ts  names it as a string
src/tests/surfaces/search-reports-left.logic.test.ts:167  mobile/src/hooks/useParcelLookup.ts  names it as a string
src/tests/surfaces/search-reports-left.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:48)  mobile/src/hooks/useParcelLookup.ts  pin row
src/tests/surfaces/surface-conformance.logic.test.ts:255  mobile/src/components/surfaces/SurfaceRenderer.tsx  names it as a string
src/tests/surfaces/surface-conformance.logic.test.ts:467  mobile/src/components/surfaces/SurfaceRenderer.tsx  names it as a string
src/tests/surfaces/surface-conformance.logic.test.ts:477  mobile/src/components/surfaces/SurfaceRenderer.tsx  names it as a string
src/tests/surfaces/surface-conformance.logic.test.ts:875  mobile/src/components/surfaces/ReportPageHost.tsx  names it as a string
src/tests/surfaces/surface-conformance.logic.test.ts:953  mobile/src/components/surfaces/BuildAnimation.tsx  names it as a string
src/tests/surfaces/surface-conformance.logic.test.ts:953  mobile/src/components/surfaces/ReportBinding.tsx  names it as a string
src/tests/surfaces/surface-conformance.logic.test.ts:953  mobile/src/components/surfaces/ReportPageHost.tsx  names it as a string
src/tests/surfaces/surface-conformance.logic.test.ts:953  mobile/src/components/surfaces/SurfaceRenderer.tsx  names it as a string
src/tests/surfaces/surface-conformance.logic.test.ts:968  mobile/src/components/surfaces/BuildAnimation.tsx  names it as a string
src/tests/surfaces/surface-conformance.logic.test.ts:968  mobile/src/components/surfaces/SurfaceRenderer.tsx  names it as a string
src/tests/surfaces/surface-conformance.logic.test.ts:969  mobile/src/components/surfaces/BuildAnimation.tsx  names it as a string
src/tests/surfaces/surface-conformance.logic.test.ts:969  mobile/src/components/surfaces/SurfaceRenderer.tsx  names it as a string
src/tests/surfaces/surface-conformance.logic.test.ts:983  mobile/src/components/surfaces/SurfaceRenderer.tsx  names it as a string
src/tests/surfaces/surface-conformance.logic.test.ts:1008  mobile/src/components/surfaces/ReportPageHost.tsx  names it as a string
src/tests/surfaces/surface-conformance.logic.test.ts:1009  mobile/src/components/surfaces/ReportPageHost.tsx  names it as a string
src/tests/surfaces/surface-conformance.logic.test.ts:1327  scripts/surfaces/emit-mobile-surfaces.mjs  names it as a string
src/tests/surfaces/surface-goldens.ts:57  mobile/__tests__/reportScreens.golden.test.ts  names it as a string
src/tests/surfaces/surface-validate.infra.test.ts:26  scripts/surfaces/emit-mobile-surfaces.mjs  names it as a string
src/tests/surfaces/surface-validate.logic.test.ts:26  scripts/surfaces/emit-mobile-surfaces.mjs  names it as a string
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  scripts/surfaces/emit-mobile-surfaces.mjs  pin row
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  pin row
tests/e2e/report-compare.measure.ts:32  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  names it as a string

## generated output (0)

Stated limit: a reader is found by grep, one hop; a path built at run time from strings or constants, a basename-only mention and a reader of a reader are not listed; the writers are the fold's generated set only; the list does not judge a reader.
