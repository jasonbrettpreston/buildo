Grounder: Output-Grounder-T7
Lane: mcloader572
Form: single
Reviewed: 3b7898a8e47a7246b34da76d9b766d5efcf285d7
Diff-sha256: 96a7ae85cc5f616165b4308bd4b1aad57d36d3a6fb2eb97ade7ff26a80f71786
Findings: 12
Dropped after verifying: 8

review#1 CONFIRMED mobile/src/components/surfaces/ReportPageHost.tsx:250 "(story.elapsedMs ?? 0) >= (checked?.skip.after_ms ?? 0)" [MEDIUM because acceptance 10 and plan row T13 ("no report-skip before checked.skip.after_ms; present after; gone at CLOSE_AT", planted change after_ms ignored) require the pill to wait for the server's after_ms. The only test that reaches this condition (reportChecked.behaviour T13 and T10) asserts SKIP.after_ms is 0, so every run has after_ms 0. Planting the defect of dropping the comparison passes all tests. Fold: add a case with a non-zero after_ms proving no pill before it and a pill at it.]

review#2 CONFIRMED mobile/src/lib/buildFrame.ts:630 "export const BAND_FLEX: readonly number[] = [1, 1, ST.band.w];" [LOW because the band's first two segment widths are literal 1 and 1 in the lib while the third is read from the table; a literal number in a binding (FE-05, F10). Same class: the kid index list in introOf, buildFrame.ts:568. Fold: put the whole flex row in BUILD_STAGE.band as data.]

review#3 CONFIRMED mobile/src/components/surfaces/BuildAnimation.tsx:206 "const big = win.fontScale > 1;" [LOW because the text-scale threshold is a literal 1 typed in the component. It decides the word fit (cut or shrink) and the count word lines. The neighbouring thresholds (bigText 1.45, noListBelowH) live in BUILD_STAGE.listWin. FE-05: a number in a component. Fold: read it from a BUILD_STAGE row.]

review#4 CONFIRMED mobile/src/hooks/useParcelLookup.ts:180 "View report needs storyDone as well as the lines (RR-0176; task-572 C6" [LOW because readability harm: the useReportScreen doc comment was squashed from about six wrapped lines into two lines of 493 to 581 characters (lines 179 and 180), and line 177 is also long. NEXT.md says this was done only to keep line counts. Fold: re-wrap, and report the count honestly.]

review#5 CONFIRMED mobile/app/(app)/parcel-tool/[parcelId].tsx:84 "story={r.plays && !ask && parcelId ? { key:" [LOW because readability harm: the story prop object is one 349-character line with 13 members (skip, skipped, storyDone and elapsedMs appended), and line 57 gained an inline trailing comment on an already long line. Fold: split the object over lines.]

review#6 CONFIRMED mobile/src/components/surfaces/BuildAnimation.tsx:175 "className={r.on ? L[size.on] : L[size.text]} numberOfLines={1}" [MEDIUM because acceptance 11 says a check-list row is one line, a long row is cut and none wraps (RR-1198), but no test asserts numberOfLines on build-list-text. The BA27 loop only asserts adjustsFontSizeToFit is undefined and the class. Removing numberOfLines={1} lets a row wrap and every test still passes. Fold: assert numberOfLines is 1 on live and still list rows at fontScale 1 and 2.]

review#7 CONFIRMED src/tests/surfaces/build-animation-content.logic.test.ts:166 "expect(() => emit.checkLoader('s', at(2, { key: 7, option: 'o3' })))" [LOW because acceptance 17 and plan row T20 say the emit step is tested with a planted bad row through buildOutputs. This test calls checkLoader directly, so the one wiring line in emit-mobile-surfaces.mjs:130 (checkLoader(id, loader);) can be deleted and T20 still passes. Fold: run buildOutputs on a root with a planted loader row.]

review#8 CONFIRMED mobile/__tests__/buildAnimation.behaviour.test.tsx:707 "expect(want.head.fontSize).toBeLessThan(frameLib.closeSizeOf(800, 390).head.fontSize);" [LOW because plan row T41 asks for closeHead and closeNum at x0.92 under 375. The test compares the drawn size with closeSizeOf itself (line 706, a tautology) and only that 360 is smaller than 390. A wrong factor such as 0.5 passes, as does a closeSizeOf that never applies the narrow factor to num. Fold: assert the exact narrowed value from the size table.]

review#9 CONFIRMED mobile/src/constants/reportPage.ts:88 "skip: 'min-h-[44px] min-w-[64px] ml-auto items-center justify-center rounded-full border border-report-button-border bg-report-button" [MEDIUM because the Skip pill differs from the mock (the standard). Mock v34 :1574 .v13-skip span has a 1px border var(--line) (#e9e3d8, report-line), text var(--t2) (report-muted) at 13px/18, and a 32 pt high visible pill inside the 44 pt target. The code draws the whole 44 pt button as the pill, with border-report-button-border (#d9d0c1, the mock --line2), and skipText on line 89 is 14px report-ink. The lane lists this as an unverified token choice. Fold: border-report-line, text-report-muted 13/18, a 32 pt inner pill.]

review#10 CONFIRMED mobile/src/constants/reportPage.ts:481 "introBox: 'absolute left-0 right-0 top-0 overflow-hidden rounded-[22px] bg-report-stage-hi/[0.94]" [LOW because the intro fill differs from the mock. Mock :1757 .v16-op.b is a vertical gradient rgba(250,249,246,.97), .9 at 55 percent, then 0 at the foot. The code is a flat 0.94 of report-stage-hi (#fbf9f4). Spacing differs too: mock .q1 margin 18 (:1752) and .q3 margin 16 (:1754), code introLine1 mt 12 (line 487). Fold: match the gradient or the nearest layered fills, and the margins.]

review#11 CONFIRMED mobile/src/constants/reportPage.ts:492 "bandSeg: 'h-[3px] overflow-hidden rounded-[2px] bg-report-line'," [LOW because the band track colour differs from the mock. Mock :1740 .v16-band.b .segs i is rgba(29,27,24,.12), roughly #dad7d1 over the paper. The code uses report-line #e9e3d8, visibly lighter. Fold: use the 12 percent ink track.]

review#12 CONFIRMED mobile/src/constants/reportPage.ts:544 "closeChipText: 'text-[11.5px] leading-[15px] font-semibold text-report-muted'," [LOW because the count chip type differs from the mock. Mock :1910 .c-n3 .v20-chip is font 700 10.5px/14 with gap 3, margin-top 3, padding 2px 8px 2px 6px and an 11 pt lock icon. The code is 11.5/15 semibold, gap 4, mt 4 and a 12 pt lock (closeLock). The fill (report-sky) and text colour match. Fold: use the mock's values.]

## Dropped
mobile/src/components/surfaces/BuildAnimation.tsx:370 the intro fourth line is drawn from a11yLabel; the mock introHTML (report-phone-v34.html :8127) uses L(build.a11y) for its q3 line, so it is the mock's own and not an added caption.
mobile/src/components/surfaces/ReportPageHost.tsx:254 closingShown hides the end area, but no state stays without View report beyond a frame. App in the background at the story end draws nothing anyway and resumes on return. Skip with the page in draws the closing in the first tick. Reduce Motion keeps the end area. A thrown closing frame goes to stageFailed and the error state with Try again.
mobile/__tests__/buildAnimation.behaviour.test.tsx:688 T39's unmount claim is proven. caf is re-spied each test and restored; at the rerender the loop has stopped (raf 0), so the only cancel reachable after it is the unmount cleanup of a live closing loop.
mobile/src/lib/buildFrame.ts:512 the word repeat fallback is hand-computed on the shipped tables (A1 about 7.1 s, A0 = A1 + 1575, s = 393.75, n0 5 or 6): the opening words are Finding the lot, Measuring the house, Checking permits, Reading the by-laws, Measuring the lot (then Checking zoning if a sixth falls at or after 6.95 s), and none repeats twice running. The fallback returning w could only repeat on other tables.
mobile/src/lib/buildFrame.ts:560 Math.max(1, b - a) is a divide guard in the pure frame lib, which holds the maths by design; the no-maths rule binds the components and bindings, not this file.
mobile/src/components/surfaces/BuildAnimation.tsx:186 the spoken count label joins the server's count, word and the content words with comma and colon separators. Punctuation only, no word or number typed, and the mock lockedLi builds the same string.
mobile/src/constants/reportPage.ts:469 the badge colours (bg-report-ink, text-report-card) equal the mock .lbn (:1713: var(--ink) and #fff, both tokens match the hex values).
mobile/src/constants/reportPage.ts:468 acceptance 18 asks for the word on its own line above text scale 1, but plan section 14 item 3 (a ruled departure) keeps it on the size line, cut with an ellipsis, so this is settled and not a finding.

## Validation
- plan: card plan sections 0 to 15 read (2.1 to 2.13, tests T1 to T42 in section 5, 11, 14); rows T1 to T9, T11 to T12, T14 to T19, T21 to T32, T35 to T39 and T40 to T42 are present and assert their rows (T4 departs as NEXT.md reports, T10 to T14 and T40 sit in reportChecked.behaviour, harmless); T13, T16 (only one zero count), T20, T41 are gaps as findings 1, 7 and 8
- findings: findings 1 to 12 read at ReportPageHost.tsx:250, buildFrame.ts:630, BuildAnimation.tsx:175,206, useParcelLookup.ts:180, [parcelId].tsx:84, reportPage.ts:88,481,492,544, build-animation-content.logic.test.ts:166, buildAnimation.behaviour.test.tsx:707
- descriptors: none
- milestone: mcadopt-standard.md M1 to M7 read; plan section 11 answers them; M5, M2, M3 close steps and acceptance 8 are close-time steps, not in the diff
- exploit: Skip with after_ms above 0, list row wrap, planted loader row through buildOutputs, narrow factor, counts 0 / null / absent, Reduce Motion, late page, backgrounded app, thrown closing frame, clock set back
- red-green: none (red-n.out files not read)
