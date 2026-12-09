---
id: TASK-537
title: >-
  McApp card: the renovation loading animation, picked by the entered storeys
  and the lot's corner flag, played by the running loader (RR-1035, RR-1039;
  approved mock v9)
status: LATER
assignee: []
created_date: '2026-12-09T21:05:00Z'
updated_date: '2026-12-09T21:07:00Z'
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
<!-- SECTION:NOTES:END -->
