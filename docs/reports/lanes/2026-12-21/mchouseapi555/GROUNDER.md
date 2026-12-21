Grounder: Sonnet-Reviewer-555
Lane: mchouseapi555
Form: single
Reviewed: e2a2b87ed9e2dc2e3d5e86220243d5d24e8387f7
Diff-sha256: afe3629e3aa380ea96df4a41461911d6cb7eb7480e5a97f48c0464bf39ae810d
Findings: 3
Dropped after verifying: 2
Ruled: the one output of this review is this file; no operator ruling is cited or needed.

## Verdicts

review#1 CONFIRMED src/lib/parcels/house-details-entry.ts:96 "out.footprint_min_sqft >= out.footprint_max_sqft" [LOW because the admin bounds of the two footprint settings overlap at 1000 (minimum 1 to 1000, maximum 1000 to 100000 in the seed), so an in-bounds Control Panel edit of both to 1000 passes the editor and then makes every entry a 500 while the switch is on; the fold is to narrow the minimum bound to 999 or to say so in the setting text, or accept the fail-closed 500 as designed (task-556 owns the flip)]
review#2 CONFIRMED src/tests/parcels-house-details-route.infra.test.ts:330 "const twin = ['footprint_m2', 'storeys', 'basement']" [LOW because criterion 5 says a failure on any row leaves none is proven by the planted twin T17 and part (g), but T17 only counts INSERT statements in a mock, and part (g) plants a bad word by a direct statement and is written, not run; no test makes the one real statement fail on its second or third row; the fold is to add that arm to part (g) when the orchestrator runs the database tests, or record that the one-statement rule is the proof]
review#3 CONFIRMED docs/reports/2026-08-25-pilot1-assert-schema-assessment.md:510 "docs-only 24.23 s <= 25.3 s; registry-input 35.02 s <= 37.5 s" [NIT because the regenerated assessment pages carry a changed PRECOMMIT-BUDGET measurement dated 2026-12-11 that is not caused by this card (only the migration count 326 to 327 is), so the diff holds unrelated numbers on every assessment page; the fold is to pile it or note that the generator rewrote them]

## Dropped
src/app/api/parcels/house-details/route.ts:103 the response parse after the commit could throw and answer 500 with rows stored, but the view is built by the same code that the schema checks, so no input reaches it; not a defect I could show.
src/lib/parcels/house-details-entry.ts:78 the switch reads off unless exactly 1 inside bounds and the four limits fail closed only while on; checked against criterion 9 and it holds, so no finding.

## Validation
- plan: none (blindness kept; criteria read from the brief only)
- findings: src/lib/parcels/house-details-entry.ts:96, src/tests/parcels-house-details-route.infra.test.ts:330, docs/reports/2026-08-25-pilot1-assert-schema-assessment.md:510
- descriptors: scripts/surfaces/_schema/house-details-entry-contract.json read in the diff (route_request, entry_request, settings); pins 184, 41, 27, 154, 734, 99 read in the three surface test files of the diff
- milestone: none
- exploit: none found; extra keys, a bad parcel_id and the uid parameter are refused or ignored per src/app/api/parcels/house-details/types.ts:40 and the route tests
- red-green: docs/reports/red-evidence/MF-143/c1-red.txt and c1-green.txt read in the diff
