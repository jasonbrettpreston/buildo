READERS at HEAD of 39 Files path(s) (scripts/analysis/plan-readers.mjs; task-541 P1)
mobile/src/lib/reportSizing.ts: absent at HEAD
mobile/src/store/unitsStore.ts: absent at HEAD
mobile/__tests__/reportSizing.logic.test.ts: absent at HEAD
mobile/__tests__/fixtures/report-sizing.mock.json: absent at HEAD
mobile/__tests__/unitsStore.test.ts: absent at HEAD
mobile/__tests__/reportShell.behaviour.test.tsx: absent at HEAD
scripts/analysis/bylaw-validation/coa-expected/prereg-MF-153-1.json: absent at HEAD
docs/reports/lanes/2026-12-23/mcshell565/NEXT.md: absent at HEAD

## importer (48)
mobile/app/_layout.tsx:18  mobile/src/store/authStore.ts  imports it
mobile/app/(app)/_layout.tsx:31  mobile/src/store/authStore.ts  imports it
mobile/app/(app)/index.tsx:15  mobile/src/store/authStore.ts  imports it
mobile/app/(app)/map.tsx:12  mobile/src/store/authStore.ts  imports it
mobile/app/(app)/parcel-tool/[parcelId].tsx:24  mobile/src/components/surfaces/ReportPageHost.tsx  imports it
mobile/app/(app)/parcel-tool/[parcelId].tsx:25  mobile/src/components/surfaces/ReportBinding.tsx  imports it
mobile/app/(app)/parcel-tool/account.tsx:19  mobile/src/components/surfaces/SurfaceRenderer.tsx  imports it
mobile/app/(app)/parcel-tool/account.tsx:23  mobile/src/store/authStore.ts  imports it
mobile/app/(app)/parcel-tool/delete-account.tsx:12  mobile/src/components/surfaces/SurfaceRenderer.tsx  imports it
mobile/app/(app)/parcel-tool/delete-account.tsx:15  mobile/src/store/authStore.ts  imports it
mobile/app/(app)/parcel-tool/disambiguate.tsx:14  mobile/src/components/surfaces/SurfaceRenderer.tsx  imports it
mobile/app/(app)/parcel-tool/index.tsx:20  mobile/src/components/surfaces/SurfaceRenderer.tsx  imports it
mobile/app/(app)/parcel-tool/index.tsx:35  mobile/src/store/authStore.ts  imports it
mobile/app/(app)/parcel-tool/semi-question.tsx:20  mobile/src/components/surfaces/SurfaceRenderer.tsx  imports it
mobile/app/(app)/parcel-tool/tracked.tsx:14  mobile/src/components/surfaces/SurfaceRenderer.tsx  imports it
mobile/app/(app)/settings.tsx:31  mobile/src/store/authStore.ts  imports it
mobile/app/(auth)/report-compare.tsx:27  mobile/src/components/surfaces/ReportPageHost.tsx  imports it
mobile/scripts/check-spec99-matrix.mjs:28  docs/specs/03-mobile/99_mobile_state_architecture.md  reads as text
mobile/src/components/onboarding/IncompleteBanner.tsx:28  mobile/src/store/authStore.ts  imports it
mobile/src/components/parcel/MaxbldAppGate.tsx:22  mobile/src/components/surfaces/SurfaceRenderer.tsx  imports it
mobile/src/components/parcel/MaxbldAppGate.tsx:25  mobile/src/store/authStore.ts  imports it
mobile/src/components/surfaces/BuildAnimation.tsx:58  mobile/src/constants/reportPage.ts  imports it
mobile/src/components/surfaces/BuildAnimation.tsx:64  mobile/src/lib/buildFrame.ts  imports it
mobile/src/components/surfaces/BuildAnimation.tsx:65  mobile/src/lib/buildFrame.ts  imports it
mobile/src/components/surfaces/ReportBinding.tsx:32  mobile/src/constants/reportPage.ts  imports it
mobile/src/components/surfaces/ReportBinding.tsx:33  mobile/src/generated/surfaces/mobile_parcel_detail.json  imports it
mobile/src/components/surfaces/ReportBinding.tsx:35  mobile/src/lib/buildFrame.ts  imports it
mobile/src/components/surfaces/ReportPageHost.tsx:44  mobile/src/components/surfaces/SurfaceRenderer.tsx  imports it
mobile/src/components/surfaces/ReportPageHost.tsx:46  mobile/src/lib/buildFrame.ts  imports it
mobile/src/components/surfaces/ReportPageHost.tsx:48  mobile/src/components/surfaces/ReportBinding.tsx  imports it
mobile/src/components/surfaces/ReportPageHost.tsx:49  mobile/src/constants/reportPage.ts  imports it
mobile/src/components/surfaces/SearchBinding.tsx:26  mobile/src/constants/reportPage.ts  imports it
mobile/src/hooks/useFlightJobDetail.ts:19  mobile/src/store/authStore.ts  imports it
mobile/src/hooks/useLeadDetail.ts:23  mobile/src/store/authStore.ts  imports it
mobile/src/hooks/useParcelLookup.ts:19  mobile/src/store/authStore.ts  imports it
mobile/src/hooks/useParcelLookup.ts:22  mobile/src/lib/buildFrame.ts  imports it
mobile/src/hooks/useTrackedLots.ts:35  mobile/src/store/authStore.ts  imports it
mobile/src/hooks/useTrackedLots.ts:39  mobile/src/components/surfaces/ReportBinding.tsx  imports it
mobile/src/hooks/useUserProfile.ts:20  mobile/src/store/authStore.ts  imports it
mobile/src/hooks/useWallState.ts:12  mobile/src/components/surfaces/SurfaceRenderer.tsx  imports it
mobile/src/lib/apiClient.ts:3  mobile/src/store/authStore.ts  imports it
mobile/src/lib/debug/stateDebug.ts:26  mobile/src/store/authStore.ts  imports it
scripts/analysis/mcbylaws/mcbylaws-queue-check.mjs:25  docs/specs/02-web-admin/135_mcfrontend_decisions_register.md  reads as text
scripts/surfaces/generate-surface-handbook.mjs:35  docs/specs/02-web-admin/135_mcfrontend_decisions_register.md  reads as text
scripts/surfaces/house-details-golden-capture.ts:15  mobile/src/components/surfaces/ReportBinding.tsx  imports it
scripts/surfaces/house-details-golden-capture.ts:16  mobile/src/components/surfaces/ReportBinding.tsx  imports it
scripts/surfaces/house-details-golden-capture.ts:26  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  reads as text
scripts/violations/generate-surface-registry.mjs:92  docs/specs/02-web-admin/126_maxbld_surface_standard.md  reads as text

## test (63)
mobile/__tests__/accountPage.behaviour.test.tsx:26  mobile/src/store/authStore.ts  imports it
mobile/__tests__/apiClient.test.ts:17  mobile/src/store/authStore.ts  imports it
mobile/__tests__/buildAnimation.behaviour.test.tsx:37  mobile/src/constants/reportPage.ts  imports it
mobile/__tests__/buildAnimation.behaviour.test.tsx:38  mobile/src/components/surfaces/ReportBinding.tsx  imports it
mobile/__tests__/buildAnimation.behaviour.test.tsx:39  mobile/src/components/surfaces/ReportPageHost.tsx  imports it
mobile/__tests__/buildAnimation.behaviour.test.tsx:41  mobile/src/lib/buildFrame.ts  imports it
mobile/__tests__/buildAnimation.behaviour.test.tsx:42  mobile/src/lib/buildFrame.ts  imports it
mobile/__tests__/buildFrame.logic.test.ts:30  mobile/src/lib/buildFrame.ts  imports it
mobile/__tests__/buildFrame.logic.test.ts:35  mobile/src/lib/buildFrame.ts  imports it
mobile/__tests__/buildFrame.logic.test.ts:450  mobile/src/lib/buildFrame.ts  imports it
mobile/__tests__/buildScene.logic.test.ts:24  mobile/src/lib/buildFrame.ts  imports it
mobile/__tests__/engineParity.logic.test.ts:15  mobile/src/lib/buildFrame.ts  imports it
mobile/__tests__/lotMapPage.behaviour.test.tsx:44  mobile/src/components/surfaces/SurfaceRenderer.tsx  imports it
mobile/__tests__/maxbldAppGate.behaviour.test.tsx:43  mobile/src/store/authStore.ts  imports it
mobile/__tests__/notificationHandler.behaviour.test.tsx:26  mobile/src/store/authStore.ts  imports it
mobile/__tests__/parcelSearchScreen.behaviour.test.tsx:33  mobile/src/store/authStore.ts  imports it
mobile/__tests__/reportChecked.behaviour.test.tsx:28  mobile/src/store/authStore.ts  imports it
mobile/__tests__/reportChecked.behaviour.test.tsx:41  mobile/src/components/surfaces/ReportBinding.tsx  imports it
mobile/__tests__/reportChecked.behaviour.test.tsx:42  mobile/src/lib/buildFrame.ts  imports it
mobile/__tests__/reportChecked.behaviour.test.tsx:43  mobile/src/lib/buildFrame.ts  imports it
mobile/__tests__/reportChecked.behaviour.test.tsx:44  mobile/src/constants/reportPage.ts  imports it
mobile/__tests__/reportChecked.behaviour.test.tsx:47  mobile/app/(app)/parcel-tool/[parcelId].tsx  imports it
mobile/__tests__/reportChecked.behaviour.test.tsx:529  mobile/src/generated/surfaces/mobile_parcel_detail.json  imports it
mobile/__tests__/reportChecked.behaviour.test.tsx:536  mobile/src/components/surfaces/ReportBinding.tsx  imports it
mobile/__tests__/reportPage.behaviour.test.tsx:19  mobile/src/components/surfaces/ReportPageHost.tsx  imports it
mobile/__tests__/reportPage.behaviour.test.tsx:20  mobile/src/components/surfaces/SurfaceRenderer.tsx  imports it
mobile/__tests__/reportPage.behaviour.test.tsx:21  mobile/src/components/surfaces/ReportBinding.tsx  imports it
mobile/__tests__/reportPage.behaviour.test.tsx:22  mobile/src/constants/reportPage.ts  imports it
mobile/__tests__/reportPage.behaviour.test.tsx:24  mobile/src/constants/reportPage.ts  imports it
mobile/__tests__/reportPage.behaviour.test.tsx:31  mobile/src/store/authStore.ts  imports it
mobile/__tests__/reportPage.behaviour.test.tsx:1440  mobile/src/components/surfaces/ReportBinding.tsx  imports it
mobile/__tests__/reportPage.behaviour.test.tsx:1445  mobile/src/generated/surfaces/mobile_parcel_detail.json  imports it
mobile/__tests__/reportPage.behaviour.test.tsx:1452  mobile/src/components/surfaces/ReportBinding.tsx  imports it
mobile/__tests__/reportPage.behaviour.test.tsx:1464  mobile/src/generated/surfaces/mobile_parcel_detail.json  imports it
mobile/__tests__/reportPage.behaviour.test.tsx:1468  mobile/src/components/surfaces/ReportBinding.tsx  imports it
mobile/__tests__/reportPage.behaviour.test.tsx:1475  mobile/src/generated/surfaces/mobile_parcel_detail.json  imports it
mobile/__tests__/reportScreen.gateStability.behaviour.test.tsx:32  mobile/app/(app)/parcel-tool/[parcelId].tsx  imports it
mobile/__tests__/reportScreen.mount.behaviour.test.tsx:51  mobile/app/(app)/parcel-tool/[parcelId].tsx  imports it
mobile/__tests__/reportScreens.golden.test.ts:17  mobile/src/components/surfaces/ReportBinding.tsx  imports it
mobile/__tests__/reportScreens.golden.test.ts:18  mobile/src/components/surfaces/SurfaceRenderer.tsx  imports it
mobile/__tests__/reportScreens.golden.test.ts:19  mobile/src/components/surfaces/ReportBinding.tsx  imports it
mobile/__tests__/reportScreens.golden.test.ts:20  mobile/src/constants/reportPage.ts  imports it
mobile/__tests__/schemas.test.ts:434  mobile/src/components/surfaces/ReportBinding.tsx  imports it
mobile/__tests__/semiQuestionPage.behaviour.test.tsx:49  mobile/src/components/surfaces/ReportPageHost.tsx  imports it
mobile/__tests__/semiQuestionPage.behaviour.test.tsx:58  mobile/app/(app)/parcel-tool/[parcelId].tsx  imports it
mobile/__tests__/surfaceRenderer.smoke.test.tsx:15  mobile/src/components/surfaces/SurfaceRenderer.tsx  imports it
mobile/__tests__/trackedLotRowLegacyHide.behaviour.test.tsx:17  mobile/src/store/authStore.ts  imports it
mobile/__tests__/trackedLotRowLegacyHide.behaviour.test.tsx:20  mobile/src/components/surfaces/SurfaceRenderer.tsx  imports it
mobile/__tests__/trackedScreen.mount.behaviour.test.tsx:30  mobile/src/store/authStore.ts  imports it
mobile/__tests__/trackedScreens.golden.test.ts:22  mobile/src/components/surfaces/SurfaceRenderer.tsx  imports it
mobile/__tests__/useAnswerParcelLookup.hook.test.tsx:12  mobile/src/store/authStore.ts  imports it
mobile/__tests__/useAuth.test.ts:131  mobile/src/store/authStore.ts  imports it
mobile/__tests__/useConceptHeart.hook.test.tsx:15  mobile/src/store/authStore.ts  imports it
mobile/__tests__/useFlightJobDetail.test.ts:17  mobile/src/store/authStore.ts  imports it
mobile/__tests__/useLeadDetail.test.ts:19  mobile/src/store/authStore.ts  imports it
mobile/__tests__/useParcelLookup.test.ts:13  mobile/src/store/authStore.ts  imports it
mobile/__tests__/useParcelLookup.test.ts:45  mobile/src/lib/buildFrame.ts  imports it
mobile/__tests__/useTrackedLots.test.ts:15  mobile/src/store/authStore.ts  imports it
src/tests/property/report-compare.property.test.ts:9  scripts/analysis/report-compare.mjs  imports it
src/tests/surfaces/report-compare.logic.test.ts:24  scripts/analysis/report-compare.mjs  imports it
src/tests/surfaces/report-compare.logic.test.ts:85  src/tests/fixtures/report-page/props/page_v21.mobile.json  imports it
src/tests/surfaces/report-failure.logic.test.ts:15  mobile/src/constants/reportPage.ts  imports it
tests/e2e/report-compare.measure.ts:15  scripts/analysis/report-compare.mjs  imports it

## snapshot or golden (2432)
mobile/__tests__/fixtures/account.situations.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:590 (a reader of 5 Files paths)
mobile/__tests__/fixtures/engine/fit.parity.json  mobile/src/lib/buildFrame.ts  read at mobile/__tests__/engineParity.logic.test.ts:29
mobile/__tests__/fixtures/engine/loader.parity.json  mobile/src/lib/buildFrame.ts  read at mobile/__tests__/engineParity.logic.test.ts:29
mobile/__tests__/fixtures/engine/motion.parity.json  mobile/src/lib/buildFrame.ts  read at mobile/__tests__/engineParity.logic.test.ts:29
mobile/__tests__/fixtures/engine/scene.parity.json  mobile/src/lib/buildFrame.ts  read at mobile/__tests__/engineParity.logic.test.ts:29
mobile/__tests__/fixtures/engine/sections.parity.json  mobile/src/lib/buildFrame.ts  read at mobile/__tests__/engineParity.logic.test.ts:29
mobile/__tests__/fixtures/lotMap.situations.json  mobile/app/(app)/parcel-tool/[parcelId].tsx  read at mobile/__tests__/lotMapScreens.golden.test.ts:26
mobile/__tests__/fixtures/lotMap.situations.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at mobile/__tests__/lotMapPage.behaviour.test.tsx:55
mobile/__tests__/fixtures/parcelSearch.situations.json  mobile/__tests__/reportScreens.golden.test.ts  read at src/tests/surfaces/surface-goldens.ts:73
mobile/__tests__/fixtures/parcelSearch.situations.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at mobile/__tests__/surfaceRenderer.smoke.test.tsx:20
mobile/__tests__/fixtures/parcelSearch.situations.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:165 (a reader of 5 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_account.goldens.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_account.goldens.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_account.goldens.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_account.goldens.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:590 (a reader of 5 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_disambiguation_map.goldens.json  mobile/app/(app)/parcel-tool/[parcelId].tsx  read at mobile/__tests__/lotMapScreens.golden.test.ts:27
mobile/__tests__/fixtures/surfaces/mobile_parcel_disambiguation_map.goldens.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_disambiguation_map.goldens.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_disambiguation_map.goldens.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:158 (a reader of 5 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_disambiguation_map.goldens.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_opening.goldens.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_opening.goldens.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_opening.goldens.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_search.goldens.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_search.goldens.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_search.goldens.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:158 (a reader of 5 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_search.goldens.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:261 (a reader of 5 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_search.goldens.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_semi_question.goldens.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_semi_question.goldens.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_semi_question.goldens.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:158 (a reader of 5 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_semi_question.goldens.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_wall.goldens.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_wall.goldens.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_wall.goldens.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:158 (a reader of 5 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_wall.goldens.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_parcel_wall.goldens.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:595 (a reader of 5 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_tracked_lots.goldens.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at mobile/__tests__/trackedScreens.golden.test.ts:32
mobile/__tests__/fixtures/surfaces/mobile_tracked_lots.goldens.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_tracked_lots.goldens.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
mobile/__tests__/fixtures/surfaces/mobile_tracked_lots.goldens.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
mobile/__tests__/fixtures/surfaces/report_house_details_entry.goldens.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:902 (a reader of 4 Files paths)
mobile/__tests__/fixtures/surfaces/report_house_details_entry.goldens.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
mobile/__tests__/fixtures/surfaces/report_house_details_entry.goldens.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
mobile/__tests__/fixtures/surfaces/report_house_details_entry.goldens.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
mobile/__tests__/fixtures/tracked.situations.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at mobile/__tests__/trackedScreens.golden.test.ts:31
mobile/__tests__/fixtures/tracked.situations.json  mobile/src/store/authStore.ts  read at mobile/__tests__/trackedScreen.mount.behaviour.test.tsx:36
mobile/__tests__/fixtures/wall.situations.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:595 (a reader of 5 Files paths)
src/tests/fixtures/mcbylaws-gate/gate-driver.mjs  docs/specs/02-web-admin/135_mcfrontend_decisions_register.md  read at src/tests/mcbylaws-frontend.logic.test.ts:327
src/tests/fixtures/mcbylaws-gate/gate-driver.mjs  docs/specs/02-web-admin/135_mcfrontend_decisions_register.md  read at src/tests/mcbylaws-gate.logic.test.ts:22
src/tests/fixtures/report-lots/six-lots.json  scripts/analysis/report-compare.mjs  read at src/tests/surfaces/report-compare.logic.test.ts:417 (a reader of 4 Files paths)
src/tests/fixtures/report-lots/six-lots.json  scripts/analysis/report-compare.mjs  read at src/tests/surfaces/report-compare.logic.test.ts:419 (a reader of 4 Files paths)
src/tests/fixtures/report-lots/six-lots.json  scripts/analysis/report-compare.mjs  read at src/tests/surfaces/report-compare.logic.test.ts:433 (a reader of 4 Files paths)
src/tests/fixtures/report-page/entered_used.admin.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:419 (a reader of 4 Files paths)
src/tests/fixtures/report-page/entered_used.admin.json  src/tests/fixtures/report-page/props/checking.mobile.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 16 Files paths)
src/tests/fixtures/report-page/entered_used.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:419 (a reader of 4 Files paths)
src/tests/fixtures/report-page/entered_used.mobile.json  src/tests/fixtures/report-page/props/checking.mobile.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 16 Files paths)
src/tests/fixtures/report-page/entered_used.pdf.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:419 (a reader of 4 Files paths)
src/tests/fixtures/report-page/entered_used.pdf.json  src/tests/fixtures/report-page/props/checking.mobile.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 16 Files paths)
src/tests/fixtures/report-page/entered_used.web.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:419 (a reader of 4 Files paths)
src/tests/fixtures/report-page/entered_used.web.json  src/tests/fixtures/report-page/props/checking.mobile.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 16 Files paths)
src/tests/fixtures/report-page/entered.admin.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:419 (a reader of 4 Files paths)
src/tests/fixtures/report-page/entered.admin.json  src/tests/fixtures/report-page/props/checking.mobile.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 16 Files paths)
src/tests/fixtures/report-page/entered.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:419 (a reader of 4 Files paths)
src/tests/fixtures/report-page/entered.mobile.json  src/tests/fixtures/report-page/props/checking.mobile.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 16 Files paths)
src/tests/fixtures/report-page/entered.pdf.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:419 (a reader of 4 Files paths)
src/tests/fixtures/report-page/entered.pdf.json  src/tests/fixtures/report-page/props/checking.mobile.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 16 Files paths)
src/tests/fixtures/report-page/entered.pdf.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:158 (a reader of 5 Files paths)
src/tests/fixtures/report-page/entered.web.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:419 (a reader of 4 Files paths)
src/tests/fixtures/report-page/entered.web.json  src/tests/fixtures/report-page/props/checking.mobile.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 16 Files paths)
src/tests/fixtures/report-page/entered.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:158 (a reader of 5 Files paths)
src/tests/fixtures/report-page/entry_off.admin.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:419 (a reader of 4 Files paths)
src/tests/fixtures/report-page/entry_off.admin.json  src/tests/fixtures/report-page/props/checking.mobile.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 16 Files paths)
src/tests/fixtures/report-page/entry_off.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:419 (a reader of 4 Files paths)
src/tests/fixtures/report-page/entry_off.mobile.json  src/tests/fixtures/report-page/props/checking.mobile.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 16 Files paths)
src/tests/fixtures/report-page/entry_off.pdf.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:419 (a reader of 4 Files paths)
src/tests/fixtures/report-page/entry_off.pdf.json  src/tests/fixtures/report-page/props/checking.mobile.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 16 Files paths)
src/tests/fixtures/report-page/entry_off.web.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:419 (a reader of 4 Files paths)
src/tests/fixtures/report-page/entry_off.web.json  src/tests/fixtures/report-page/props/checking.mobile.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 16 Files paths)
src/tests/fixtures/report-page/gallery.admin.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:419 (a reader of 4 Files paths)
src/tests/fixtures/report-page/gallery.admin.json  src/tests/fixtures/report-page/props/checking.mobile.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 16 Files paths)
src/tests/fixtures/report-page/gallery.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:419 (a reader of 4 Files paths)
src/tests/fixtures/report-page/gallery.mobile.json  src/tests/fixtures/report-page/props/checking.mobile.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 16 Files paths)
src/tests/fixtures/report-page/gallery.mobile.json  src/tests/fixtures/report-page/props/page_v21.mobile.json  read at src/tests/parcels-lookup-page.logic.test.ts:298
src/tests/fixtures/report-page/gallery.mobile.json  src/tests/fixtures/report-page/props/page_v21.mobile.json  read at src/tests/parcels-lookup-page.logic.test.ts:314
src/tests/fixtures/report-page/gallery.pdf.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:419 (a reader of 4 Files paths)
src/tests/fixtures/report-page/gallery.pdf.json  src/tests/fixtures/report-page/props/checking.mobile.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 16 Files paths)
src/tests/fixtures/report-page/gallery.web.json  docs/specs/03-mobile/98_mobile_testing_protocol.md  read at src/tests/hooks-composition.infra.test.ts:715
src/tests/fixtures/report-page/gallery.web.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:419 (a reader of 4 Files paths)
src/tests/fixtures/report-page/gallery.web.json  src/tests/fixtures/report-page/props/checking.mobile.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 16 Files paths)
src/tests/fixtures/report-page/lot_view_drawn.admin.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:419 (a reader of 4 Files paths)
src/tests/fixtures/report-page/lot_view_drawn.admin.json  src/tests/fixtures/report-page/props/checking.mobile.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 16 Files paths)
src/tests/fixtures/report-page/lot_view_drawn.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:419 (a reader of 4 Files paths)
src/tests/fixtures/report-page/lot_view_drawn.mobile.json  src/tests/fixtures/report-page/props/checking.mobile.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 16 Files paths)
src/tests/fixtures/report-page/lot_view_drawn.pdf.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:419 (a reader of 4 Files paths)
src/tests/fixtures/report-page/lot_view_drawn.pdf.json  src/tests/fixtures/report-page/props/checking.mobile.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 16 Files paths)
src/tests/fixtures/report-page/lot_view_drawn.web.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:419 (a reader of 4 Files paths)
src/tests/fixtures/report-page/lot_view_drawn.web.json  src/tests/fixtures/report-page/props/checking.mobile.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 16 Files paths)
src/tests/fixtures/report-page/lot_view_edges.admin.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:419 (a reader of 4 Files paths)
src/tests/fixtures/report-page/lot_view_edges.admin.json  src/tests/fixtures/report-page/props/checking.mobile.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 16 Files paths)
src/tests/fixtures/report-page/lot_view_edges.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:419 (a reader of 4 Files paths)
src/tests/fixtures/report-page/lot_view_edges.mobile.json  src/tests/fixtures/report-page/props/checking.mobile.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 16 Files paths)
src/tests/fixtures/report-page/lot_view_edges.pdf.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:419 (a reader of 4 Files paths)
src/tests/fixtures/report-page/lot_view_edges.pdf.json  src/tests/fixtures/report-page/props/checking.mobile.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 16 Files paths)
src/tests/fixtures/report-page/lot_view_edges.web.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:419 (a reader of 4 Files paths)
src/tests/fixtures/report-page/lot_view_edges.web.json  src/tests/fixtures/report-page/props/checking.mobile.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 16 Files paths)
src/tests/fixtures/report-page/lot_view_shape.admin.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:419 (a reader of 4 Files paths)
src/tests/fixtures/report-page/lot_view_shape.admin.json  src/tests/fixtures/report-page/props/checking.mobile.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 16 Files paths)
src/tests/fixtures/report-page/lot_view_shape.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:419 (a reader of 4 Files paths)
src/tests/fixtures/report-page/lot_view_shape.mobile.json  src/tests/fixtures/report-page/props/checking.mobile.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 16 Files paths)
src/tests/fixtures/report-page/lot_view_shape.pdf.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:419 (a reader of 4 Files paths)
src/tests/fixtures/report-page/lot_view_shape.pdf.json  src/tests/fixtures/report-page/props/checking.mobile.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 16 Files paths)
src/tests/fixtures/report-page/lot_view_shape.web.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:419 (a reader of 4 Files paths)
src/tests/fixtures/report-page/lot_view_shape.web.json  src/tests/fixtures/report-page/props/checking.mobile.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 16 Files paths)
src/tests/fixtures/report-page/lot_view_unevaluated.admin.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:419 (a reader of 4 Files paths)
src/tests/fixtures/report-page/lot_view_unevaluated.admin.json  src/tests/fixtures/report-page/props/checking.mobile.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 16 Files paths)
src/tests/fixtures/report-page/lot_view_unevaluated.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:419 (a reader of 4 Files paths)
src/tests/fixtures/report-page/lot_view_unevaluated.mobile.json  src/tests/fixtures/report-page/props/checking.mobile.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 16 Files paths)
src/tests/fixtures/report-page/lot_view_unevaluated.pdf.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:419 (a reader of 4 Files paths)
src/tests/fixtures/report-page/lot_view_unevaluated.pdf.json  src/tests/fixtures/report-page/props/checking.mobile.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 16 Files paths)
src/tests/fixtures/report-page/lot_view_unevaluated.web.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:419 (a reader of 4 Files paths)
src/tests/fixtures/report-page/lot_view_unevaluated.web.json  src/tests/fixtures/report-page/props/checking.mobile.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 16 Files paths)
src/tests/fixtures/report-page/props/checking.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:26 (a reader of 4 Files paths)
src/tests/fixtures/report-page/props/checking.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:419 (a reader of 4 Files paths)
src/tests/fixtures/report-page/props/checking.mobile.json  mobile/src/constants/reportPage.ts  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 12 Files paths)
src/tests/fixtures/report-page/props/checking.mobile.json  mobile/src/constants/reportPage.ts  read at src/tests/backlog/rule-lists.logic.test.ts:1463
src/tests/fixtures/report-page/props/checking.mobile.json  src/tests/fixtures/report-page/props/checking.mobile.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 16 Files paths)
src/tests/fixtures/report-page/props/error_lines.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:26 (a reader of 4 Files paths)
src/tests/fixtures/report-page/props/error_lines.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:419 (a reader of 4 Files paths)
src/tests/fixtures/report-page/props/error_lines.mobile.json  mobile/src/constants/reportPage.ts  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 12 Files paths)
src/tests/fixtures/report-page/props/error_lines.mobile.json  mobile/src/constants/reportPage.ts  read at src/tests/backlog/rule-lists.logic.test.ts:1463
src/tests/fixtures/report-page/props/error_lines.mobile.json  src/tests/fixtures/report-page/props/checking.mobile.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 16 Files paths)
src/tests/fixtures/report-page/props/error.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:26 (a reader of 4 Files paths)
src/tests/fixtures/report-page/props/error.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:419 (a reader of 4 Files paths)
src/tests/fixtures/report-page/props/error.mobile.json  mobile/src/constants/reportPage.ts  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 12 Files paths)
src/tests/fixtures/report-page/props/error.mobile.json  mobile/src/constants/reportPage.ts  read at src/tests/backlog/rule-lists.logic.test.ts:1463
src/tests/fixtures/report-page/props/error.mobile.json  src/tests/fixtures/report-page/props/checking.mobile.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 16 Files paths)
src/tests/fixtures/report-page/props/error.mobile.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:158 (a reader of 5 Files paths)
src/tests/fixtures/report-page/props/holding.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:26 (a reader of 4 Files paths)
src/tests/fixtures/report-page/props/holding.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:419 (a reader of 4 Files paths)
src/tests/fixtures/report-page/props/holding.mobile.json  mobile/src/constants/reportPage.ts  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 12 Files paths)
src/tests/fixtures/report-page/props/holding.mobile.json  mobile/src/constants/reportPage.ts  read at src/tests/backlog/rule-lists.logic.test.ts:1463
src/tests/fixtures/report-page/props/holding.mobile.json  src/tests/fixtures/report-page/props/checking.mobile.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 16 Files paths)
src/tests/fixtures/report-page/props/loading.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:26 (a reader of 4 Files paths)
src/tests/fixtures/report-page/props/loading.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:419 (a reader of 4 Files paths)
src/tests/fixtures/report-page/props/loading.mobile.json  mobile/src/constants/reportPage.ts  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 12 Files paths)
src/tests/fixtures/report-page/props/loading.mobile.json  mobile/src/constants/reportPage.ts  read at src/tests/backlog/rule-lists.logic.test.ts:1463
src/tests/fixtures/report-page/props/loading.mobile.json  src/tests/fixtures/report-page/props/checking.mobile.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 16 Files paths)
src/tests/fixtures/report-page/props/miss_lines.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:26 (a reader of 4 Files paths)
src/tests/fixtures/report-page/props/miss_lines.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:419 (a reader of 4 Files paths)
src/tests/fixtures/report-page/props/miss_lines.mobile.json  mobile/src/constants/reportPage.ts  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 12 Files paths)
src/tests/fixtures/report-page/props/miss_lines.mobile.json  mobile/src/constants/reportPage.ts  read at src/tests/backlog/rule-lists.logic.test.ts:1463
src/tests/fixtures/report-page/props/miss_lines.mobile.json  src/tests/fixtures/report-page/props/checking.mobile.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 16 Files paths)
src/tests/fixtures/report-page/props/miss.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:26 (a reader of 4 Files paths)
src/tests/fixtures/report-page/props/miss.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:419 (a reader of 4 Files paths)
src/tests/fixtures/report-page/props/miss.mobile.json  mobile/src/constants/reportPage.ts  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 12 Files paths)
src/tests/fixtures/report-page/props/miss.mobile.json  mobile/src/constants/reportPage.ts  read at src/tests/backlog/rule-lists.logic.test.ts:1463
src/tests/fixtures/report-page/props/miss.mobile.json  src/tests/fixtures/report-page/props/checking.mobile.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 16 Files paths)
src/tests/fixtures/report-page/props/page_all_null.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:26 (a reader of 4 Files paths)
src/tests/fixtures/report-page/props/page_all_null.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:419 (a reader of 4 Files paths)
src/tests/fixtures/report-page/props/page_all_null.mobile.json  mobile/src/constants/reportPage.ts  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 12 Files paths)
src/tests/fixtures/report-page/props/page_all_null.mobile.json  mobile/src/constants/reportPage.ts  read at src/tests/backlog/rule-lists.logic.test.ts:1463
src/tests/fixtures/report-page/props/page_all_null.mobile.json  src/tests/fixtures/report-page/props/checking.mobile.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 16 Files paths)
src/tests/fixtures/report-page/props/page_gallery.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:26 (a reader of 4 Files paths)
src/tests/fixtures/report-page/props/page_gallery.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:419 (a reader of 4 Files paths)
src/tests/fixtures/report-page/props/page_gallery.mobile.json  mobile/src/components/surfaces/ReportPageHost.tsx  read at mobile/__tests__/reportPage.behaviour.test.tsx:1018 (a reader of 10 Files paths)
src/tests/fixtures/report-page/props/page_gallery.mobile.json  mobile/src/components/surfaces/ReportPageHost.tsx  read at mobile/__tests__/reportPage.behaviour.test.tsx:1153 (a reader of 10 Files paths)
src/tests/fixtures/report-page/props/page_gallery.mobile.json  mobile/src/components/surfaces/ReportPageHost.tsx  read at mobile/__tests__/reportPage.behaviour.test.tsx:1184 (a reader of 10 Files paths)
src/tests/fixtures/report-page/props/page_gallery.mobile.json  mobile/src/constants/reportPage.ts  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 12 Files paths)
src/tests/fixtures/report-page/props/page_gallery.mobile.json  mobile/src/constants/reportPage.ts  read at src/tests/backlog/rule-lists.logic.test.ts:1463
src/tests/fixtures/report-page/props/page_gallery.mobile.json  src/tests/fixtures/report-page/props/checking.mobile.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 16 Files paths)
src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:26 (a reader of 4 Files paths)
src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:419 (a reader of 4 Files paths)
src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:905 (a reader of 4 Files paths)
src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  mobile/src/components/surfaces/ReportPageHost.tsx  read at mobile/__tests__/reportPage.behaviour.test.tsx:1295 (a reader of 10 Files paths)
src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  mobile/src/constants/reportPage.ts  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 12 Files paths)
src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  mobile/src/constants/reportPage.ts  read at src/tests/backlog/rule-lists.logic.test.ts:1463
src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  src/tests/fixtures/report-page/props/checking.mobile.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 16 Files paths)
src/tests/fixtures/report-page/props/page_no_ad.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:26 (a reader of 4 Files paths)
src/tests/fixtures/report-page/props/page_no_ad.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:419 (a reader of 4 Files paths)
src/tests/fixtures/report-page/props/page_no_ad.mobile.json  mobile/src/constants/reportPage.ts  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 12 Files paths)
src/tests/fixtures/report-page/props/page_no_ad.mobile.json  mobile/src/constants/reportPage.ts  read at src/tests/backlog/rule-lists.logic.test.ts:1463
src/tests/fixtures/report-page/props/page_no_ad.mobile.json  src/tests/fixtures/report-page/props/checking.mobile.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 16 Files paths)
src/tests/fixtures/report-page/props/page_not_evaluated.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:26 (a reader of 4 Files paths)
src/tests/fixtures/report-page/props/page_not_evaluated.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:419 (a reader of 4 Files paths)
src/tests/fixtures/report-page/props/page_not_evaluated.mobile.json  mobile/src/constants/reportPage.ts  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 12 Files paths)
src/tests/fixtures/report-page/props/page_not_evaluated.mobile.json  mobile/src/constants/reportPage.ts  read at src/tests/backlog/rule-lists.logic.test.ts:1463
src/tests/fixtures/report-page/props/page_not_evaluated.mobile.json  src/tests/fixtures/report-page/props/checking.mobile.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 16 Files paths)
src/tests/fixtures/report-page/props/page_option_hidden.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:26 (a reader of 4 Files paths)
src/tests/fixtures/report-page/props/page_option_hidden.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:419 (a reader of 4 Files paths)
src/tests/fixtures/report-page/props/page_option_hidden.mobile.json  mobile/src/constants/reportPage.ts  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 12 Files paths)
src/tests/fixtures/report-page/props/page_option_hidden.mobile.json  mobile/src/constants/reportPage.ts  read at src/tests/backlog/rule-lists.logic.test.ts:1463
src/tests/fixtures/report-page/props/page_option_hidden.mobile.json  src/tests/fixtures/report-page/props/checking.mobile.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 16 Files paths)
src/tests/fixtures/report-page/props/page_renovation.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:26 (a reader of 4 Files paths)
src/tests/fixtures/report-page/props/page_renovation.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:419 (a reader of 4 Files paths)
src/tests/fixtures/report-page/props/page_renovation.mobile.json  mobile/src/constants/reportPage.ts  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 12 Files paths)
src/tests/fixtures/report-page/props/page_renovation.mobile.json  mobile/src/constants/reportPage.ts  read at src/tests/backlog/rule-lists.logic.test.ts:1463
src/tests/fixtures/report-page/props/page_renovation.mobile.json  mobile/src/store/authStore.ts  read at mobile/__tests__/reportChecked.behaviour.test.tsx:509 (a reader of 10 Files paths)
src/tests/fixtures/report-page/props/page_renovation.mobile.json  src/tests/fixtures/report-page/props/checking.mobile.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 16 Files paths)
src/tests/fixtures/report-page/props/page_v21.mobile.json  mobile/app/(app)/parcel-tool/[parcelId].tsx  read at mobile/__tests__/reportScreen.gateStability.behaviour.test.tsx:35 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/page_v21.mobile.json  mobile/app/(app)/parcel-tool/[parcelId].tsx  read at mobile/__tests__/reportScreen.mount.behaviour.test.tsx:56 (a reader of 4 Files paths)
src/tests/fixtures/report-page/props/page_v21.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:26 (a reader of 4 Files paths)
src/tests/fixtures/report-page/props/page_v21.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:419 (a reader of 4 Files paths)
src/tests/fixtures/report-page/props/page_v21.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/schemas.test.ts:435 (a reader of 2 Files paths)
src/tests/fixtures/report-page/props/page_v21.mobile.json  mobile/src/constants/reportPage.ts  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 12 Files paths)
src/tests/fixtures/report-page/props/page_v21.mobile.json  mobile/src/constants/reportPage.ts  read at src/tests/backlog/rule-lists.logic.test.ts:1463
src/tests/fixtures/report-page/props/page_v21.mobile.json  mobile/src/store/authStore.ts  read at mobile/__tests__/reportChecked.behaviour.test.tsx:55 (a reader of 10 Files paths)
src/tests/fixtures/report-page/props/page_v21.mobile.json  mobile/src/store/authStore.ts  read at mobile/__tests__/useParcelLookup.test.ts:178 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/page_v21.mobile.json  src/tests/fixtures/report-page/props/checking.mobile.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 16 Files paths)
src/tests/fixtures/report-page/props/page_v21.mobile.json  src/tests/fixtures/report-page/props/page_v21.mobile.json  read at src/tests/mctest/sweep.logic.test.ts:35
src/tests/fixtures/report-page/props/page_v21.mobile.json  src/tests/fixtures/report-page/props/page_v21.mobile.json  read at src/tests/parcels-lookup-page.logic.test.ts:73
src/tests/fixtures/report-page/props/ready.mobile.json  mobile/app/(app)/parcel-tool/[parcelId].tsx  read at mobile/__tests__/reportScreen.gateStability.behaviour.test.tsx:36 (a reader of 3 Files paths)
src/tests/fixtures/report-page/props/ready.mobile.json  mobile/app/(app)/parcel-tool/[parcelId].tsx  read at mobile/__tests__/reportScreen.mount.behaviour.test.tsx:275 (a reader of 4 Files paths)
src/tests/fixtures/report-page/props/ready.mobile.json  mobile/app/(app)/parcel-tool/[parcelId].tsx  read at mobile/__tests__/reportScreen.mount.behaviour.test.tsx:352 (a reader of 4 Files paths)
src/tests/fixtures/report-page/props/ready.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:26 (a reader of 4 Files paths)
src/tests/fixtures/report-page/props/ready.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:419 (a reader of 4 Files paths)
src/tests/fixtures/report-page/props/ready.mobile.json  mobile/src/components/surfaces/ReportPageHost.tsx  read at mobile/__tests__/reportPage.behaviour.test.tsx:499 (a reader of 10 Files paths)
src/tests/fixtures/report-page/props/ready.mobile.json  mobile/src/constants/reportPage.ts  read at src/tests/backlog/check-lane-close.logic.test.ts:2641 (a reader of 12 Files paths)
src/tests/fixtures/report-page/props/ready.mobile.json  mobile/src/constants/reportPage.ts  read at src/tests/backlog/check-lane-close.logic.test.ts:2652 (a reader of 12 Files paths)
src/tests/fixtures/report-page/props/ready.mobile.json  mobile/src/constants/reportPage.ts  read at src/tests/backlog/rule-lists.logic.test.ts:1463
src/tests/fixtures/report-page/props/ready.mobile.json  mobile/src/store/authStore.ts  read at mobile/__tests__/reportChecked.behaviour.test.tsx:52 (a reader of 10 Files paths)
src/tests/fixtures/report-page/props/ready.mobile.json  mobile/src/store/authStore.ts  read at mobile/__tests__/reportChecked.behaviour.test.tsx:80 (a reader of 10 Files paths)
src/tests/fixtures/report-page/props/ready.mobile.json  mobile/src/store/authStore.ts  read at mobile/__tests__/reportChecked.behaviour.test.tsx:81 (a reader of 10 Files paths)
src/tests/fixtures/report-page/props/ready.mobile.json  src/tests/fixtures/report-page/props/checking.mobile.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 16 Files paths)
src/tests/fixtures/report-page/renovation.admin.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:419 (a reader of 4 Files paths)
src/tests/fixtures/report-page/renovation.admin.json  src/tests/fixtures/report-page/props/checking.mobile.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 16 Files paths)
src/tests/fixtures/report-page/renovation.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:419 (a reader of 4 Files paths)
src/tests/fixtures/report-page/renovation.mobile.json  src/tests/fixtures/report-page/props/checking.mobile.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 16 Files paths)
src/tests/fixtures/report-page/renovation.pdf.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:419 (a reader of 4 Files paths)
src/tests/fixtures/report-page/renovation.pdf.json  src/tests/fixtures/report-page/props/checking.mobile.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 16 Files paths)
src/tests/fixtures/report-page/renovation.web.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:419 (a reader of 4 Files paths)
src/tests/fixtures/report-page/renovation.web.json  src/tests/fixtures/report-page/props/checking.mobile.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 16 Files paths)
src/tests/fixtures/report-page/v21.admin.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:419 (a reader of 4 Files paths)
src/tests/fixtures/report-page/v21.admin.json  src/tests/fixtures/report-page/props/checking.mobile.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 16 Files paths)
src/tests/fixtures/report-page/v21.admin.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:158 (a reader of 5 Files paths)
src/tests/fixtures/report-page/v21.mobile.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:419 (a reader of 4 Files paths)
src/tests/fixtures/report-page/v21.mobile.json  src/tests/fixtures/report-page/props/checking.mobile.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 16 Files paths)
src/tests/fixtures/report-page/v21.mobile.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:158 (a reader of 5 Files paths)
src/tests/fixtures/report-page/v21.pdf.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:419 (a reader of 4 Files paths)
src/tests/fixtures/report-page/v21.pdf.json  src/tests/fixtures/report-page/props/checking.mobile.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 16 Files paths)
src/tests/fixtures/report-page/v21.web.json  mobile/src/components/surfaces/ReportBinding.tsx  read at mobile/__tests__/reportScreens.golden.test.ts:419 (a reader of 4 Files paths)
src/tests/fixtures/report-page/v21.web.json  src/tests/fixtures/report-page/props/checking.mobile.json  read at src/tests/report-page-expiry-floor.logic.test.ts:14 (a reader of 16 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/admin_advertiser_entry/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/admin_advertiser_entry/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/admin_advertiser_entry/error.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/error.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/error.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/error.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/error.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/error.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/admin_advertiser_entry/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/admin_advertiser_entry/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/admin_advertiser_entry/hit.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/hit.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/hit.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/hit.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/hit.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/hit.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/admin_advertiser_entry/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/admin_advertiser_entry/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/admin_advertiser_entry/loading.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/loading.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/loading.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/loading.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/loading.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/loading.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/offline.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/admin_advertiser_entry/offline.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/admin_advertiser_entry/offline.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/admin_advertiser_entry/offline.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/offline.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/offline.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/offline.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/offline.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/offline.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/admin_advertiser_entry/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/admin_advertiser_entry/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/admin_advertiser_entry/static.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/static.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/static.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/static.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/static.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/static.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/admin_advertiser_entry/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/admin_advertiser_entry/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/admin_advertiser_entry/unauthorized.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/unauthorized.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/unauthorized.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/unauthorized.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/unauthorized.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_advertiser_entry/unauthorized.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/admin_lot_size_revert/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/admin_lot_size_revert/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/admin_lot_size_revert/error.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/error.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/error.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/error.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/error.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/error.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/admin_lot_size_revert/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/admin_lot_size_revert/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/admin_lot_size_revert/hit.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/hit.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/hit.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/hit.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/hit.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/hit.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/admin_lot_size_revert/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/admin_lot_size_revert/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/admin_lot_size_revert/loading.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/loading.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/loading.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/loading.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/loading.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/loading.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/offline.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/admin_lot_size_revert/offline.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/admin_lot_size_revert/offline.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/admin_lot_size_revert/offline.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/offline.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/offline.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/offline.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/offline.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/offline.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/admin_lot_size_revert/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/admin_lot_size_revert/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/admin_lot_size_revert/static.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/static.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/static.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/static.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/static.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/static.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/admin_lot_size_revert/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/admin_lot_size_revert/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/admin_lot_size_revert/unauthorized.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/unauthorized.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/unauthorized.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/unauthorized.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/unauthorized.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_lot_size_revert/unauthorized.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/admin_media_delete/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/admin_media_delete/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/admin_media_delete/error.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/error.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/error.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/error.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/error.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/error.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/admin_media_delete/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/admin_media_delete/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/admin_media_delete/hit.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/hit.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/hit.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/hit.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/hit.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/hit.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/admin_media_delete/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/admin_media_delete/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/admin_media_delete/loading.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/loading.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/loading.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/loading.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/loading.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/loading.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/admin_media_delete/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/admin_media_delete/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/admin_media_delete/static.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/static.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/static.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/static.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/static.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_delete/static.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/admin_media_upload/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/admin_media_upload/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/admin_media_upload/error.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/error.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/error.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/error.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/error.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/error.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/admin_media_upload/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/admin_media_upload/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/admin_media_upload/hit.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/hit.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/hit.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/hit.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/hit.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/hit.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/admin_media_upload/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/admin_media_upload/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/admin_media_upload/loading.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/loading.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/loading.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/loading.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/loading.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/loading.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/offline.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/admin_media_upload/offline.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/admin_media_upload/offline.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/admin_media_upload/offline.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/offline.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/offline.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/offline.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/offline.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/offline.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/admin_media_upload/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/admin_media_upload/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/admin_media_upload/static.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/static.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/static.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/static.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/static.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/static.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/admin_media_upload/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/admin_media_upload/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/admin_media_upload/unauthorized.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/unauthorized.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/unauthorized.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/unauthorized.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/unauthorized.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media_upload/unauthorized.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media/degraded.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/admin_media/degraded.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/admin_media/degraded.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/admin_media/degraded.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media/degraded.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media/degraded.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media/degraded.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media/degraded.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media/degraded.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media/empty.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/admin_media/empty.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/admin_media/empty.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/admin_media/empty.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media/empty.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media/empty.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media/empty.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media/empty.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media/empty.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/admin_media/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/admin_media/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/admin_media/error.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media/error.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media/error.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media/error.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media/error.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media/error.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/admin_media/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/admin_media/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/admin_media/hit.web.json  docs/specs/02-web-admin/135_mcfrontend_decisions_register.md  read at src/tests/mcbylaws-frontend.logic.test.ts:462
src/tests/fixtures/surfaces/admin_media/hit.web.json  docs/specs/02-web-admin/135_mcfrontend_decisions_register.md  read at src/tests/surfaces/contract-binding.logic.test.ts:64
src/tests/fixtures/surfaces/admin_media/hit.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media/hit.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media/hit.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media/hit.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media/hit.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media/hit.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:158 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media/hit.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media/offline.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/admin_media/offline.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/admin_media/offline.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/admin_media/offline.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media/offline.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media/offline.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media/offline.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media/offline.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media/offline.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media/partial.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/admin_media/partial.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/admin_media/partial.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/admin_media/partial.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media/partial.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media/partial.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media/partial.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media/partial.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media/partial.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_media/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/admin_media/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/admin_media/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/admin_media/unauthorized.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media/unauthorized.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media/unauthorized.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media/unauthorized.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media/unauthorized.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_media/unauthorized.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_offers/empty.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/admin_offers/empty.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/admin_offers/empty.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/admin_offers/empty.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_offers/empty.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_offers/empty.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_offers/empty.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_offers/empty.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_offers/empty.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_offers/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/admin_offers/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/admin_offers/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/admin_offers/error.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_offers/error.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_offers/error.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_offers/error.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_offers/error.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_offers/error.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_offers/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/admin_offers/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/admin_offers/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/admin_offers/hit.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_offers/hit.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_offers/hit.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_offers/hit.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_offers/hit.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_offers/hit.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_offers/offline.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/admin_offers/offline.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/admin_offers/offline.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/admin_offers/offline.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_offers/offline.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_offers/offline.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_offers/offline.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_offers/offline.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_offers/offline.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_offers/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/admin_offers/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/admin_offers/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/admin_offers/unauthorized.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_offers/unauthorized.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_offers/unauthorized.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_offers/unauthorized.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_offers/unauthorized.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_offers/unauthorized.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_placements/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/admin_placements/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/admin_placements/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/admin_placements/error.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_placements/error.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_placements/error.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_placements/error.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_placements/error.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_placements/error.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_placements/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/admin_placements/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/admin_placements/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/admin_placements/hit.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_placements/hit.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_placements/hit.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_placements/hit.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_placements/hit.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_placements/hit.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_placements/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/admin_placements/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/admin_placements/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/admin_placements/loading.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_placements/loading.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_placements/loading.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_placements/loading.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_placements/loading.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_placements/loading.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_placements/offline.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/admin_placements/offline.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/admin_placements/offline.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/admin_placements/offline.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_placements/offline.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_placements/offline.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_placements/offline.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_placements/offline.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_placements/offline.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_placements/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/admin_placements/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/admin_placements/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/admin_placements/static.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_placements/static.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_placements/static.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_placements/static.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_placements/static.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_placements/static.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/admin_placements/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/admin_placements/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/admin_placements/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/admin_placements/unauthorized.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_placements/unauthorized.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_placements/unauthorized.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_placements/unauthorized.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_placements/unauthorized.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/admin_placements/unauthorized.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/degraded.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_account/degraded.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_account/degraded.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_account/degraded.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/degraded.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/degraded.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/degraded.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/degraded.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/degraded.mobile.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/degraded.mobile.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:593 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/empty.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_account/empty.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_account/empty.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_account/empty.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/empty.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/empty.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/empty.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/empty.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/empty.mobile.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/error.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_account/error.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_account/error.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_account/error.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/error.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/error.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/error.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/error.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/error.mobile.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/hit.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_account/hit.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_account/hit.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_account/hit.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/hit.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/hit.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/hit.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/hit.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/hit.mobile.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/loading.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_account/loading.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_account/loading.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_account/loading.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/loading.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/loading.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/loading.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/loading.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/loading.mobile.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/plan_only.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_account/plan_only.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_account/plan_only.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_account/plan_only.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/plan_only.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/plan_only.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/plan_only.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/plan_only.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/plan_only.mobile.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/static.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_account/static.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_account/static.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_account/static.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/static.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/static.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/static.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/static.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_account/static.mobile.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/error.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/error.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/error.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/error.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/error.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/error.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/error.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/error.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/error.mobile.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/intersection.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/intersection.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/intersection.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/intersection.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/intersection.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/intersection.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/intersection.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/intersection.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/intersection.mobile.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/loading.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/loading.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/loading.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/loading.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/loading.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/loading.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/loading.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/loading.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/loading.mobile.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_2.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_2.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_2.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_2.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_2.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_2.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_2.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_2.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_2.mobile.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_3plus.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_3plus.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_3plus.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_3plus.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_3plus.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_3plus.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_3plus.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_3plus.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/multi_parcel_3plus.mobile.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/rate_limited.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/rate_limited.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/rate_limited.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/rate_limited.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/rate_limited.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/rate_limited.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/rate_limited.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/rate_limited.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/rate_limited.mobile.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/redirect.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/redirect.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/redirect.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/redirect.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/redirect.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/redirect.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/redirect.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/redirect.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/redirect.mobile.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/schema_drift.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/schema_drift.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/schema_drift.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/schema_drift.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/schema_drift.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/schema_drift.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/schema_drift.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/schema_drift.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/schema_drift.mobile.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/too_many_lots.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/too_many_lots.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/too_many_lots.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/too_many_lots.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/too_many_lots.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/too_many_lots.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/too_many_lots.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/too_many_lots.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/too_many_lots.mobile.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unauthorized.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unauthorized.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unauthorized.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unauthorized.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unauthorized.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unauthorized.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unauthorized.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unauthorized.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unauthorized.mobile.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unlinked.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unlinked.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unlinked.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unlinked.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unlinked.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unlinked.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unlinked.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unlinked.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/unlinked.mobile.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/empty.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_opening/empty.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_opening/empty.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_opening/empty.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/empty.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/empty.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/empty.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/empty.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/empty.mobile.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/error.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_opening/error.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_opening/error.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_opening/error.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/error.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/error.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/error.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/error.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/error.mobile.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/loading.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_opening/loading.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_opening/loading.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_opening/loading.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/loading.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/loading.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/loading.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/loading.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/loading.mobile.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/miss.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_opening/miss.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_opening/miss.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_opening/miss.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/miss.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/miss.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/miss.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/miss.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/miss.mobile.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/offline.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_opening/offline.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_opening/offline.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_opening/offline.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/offline.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/offline.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/offline.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/offline.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/offline.mobile.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/unauthorized.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_opening/unauthorized.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_opening/unauthorized.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_opening/unauthorized.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/unauthorized.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/unauthorized.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/unauthorized.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/unauthorized.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_opening/unauthorized.mobile.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.mobile.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/empty.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_search/empty.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_search/empty.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_search/empty.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/empty.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/empty.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/empty.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/empty.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/empty.mobile.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/empty.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_search/empty.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_search/empty.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_search/empty.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/empty.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/empty.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/empty.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/empty.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/empty.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/error.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_search/error.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_search/error.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_search/error.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/error.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/error.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/error.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/error.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/error.mobile.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_search/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_search/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_search/error.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/error.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/error.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/error.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/error.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/error.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/loading.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_search/loading.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_search/loading.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_search/loading.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/loading.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/loading.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/loading.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/loading.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/loading.mobile.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_search/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_search/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_search/loading.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/loading.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/loading.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/loading.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/loading.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/loading.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/miss.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_search/miss.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_search/miss.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_search/miss.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/miss.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/miss.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/miss.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/miss.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/miss.mobile.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/miss.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_search/miss.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_search/miss.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_search/miss.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/miss.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/miss.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/miss.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/miss.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/miss.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.mobile.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.mobile.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/redirect.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.mobile.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.mobile.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/static.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_search/static.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_search/static.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_search/static.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/static.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/static.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/static.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/static.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/static.mobile.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_search/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_search/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_search/static.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/static.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/static.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/static.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/static.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/static.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.mobile.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/suggest.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.mobile.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/answered.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_semi_question/answered.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_semi_question/answered.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_semi_question/answered.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/semi-question-design.logic.test.ts:22
src/tests/fixtures/surfaces/mobile_parcel_semi_question/answered.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/answered.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/answered.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/answered.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/answered.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/answered.mobile.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/ask.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_semi_question/ask.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_semi_question/ask.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_semi_question/ask.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/semi-question-design.logic.test.ts:22
src/tests/fixtures/surfaces/mobile_parcel_semi_question/ask.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/ask.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/ask.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/ask.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/ask.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/ask.mobile.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/error.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_semi_question/error.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_semi_question/error.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_semi_question/error.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/semi-question-design.logic.test.ts:22
src/tests/fixtures/surfaces/mobile_parcel_semi_question/error.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/error.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/error.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/error.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/error.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/error.mobile.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/loading.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_semi_question/loading.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_semi_question/loading.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_semi_question/loading.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/semi-question-design.logic.test.ts:22
src/tests/fixtures/surfaces/mobile_parcel_semi_question/loading.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/loading.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/loading.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/loading.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/loading.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/loading.mobile.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/rate_limited.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_semi_question/rate_limited.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_semi_question/rate_limited.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_semi_question/rate_limited.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/semi-question-design.logic.test.ts:22
src/tests/fixtures/surfaces/mobile_parcel_semi_question/rate_limited.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/rate_limited.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/rate_limited.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/rate_limited.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/rate_limited.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/rate_limited.mobile.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/redirect.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_semi_question/redirect.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_semi_question/redirect.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_semi_question/redirect.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/semi-question-design.logic.test.ts:22
src/tests/fixtures/surfaces/mobile_parcel_semi_question/redirect.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/redirect.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/redirect.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/redirect.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/redirect.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/redirect.mobile.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/schema_drift.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_semi_question/schema_drift.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_semi_question/schema_drift.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_semi_question/schema_drift.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/semi-question-design.logic.test.ts:22
src/tests/fixtures/surfaces/mobile_parcel_semi_question/schema_drift.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/schema_drift.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/schema_drift.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/schema_drift.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/schema_drift.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/schema_drift.mobile.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/unauthorized.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_semi_question/unauthorized.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_semi_question/unauthorized.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_semi_question/unauthorized.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/semi-question-design.logic.test.ts:22
src/tests/fixtures/surfaces/mobile_parcel_semi_question/unauthorized.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/unauthorized.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/unauthorized.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/unauthorized.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/unauthorized.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_semi_question/unauthorized.mobile.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/error.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_wall/error.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_wall/error.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_wall/error.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/error.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/error.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/error.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/error.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/error.mobile.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/error.mobile.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:595 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/rate_limited.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_wall/rate_limited.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_wall/rate_limited.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_wall/rate_limited.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/rate_limited.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/rate_limited.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/rate_limited.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/rate_limited.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/rate_limited.mobile.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/unauthorized.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_parcel_wall/unauthorized.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_parcel_wall/unauthorized.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_parcel_wall/unauthorized.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/unauthorized.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/unauthorized.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/unauthorized.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/unauthorized.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_parcel_wall/unauthorized.mobile.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/edge_rows.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_tracked_lots/edge_rows.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_tracked_lots/edge_rows.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_tracked_lots/edge_rows.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/edge_rows.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/edge_rows.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/edge_rows.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/edge_rows.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/edge_rows.mobile.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/empty.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_tracked_lots/empty.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_tracked_lots/empty.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_tracked_lots/empty.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/empty.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/empty.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/empty.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/empty.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/empty.mobile.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/error.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_tracked_lots/error.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_tracked_lots/error.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_tracked_lots/error.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/error.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/error.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/error.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/error.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/error.mobile.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/loading.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_tracked_lots/loading.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_tracked_lots/loading.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_tracked_lots/loading.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/loading.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/loading.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/loading.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/loading.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/loading.mobile.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/lots.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_tracked_lots/lots.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_tracked_lots/lots.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_tracked_lots/lots.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/lots.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/lots.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/lots.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/lots.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/lots.mobile.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/manage.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_tracked_lots/manage.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_tracked_lots/manage.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_tracked_lots/manage.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/manage.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/manage.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/manage.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/manage.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/manage.mobile.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/offline.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_tracked_lots/offline.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_tracked_lots/offline.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_tracked_lots/offline.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/offline.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/offline.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/offline.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/offline.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/offline.mobile.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/remove_failed.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/mobile_tracked_lots/remove_failed.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/mobile_tracked_lots/remove_failed.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/mobile_tracked_lots/remove_failed.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/remove_failed.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/remove_failed.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/remove_failed.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/remove_failed.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/mobile_tracked_lots/remove_failed.mobile.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/error.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report_house_details_entry/error.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report_house_details_entry/error.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report_house_details_entry/error.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/error.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/error.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/error.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/error.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/error.mobile.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report_house_details_entry/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report_house_details_entry/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report_house_details_entry/error.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/error.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/error.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/error.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/error.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/error.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/hit.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report_house_details_entry/hit.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report_house_details_entry/hit.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report_house_details_entry/hit.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/hit.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/hit.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/hit.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/hit.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/hit.mobile.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report_house_details_entry/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report_house_details_entry/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report_house_details_entry/hit.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/hit.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/hit.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/hit.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/hit.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/hit.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/loading.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report_house_details_entry/loading.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report_house_details_entry/loading.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report_house_details_entry/loading.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/loading.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/loading.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/loading.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/loading.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/loading.mobile.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report_house_details_entry/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report_house_details_entry/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report_house_details_entry/loading.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/loading.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/loading.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/loading.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/loading.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/loading.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/offline.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report_house_details_entry/offline.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report_house_details_entry/offline.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report_house_details_entry/offline.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/offline.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/offline.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/offline.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/offline.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/offline.mobile.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/offline.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report_house_details_entry/offline.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report_house_details_entry/offline.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report_house_details_entry/offline.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/offline.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/offline.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/offline.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/offline.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/offline.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/static.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report_house_details_entry/static.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report_house_details_entry/static.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report_house_details_entry/static.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/static.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/static.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/static.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/static.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/static.mobile.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report_house_details_entry/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report_house_details_entry/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report_house_details_entry/static.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/static.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/static.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/static.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/static.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/static.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/unauthorized.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report_house_details_entry/unauthorized.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report_house_details_entry/unauthorized.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report_house_details_entry/unauthorized.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/unauthorized.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/unauthorized.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/unauthorized.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/unauthorized.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/unauthorized.mobile.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report_house_details_entry/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report_house_details_entry/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report_house_details_entry/unauthorized.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/unauthorized.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/unauthorized.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/unauthorized.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/unauthorized.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_house_details_entry/unauthorized.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report_lot_size_entry_area/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report_lot_size_entry_area/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report_lot_size_entry_area/error.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/error.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/error.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/error.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/error.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/error.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report_lot_size_entry_area/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report_lot_size_entry_area/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report_lot_size_entry_area/hit.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/hit.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/hit.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/hit.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/hit.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/hit.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report_lot_size_entry_area/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report_lot_size_entry_area/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report_lot_size_entry_area/loading.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/loading.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/loading.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/loading.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/loading.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/loading.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/offline.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report_lot_size_entry_area/offline.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report_lot_size_entry_area/offline.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report_lot_size_entry_area/offline.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/offline.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/offline.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/offline.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/offline.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/offline.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report_lot_size_entry_area/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report_lot_size_entry_area/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report_lot_size_entry_area/static.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/static.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/static.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/static.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/static.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/static.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report_lot_size_entry_area/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report_lot_size_entry_area/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report_lot_size_entry_area/unauthorized.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/unauthorized.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/unauthorized.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/unauthorized.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/unauthorized.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry_area/unauthorized.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report_lot_size_entry/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report_lot_size_entry/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report_lot_size_entry/error.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/error.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/error.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/error.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/error.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/error.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report_lot_size_entry/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report_lot_size_entry/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report_lot_size_entry/hit.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/hit.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/hit.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/hit.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/hit.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/hit.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report_lot_size_entry/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report_lot_size_entry/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report_lot_size_entry/loading.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/loading.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/loading.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/loading.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/loading.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/loading.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/offline.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report_lot_size_entry/offline.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report_lot_size_entry/offline.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report_lot_size_entry/offline.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/offline.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/offline.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/offline.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/offline.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/offline.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report_lot_size_entry/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report_lot_size_entry/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report_lot_size_entry/static.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/static.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/static.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/static.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/static.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/static.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report_lot_size_entry/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report_lot_size_entry/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report_lot_size_entry/unauthorized.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/unauthorized.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/unauthorized.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/unauthorized.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/unauthorized.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report_lot_size_entry/unauthorized.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21
src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21
src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21
src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/ad_slot_absent.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/ad_slot_absent.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/ad_slot_absent.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_absent.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21
src/tests/fixtures/surfaces/report/ad_slot_absent.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/ad_slot_present.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/ad_slot_present.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/ad_slot_present.admin.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.admin.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.admin.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.admin.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.admin.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.admin.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21
src/tests/fixtures/surfaces/report/ad_slot_present.admin.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21
src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21
src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/ad_slot_present.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/ad_slot_present.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/ad_slot_present.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/ad_slot_present.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21
src/tests/fixtures/surfaces/report/ad_slot_present.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/at_least.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/at_least.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/at_least.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/at_least.admin.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/at_least.admin.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/at_least.admin.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/at_least.admin.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/at_least.admin.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/at_least.admin.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21
src/tests/fixtures/surfaces/report/at_least.admin.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/at_least.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/at_least.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/at_least.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/at_least.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/at_least.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/at_least.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/at_least.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/at_least.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/at_least.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21
src/tests/fixtures/surfaces/report/at_least.mobile.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/at_least.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/at_least.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/at_least.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/at_least.pdf.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/at_least.pdf.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/at_least.pdf.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/at_least.pdf.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/at_least.pdf.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/at_least.pdf.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21
src/tests/fixtures/surfaces/report/at_least.pdf.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/at_least.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/at_least.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/at_least.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/at_least.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/at_least.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/at_least.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/at_least.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/at_least.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/at_least.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21
src/tests/fixtures/surfaces/report/at_least.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/error.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/error.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/error.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/error.admin.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/error.admin.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/error.admin.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/error.admin.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/error.admin.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/error.admin.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21
src/tests/fixtures/surfaces/report/error.admin.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/error.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/error.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/error.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/error.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/error.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/error.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/error.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/error.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/error.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21
src/tests/fixtures/surfaces/report/error.mobile.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/error.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/error.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/error.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/error.pdf.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/error.pdf.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/error.pdf.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/error.pdf.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/error.pdf.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/error.pdf.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21
src/tests/fixtures/surfaces/report/error.pdf.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/error.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/error.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/error.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/error.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/error.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/error.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21
src/tests/fixtures/surfaces/report/error.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/images_empty.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/images_empty.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/images_empty.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/images_empty.admin.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_empty.admin.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_empty.admin.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_empty.admin.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_empty.admin.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_empty.admin.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21
src/tests/fixtures/surfaces/report/images_empty.admin.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/images_empty.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/images_empty.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/images_empty.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/images_empty.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_empty.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_empty.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_empty.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_empty.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_empty.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21
src/tests/fixtures/surfaces/report/images_empty.mobile.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/images_empty.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/images_empty.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/images_empty.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/images_empty.pdf.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_empty.pdf.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_empty.pdf.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_empty.pdf.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_empty.pdf.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_empty.pdf.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21
src/tests/fixtures/surfaces/report/images_empty.pdf.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/images_empty.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/images_empty.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/images_empty.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/images_empty.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_empty.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_empty.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_empty.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_empty.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_empty.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21
src/tests/fixtures/surfaces/report/images_empty.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/images_present.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/images_present.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/images_present.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/images_present.admin.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_present.admin.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_present.admin.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_present.admin.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_present.admin.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_present.admin.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21
src/tests/fixtures/surfaces/report/images_present.admin.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/images_present.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/images_present.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/images_present.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/images_present.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_present.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_present.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_present.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_present.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_present.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21
src/tests/fixtures/surfaces/report/images_present.mobile.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/images_present.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/images_present.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/images_present.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/images_present.pdf.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_present.pdf.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_present.pdf.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_present.pdf.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_present.pdf.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_present.pdf.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21
src/tests/fixtures/surfaces/report/images_present.pdf.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/images_present.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/images_present.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/images_present.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/images_present.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_present.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_present.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_present.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_present.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/images_present.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21
src/tests/fixtures/surfaces/report/images_present.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21
src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21
src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21
src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/loading_checked_gated.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/loading_checked_gated.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/loading_checked_gated.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked_gated.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21
src/tests/fixtures/surfaces/report/loading_checked_gated.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/loading_checked.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/loading_checked.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/loading_checked.admin.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.admin.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.admin.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.admin.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.admin.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.admin.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21
src/tests/fixtures/surfaces/report/loading_checked.admin.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/loading_checked.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/loading_checked.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/loading_checked.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21
src/tests/fixtures/surfaces/report/loading_checked.mobile.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/loading_checked.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/loading_checked.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/loading_checked.pdf.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.pdf.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.pdf.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.pdf.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.pdf.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.pdf.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21
src/tests/fixtures/surfaces/report/loading_checked.pdf.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/loading_checked.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/loading_checked.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/loading_checked.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading_checked.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21
src/tests/fixtures/surfaces/report/loading_checked.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/loading.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/loading.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/loading.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/loading.admin.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading.admin.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading.admin.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading.admin.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading.admin.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading.admin.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21
src/tests/fixtures/surfaces/report/loading.admin.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/loading.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/loading.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/loading.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/loading.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21
src/tests/fixtures/surfaces/report/loading.mobile.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/loading.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/loading.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/loading.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/loading.pdf.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading.pdf.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading.pdf.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading.pdf.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading.pdf.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading.pdf.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21
src/tests/fixtures/surfaces/report/loading.pdf.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/loading.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/loading.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21
src/tests/fixtures/surfaces/report/loading.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/miss.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/miss.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/miss.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/miss.admin.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/miss.admin.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/miss.admin.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/miss.admin.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/miss.admin.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/miss.admin.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21
src/tests/fixtures/surfaces/report/miss.admin.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/miss.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/miss.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/miss.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/miss.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/miss.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/miss.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/miss.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/miss.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/miss.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21
src/tests/fixtures/surfaces/report/miss.mobile.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/miss.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/miss.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/miss.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/miss.pdf.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/miss.pdf.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/miss.pdf.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/miss.pdf.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/miss.pdf.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/miss.pdf.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21
src/tests/fixtures/surfaces/report/miss.pdf.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/miss.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/miss.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/miss.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/miss.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/miss.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/miss.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/miss.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/miss.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/miss.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21
src/tests/fixtures/surfaces/report/miss.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/not_buildable.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/not_buildable.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/not_buildable.admin.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.admin.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.admin.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.admin.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.admin.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.admin.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21
src/tests/fixtures/surfaces/report/not_buildable.admin.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/not_buildable.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/not_buildable.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/not_buildable.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21
src/tests/fixtures/surfaces/report/not_buildable.mobile.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/not_buildable.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/not_buildable.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/not_buildable.pdf.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.pdf.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.pdf.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.pdf.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.pdf.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.pdf.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21
src/tests/fixtures/surfaces/report/not_buildable.pdf.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/not_buildable.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/not_buildable.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/not_buildable.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_buildable.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21
src/tests/fixtures/surfaces/report/not_buildable.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/not_evaluated.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/not_evaluated.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/not_evaluated.admin.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.admin.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.admin.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.admin.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.admin.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.admin.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21
src/tests/fixtures/surfaces/report/not_evaluated.admin.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/not_evaluated.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/not_evaluated.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/not_evaluated.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21
src/tests/fixtures/surfaces/report/not_evaluated.mobile.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/not_evaluated.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/not_evaluated.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/not_evaluated.pdf.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.pdf.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.pdf.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.pdf.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.pdf.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.pdf.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21
src/tests/fixtures/surfaces/report/not_evaluated.pdf.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/not_evaluated.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/not_evaluated.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/not_evaluated.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_evaluated.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21
src/tests/fixtures/surfaces/report/not_evaluated.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/not_modelled.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/not_modelled.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/not_modelled.admin.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.admin.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.admin.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.admin.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.admin.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.admin.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21
src/tests/fixtures/surfaces/report/not_modelled.admin.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/not_modelled.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/not_modelled.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/not_modelled.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21
src/tests/fixtures/surfaces/report/not_modelled.mobile.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/not_modelled.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/not_modelled.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/not_modelled.pdf.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.pdf.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.pdf.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.pdf.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.pdf.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.pdf.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21
src/tests/fixtures/surfaces/report/not_modelled.pdf.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/not_modelled.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/not_modelled.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/not_modelled.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_modelled.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21
src/tests/fixtures/surfaces/report/not_modelled.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/not_permitted.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/not_permitted.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/not_permitted.admin.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.admin.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.admin.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.admin.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.admin.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.admin.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21
src/tests/fixtures/surfaces/report/not_permitted.admin.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/not_permitted.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/not_permitted.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/not_permitted.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21
src/tests/fixtures/surfaces/report/not_permitted.mobile.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/not_permitted.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/not_permitted.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/not_permitted.pdf.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.pdf.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.pdf.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.pdf.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.pdf.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.pdf.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21
src/tests/fixtures/surfaces/report/not_permitted.pdf.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/not_permitted.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/not_permitted.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/not_permitted.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/not_permitted.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21
src/tests/fixtures/surfaces/report/not_permitted.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/permitted.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/permitted.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/permitted.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/permitted.admin.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/permitted.admin.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/permitted.admin.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/permitted.admin.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/permitted.admin.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/permitted.admin.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21
src/tests/fixtures/surfaces/report/permitted.admin.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/permitted.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/permitted.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/permitted.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/permitted.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/permitted.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/permitted.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/permitted.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/permitted.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/permitted.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21
src/tests/fixtures/surfaces/report/permitted.mobile.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/permitted.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/permitted.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/permitted.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/permitted.pdf.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/permitted.pdf.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/permitted.pdf.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/permitted.pdf.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/permitted.pdf.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/permitted.pdf.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21
src/tests/fixtures/surfaces/report/permitted.pdf.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/permitted.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/permitted.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/permitted.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/permitted.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/permitted.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/permitted.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/permitted.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/permitted.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/permitted.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21
src/tests/fixtures/surfaces/report/permitted.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/states.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/states.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/states.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/states.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/states.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/states.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/states.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/states.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/states.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21
src/tests/fixtures/surfaces/report/states.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:165 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/states.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/variant_flat.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/variant_flat.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/variant_flat.admin.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.admin.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.admin.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.admin.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.admin.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.admin.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21
src/tests/fixtures/surfaces/report/variant_flat.admin.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/variant_flat.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/variant_flat.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/variant_flat.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21
src/tests/fixtures/surfaces/report/variant_flat.mobile.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/variant_flat.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/variant_flat.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/variant_flat.pdf.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.pdf.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.pdf.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.pdf.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.pdf.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.pdf.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21
src/tests/fixtures/surfaces/report/variant_flat.pdf.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/variant_flat.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/variant_flat.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/variant_flat.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_flat.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21
src/tests/fixtures/surfaces/report/variant_flat.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21
src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21
src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21
src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/variant_pitched_a.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/variant_pitched_a.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/variant_pitched_a.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_a.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21
src/tests/fixtures/surfaces/report/variant_pitched_a.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21
src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21
src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21
src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/report/variant_pitched_b.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/report/variant_pitched_b.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/report/variant_pitched_b.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/report/variant_pitched_b.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/surface-validate.logic.test.ts:21
src/tests/fixtures/surfaces/report/variant_pitched_b.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_account_delete/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/web_account_delete/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/web_account_delete/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/web_account_delete/error.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account_delete/error.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account_delete/error.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account_delete/error.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account_delete/error.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account_delete/error.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_account_delete/error.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:592 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_account_delete/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/web_account_delete/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/web_account_delete/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/web_account_delete/static.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account_delete/static.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account_delete/static.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account_delete/static.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account_delete/static.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account_delete/static.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_account_delete/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/web_account_delete/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/web_account_delete/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/web_account_delete/unauthorized.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account_delete/unauthorized.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account_delete/unauthorized.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account_delete/unauthorized.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account_delete/unauthorized.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account_delete/unauthorized.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_account/degraded.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/web_account/degraded.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/web_account/degraded.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/web_account/degraded.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account/degraded.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account/degraded.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account/degraded.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account/degraded.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account/degraded.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_account/degraded.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:592 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_account/empty.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/web_account/empty.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/web_account/empty.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/web_account/empty.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account/empty.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account/empty.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account/empty.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account/empty.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account/empty.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_account/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/web_account/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/web_account/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/web_account/error.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account/error.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account/error.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account/error.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account/error.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account/error.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_account/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/web_account/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/web_account/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/web_account/hit.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account/hit.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account/hit.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account/hit.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account/hit.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account/hit.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_account/miss.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/web_account/miss.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/web_account/miss.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/web_account/miss.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account/miss.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account/miss.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account/miss.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account/miss.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account/miss.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_account/partial.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/web_account/partial.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/web_account/partial.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/web_account/partial.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account/partial.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account/partial.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account/partial.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account/partial.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account/partial.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_account/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/web_account/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/web_account/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/web_account/unauthorized.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account/unauthorized.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account/unauthorized.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account/unauthorized.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account/unauthorized.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_account/unauthorized.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_checkout_cancel/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/web_checkout_cancel/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/web_checkout_cancel/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/web_checkout_cancel/static.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_checkout_cancel/static.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_checkout_cancel/static.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_checkout_cancel/static.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_checkout_cancel/static.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_checkout_cancel/static.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_checkout_cancel/static.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:592 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/web_checkout_success/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/web_checkout_success/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/web_checkout_success/hit.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/hit.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/hit.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/hit.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/hit.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/hit.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/hit.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:592 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/web_checkout_success/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/web_checkout_success/loading.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/web_checkout_success/loading.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/loading.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/loading.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/loading.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/loading.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/loading.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/miss.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/web_checkout_success/miss.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/web_checkout_success/miss.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/web_checkout_success/miss.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/miss.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/miss.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/miss.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/miss.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/miss.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/web_checkout_success/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/web_checkout_success/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/web_checkout_success/static.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/static.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/static.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/static.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/static.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_checkout_success/static.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_help/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/web_help/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/web_help/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/web_help/static.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_help/static.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_help/static.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_help/static.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_help/static.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_help/static.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_landing/degraded.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/web_landing/degraded.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/web_landing/degraded.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/web_landing/degraded.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_landing/degraded.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_landing/degraded.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_landing/degraded.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_landing/degraded.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_landing/degraded.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_landing/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/web_landing/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/web_landing/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/web_landing/static.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_landing/static.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_landing/static.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_landing/static.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_landing/static.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_landing/static.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:158 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_landing/static.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_maxbld_error/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/web_maxbld_error/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/web_maxbld_error/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/web_maxbld_error/error.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_maxbld_error/error.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_maxbld_error/error.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_maxbld_error/error.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_maxbld_error/error.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_maxbld_error/error.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_maxbld_error/miss.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/web_maxbld_error/miss.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/web_maxbld_error/miss.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/web_maxbld_error/miss.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_maxbld_error/miss.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_maxbld_error/miss.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_maxbld_error/miss.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_maxbld_error/miss.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_maxbld_error/miss.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_plans/degraded.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/web_plans/degraded.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/web_plans/degraded.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/web_plans/degraded.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_plans/degraded.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_plans/degraded.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_plans/degraded.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_plans/degraded.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_plans/degraded.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_plans/empty.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/web_plans/empty.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/web_plans/empty.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/web_plans/empty.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_plans/empty.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_plans/empty.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_plans/empty.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_plans/empty.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_plans/empty.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_plans/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/web_plans/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/web_plans/error.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/web_plans/error.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_plans/error.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_plans/error.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_plans/error.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_plans/error.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_plans/error.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_plans/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/web_plans/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/web_plans/hit.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/web_plans/hit.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_plans/hit.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_plans/hit.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_plans/hit.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_plans/hit.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_plans/hit.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_plans/partial.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/web_plans/partial.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/web_plans/partial.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/web_plans/partial.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_plans/partial.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_plans/partial.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_plans/partial.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_plans/partial.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_plans/partial.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_plans/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/web_plans/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/web_plans/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/web_plans/static.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_plans/static.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_plans/static.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_plans/static.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_plans/static.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_plans/static.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_plans/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/web_plans/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/web_plans/unauthorized.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/web_plans/unauthorized.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_plans/unauthorized.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_plans/unauthorized.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_plans/unauthorized.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_plans/unauthorized.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_plans/unauthorized.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_privacy/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/web_privacy/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/web_privacy/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/web_privacy/static.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_privacy/static.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_privacy/static.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_privacy/static.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_privacy/static.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_privacy/static.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_terms/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:116
src/tests/fixtures/surfaces/web_terms/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:138
src/tests/fixtures/surfaces/web_terms/static.web.json  docs/specs/02-web-admin/126_maxbld_surface_standard.md  read at src/tests/surfaces/screen-fixture.ts:156
src/tests/fixtures/surfaces/web_terms/static.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:776 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_terms/static.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:995 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_terms/static.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1064 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_terms/static.web.json  mobile/src/components/surfaces/SurfaceRenderer.tsx  read at src/tests/surfaces/surface-conformance.logic.test.ts:1178 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_terms/static.web.json  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  read at src/tests/surfaces/build-animation-content.logic.test.ts:176 (a reader of 3 Files paths)
src/tests/fixtures/surfaces/web_terms/static.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:265 (a reader of 5 Files paths)
src/tests/fixtures/surfaces/web_terms/static.web.json  src/tests/fixtures/report-page/props/error.mobile.json  read at src/tests/backlog/rule-lists-table.logic.test.ts:566 (a reader of 5 Files paths)

## count or pin (143)
mobile/__tests__/buildFrame.logic.test.ts:560  mobile/src/lib/buildFrame.ts  names it as a string
mobile/__tests__/lotMapScreens.golden.test.ts:169  mobile/app/(app)/parcel-tool/[parcelId].tsx  names it as a string
mobile/__tests__/reportChecked.behaviour.test.tsx:52  src/tests/fixtures/report-page/props/ready.mobile.json  names it as a string
mobile/__tests__/reportChecked.behaviour.test.tsx:55  src/tests/fixtures/report-page/props/page_v21.mobile.json  names it as a string
mobile/__tests__/reportChecked.behaviour.test.tsx:57  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  names it as a string
mobile/__tests__/reportChecked.behaviour.test.tsx:80  src/tests/fixtures/report-page/props/ready.mobile.json  names it as a string
mobile/__tests__/reportChecked.behaviour.test.tsx:81  src/tests/fixtures/report-page/props/ready.mobile.json  names it as a string
mobile/__tests__/reportChecked.behaviour.test.tsx:509  src/tests/fixtures/report-page/props/page_renovation.mobile.json  names it as a string
mobile/__tests__/reportPage.behaviour.test.tsx:49  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  names it as a string
mobile/__tests__/reportPage.behaviour.test.tsx:499  src/tests/fixtures/report-page/props/ready.mobile.json  names it as a string
mobile/__tests__/reportPage.behaviour.test.tsx:1018  src/tests/fixtures/report-page/props/page_gallery.mobile.json  names it as a string
mobile/__tests__/reportPage.behaviour.test.tsx:1153  src/tests/fixtures/report-page/props/page_gallery.mobile.json  names it as a string
mobile/__tests__/reportPage.behaviour.test.tsx:1184  src/tests/fixtures/report-page/props/page_gallery.mobile.json  names it as a string
mobile/__tests__/reportPage.behaviour.test.tsx:1295  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  names it as a string
mobile/__tests__/reportScreen.gateStability.behaviour.test.tsx:35  src/tests/fixtures/report-page/props/page_v21.mobile.json  names it as a string
mobile/__tests__/reportScreen.gateStability.behaviour.test.tsx:36  src/tests/fixtures/report-page/props/ready.mobile.json  names it as a string
mobile/__tests__/reportScreen.mount.behaviour.test.tsx:56  src/tests/fixtures/report-page/props/page_v21.mobile.json  names it as a string
mobile/__tests__/reportScreen.mount.behaviour.test.tsx:58  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  names it as a string
mobile/__tests__/reportScreen.mount.behaviour.test.tsx:275  src/tests/fixtures/report-page/props/ready.mobile.json  names it as a string
mobile/__tests__/reportScreen.mount.behaviour.test.tsx:352  src/tests/fixtures/report-page/props/ready.mobile.json  names it as a string
mobile/__tests__/reportScreens.golden.test.ts:905  src/tests/fixtures/report-page/props/page_house_details_open.mobile.json  names it as a string
mobile/__tests__/schemas.test.ts:435  src/tests/fixtures/report-page/props/page_v21.mobile.json  names it as a string
mobile/__tests__/spec99.mandates.lint.test.ts:32  docs/specs/03-mobile/99_mobile_state_architecture.md  names it as a string
mobile/__tests__/spec99.mandates.lint.test.ts:356  mobile/src/store/authStore.ts  names it as a string
mobile/__tests__/useParcelLookup.test.ts:178  src/tests/fixtures/report-page/props/page_v21.mobile.json  names it as a string
src/tests/backlog/backlog-brief.logic.test.ts:467  mobile/__tests__/reportScreens.golden.test.ts  names it as a string
src/tests/backlog/backlog-brief.logic.test.ts:467  mobile/src/constants/reportPage.ts  names it as a string
src/tests/backlog/backlog-lane.logic.test.ts:75  mobile/src/constants/reportPage.ts  names it as a string
src/tests/backlog/backlog-lane.logic.test.ts:721  docs/specs/03-mobile/98_mobile_testing_protocol.md  names it as a string
src/tests/backlog/backlog-lane.logic.test.ts:2461  mobile/src/constants/reportPage.ts  names it as a string
src/tests/backlog/backlog-lane.logic.test.ts:2466  mobile/src/constants/reportPage.ts  names it as a string
src/tests/backlog/check-lane-close.logic.test.ts:2639  mobile/__tests__/reportPage.behaviour.test.tsx  names it as a string
src/tests/backlog/check-lane-close.logic.test.ts:2639  mobile/__tests__/reportScreen.mount.behaviour.test.tsx  names it as a string
src/tests/backlog/check-lane-close.logic.test.ts:2639  mobile/__tests__/reportScreens.golden.test.ts  names it as a string
src/tests/backlog/check-lane-close.logic.test.ts:2639  mobile/src/components/surfaces/ReportBinding.tsx  names it as a string
src/tests/backlog/check-lane-close.logic.test.ts:2639  mobile/src/components/surfaces/ReportPageHost.tsx  names it as a string
src/tests/backlog/check-lane-close.logic.test.ts:2639  mobile/src/constants/reportPage.ts  names it as a string
src/tests/backlog/check-lane-close.logic.test.ts:2639  mobile/src/generated/surfaces/mobile_parcel_detail.json  names it as a string
src/tests/backlog/check-lane-close.logic.test.ts:2639  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  names it as a string
src/tests/backlog/check-lane-close.logic.test.ts:2640  mobile/__tests__/buildFrame.logic.test.ts  names it as a string
src/tests/backlog/check-lane-close.logic.test.ts:2640  mobile/app/(app)/parcel-tool/[parcelId].tsx  names it as a string
src/tests/backlog/check-lane-close.logic.test.ts:2640  mobile/src/components/surfaces/ReportBinding.tsx  names it as a string
src/tests/backlog/check-lane-close.logic.test.ts:2640  mobile/src/components/surfaces/ReportPageHost.tsx  names it as a string
src/tests/backlog/check-lane-close.logic.test.ts:2640  mobile/src/constants/reportPage.ts  names it as a string
src/tests/backlog/check-lane-close.logic.test.ts:2640  mobile/src/lib/buildFrame.ts  names it as a string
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
src/tests/backlog/rule-lists-table.logic.test.ts:158  src/tests/fixtures/report-page/props/error.mobile.json  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:569  mobile/src/constants/reportPage.ts  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:569  mobile/src/lib/buildFrame.ts  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:598  mobile/src/components/surfaces/ReportBinding.tsx  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:598  mobile/src/constants/reportPage.ts  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:598  mobile/src/lib/buildFrame.ts  names it as a string
src/tests/backlog/rule-lists-table.logic.test.ts:599  mobile/__tests__/buildFrame.logic.test.ts  names it as a string
src/tests/backlog/rule-lists.logic.test.ts:1468  mobile/src/constants/reportPage.ts  names it as a string
src/tests/backlog/rule-lists.logic.test.ts:1469  mobile/src/constants/reportPage.ts  names it as a string
src/tests/hooks-composition.infra.test.ts:628  docs/specs/03-mobile/98_mobile_testing_protocol.md  names it as a string
src/tests/mcbylaws-frontend.logic.test.ts:279  docs/specs/02-web-admin/135_mcfrontend_decisions_register.md  names it as a string
src/tests/mcbylaws-frontend.logic.test.ts:347  docs/specs/02-web-admin/135_mcfrontend_decisions_register.md  names it as a string
src/tests/mcbylaws-frontend.logic.test.ts:432  docs/specs/02-web-admin/135_mcfrontend_decisions_register.md  names it as a string
src/tests/mcbylaws-frontend.logic.test.ts:439  docs/specs/02-web-admin/135_mcfrontend_decisions_register.md  names it as a string
src/tests/mcbylaws-gate.logic.test.ts:566  docs/specs/02-web-admin/135_mcfrontend_decisions_register.md  names it as a string
src/tests/mctest/sweep.logic.test.ts:35  src/tests/fixtures/report-page/props/page_v21.mobile.json  names it as a string
src/tests/non-null-assertion-comment.logic.test.ts:37  mobile/src/components/surfaces/ReportBinding.tsx  names it as a string
src/tests/parcels-lookup-page.logic.test.ts:73  src/tests/fixtures/report-page/props/page_v21.mobile.json  names it as a string
src/tests/report-fields.infra.test.ts:73  mobile/app/(app)/parcel-tool/[parcelId].tsx  names it as a string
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
src/tests/report-schema.logic.test.ts:490  scripts/analysis/report-compare.mjs  names it as a string
src/tests/semi-question-design.logic.test.ts:135  mobile/src/components/surfaces/SurfaceRenderer.tsx  names it as a string
src/tests/spec-notes-1b.logic.test.ts:21  docs/specs/02-web-admin/126_maxbld_surface_standard.md  names it as a string
src/tests/spec-notes-1b.logic.test.ts:22  docs/specs/02-web-admin/135_mcfrontend_decisions_register.md  names it as a string
src/tests/surfaces/build-animation-content.logic.test.ts:30  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  names it as a string
src/tests/surfaces/build-animation-content.logic.test.ts:31  mobile/src/generated/surfaces/mobile_parcel_detail.json  names it as a string
src/tests/surfaces/build-animation-content.logic.test.ts:110  mobile/src/lib/buildFrame.ts  names it as a string
src/tests/surfaces/build-animation-content.logic.test.ts:179  mobile/src/generated/surfaces/mobile_parcel_detail.json  names it as a string
src/tests/surfaces/build-animation-content.logic.test.ts:193  mobile/src/generated/surfaces/mobile_parcel_detail.json  names it as a string
src/tests/surfaces/contract-binding.logic.test.ts:151  docs/specs/02-web-admin/135_mcfrontend_decisions_register.md  names it as a string
src/tests/surfaces/contract-binding.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:53)  docs/specs/02-web-admin/135_mcfrontend_decisions_register.md  pin row
src/tests/surfaces/mcfrontend-status.infra.test.ts:13  docs/specs/02-web-admin/126_maxbld_surface_standard.md  names it as a string
src/tests/surfaces/nav-by-route.logic.test.ts:541  mobile/src/components/surfaces/ReportBinding.tsx  names it as a string
src/tests/surfaces/register-locks-resolve.infra.test.ts:18  docs/specs/02-web-admin/135_mcfrontend_decisions_register.md  names it as a string
src/tests/surfaces/render-smoke.logic.test.ts:161  docs/specs/02-web-admin/135_mcfrontend_decisions_register.md  names it as a string
src/tests/surfaces/render-smoke.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:58)  docs/specs/02-web-admin/135_mcfrontend_decisions_register.md  pin row
src/tests/surfaces/report-colours.logic.test.ts:50  mobile/src/constants/reportPage.ts  names it as a string
src/tests/surfaces/report-colours.logic.test.ts:85  mobile/src/constants/reportPage.ts  names it as a string
src/tests/surfaces/report-colours.logic.test.ts:113  mobile/src/constants/reportPage.ts  names it as a string
src/tests/surfaces/report-colours.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:28)  mobile/src/constants/reportPage.ts  pin row
src/tests/surfaces/report-compare.logic.test.ts:27  mobile/app/(auth)/report-compare.tsx  names it as a string
src/tests/surfaces/report-compare.logic.test.ts:70  mobile/app/(auth)/report-compare.tsx  names it as a string
src/tests/surfaces/report-compare.logic.test.ts:451  tests/e2e/report-compare.measure.ts  names it as a string
src/tests/surfaces/report-failure.logic.test.ts:17  mobile/src/generated/surfaces/mobile_parcel_detail.json  names it as a string
src/tests/surfaces/report-favourite.logic.test.ts:29  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  names it as a string
src/tests/surfaces/report-favourite.logic.test.ts:68  mobile/src/components/surfaces/ReportBinding.tsx  names it as a string
src/tests/surfaces/report-favourite.logic.test.ts:75  mobile/src/components/surfaces/SurfaceRenderer.tsx  names it as a string
src/tests/surfaces/report-favourite.logic.test.ts:90  mobile/app/(app)/parcel-tool/[parcelId].tsx  names it as a string
src/tests/surfaces/report-mobile.logic.test.ts:25  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  names it as a string
src/tests/surfaces/report-page.logic.test.ts:2430  mobile/__tests__/reportScreens.golden.test.ts  names it as a string
src/tests/surfaces/report-page.ui.test.tsx:295  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  names it as a string
src/tests/surfaces/report-page.ui.test.tsx:1254  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  names it as a string
src/tests/surfaces/rules-acc-notes.logic.test.ts:17  docs/specs/02-web-admin/126_maxbld_surface_standard.md  names it as a string
src/tests/surfaces/rules-acc-notes.logic.test.ts:19  docs/specs/02-web-admin/135_mcfrontend_decisions_register.md  names it as a string
src/tests/surfaces/screen-fixture.ts:48  docs/specs/02-web-admin/126_maxbld_surface_standard.md  names it as a string
src/tests/surfaces/spec-paths.infra.test.ts:13  docs/specs/02-web-admin/135_mcfrontend_decisions_register.md  names it as a string
src/tests/surfaces/surface-conformance.logic.test.ts:255  mobile/src/components/surfaces/SurfaceRenderer.tsx  names it as a string
src/tests/surfaces/surface-conformance.logic.test.ts:467  mobile/src/components/surfaces/SurfaceRenderer.tsx  names it as a string
src/tests/surfaces/surface-conformance.logic.test.ts:477  mobile/src/components/surfaces/SurfaceRenderer.tsx  names it as a string
src/tests/surfaces/surface-conformance.logic.test.ts:875  mobile/src/components/surfaces/ReportPageHost.tsx  names it as a string
src/tests/surfaces/surface-conformance.logic.test.ts:953  mobile/src/components/surfaces/ReportBinding.tsx  names it as a string
src/tests/surfaces/surface-conformance.logic.test.ts:953  mobile/src/components/surfaces/ReportPageHost.tsx  names it as a string
src/tests/surfaces/surface-conformance.logic.test.ts:953  mobile/src/components/surfaces/SurfaceRenderer.tsx  names it as a string
src/tests/surfaces/surface-conformance.logic.test.ts:968  mobile/src/components/surfaces/SurfaceRenderer.tsx  names it as a string
src/tests/surfaces/surface-conformance.logic.test.ts:969  mobile/src/components/surfaces/SurfaceRenderer.tsx  names it as a string
src/tests/surfaces/surface-conformance.logic.test.ts:983  mobile/src/components/surfaces/SurfaceRenderer.tsx  names it as a string
src/tests/surfaces/surface-conformance.logic.test.ts:1008  mobile/src/components/surfaces/ReportPageHost.tsx  names it as a string
src/tests/surfaces/surface-conformance.logic.test.ts:1009  mobile/src/components/surfaces/ReportPageHost.tsx  names it as a string
src/tests/surfaces/surface-goldens.ts:57  mobile/__tests__/reportScreens.golden.test.ts  names it as a string
src/tests/surfaces/surface-validate.logic.test.ts (pin row scripts/hooks/pin-tests.mjs:33)  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  pin row
tests/e2e/report-compare.measure.ts:16  scripts/analysis/report-compare.mjs  names it as a string
tests/e2e/report-compare.measure.ts:34  scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json  names it as a string
tests/e2e/report-compare.measure.ts:135  scripts/analysis/report-compare.mjs  names it as a string

## generated output (16)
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

## cites (1)
mobile/src/constants/reportPage.ts:66: column: 'mx-auto w-full max-w-[430px] gap-[32px] px-[16px] pb-[48px] pt-[24px]',
  export: REPORT_PAGE_LAYOUT at line 63
  importer: mobile/__tests__/buildAnimation.behaviour.test.tsx:37
  importer: mobile/__tests__/reportPage.behaviour.test.tsx:22
  importer: mobile/__tests__/reportScreens.golden.test.ts:20
  importer: mobile/src/components/surfaces/ReportBinding.tsx:32
  importer: mobile/src/components/surfaces/ReportPageHost.tsx:49

Stated limit: a reader is found by grep, one hop; a path built at run time from strings or constants, a basename-only mention and a reader of a reader are not listed; the writers are the fold's generated set only; the list does not judge a reader.
