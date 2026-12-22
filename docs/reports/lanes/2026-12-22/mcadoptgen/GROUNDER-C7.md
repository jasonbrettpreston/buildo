# GROUNDER C7 · task-560 (MF-148) · the ruled comparison groups

Seat: grounder (Spec 08 section 11), a read-only Sonnet seat, given the run 1 tables, the candidate counts, the compare tool and the cards task-559 to task-568. It ran its own counts. It wrote no file. The lane wrote this record from its report.

## Counts
All 96 candidate entries (option, group, failed rows with that group) match the run 1 tables exactly. The tables also hold 88 failed rows of kind hit with group null. o5, o6 and o8 are stubs with no rows.

## Rulings
| Group | Card | Why |
|---|---|---|
| ad | task-566 | The ad box is drawn (position 1 on) and fails on box geometry only (o1: app 358x78, mock 330x58). task-566 item 3 owns the ad case and positions 1 to 4. |
| above_side, bylaw_specs, size, cost, title, variances | task-566 | Option parts. task-566 draws the standard elements this card declares. |
| lot_size, lot_details | task-566 | Standard elements declared here, but page sections. The owner follows task-566's standard-element sentence. This is the weaker reading, and the grounder asks task-566 to name them. |
| concepts | task-567 | The 3D concepts picture box. task-567 redraws the window. |
| bubble | task-567 | The name bubble (task-567 item 6). The app has none today. |

## Verdicts
1. Ad: the plan says "the app draws no box". In this run it does draw the box, and the pair fails on edges only. o9 has no failed ad row: report-ad_o9 is unpaired because its test id is absent. So there are 9 ad entries, not 10. The plan (section 3.7) and task-566 both list o9 wrongly.
2. Hit rows (88: cost-open and how controls, plus size-open on o9 to o13, under 48 px) have group null. No --ruled entry can match them. Owner: task-566 (pill and how heights).
3. lot_size and lot_details are page-level groups, drawn outside the option component. No card names them, so they go to task-566 by its standard-element sentence.

## Lane actions
- ruled-560.json holds 90 entries, the 96 minus the six bubble entries. The --ruled check refuses "bubble" because the plan's rule (section 3.7: "group names (known to ELEMENT_MAP)") admits only element-map groups. bubble is a mock group that pairs by text. Its 36 rows stay open and remain owned by task-567.
- After run 2 (-r2 tables), 124 rows are open (88 hit and 36 bubble). M2 is reported as current, not green, under this ruling (plan E2).
