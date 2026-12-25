# REPORT — lane mcnav578 (task-578, MF-165, ADOPT.NAV), 2026-12-24/25

Status line (Spec 137 rule 3): mcnav578 lane · P0 to P8 built; station PASS on a256982f8; output review round 1: review#1 fixed (FIX-CHECK), review#2, #3, #4 ruled by decision-375 (RR-1409, operator, merged at e11c86448), review#5 wontfix · closing BUILT · not folded, not pushed.

## What the operator will see on the phone (once folded and pushed)
- Under the picture card are the three category chips, New Build, Renovate Existing and Rental Build, drawn as the mock's endless loop with faded edges.
  - The chip of the shown option is amber with a check and slides to the centre.
  - Pressing another chip opens that category's first option.
  - Pressing the chip already shown re-centres it (review#1).
  - Mock: report-phone-v34.html?report, tap the chips and scroll them by hand.
- Under the chips is the option rail:
  - New Build has Flat roof, Secondary suite and Garden suite (Laneway suite on a lane lot).
  - Rental Build has 6 Units and Flat roof.
  - A locked pair is dimmed with a lock, and a tap shows the white note for 2.6 s.
  - A form the stored scene does not hold is drawn Coming soon (RR-1382, RR-1388 item 3).
  - The rail centres the chosen chip.
- The swipe-up page shows the one option that is shown. The options sheet and the glance are gone, and the heart sits centred with the address in the bar.
- Compare on the phone against the mock:
  - the chip widths: the app's Inter font is about 1 px wider per chip than the mock's system font (open for the operator);
  - the bar heart at a narrow phone (360): about 9 px left (task-575);
  - Rental Build at large text: the card is 3 to 10 px shorter, so the chips and rail sit higher (task-575).

## Commits this sitting
- f824a13b6 P8a: comparison rows, probes, the harness option.
- 19558191c C1: spec notes.
- bdee532a3, ec2bbcf12 and 6f6c96a19 P8b to P8d: comparison fixes (rail chip defaults, strip and pill, re-place on text growth).
- e87977b4e P8e: narrow entries.
- 3e75c7da5 P8f: the M2 open-row entries.
- d63a3ef7f P8g: F centreMax 160.
- f51cdb92b: the M2 record.
- 672caffa0: schema-strict written again last.
- ef4fe5daa: station run 1 fix.
- 613390391: review input.
- d46937a8b: GROUNDER.md.
- a256982f8: the review#1 fix.
- d2067618d: TRIAGE and STATION.pass.
- Then this records commit.

## Station: 3 runs
- Run 1 on 672caffa0: FAIL in the suite.
  - railFit.ts had two `!` with no why comment (§2.3).
  - The report-failure web test was missing the reportSizing alias mock.
  - Fixed in ef4fe5daa (Station-Grounder-578-1).
- Run 2 on ef4fe5daa: PASS. Web: 1339 files, 31582 tests. Phone: 92 suites, 1850 tests.
- Run 3 on a256982f8 (the review#1 fix): PASS. Web: 31582 tests. Phone: 1852 tests. This is STATION.pass.
- The scanners all passed at the station: report-no-maths, option-literal-scan, report-mobile, report-units, report-rail.property and report-colours.

## Size (review diff)
| Point | Bytes | Bound |
|---|---|---|
| After P8f | 489,871 | over the RR-1401 stop 486,000 |
| Size-Grounder-P8f re-price | — | stop 520,000, close 510,000, before-close check 505,000 |
| Review input | 500,481 | |
| After the review#1 fix | 505,477 | under close 510,000, 477 over the before-close check |

## Output review round 1 (single form, Reviewer-N8)
5 findings:
- review#1 MEDIUM: fixed at a256982f8, with FIX-CHECK by Fix-Checker-R5.
- review#2 HIGH: M2 open rows.
- review#3 HIGH: the 360 heart.
- review#4 MEDIUM: RS-13 WARN.
- review#5 LOW: railFit has no app reader; wontfix.
- 2 dropped.

review#2, #3 and #4 take ruling:decision-375 (RR-1409, the operator's yes, 2026-12-25): the chip font accepted; the renovation chip rows open to task-585; the bar heart rows (360 text 100, 390 at large text, the 768 long state) and the o3 card offset with its rail bottom open to task-575; RS-13 WARN accepted on this card while no option is accepted. `check-lane-close --outcomes` reports no refusal.

## M5 and M7
- M5, from the review diff: in mobile/src, src/lib and src/components, 897 lines added and 204 removed. 326 of the added lines are the generated slice.
  - Deleted: the options sheet and its opener, and the glance tiles (the per-option drawing these replace).
  - Reused: the SurfaceRenderer node tree, the shared Button, ScrollView and the existing report tokens.
- M7: no mock page file, no mock-only text and no trial data in the diff. rail-fit.mock.json is a measured P4 fixture.

## Acceptance lines
Card lines are read as amended by the Plan-Grounder-W8 dated note. Lines marked "recorded" were met at P1 to P7 and not re-verified this sitting.

| Line | Status |
|---|---|
| #1 M1 | met (recorded) |
| #2 M2 | **NOT met**; see the open rows below |
| #3 M3 | schema green at the first step and at the close. RS-13 is WARN (12) because no option is accepted (Design ruling G1), so it is not strict for any option. Open (review#4) |
| #4 M4 | met (scanners green) |
| #5 M5 | met (above) |
| #6 M6 | met (recorded, plan round) |
| #7 M7 | met |
| #8 | met. The cat chips pair within 2 px at 390 text 100, except rent at 2.72 px (font) |
| #9 | met after review#1 |
| #10 | met (recorded). task-576 lands the show |
| #11 | met except the o3 card-offset rows (task-575) |
| #12 | met |
| #13 | moved to task-585 #14 |
| #14 | met |
| #15 | met |
| #16 | met (the renovation part is task-585) |
| #17 | met |
| #18 | met |
| #19 | task-585 |
| #20 | met for the one-option page. The panel and cross-fade parts are task-585 |
| #21 | the panel part is task-585 |
| #22 | met for cats and rail. The handle and panel stop are task-585 |
| #23 M8 | met (recorded) |
| #24 | met (recorded) |
| #25 | met |
| #26 | **NOT met** as written. The first-in-summary-order class is closed, but o3 still has open rows (chip font, card offset) |
| #27 | **NOT met** as written. 390 is green. 768 is ruled under F (RR-1373 item 4, an orchestrator decision). The 360 text-100 heart (8.8 px) is routed to task-575 |

## M2 open rows (m2-compare.txt; shell at d63a3ef7f: o1 77, o3 214, o9 1; expected o2/o4 77, other renovation options 1)
| Row | Count | Owner |
|---|---|---|
| Category chips, about 1 px wider (Inter against system-ui) | 325 | the operator |
| Renovation chips absent (unpaired) | per renovation option: cats 38, cats#* 114, rail 38, rail#option-r1..r6 228 | task-585 |
| The 360 text-100 heart (3 per page option) and the o3 text-130 rail bottom (8) | — | task-575 (routed) |
| o3 card offset at text 130 to 200, widths 390 and 768 | 112 | task-575 (card height); the routing is an orchestrator matter |
| Long-state heart at 768, text 100 | 4 | the operator (no rule) |
| Heart at 390 l, text 130 | 10 | the orchestrator to assign |

Lots, triples and subset show no open row in this card's groups. Lots is identical to task-565's close.
