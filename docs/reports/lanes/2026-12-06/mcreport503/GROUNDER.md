Grounder: Avocet-Rule-O503
Lane: mcreport503
Ruled: out-code-review-p1.txt sha256:eb20f9fd85c5 findings:2

# GROUNDER: task-503 output review round 1 (code-review lens, one part)

Head read: 7a16d56579fb0460af2cc9ca8510cccf3396431e in /Users/brettpreston_macmini/Buildo-wt-mcreport503. Lane base b47ab56b1. Lane commits: 968fdeed1 (C0), 71ea15b22 (C1), 879ad714b (C2), 7a16d5657 (review inputs). Both findings were re-executed against the tree. The lens did not see the fixtures or the prereg neighbours. Reading was by Read, grep, jq on committed fixture files, and git show/diff only. No suite or tool was run.

out-code-review-p1#1 REJECTED scripts/analysis/mcbylaws-loop/loop-prereg.mjs:26 "if (typeof pre.increment !== 'string') out.push('prereg_shape:increment must be a string');" the increment field is the product Increment (task-503 sits in milestone m-3, Increment 1 D), not the prereg ordinal: MF-110-1, MF-110-2 and MF-110-3 all read 1, MB-115-1 (a prereg 1) reads 5, MF-113-1 has no increment key, and the only gate reading is a string type check
out-code-review-p1#2 REJECTED src/tests/surfaces/report-page.logic.test.ts:773 "for (const k of [...KEYS, ...O1_KEYS, ...O1_ROWS]) {" the fixtures were counted in the tree: 32 page goldens plus 5 props page files is 37, each carries all 17 o1 keys with the card values for lot 173273, and null on page_all_null, so T5 and the o1 UI assertions have what they demand (the lens cited :774, the line is :773 at this head)

## Evidence for out-code-review-p1#1

- File under review: prereg-MF-113-2.json line 6 is the increment line with value 1; line 3 of its comment says "prereg 2, round 247". The prereg ordinal is carried by the filename suffix -2 and by that comment, not by the increment field.
- Neighbours in scripts/analysis/bylaw-validation/coa-expected/ (grep of the increment key): prereg-MF-110-1.json, prereg-MF-110-2.json and prereg-MF-110-3.json each carry increment 1 (three different prereg ordinals, same value); prereg-MF-114-1.json carries 1; prereg-MF-109-1.json and prereg-MF-111-1.json carry 1-2; prereg-MF-10-1.json and prereg-MF-10-2.json carry 3; prereg-MB-115-1.json (a prereg 1) carries 5 while prereg-MB-115-2.json carries 1; prereg-MB-113-2, -3 and -4 each carry 1. The field therefore varies by increment of the programme, not by prereg ordinal.
- prereg-MF-113-1.json (the lane's own predecessor) has no increment key at all, which a gate that read the field as an ordinal could not accept.
- Gate code: scripts/analysis/mcbylaws-loop/loop-prereg.mjs:26 (checkPreregFile) only requires that increment is a string. A grep of increment in scripts/analysis/mcbylaws/cite-arms.mjs and cite-parse.mjs finds no read of the field; cite-arms findFrontendPrereg selects the newest prereg-MF-113-k.json by the k in the filename (as the prereg comment itself states).
- Card milestone: m-3 is titled "Increment 1·D Detached house + shared report page [1]"; its description is "Increments 1-2: detached house"; the card is under compliance:inc-1 doc-4 Increment-1-requirements. The value 1 names that increment.
- The value matches the base copy it was taken from: prereg-MB-118-2.json (the newest prereg on the tip, round 248) reads increment 1.

## Evidence for out-code-review-p1#2

- Count: src/tests/fixtures/report-page/ holds 32 top-level goldens (8 scenarios by 4 targets: entered, entered_used, entry_off, lot_view_drawn, lot_view_edges, lot_view_shape, lot_view_unevaluated, v21) and src/tests/fixtures/report-page/props/ holds 5 page_ files (page_all_null, page_no_ad, page_not_evaluated, page_option_hidden, page_v21), 37 in all. The test pins the same count at report-page.logic.test.ts:769.
- Keys: a jq read of response_fixture.values in every one of the 37 files finds all 17 keys: the nine face keys (o1.above.footprint, depth, width, front, rear; o1.side.storeys, wall_storeys, height, walls), the seven row keys that T5 names (o1.row.storeys, wall_storeys, height, footprint, rear, depth, main_wall) and o1.row.front, the twin of o1.above.front that the test reads through TWIN.
- Values: 36 files carry the identical 17-tuple: footprint "872 sq ft · 81 m²", depth "45.8 ft (13.95 m)", width "19.1 ft (5.81 m)", front "14.3 ft (4.37 m)", rear "50.0 ft (15.25 m)", storeys 2, wall storeys 1, height "19.6 ft (5.98 m)", walls "11.4 ft (3.48 m)", with row twins "872 sq ft (81 m²)", "45.8 ft (13.95 m)", "50.0 ft (15.25 m)", "19.6 ft (5.98 m)", "11.4 ft (3.48 m)", "14.3 ft (4.37 m)". These equal the card's lot 173273 (A0175) figures. The one file left, page_all_null.mobile.json, carries 17 nulls, which T5 requires (the allNull branch).
- The twin equalities T5 checks (o1.above.depth with o1.row.depth, rear with rear, front with row.front, storeys, wall_storeys, height, walls with main_wall) hold in the 36 files by the identical values above.
- Binding side: report-page.json o1 has the 16 bound value parts the card names (jq: 9 face parts and 7 row parts on the pitched fields, front_rear_wall_width_m and front_setback_used_m; o1.row.front was already bound at the base, so its fixture gap is the 17th key). The base b47ab56b1 held 5 o1 parts on pitched fields, so the 16 are new bindings at C1.
- The UI assertion at report-page.ui.test.tsx reads the same fixtures through the o1 targets; the keys it needs are those above.

## Round-1 outcome

Both findings REJECTED, so no CONFIRMED or CONFLICT id enters TRIAGE.md. No fix commit follows from this grounder.

## Validation

- plan: backlog task-503 Implementation Plan PLAN-503-v4 sections 2 (C1 fixtures, hand-set 16 keys), 3 (T1 to T9, N1 to N4), 4 (C1 paths include the props scratch run, last), 5 (props run once and last), 6 (80,000 rule) and 8 (SW table), read through the task view output.
- findings: docs/reports/lanes/2026-12-06/mcreport503/out-code-review-p1.txt (two findings, VERDICT PASS on code correctness), FINDINGS.md, in-out-code-review-p1.txt size only (85,707 bytes).
- descriptors: scripts/surfaces/_schema/report-page.json (jq over o1 parts: 16 bound at HEAD, 5 at b47ab56b1), scripts/surfaces/_schema/report-v2.decl.json (diff b47ab56b1..HEAD is one line, inputs_sha256_16), mobile/src/generated/surfaces/mobile_tracked_lots.json:22 and mobile_parcel_detail.json:50 (the new Option 5 name).
- milestone: backlog/milestones/m-3 - increment-1 d-detached-house-+-shared-report-page-.md (Increment 1 objective "What the customer sees: Option 1 pitched roof and Option 2 flat roof"; the diff serves it by showing real Option 1 figures).
- exploit: none; the range changes no auth, money, personal-data, admin-write or SQL path (JSON declarations, goldens, tests, specs and records only).
- red-green: mobile/__tests__/trackedScreens.golden.test.ts diff at 879ad714b (old pin 'Garden Suite + Detached house' and 'Laneway Suite' replaced, so N2 was red at the parent by inspection); src/tests/admin-report-preview-live.logic.test.ts T7 (o1Sent counter) read; the lane's c1-red.out and c2-red.out are not in the committed lane folder, so their contents were not read.
