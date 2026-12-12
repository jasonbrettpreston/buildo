Grounder: Sonnet-Reviewer-549-Out
Lane: mcphone549
Form: single
Reviewed: a5e89cf5a77dd8d8211002ba416af6ca30f603e9
Diff-sha256: a063221a8c520f5cd15c6a29c5ff36bc9d4b99d9f0bcf214732324ef4b7ef5eb
Findings: 2
Dropped after verifying: 0

## Findings
review#1 CONFIRMED mobile/src/components/surfaces/TrackedBinding.tsx:197 "className: L.manage," [LOW because the manage key also styles the notice Dismiss button (line 197, as line 169 styles the Manage button), so the card change to -mr-[12px] px-[12px] also moves the Dismiss button inside the notice, which the card did not name. Old drawn values were -mr-3 px-3 at 10.5 px; they are now 12 px. The Dismiss button is 3 px wider and its right edge sits 1.5 px further out, inside a notice whose pr-1 and gap-3 are unchanged (parcelSearch.ts:150). No mock line covers the notice, so no mock value says this is right. Fold: accept and name it in the close note, or give Dismiss its own key at the old values. A rule that no change adds what the card did not name: .cursor/MCBYLAWS-QUEUE.md and spec 124a:988 as the prompt quotes it.]
review#2 CONFIRMED mobile/__tests__/trackedScreens.golden.test.ts:172 "it('task-549: the top bar (16 px sides, 8 px gap, the small report shadow)" [NIT because red.out shows only the first expect of each new or re-pinned test failing (the box, the top bar, the Manage row), and a failing toEqual stops its test. So the title tracking, Manage, column and meta pins in this test, and the nearby and pill pins in the section-2 test, were never shown red on the old layout. They pass green and assert exact strings, so none is weakened. Only the both-directions proof is partial for those keys. Fold: pile.]

## Dropped

## Validation
- plan: none (light path, no plan reviewed; judged against the card Description, Files line and quoted rulings RR-1090, RR-1101, RR-1104; panel plan field reads Path: light, no plan review (Spec 137 7.1) at docs/reports/panels/MF-136.json:17)
- findings: mobile/src/constants/parcelSearch.ts:83-150 and the diff 37ca9efa2..a5e89cf5a; tracked-lots.html:42,44,61,62,87,97,107,114,118,162,218 and :72 (sp-1=4, sp-2=8, sp-3=12, sp-4=16, sp-6=24); every listed key matches the card and the mock, with no wrong side and no missed or extra key
- descriptors: none
- milestone: none
- exploit: none
- red-green: docs/reports/red-evidence/MF-136/red-green.txt (3 failed, 14 passed on old layout; 17 passed after) and red.out and green.out tails; the 9 changed fixture and golden files differ from base only in className strings plus the goldens input_sha comment; the prereg expected_totals are identical to prereg-MF-135-1.json (all other changed fields are task-specific)
