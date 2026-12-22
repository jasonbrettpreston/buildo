READERS at HEAD of 21 Files path(s) (scripts/analysis/plan-readers.mjs; task-541 P1)
scripts/analysis/bylaw-validation/coa-expected/prereg-MF-151-1.json: absent at HEAD
docs/reports/panels/MF-151.json: absent at HEAD
docs/reports/red-evidence/MF-151/: absent at HEAD

## importer (23)
mobile/app/(app)/parcel-tool/[parcelId].tsx:26  mobile/src/hooks/useParcelLookup.ts  imports it
mobile/app/(app)/parcel-tool/account.tsx:21  mobile/src/hooks/useParcelLookup.ts  imports it
mobile/app/(app)/parcel-tool/delete-account.tsx:14  mobile/src/hooks/useParcelLookup.ts  imports it
mobile/app/(app)/parcel-tool/disambiguate.tsx:16  mobile/src/hooks/useParcelLookup.ts  imports it
mobile/app/(app)/parcel-tool/index.tsx:29  mobile/src/hooks/useParcelLookup.ts  imports it
mobile/app/(app)/parcel-tool/semi-question.tsx:22  mobile/src/hooks/useParcelLookup.ts  imports it
mobile/src/components/parcel/MaxbldAppGate.tsx:24  mobile/src/hooks/useParcelLookup.ts  imports it
mobile/src/components/surfaces/BuildAnimation.tsx:42  mobile/src/constants/buildAnimation.ts  imports it
mobile/src/components/surfaces/BuildAnimation.tsx:47  mobile/src/lib/buildFrame.ts  imports it
mobile/src/components/surfaces/BuildAnimation.tsx:48  mobile/src/lib/buildScene.ts  imports it
mobile/src/components/surfaces/ReportBinding.tsx:35  mobile/src/lib/buildFrame.ts  imports it
mobile/src/components/surfaces/ReportPageHost.tsx:42  mobile/src/components/surfaces/BuildAnimation.tsx  imports it
mobile/src/components/surfaces/ReportPageHost.tsx:43  mobile/src/lib/buildFrame.ts  imports it
mobile/src/hooks/useParcelLookup.ts:22  mobile/src/lib/buildScene.ts  imports it
mobile/src/hooks/useTrackedLots.ts:36  mobile/src/hooks/useParcelLookup.ts  imports it
mobile/src/hooks/useWallState.ts:14  mobile/src/hooks/useParcelLookup.ts  imports it
mobile/src/lib/buildFrame.ts:28  mobile/src/constants/buildAnimation.ts  imports it
mobile/src/lib/buildFrame.ts:31  mobile/src/lib/buildScene.ts  imports it
mobile/src/lib/buildScene.ts:43  mobile/src/constants/buildAnimation.ts  imports it
mobile/src/lib/buildScene.ts:542  mobile/src/constants/buildAnimation.ts  imports it
mobile/src/lib/buildSections.ts:11  mobile/src/constants/buildAnimation.ts  imports it
src/components/surfaces/web/LandingSampleAnimation.tsx:18  src/components/surfaces/web/sampleScene.ts  imports it
src/components/surfaces/web/StaticBinding.tsx:83  src/components/surfaces/web/LandingSampleAnimation.tsx  imports it

## test (27)
mobile/__tests__/accountPage.behaviour.test.tsx:21  mobile/src/hooks/useParcelLookup.ts  imports it
mobile/__tests__/buildAnimation.behaviour.test.tsx:34  mobile/src/constants/buildAnimation.ts  imports it
mobile/__tests__/buildAnimation.behaviour.test.tsx:38  mobile/src/lib/buildScene.ts  imports it
mobile/__tests__/buildAnimation.behaviour.test.tsx:39  mobile/src/lib/buildFrame.ts  imports it
mobile/__tests__/buildAnimation.behaviour.test.tsx:40  mobile/src/components/surfaces/BuildAnimation.tsx  imports it
mobile/__tests__/buildFrame.logic.test.ts:27  mobile/src/constants/buildAnimation.ts  imports it
mobile/__tests__/buildFrame.logic.test.ts:28  mobile/src/lib/buildScene.ts  imports it
mobile/__tests__/buildFrame.logic.test.ts:34  mobile/src/lib/buildFrame.ts  imports it
mobile/__tests__/buildScene.logic.test.ts:30  mobile/src/constants/buildAnimation.ts  imports it
mobile/__tests__/buildScene.logic.test.ts:48  mobile/src/lib/buildScene.ts  imports it
mobile/__tests__/buildScene.logic.test.ts:49  mobile/src/lib/buildFrame.ts  imports it
mobile/__tests__/engineParity.logic.test.ts:11  mobile/src/constants/buildAnimation.ts  imports it
mobile/__tests__/engineParity.logic.test.ts:12  mobile/src/lib/buildScene.ts  imports it
mobile/__tests__/lotMapPage.behaviour.test.tsx:38  mobile/src/hooks/useParcelLookup.ts  imports it
mobile/__tests__/maxbldAppGate.behaviour.test.tsx:42  mobile/src/hooks/useParcelLookup.ts  imports it
mobile/__tests__/parcelSearchScreen.behaviour.test.tsx:45  mobile/src/hooks/useParcelLookup.ts  imports it
mobile/__tests__/reportChecked.behaviour.test.tsx:39  mobile/src/hooks/useParcelLookup.ts  imports it
mobile/__tests__/reportChecked.behaviour.test.tsx:42  mobile/src/lib/buildScene.ts  imports it
mobile/__tests__/reportChecked.behaviour.test.tsx:43  mobile/src/lib/buildFrame.ts  imports it
mobile/__tests__/reportScreen.gateStability.behaviour.test.tsx:28  mobile/src/hooks/useParcelLookup.ts  imports it
mobile/__tests__/reportScreen.mount.behaviour.test.tsx:40  mobile/src/hooks/useParcelLookup.ts  imports it
mobile/__tests__/semiQuestionPage.behaviour.test.tsx:42  mobile/src/hooks/useParcelLookup.ts  imports it
mobile/__tests__/trackedScreens.golden.test.ts:25  mobile/src/constants/buildAnimation.ts  imports it
mobile/__tests__/useAnswerParcelLookup.hook.test.tsx:19  mobile/src/hooks/useParcelLookup.ts  imports it
mobile/__tests__/useParcelLookup.test.ts:43  mobile/src/hooks/useParcelLookup.ts  imports it
mobile/__tests__/useParcelLookup.test.ts:44  mobile/src/lib/buildScene.ts  imports it
src/tests/surfaces/web-landing.ui.test.tsx:26  src/components/surfaces/web/sampleScene.ts  imports it

## snapshot or golden (1266)
mobile/__tests__/fixtures/account.situations.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:590 (a reader of 5 Files paths)
mobile/__tests__/fixtures/engine/fit.parity.json  mobile/src/constants/buildAnimation.ts  read at mobile/__tests__/engineParity.logic.test.ts:25 (a reader of 2 Files paths)
mobile/__tests__/fixtures/engine/scene.parity.json  mobile/src/constants/buildAnimation.ts  read at mobile/__tests__/engineParity.logic.test.ts:25 (a reader of 2 Files paths)
mobile/__tests__/fixtures/engine/sections.parity.json  mobile/src/constants/buildAnimation.ts  read at mobile/__tests__/engineParity.logic.test.ts:25 (a reader of 2 Files paths)
mobile/__tests__/fixtures/lotMap.situations.json  mobile/src/hooks/useParcelLookup.ts  read at mobile/__tests__/lotMapPage.behaviour.test.tsx:55
mobile/__tests__/fixtures/parcelSearch.situations.json  mobile/src/hooks/useParcelLookup.ts  read at src/tests/surfaces/search-reports-left.logic.test.ts:107
mobile/__tests__/fixtures/parcelSearch.situations.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:165 (a reader of 5 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_account.goldens.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
mobile/__tests__/fixtures/surfaces/mobile_parcel_account.goldens.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_account.goldens.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:590 (a reader of 5 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_disambiguation_map.goldens.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
mobile/__tests__/fixtures/surfaces/mobile_parcel_disambiguation_map.goldens.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:158 (a reader of 5 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_disambiguation_map.goldens.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_opening.goldens.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
mobile/__tests__/fixtures/surfaces/mobile_parcel_opening.goldens.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_search.goldens.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
mobile/__tests__/fixtures/surfaces/mobile_parcel_search.goldens.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:158 (a reader of 5 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_search.goldens.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:261 (a reader of 5 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_search.goldens.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_semi_question.goldens.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
mobile/__tests__/fixtures/surfaces/mobile_parcel_semi_question.goldens.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:158 (a reader of 5 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_semi_question.goldens.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_wall.goldens.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
mobile/__tests__/fixtures/surfaces/mobile_parcel_wall.goldens.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:158 (a reader of 5 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_wall.goldens.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_wall.goldens.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:595 (a reader of 5 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_tracked_lots.goldens.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
mobile/__tests__/fixtures/surfaces/mobile_tracked_lots.goldens.json  mobile/src/constants/buildAnimation.ts  read at mobile/__tests__/trackedScreens.golden.test.ts:32
mobile/__tests__/fixtures/surfaces/mobile_tracked_lots.goldens.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
mobile/__tests__/fixtures/surfaces/report_house_details_entry.goldens.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
mobile/__tests__/fixtures/surfaces/report_house_details_entry.goldens.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
mobile/__tests__/fixtures/tracked.situations.json  mobile/src/constants/buildAnimation.ts  read at mobile/__tests__/trackedScreens.golden.test.ts:31
mobile/__tests__/fixtures/wall.situations.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:595 (a reader of 5 Files paths)
src/tests/fixtures/report-page/entered.pdf.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:158 (a reader of 5 Files paths)
src/tests/fixtures/report-page/entered.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:158 (a reader of 5 Files paths)
src/tests/fixtures/report-page/props/checking.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 9 Files paths)
src/tests/fixtures/report-page/props/error_lines.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 9 Files paths)
src/tests/fixtures/report-page/props/error.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 9 Files paths)
src/tests/fixtures/report-page/props/error.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:158 (a reader of 5 Files paths)
src/tests/fixtures/report-page/props/holding.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 9 Files paths)
src/tests/fixtures/report-page/props/loading.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 9 Files paths)
src/tests/fixtures/report-page/props/miss_lines.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 9 Files paths)
src/tests/fixtures/report-page/props/miss.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 9 Files paths)
src/tests/fixtures/report-page/props/page_all_null.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 9 Files paths)
src/tests/fixtures/report-page/props/page_gallery.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 9 Files paths)
src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 9 Files paths)
src/tests/fixtures/report-page/props/page_no_ad.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 9 Files paths)
src/tests/fixtures/report-page/props/page_not_evaluated.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 9 Files paths)
src/tests/fixtures/report-page/props/page_option_hidden.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 9 Files paths)
src/tests/fixtures/report-page/props/page_renovation.mobile.json  mobile/src/hooks/useParcelLookup.ts  read at mobile/__tests__/reportChecked.behaviour.test.tsx:508 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/page_renovation.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 9 Files paths)
src/tests/fixtures/report-page/props/page_v21.mobile.json  mobile/src/hooks/useParcelLookup.ts  read at mobile/__tests__/reportChecked.behaviour.test.tsx:55 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/page_v21.mobile.json  mobile/src/hooks/useParcelLookup.ts  read at mobile/__tests__/reportScreen.gateStability.behaviour.test.tsx:35
src/tests/fixtures/report-page/props/page_v21.mobile.json  mobile/src/hooks/useParcelLookup.ts  read at mobile/__tests__/reportScreen.mount.behaviour.test.tsx:56
src/tests/fixtures/report-page/props/page_v21.mobile.json  mobile/src/hooks/useParcelLookup.ts  read at mobile/__tests__/useParcelLookup.test.ts:177 (a reader of 2 Files paths)
src/tests/fixtures/report-page/props/page_v21.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 9 Files paths)
src/tests/fixtures/report-page/props/ready.mobile.json  mobile/src/hooks/useParcelLookup.ts  read at mobile/__tests__/reportChecked.behaviour.test.tsx:52 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/ready.mobile.json  mobile/src/hooks/useParcelLookup.ts  read at mobile/__tests__/reportChecked.behaviour.test.tsx:80 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/ready.mobile.json  mobile/src/hooks/useParcelLookup.ts  read at mobile/__tests__/reportScreen.gateStability.behaviour.test.tsx:36
src/tests/fixtures/report-page/props/ready.mobile.json  mobile/src/hooks/useParcelLookup.ts  read at mobile/__tests__/reportScreen.mount.behaviour.test.tsx:275
src/tests/fixtures/report-page/props/ready.mobile.json  mobile/src/hooks/useParcelLookup.ts  read at mobile/__tests__/reportScreen.mount.behaviour.test.tsx:352
src/tests/fixtures/report-page/props/ready.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/check-lane-close.logic.test.ts:2641 (a reader of 9 Files paths)
src/tests/fixtures/report-page/props/ready.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 9 Files paths)
src/tests/fixtures/report-page/v21.admin.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:158 (a reader of 5 Files paths)
src/tests/fixtures/report-page/v21.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:158 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/error.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/admin_advertiser_entry/error.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/admin_advertiser_entry/error.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/admin_advertiser_entry/error.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/admin_advertiser_entry/error.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/hit.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/admin_advertiser_entry/hit.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/admin_advertiser_entry/hit.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/admin_advertiser_entry/hit.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/admin_advertiser_entry/hit.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/loading.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/admin_advertiser_entry/loading.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/admin_advertiser_entry/loading.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/admin_advertiser_entry/loading.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/admin_advertiser_entry/loading.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/offline.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/admin_advertiser_entry/offline.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/admin_advertiser_entry/offline.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/admin_advertiser_entry/offline.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/admin_advertiser_entry/offline.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/static.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/admin_advertiser_entry/static.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/admin_advertiser_entry/static.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/admin_advertiser_entry/static.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/admin_advertiser_entry/static.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/unauthorized.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/admin_advertiser_entry/unauthorized.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/admin_advertiser_entry/unauthorized.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/admin_advertiser_entry/unauthorized.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/admin_advertiser_entry/unauthorized.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/error.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/admin_lot_size_revert/error.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/admin_lot_size_revert/error.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/admin_lot_size_revert/error.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/admin_lot_size_revert/error.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/hit.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/admin_lot_size_revert/hit.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/admin_lot_size_revert/hit.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/admin_lot_size_revert/hit.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/admin_lot_size_revert/hit.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/loading.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/admin_lot_size_revert/loading.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/admin_lot_size_revert/loading.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/admin_lot_size_revert/loading.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/admin_lot_size_revert/loading.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/offline.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/admin_lot_size_revert/offline.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/admin_lot_size_revert/offline.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/admin_lot_size_revert/offline.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/admin_lot_size_revert/offline.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/static.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/admin_lot_size_revert/static.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/admin_lot_size_revert/static.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/admin_lot_size_revert/static.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/admin_lot_size_revert/static.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/unauthorized.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/admin_lot_size_revert/unauthorized.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/admin_lot_size_revert/unauthorized.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/admin_lot_size_revert/unauthorized.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/admin_lot_size_revert/unauthorized.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/error.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/admin_media_delete/error.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/admin_media_delete/error.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/admin_media_delete/error.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/admin_media_delete/error.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/hit.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/admin_media_delete/hit.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/admin_media_delete/hit.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/admin_media_delete/hit.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/admin_media_delete/hit.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/loading.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/admin_media_delete/loading.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/admin_media_delete/loading.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/admin_media_delete/loading.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/admin_media_delete/loading.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/static.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/admin_media_delete/static.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/admin_media_delete/static.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/admin_media_delete/static.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/admin_media_delete/static.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/error.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/admin_media_upload/error.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/admin_media_upload/error.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/admin_media_upload/error.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/admin_media_upload/error.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/hit.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/admin_media_upload/hit.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/admin_media_upload/hit.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/admin_media_upload/hit.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/admin_media_upload/hit.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/loading.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/admin_media_upload/loading.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/admin_media_upload/loading.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/admin_media_upload/loading.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/admin_media_upload/loading.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/offline.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/admin_media_upload/offline.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/admin_media_upload/offline.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/admin_media_upload/offline.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/admin_media_upload/offline.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/static.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/admin_media_upload/static.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/admin_media_upload/static.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/admin_media_upload/static.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/admin_media_upload/static.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/unauthorized.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/admin_media_upload/unauthorized.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/admin_media_upload/unauthorized.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/admin_media_upload/unauthorized.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/admin_media_upload/unauthorized.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media/degraded.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/admin_media/degraded.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/admin_media/degraded.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/admin_media/degraded.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/admin_media/degraded.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media/empty.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/admin_media/empty.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/admin_media/empty.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/admin_media/empty.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/admin_media/empty.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media/error.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/admin_media/error.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/admin_media/error.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/admin_media/error.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/admin_media/error.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media/hit.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/admin_media/hit.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/admin_media/hit.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/admin_media/hit.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/admin_media/hit.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:158 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media/hit.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media/offline.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/admin_media/offline.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/admin_media/offline.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/admin_media/offline.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/admin_media/offline.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media/partial.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/admin_media/partial.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/admin_media/partial.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/admin_media/partial.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/admin_media/partial.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media/unauthorized.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/admin_media/unauthorized.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/admin_media/unauthorized.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/admin_media/unauthorized.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/admin_media/unauthorized.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_offers/empty.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/admin_offers/empty.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/admin_offers/empty.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/admin_offers/empty.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/admin_offers/empty.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_offers/error.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/admin_offers/error.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/admin_offers/error.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/admin_offers/error.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/admin_offers/error.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_offers/hit.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/admin_offers/hit.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/admin_offers/hit.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/admin_offers/hit.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/admin_offers/hit.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_offers/offline.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/admin_offers/offline.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/admin_offers/offline.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/admin_offers/offline.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/admin_offers/offline.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_offers/unauthorized.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/admin_offers/unauthorized.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/admin_offers/unauthorized.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/admin_offers/unauthorized.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/admin_offers/unauthorized.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_placements/error.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/admin_placements/error.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/admin_placements/error.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/admin_placements/error.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/admin_placements/error.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_placements/hit.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/admin_placements/hit.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/admin_placements/hit.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/admin_placements/hit.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/admin_placements/hit.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_placements/loading.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/admin_placements/loading.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/admin_placements/loading.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/admin_placements/loading.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/admin_placements/loading.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_placements/offline.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/admin_placements/offline.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/admin_placements/offline.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/admin_placements/offline.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/admin_placements/offline.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_placements/static.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/admin_placements/static.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/admin_placements/static.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/admin_placements/static.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/admin_placements/static.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_placements/unauthorized.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/admin_placements/unauthorized.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/admin_placements/unauthorized.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/admin_placements/unauthorized.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/admin_placements/unauthorized.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/degraded.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_account/degraded.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_account/degraded.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_account/degraded.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_account/degraded.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/degraded.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:593 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/empty.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_account/empty.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_account/empty.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_account/empty.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_account/empty.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/error.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_account/error.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_account/error.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_account/error.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_account/error.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/hit.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_account/hit.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_account/hit.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_account/hit.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_account/hit.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/loading.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_account/loading.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_account/loading.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_account/loading.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_account/loading.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/plan_only.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_account/plan_only.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_account/plan_only.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_account/plan_only.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_account/plan_only.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/static.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_account/static.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_account/static.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_account/static.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_account/static.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/error.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/error.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/error.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/error.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/error.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/intersection.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/intersection.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/intersection.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/intersection.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/intersection.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/loading.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/loading.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/loading.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/loading.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/loading.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_2.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_2.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_2.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_2.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_2.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_3plus.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_3plus.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_3plus.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_3plus.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_3plus.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/rate_limited.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/rate_limited.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/rate_limited.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/rate_limited.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/rate_limited.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/redirect.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/redirect.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/redirect.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/redirect.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/redirect.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/schema_drift.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/schema_drift.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/schema_drift.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/schema_drift.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/schema_drift.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/too_many_lots.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/too_many_lots.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/too_many_lots.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/too_many_lots.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/too_many_lots.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unauthorized.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unauthorized.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unauthorized.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unauthorized.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unauthorized.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unlinked.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unlinked.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unlinked.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unlinked.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unlinked.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/empty.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_opening/empty.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_opening/empty.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_opening/empty.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_opening/empty.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/error.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_opening/error.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_opening/error.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_opening/error.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_opening/error.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/loading.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_opening/loading.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_opening/loading.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_opening/loading.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_opening/loading.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/miss.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_opening/miss.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_opening/miss.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_opening/miss.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_opening/miss.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/offline.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_opening/offline.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_opening/offline.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_opening/offline.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_opening/offline.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/unauthorized.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_opening/unauthorized.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_opening/unauthorized.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_opening/unauthorized.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_opening/unauthorized.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.mobile.json  mobile/src/hooks/useParcelLookup.ts  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.web.json  mobile/src/hooks/useParcelLookup.ts  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/empty.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_search/empty.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_search/empty.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_search/empty.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_search/empty.mobile.json  mobile/src/hooks/useParcelLookup.ts  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/empty.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/empty.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_search/empty.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_search/empty.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_search/empty.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_search/empty.web.json  mobile/src/hooks/useParcelLookup.ts  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/empty.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/error.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_search/error.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_search/error.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_search/error.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_search/error.mobile.json  mobile/src/hooks/useParcelLookup.ts  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/error.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/error.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_search/error.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_search/error.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_search/error.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_search/error.web.json  mobile/src/hooks/useParcelLookup.ts  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/error.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/loading.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_search/loading.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_search/loading.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_search/loading.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_search/loading.mobile.json  mobile/src/hooks/useParcelLookup.ts  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/loading.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/loading.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_search/loading.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_search/loading.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_search/loading.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_search/loading.web.json  mobile/src/hooks/useParcelLookup.ts  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/loading.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/miss.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_search/miss.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_search/miss.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_search/miss.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_search/miss.mobile.json  mobile/src/hooks/useParcelLookup.ts  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/miss.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/miss.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_search/miss.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_search/miss.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_search/miss.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_search/miss.web.json  mobile/src/hooks/useParcelLookup.ts  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/miss.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.mobile.json  mobile/src/hooks/useParcelLookup.ts  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.web.json  mobile/src/hooks/useParcelLookup.ts  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.mobile.json  mobile/src/hooks/useParcelLookup.ts  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.web.json  mobile/src/hooks/useParcelLookup.ts  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.mobile.json  mobile/src/hooks/useParcelLookup.ts  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.web.json  mobile/src/hooks/useParcelLookup.ts  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.mobile.json  mobile/src/hooks/useParcelLookup.ts  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.web.json  mobile/src/hooks/useParcelLookup.ts  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/static.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_search/static.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_search/static.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_search/static.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_search/static.mobile.json  mobile/src/hooks/useParcelLookup.ts  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/static.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/static.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_search/static.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_search/static.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_search/static.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_search/static.web.json  mobile/src/hooks/useParcelLookup.ts  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/static.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.mobile.json  mobile/src/hooks/useParcelLookup.ts  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.web.json  mobile/src/hooks/useParcelLookup.ts  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.mobile.json  mobile/src/hooks/useParcelLookup.ts  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.web.json  mobile/src/hooks/useParcelLookup.ts  read at src/tests/surfaces/search-reports-left.logic.test.ts:29
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/answered.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_semi_question/answered.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_semi_question/answered.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_semi_question/answered.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_semi_question/answered.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/ask.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_semi_question/ask.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_semi_question/ask.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_semi_question/ask.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_semi_question/ask.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/error.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_semi_question/error.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_semi_question/error.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_semi_question/error.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_semi_question/error.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/loading.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_semi_question/loading.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_semi_question/loading.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_semi_question/loading.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_semi_question/loading.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/rate_limited.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_semi_question/rate_limited.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_semi_question/rate_limited.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_semi_question/rate_limited.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_semi_question/rate_limited.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/redirect.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_semi_question/redirect.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_semi_question/redirect.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_semi_question/redirect.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_semi_question/redirect.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/schema_drift.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_semi_question/schema_drift.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_semi_question/schema_drift.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_semi_question/schema_drift.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_semi_question/schema_drift.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/unauthorized.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_semi_question/unauthorized.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_semi_question/unauthorized.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_semi_question/unauthorized.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_semi_question/unauthorized.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/error.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_wall/error.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_wall/error.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_wall/error.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_wall/error.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/error.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:595 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/rate_limited.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_wall/rate_limited.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_wall/rate_limited.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_wall/rate_limited.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_wall/rate_limited.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/unauthorized.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_parcel_wall/unauthorized.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_parcel_wall/unauthorized.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_parcel_wall/unauthorized.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_parcel_wall/unauthorized.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/edge_rows.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_tracked_lots/edge_rows.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_tracked_lots/edge_rows.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_tracked_lots/edge_rows.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_tracked_lots/edge_rows.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/empty.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_tracked_lots/empty.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_tracked_lots/empty.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_tracked_lots/empty.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_tracked_lots/empty.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/error.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_tracked_lots/error.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_tracked_lots/error.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_tracked_lots/error.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_tracked_lots/error.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/loading.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_tracked_lots/loading.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_tracked_lots/loading.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_tracked_lots/loading.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_tracked_lots/loading.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/lots.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_tracked_lots/lots.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_tracked_lots/lots.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_tracked_lots/lots.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_tracked_lots/lots.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/manage.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_tracked_lots/manage.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_tracked_lots/manage.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_tracked_lots/manage.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_tracked_lots/manage.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/offline.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_tracked_lots/offline.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_tracked_lots/offline.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_tracked_lots/offline.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_tracked_lots/offline.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/remove_failed.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/mobile_tracked_lots/remove_failed.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/mobile_tracked_lots/remove_failed.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/mobile_tracked_lots/remove_failed.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/mobile_tracked_lots/remove_failed.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/error.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report_house_details_entry/error.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report_house_details_entry/error.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report_house_details_entry/error.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report_house_details_entry/error.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/error.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report_house_details_entry/error.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report_house_details_entry/error.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report_house_details_entry/error.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report_house_details_entry/error.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/hit.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report_house_details_entry/hit.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report_house_details_entry/hit.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report_house_details_entry/hit.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report_house_details_entry/hit.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/hit.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report_house_details_entry/hit.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report_house_details_entry/hit.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report_house_details_entry/hit.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report_house_details_entry/hit.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/loading.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report_house_details_entry/loading.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report_house_details_entry/loading.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report_house_details_entry/loading.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report_house_details_entry/loading.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/loading.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report_house_details_entry/loading.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report_house_details_entry/loading.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report_house_details_entry/loading.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report_house_details_entry/loading.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/offline.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report_house_details_entry/offline.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report_house_details_entry/offline.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report_house_details_entry/offline.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report_house_details_entry/offline.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/offline.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report_house_details_entry/offline.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report_house_details_entry/offline.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report_house_details_entry/offline.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report_house_details_entry/offline.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/static.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report_house_details_entry/static.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report_house_details_entry/static.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report_house_details_entry/static.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report_house_details_entry/static.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/static.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report_house_details_entry/static.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report_house_details_entry/static.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report_house_details_entry/static.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report_house_details_entry/static.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/unauthorized.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report_house_details_entry/unauthorized.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report_house_details_entry/unauthorized.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report_house_details_entry/unauthorized.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report_house_details_entry/unauthorized.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/unauthorized.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report_house_details_entry/unauthorized.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report_house_details_entry/unauthorized.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report_house_details_entry/unauthorized.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report_house_details_entry/unauthorized.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/error.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report_lot_size_entry_area/error.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report_lot_size_entry_area/error.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report_lot_size_entry_area/error.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report_lot_size_entry_area/error.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/hit.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report_lot_size_entry_area/hit.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report_lot_size_entry_area/hit.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report_lot_size_entry_area/hit.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report_lot_size_entry_area/hit.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/loading.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report_lot_size_entry_area/loading.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report_lot_size_entry_area/loading.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report_lot_size_entry_area/loading.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report_lot_size_entry_area/loading.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/offline.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report_lot_size_entry_area/offline.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report_lot_size_entry_area/offline.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report_lot_size_entry_area/offline.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report_lot_size_entry_area/offline.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/static.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report_lot_size_entry_area/static.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report_lot_size_entry_area/static.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report_lot_size_entry_area/static.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report_lot_size_entry_area/static.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/unauthorized.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report_lot_size_entry_area/unauthorized.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report_lot_size_entry_area/unauthorized.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report_lot_size_entry_area/unauthorized.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report_lot_size_entry_area/unauthorized.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/error.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report_lot_size_entry/error.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report_lot_size_entry/error.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report_lot_size_entry/error.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report_lot_size_entry/error.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/hit.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report_lot_size_entry/hit.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report_lot_size_entry/hit.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report_lot_size_entry/hit.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report_lot_size_entry/hit.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/loading.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report_lot_size_entry/loading.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report_lot_size_entry/loading.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report_lot_size_entry/loading.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report_lot_size_entry/loading.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/offline.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report_lot_size_entry/offline.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report_lot_size_entry/offline.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report_lot_size_entry/offline.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report_lot_size_entry/offline.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/static.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report_lot_size_entry/static.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report_lot_size_entry/static.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report_lot_size_entry/static.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report_lot_size_entry/static.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/unauthorized.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report_lot_size_entry/unauthorized.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report_lot_size_entry/unauthorized.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report_lot_size_entry/unauthorized.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report_lot_size_entry/unauthorized.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/ad_slot_absent.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/ad_slot_absent.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/ad_slot_absent.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/ad_slot_absent.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.admin.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/ad_slot_present.admin.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/ad_slot_present.admin.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/ad_slot_present.admin.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/ad_slot_present.admin.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/ad_slot_present.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/ad_slot_present.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/ad_slot_present.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/ad_slot_present.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/at_least.admin.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/at_least.admin.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/at_least.admin.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/at_least.admin.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/at_least.admin.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/at_least.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/at_least.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/at_least.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/at_least.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/at_least.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/at_least.pdf.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/at_least.pdf.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/at_least.pdf.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/at_least.pdf.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/at_least.pdf.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/at_least.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/at_least.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/at_least.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/at_least.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/at_least.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/error.admin.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/error.admin.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/error.admin.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/error.admin.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/error.admin.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/error.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/error.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/error.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/error.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/error.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/error.pdf.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/error.pdf.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/error.pdf.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/error.pdf.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/error.pdf.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/error.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/error.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/error.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/error.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/error.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/images_empty.admin.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/images_empty.admin.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/images_empty.admin.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/images_empty.admin.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/images_empty.admin.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/images_empty.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/images_empty.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/images_empty.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/images_empty.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/images_empty.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/images_empty.pdf.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/images_empty.pdf.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/images_empty.pdf.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/images_empty.pdf.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/images_empty.pdf.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/images_empty.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/images_empty.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/images_empty.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/images_empty.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/images_empty.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/images_present.admin.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/images_present.admin.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/images_present.admin.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/images_present.admin.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/images_present.admin.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/images_present.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/images_present.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/images_present.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/images_present.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/images_present.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/images_present.pdf.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/images_present.pdf.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/images_present.pdf.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/images_present.pdf.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/images_present.pdf.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/images_present.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/images_present.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/images_present.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/images_present.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/images_present.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/loading_checked_gated.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/loading_checked_gated.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/loading_checked_gated.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/loading_checked_gated.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.admin.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/loading_checked.admin.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/loading_checked.admin.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/loading_checked.admin.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/loading_checked.admin.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/loading_checked.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/loading_checked.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/loading_checked.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/loading_checked.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.pdf.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/loading_checked.pdf.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/loading_checked.pdf.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/loading_checked.pdf.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/loading_checked.pdf.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/loading_checked.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/loading_checked.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/loading_checked.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/loading_checked.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/loading.admin.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/loading.admin.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/loading.admin.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/loading.admin.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/loading.admin.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/loading.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/loading.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/loading.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/loading.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/loading.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/loading.pdf.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/loading.pdf.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/loading.pdf.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/loading.pdf.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/loading.pdf.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/loading.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/loading.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/loading.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/loading.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/loading.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/miss.admin.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/miss.admin.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/miss.admin.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/miss.admin.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/miss.admin.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/miss.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/miss.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/miss.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/miss.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/miss.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/miss.pdf.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/miss.pdf.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/miss.pdf.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/miss.pdf.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/miss.pdf.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/miss.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/miss.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/miss.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/miss.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/miss.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.admin.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/not_buildable.admin.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/not_buildable.admin.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/not_buildable.admin.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/not_buildable.admin.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/not_buildable.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/not_buildable.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/not_buildable.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/not_buildable.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.pdf.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/not_buildable.pdf.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/not_buildable.pdf.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/not_buildable.pdf.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/not_buildable.pdf.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/not_buildable.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/not_buildable.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/not_buildable.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/not_buildable.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.admin.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/not_evaluated.admin.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/not_evaluated.admin.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/not_evaluated.admin.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/not_evaluated.admin.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/not_evaluated.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/not_evaluated.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/not_evaluated.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/not_evaluated.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.pdf.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/not_evaluated.pdf.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/not_evaluated.pdf.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/not_evaluated.pdf.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/not_evaluated.pdf.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/not_evaluated.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/not_evaluated.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/not_evaluated.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/not_evaluated.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.admin.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/not_modelled.admin.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/not_modelled.admin.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/not_modelled.admin.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/not_modelled.admin.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/not_modelled.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/not_modelled.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/not_modelled.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/not_modelled.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.pdf.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/not_modelled.pdf.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/not_modelled.pdf.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/not_modelled.pdf.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/not_modelled.pdf.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/not_modelled.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/not_modelled.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/not_modelled.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/not_modelled.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.admin.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/not_permitted.admin.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/not_permitted.admin.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/not_permitted.admin.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/not_permitted.admin.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/not_permitted.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/not_permitted.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/not_permitted.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/not_permitted.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.pdf.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/not_permitted.pdf.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/not_permitted.pdf.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/not_permitted.pdf.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/not_permitted.pdf.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/not_permitted.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/not_permitted.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/not_permitted.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/not_permitted.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/permitted.admin.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/permitted.admin.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/permitted.admin.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/permitted.admin.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/permitted.admin.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/permitted.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/permitted.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/permitted.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/permitted.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/permitted.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/permitted.pdf.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/permitted.pdf.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/permitted.pdf.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/permitted.pdf.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/permitted.pdf.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/permitted.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/permitted.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/permitted.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/permitted.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/permitted.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/states.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/states.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/states.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/states.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/states.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:165 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/states.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.admin.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/variant_flat.admin.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/variant_flat.admin.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/variant_flat.admin.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/variant_flat.admin.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/variant_flat.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/variant_flat.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/variant_flat.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/variant_flat.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.pdf.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/variant_flat.pdf.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/variant_flat.pdf.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/variant_flat.pdf.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/variant_flat.pdf.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/variant_flat.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/variant_flat.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/variant_flat.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/variant_flat.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/variant_pitched_a.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/variant_pitched_a.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/variant_pitched_a.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/variant_pitched_a.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/report/variant_pitched_b.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/report/variant_pitched_b.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/report/variant_pitched_b.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/report/variant_pitched_b.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_account_delete/error.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/web_account_delete/error.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/web_account_delete/error.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/web_account_delete/error.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/web_account_delete/error.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_account_delete/error.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:592 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_account_delete/static.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/web_account_delete/static.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/web_account_delete/static.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/web_account_delete/static.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/web_account_delete/static.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_account_delete/unauthorized.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/web_account_delete/unauthorized.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/web_account_delete/unauthorized.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/web_account_delete/unauthorized.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/web_account_delete/unauthorized.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_account/degraded.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/web_account/degraded.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/web_account/degraded.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/web_account/degraded.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/web_account/degraded.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_account/degraded.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:592 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_account/empty.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/web_account/empty.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/web_account/empty.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/web_account/empty.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/web_account/empty.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_account/error.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/web_account/error.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/web_account/error.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/web_account/error.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/web_account/error.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_account/hit.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/web_account/hit.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/web_account/hit.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/web_account/hit.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/web_account/hit.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_account/miss.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/web_account/miss.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/web_account/miss.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/web_account/miss.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/web_account/miss.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_account/partial.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/web_account/partial.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/web_account/partial.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/web_account/partial.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/web_account/partial.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_account/unauthorized.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/web_account/unauthorized.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/web_account/unauthorized.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/web_account/unauthorized.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/web_account/unauthorized.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_checkout_cancel/static.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/web_checkout_cancel/static.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/web_checkout_cancel/static.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/web_checkout_cancel/static.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/web_checkout_cancel/static.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_checkout_cancel/static.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:592 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/hit.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/web_checkout_success/hit.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/web_checkout_success/hit.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/web_checkout_success/hit.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/web_checkout_success/hit.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/hit.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:592 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/loading.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/web_checkout_success/loading.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/web_checkout_success/loading.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/web_checkout_success/loading.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/web_checkout_success/loading.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/miss.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/web_checkout_success/miss.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/web_checkout_success/miss.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/web_checkout_success/miss.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/web_checkout_success/miss.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/static.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/web_checkout_success/static.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/web_checkout_success/static.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/web_checkout_success/static.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/web_checkout_success/static.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_help/static.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/web_help/static.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/web_help/static.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/web_help/static.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/web_help/static.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_landing/degraded.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/web_landing/degraded.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/web_landing/degraded.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/web_landing/degraded.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/web_landing/degraded.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_landing/degraded.web.json  src/components/surfaces/web/sampleScene.ts  read at src/tests/surfaces/web-landing.ui.test.tsx:33 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_landing/static.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/web_landing/static.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/web_landing/static.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/web_landing/static.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/web_landing/static.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:158 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_landing/static.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_landing/static.web.json  src/components/surfaces/web/sampleScene.ts  read at src/tests/surfaces/web-landing.ui.test.tsx:33 (a reader of 2 Files paths)
src/tests/fixtures/surfaces/web_maxbld_error/error.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/web_maxbld_error/error.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/web_maxbld_error/error.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/web_maxbld_error/error.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/web_maxbld_error/error.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_maxbld_error/miss.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/web_maxbld_error/miss.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/web_maxbld_error/miss.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/web_maxbld_error/miss.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/web_maxbld_error/miss.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_plans/degraded.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/web_plans/degraded.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/web_plans/degraded.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/web_plans/degraded.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/web_plans/degraded.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_plans/empty.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/web_plans/empty.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/web_plans/empty.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/web_plans/empty.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/web_plans/empty.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_plans/error.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/web_plans/error.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/web_plans/error.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/web_plans/error.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/web_plans/error.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_plans/hit.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/web_plans/hit.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/web_plans/hit.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/web_plans/hit.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/web_plans/hit.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_plans/partial.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/web_plans/partial.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/web_plans/partial.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/web_plans/partial.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/web_plans/partial.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_plans/static.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/web_plans/static.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/web_plans/static.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/web_plans/static.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/web_plans/static.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_plans/unauthorized.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/web_plans/unauthorized.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/web_plans/unauthorized.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/web_plans/unauthorized.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/web_plans/unauthorized.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_privacy/static.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/web_privacy/static.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/web_privacy/static.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/web_privacy/static.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/web_privacy/static.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_terms/static.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776
src/tests/fixtures/surfaces/web_terms/static.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995
src/tests/fixtures/surfaces/web_terms/static.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064
src/tests/fixtures/surfaces/web_terms/static.web.json  mobile/src/components/surfaces/BuildAnimation.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178
src/tests/fixtures/surfaces/web_terms/static.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_terms/static.web.json  mobile/src/lib/buildFrame.ts  read at src/tests/backlog/rule-lists-table.logic.test.ts:566 (a reader of 5 Files paths)

## count or pin (48)
src/tests/backlog/check-lane-close.logic.test.ts:2640  mobile/__tests__/buildAnimation.behaviour.test.tsx  names it as a string
src/tests/backlog/check-lane-close.logic.test.ts:2640  mobile/__tests__/buildFrame.logic.test.ts  names it as a string
src/tests/backlog/check-lane-close.logic.test.ts:2640  mobile/__tests__/buildScene.logic.test.ts  names it as a string
src/tests/backlog/check-lane-close.logic.test.ts:2640  mobile/src/components/surfaces/BuildAnimation.tsx  names it as a string
src/tests/backlog/check-lane-close.logic.test.ts:2640  mobile/src/constants/buildAnimation.ts  names it as a string
src/tests/backlog/check-lane-close.logic.test.ts:2640  mobile/src/hooks/useParcelLookup.ts  names it as a string
src/tests/backlog/check-lane-close.logic.test.ts:2640  mobile/src/lib/buildFrame.ts  names it as a string
src/tests/backlog/check-lane-close.logic.test.ts:2640  mobile/src/lib/buildScene.ts  names it as a string
src/tests/backlog/check-lane-close.logic.test.ts:2640  src/tests/property/buildFrame.property.test.ts  names it as a string
src/tests/backlog/check-lane-close.logic.test.ts:2662  mobile/src/hooks/useParcelLookup.ts  names it as a string
src/tests/backlog/check-lane-close.logic.test.ts:2662  src/tests/property/buildFrame.property.test.ts  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:569  mobile/src/components/surfaces/BuildAnimation.tsx  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:569  mobile/src/lib/buildFrame.ts  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:598  mobile/src/components/surfaces/BuildAnimation.tsx  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:598  mobile/src/constants/buildAnimation.ts  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:598  mobile/src/lib/buildFrame.ts  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:599  mobile/__tests__/buildAnimation.behaviour.test.tsx  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:599  mobile/__tests__/buildFrame.logic.test.ts  names it as a string
src/tests/deepseek-exec-policy-parity.infra.test.ts:74  docs/specs/00-architecture/00_system_map.md  names it as a string
src/tests/fix-tune.logic.test.ts:30  mobile/src/hooks/useParcelLookup.ts  names it as a string
src/tests/fix-tune.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:43)  mobile/src/hooks/useParcelLookup.ts  pin row
src/tests/gate-spec-diff.infra.test.ts:99  docs/specs/00-architecture/00_system_map.md  names it as a string
src/tests/non-null-assertion-comment.logic.test.ts:40  mobile/src/hooks/useParcelLookup.ts  names it as a string
src/tests/property/buildFrame.property.test.ts:18  mobile/src/constants/buildAnimation.ts  names it as a string
src/tests/property/buildFrame.property.test.ts:19  mobile/src/lib/buildScene.ts  names it as a string
src/tests/spec134-resolve-bylaws.logic.test.ts:39  docs/specs/00-architecture/00_system_map.md  names it as a string
src/tests/surfaces/build-animation-content.logic.test.ts:15  mobile/src/constants/buildAnimation.ts  names it as a string
src/tests/surfaces/build-animation-content.logic.test.ts:16  mobile/src/lib/buildScene.ts  names it as a string
src/tests/surfaces/build-animation-content.logic.test.ts:99  mobile/src/lib/buildFrame.ts  names it as a string
src/tests/surfaces/mcadopt-cards.logic.test.ts:18  docs/specs/02-web-admin/mcadopt-standard.md  names it as a string
src/tests/surfaces/report-no-maths.logic.test.ts:84  src/components/surfaces/web/sampleScene.ts  names it as a string
src/tests/surfaces/report-no-maths.logic.test.ts:274  src/components/surfaces/web/sampleScene.ts  names it as a string
src/tests/surfaces/report-no-maths.logic.test.ts:277  src/components/surfaces/web/LandingSampleAnimation.tsx  names it as a string
src/tests/surfaces/scratch-mocks-not-in-repo.logic.test.ts:22  mobile/src/constants/engine-port-record.json  names it as a string
src/tests/surfaces/search-reports-left.logic.test.ts:138  mobile/src/hooks/useParcelLookup.ts  names it as a string
src/tests/surfaces/search-reports-left.logic.test.ts:140  mobile/src/hooks/useParcelLookup.ts  names it as a string
src/tests/surfaces/search-reports-left.logic.test.ts:141  mobile/src/hooks/useParcelLookup.ts  names it as a string
src/tests/surfaces/search-reports-left.logic.test.ts:167  mobile/src/hooks/useParcelLookup.ts  names it as a string
src/tests/surfaces/search-reports-left.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:48)  mobile/src/hooks/useParcelLookup.ts  pin row
src/tests/surfaces/surface-conformance.logic.test.ts:953  mobile/src/components/surfaces/BuildAnimation.tsx  names it as a string
src/tests/surfaces/surface-conformance.logic.test.ts:968  mobile/src/components/surfaces/BuildAnimation.tsx  names it as a string
src/tests/surfaces/surface-conformance.logic.test.ts:969  mobile/src/components/surfaces/BuildAnimation.tsx  names it as a string
src/tests/surfaces/web-landing.ui.test.tsx:540  src/components/surfaces/web/LandingSampleAnimation.tsx  names it as a string
src/tests/surfaces/web-landing.ui.test.tsx:595  src/components/surfaces/web/LandingSampleAnimation.tsx  names it as a string
src/tests/surfaces/web-landing.ui.test.tsx:603  src/components/surfaces/web/sampleScene.ts  names it as a string
src/tests/surfaces/web-landing.ui.test.tsx:608  src/components/surfaces/web/LandingSampleAnimation.tsx  names it as a string
src/tests/surfaces/web-landing.ui.test.tsx:657  src/components/surfaces/web/sampleScene.ts  names it as a string
src/tests/system-map.infra.test.ts:17  docs/specs/00-architecture/00_system_map.md  names it as a string

## generated output (1)
docs/specs/00-architecture/00_system_map.md  docs/specs/00-architecture/00_system_map.md  an output of scripts/generate-system-map.mjs: run node scripts/generate-system-map.mjs; check none

## cites (6)
mobile/src/constants/engine-port-record.json:26: "bytes": 17884,
  export: none above the line
mobile/__tests__/buildFrame.logic.test.ts:150: expect(typedIn(src)).toEqual([0.5, 0.7, 0.3, 0.35, 0.7, 0.3]);
  export: none above the line
mobile/__tests__/buildAnimation.behaviour.test.tsx:38: import { landAt, marks, turnStart } from '@/lib/buildScene';
  export: none above the line
mobile/__tests__/reportChecked.behaviour.test.tsx:42: import { marks } from '@/lib/buildScene';
  export: none above the line
mobile/__tests__/useParcelLookup.test.ts:44: import { marks } from '@/lib/buildScene';
  export: none above the line
src/tests/surfaces/web-landing.ui.test.tsx:602: it('the split: the engine lives in sampleScene.ts (no React, no JSX); the wrapper imports it and declares none of it', () => {
  export: none above the line

Stated limit: a reader is found by grep, one hop; a path built at run time from strings or constants, a basename-only mention and a reader of a reader are not listed; the writers are the fold's generated set only; the list does not judge a reader.
