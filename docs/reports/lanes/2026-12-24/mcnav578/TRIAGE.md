# TRIAGE — task-578 (MF-165) output review round 1, GROUNDER.md (Reviewer-N8, 5 findings)
Outcomes per the grounder ruling Outcome-Grounder-R1 (2026-12-25; a grounder ruling for the orchestrator to log, not an operator ruling). One outcome line per finding that has one; the fix commit and a path it touches.

review#1 fixed:a256982f8 mobile/src/components/surfaces/ReportPageHost.tsx
review#2 ruling:decision-375 (RR-1409, operator, 2026-12-25: the category chips keep the app font, the about 1 px per chip difference accepted; the renovation chip rows open to task-585; the bar heart rows and the o3 card offset with its rail bottom open to task-575)
review#3 ruling:decision-375 (RR-1409: the bar heart rows at 360 text 100, 390 at large text and the long state at 768 ruled open, owner task-575)
review#4 ruling:decision-375 (RR-1409: RS-13 reading WARN accepted on this card while no option is accepted)
review#5 wontfix:"railFitOf and RAIL_FIT are a pinned capture of the mock's rail fit (E7, RR-1381 item 3); they have no app reader until a rail row consumes them"

Notes (not outcome lines):
- (2026-12-25) Settled by decision-375 (RR-1409), merged at e11c86448. Before that: review#2 HIGH, review#3 HIGH and review#4 MEDIUM had no outcome line yet. In the single form a non-LOW finding takes only fixed or ruling, and a ruling needs a decision record under backlog/decisions (check-lane-close.mjs:295, :354-361). No record exists for RR-1401, RR-1373, RR-1379, RR-1018 or Design ruling G1. The lane writes no ruling on the routed rows (RR-1401; RR-1379 L5) and does not edit task-575 or task-585. Decisions needed, from Outcome-Grounder-R1:
  - (a) review#2: an operator decision on the category chip font drift (325 rows, Inter against system-ui, accept or change), and a recorded decision ruling the renovation chip rows (task-585) and the o3 card-offset rows (task-575) open to those cards;
  - (b) review#3: a recorded decision ruling the 360 text-100 bar heart row open to task-575, or lifting that routing so this card fixes the centring;
  - (c) review#4: a recorded decision that RS-13 strict has nothing to fail while no option is accepted (Design ruling G1, docs/reports/reviews/task-578/GROUNDER-PLAN.md:161).
- On review#5: the pile form the grounder offered names task-585 as the reader, and task-585's card does not say so. The lane may not edit task-585, so it uses the wontfix form the grounder gave for that case.
