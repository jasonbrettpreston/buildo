# REPORT mchousepage556 (task-556, MF-144), 2026-12-21

Status line (Spec 137 rule 3): mchousepage556 lane · task-556 McReport card: the house-details page on the phone report · CLOSED at BUILT. Nothing uncommitted except the untracked mobile/node_modules link.

## Commits on wf2/mchousepage556
- 8402d8adf C0 records: prereg-MF-144-1 (round 284), panel record, card.
- 4564c111d C1: the red tests (phone reds; c1-red.txt).
- 896a4b7b7 C2, the work commit: the switch split (MAXBLD_REPORT_DATA_LIVE), the two page flags and the house value, the wild-mistake refusal FOOTPRINT_EXCEEDS_LOT with migration 348, the house_details section and form on the phone, F02 web and mobile (amendment A1; mobile FORM binding per Spec 126 section 11b.5), Spec 135 FE-74 with its lock, dated notes in Specs 126, 99, 100 and 90, every generated copy; red evidence c2-red.txt.
- 28a261736 C2b: 29 step reports refreshed after migration 348 (row 1 327 -> 328).
- 15c5a3324 follow-up: the house-details hook mock in three phone tests (station failure on 28a261736; two Files paths by orchestrator decision).
- d6d079466 second follow-up: the report schema gap sentence re-pinned 165/143/214 -> 164/142/213 (station failure on 15c5a3324; one Files path by orchestrator decision). STATION PASS.
- ed22983b0 review inputs: in-out-single.txt (562,080 bytes, 125 files, under the 700,000 stop) and TASK.
- be576ee38 GROUNDER.md (Sonnet-Reviewer-556, saved by save-report, byte-identical): 3 LOW and 1 NIT confirmed, 3 dropped.
- 046650d81 fix: review#3 (a 200 locks the form) and review#1 (the hook header), two phone test re-pins.
- adabb86c4 fix: the review#1 header kept to the reviewed line count (the piled review#2 quote stands on its line). STATION PASS.
- 35eb1d246 round 1 records: STATION.pass of adabb86c4, FIX-CHECK.md (signed by Sonnet-Reviewer-556), TRIAGE.md.

## Route rulings and stops
1. Sonnet-Route-556-C2: the F02 mobile platform by amendment A1; rate_limited by the 3.7 (c) fallback.
2. Sonnet-Route-556-C2b: mobile FORM, first consumer (bindings.json render half lists FORM; mapping.mobile.FORM a subset of REPORT).
3. Two station failures, each fixed test-only with Files paths by orchestrator decision.

## Measured
Migration 348 sha256 71fc33b44390; MF144-348 rehearsal PASS on the test stack; 348 applied on dev by the operator's typed GO (2026-12-21 17:38). Migration 337 applied on dev by the operator's typed GO (2026-12-21 18:18; job-337-dev.log in the lane folder, sha256 047782b1e9185fa7). STATION PASS on d6d079466, 046650d81 and adabb86c4. Current checks before the close: 7 of 7 exit 0.

## Owed
- review#2 (entry off reads as the generic error line): piled for the C3 card.
- review#4 (the server message of FOOTPRINT_EXCEEDS_LOT): piled; plan section 3.4, page line pending the operator (Q3).
- D4a (the layout check at 360, 375 and the tablet on the page_house_details_open golden): not verified by the lane.
- AC#16 (the owed rows of plan section 9 on existing cards): the orchestrator's, not verified by the lane.
- AC#15 and AC#24: C3, the later planned stop.

STATUS: ready
