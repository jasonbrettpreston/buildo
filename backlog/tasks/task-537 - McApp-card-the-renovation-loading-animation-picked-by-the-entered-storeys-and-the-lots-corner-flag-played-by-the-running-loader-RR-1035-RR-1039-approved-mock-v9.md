---
id: TASK-537
title: >-
  McApp card: the renovation loading animation, picked by the entered storeys
  and the lot's corner flag, played by the running loader (RR-1035, RR-1039;
  approved mock v9)
status: LATER
assignee: []
created_date: '2026-12-09T21:05:00Z'
updated_date: '2026-12-21T15:05:00Z'
labels:
  - McApp
  - LANE-PHONE
dependencies:
  - TASK-138
  - TASK-510
priority: medium
ordinal: 208210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
What the operator sees: when a user who entered the existing house details presses enter, the loading screen plays the renovation animation that matches the house: the 1, 2 or 3 storey version, on an interior or a corner lot (six versions), as the approved mock plays them.

Approved design (RR-1039, operator, verbatim: "The animation is approved."): mock v9, ~/Buildo-scratch/lanes-20261208/mock-animation-reno-v2/loading-animation-reno-mock-v9.html (sha256 b56c186c46eb...), with its REPORT-v9.md. The planner places the approved mock in the repo as the design source.

Selection (RR-1039): entered storeys 0.5 and 1 pick the 1 storey version; 1.5 and 2 pick 2; 2.5 and 3 pick 3; 4 or more picks 3 for now. Storeys come from the owner input (migrations/342_parcel_owner_inputs.sql:39,41). Corner or interior comes from the lot record (parcels.is_corner_lot), not the user. The choice is made as soon as enter is pressed.

Build rule (RR-1039, operator, verbatim: "We should have standardized approach to the loading do not re-create - we have the report loading already written and running - reference this for the build"): reuse the running loader (mobile/src/components/surfaces/BuildAnimation.tsx, mobile/src/lib/buildFrame.ts, tasks 492, 499, 510); no second loader, no new component without a named reason and a ruling.

Rulings: RR-0948 (renovation loader for users who enter house details), RR-1030, RR-1032, RR-1035, RR-1039 in ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md. Depends on the entry sheet (task-138) for the storeys input. Not planned yet; not before the push (RR-1033).
<!-- SECTION:DESCRIPTION:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dated note 2026-12-09 (orchestrator; RR-1040, operator, verbatim: "if no corner lot designation or unknow - run the interior lot", ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md): when the lot record has no corner designation or it is unknown, the loader runs the interior lot version.

Dated note 2026-12-09 (orchestrator; RR-1048, operator, verbatim: "When the Option 7 user inputs are calculated we need also to select the main image and side images for the main option 7 and the others and draw the top views during the animation", ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5592; RR-1018; RR-0544; the Reading at :5594 names this card; grounder Sonnet-Rule-PR485D): the top views drawn during the renovation animation, once the Option 7 user inputs are calculated, are this card's, in the running loader. The choice of the main and side pictures of Option 7 and r1 to r5 is not this card's: task-138 binds the storeys, task-485 serves the main pictures and task-525 the side pictures. Whether approved mock v9 already draws top views is not checked here; this card's planner reads the mock and asks the operator what he wants drawn if it does not (the build rule of RR-1039: no new component without a named reason and a ruling).

Dated note 2026-12-20 (orchestrator; RR-1018; PLAN-555-v3 section 9.2): task-555 stores the storeys a user enters in half steps from 0.5 to the setting house_details_storeys_max (seeded 4, the mock's maximum), as parcel_owner_inputs key storeys. This card's loader has 1, 2 and 3 storey versions; which version plays for 0.5, 1.5, 2.5, 3.5 and 4 is this card's to decide. The point task-138 left here (what the loader's Option 7 cell is called, shows and does for a user with no house details) is not answered by task-555: with no entry no renovation row is stored, as before.

Dated note 2026-12-21 (orchestrator; RR-1018; corrects the note of 2026-12-20 on this card; plan review round 1 of task-555, ruling Sonnet-Grounder-555, regression#6; PLAN-555-v4 section 9.2): the earlier note said which version plays for 0.5, 1.5, 2.5, 3.5 and 4 is this card's to decide. This card's body already rules it (RR-1039): entered storeys 0.5 and 1 pick the 1 storey version; 1.5 and 2 pick 2; 2.5 and 3 pick 3; 4 or more picks 3 for now. task-555 accepts exact half steps up to the setting house_details_storeys_max (seeded 4), so only 3.5 is open here.
<!-- SECTION:NOTES:END -->
