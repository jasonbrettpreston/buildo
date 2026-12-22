---
id: TASK-561
title: >-
  McAdopt card: the mock manifest built from the signed field table, with gate
  RS-14 (ADOPT.GEN-2; RR-1263, RR-1269, RR-1276)
status: LATER
assignee: []
created_date: '2026-12-22T14:58:00Z'
updated_date: '2026-12-22T22:11:00Z'
labels:
  - LANE-REPORT
  - McFrontend
  - McAdopt
milestone: m-3
dependencies:
  - TASK-560
priority: high
type: build
ordinal: 232210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Full title: McAdopt card: the mock manifest built from the signed field table, with gate RS-14 (ADOPT.GEN-2; RR-1263, RR-1269, RR-1276)

This card is ADOPT.GEN-2. The signed field table is the latest mock field table whose sha256 his sign-off ruling names; GEN-2 commits it as the manifest's source. The manifest is scripts/surfaces/_schema/report-mock-manifest.json, built by this card from the signed field table, keyed by standard element and key, not per option. RS-14: report-schema.mjs refuses a page-table binding whose field or page-text key has no row in the manifest, and refuses a manifest whose pinned field-table sha256 differs from the signed field table.

What it builds:
1. The new manifest, scripts/surfaces/_schema/report-mock-manifest.json. It pins the field table's sha256 and the version of the approved phone report mock it was made from. This is one of the two places a mock version is named; the other is the ENGINE-1 port record.
2. RS-14 in scripts/analysis/report-schema.mjs.
3. Tests for both, and the generated reference docs.
4. The ad rows. The field table marks 13 rows ruled (ad). They take manifest rows for ad positions 1 to 4, the positions ADOPT.GEN-1 (task-560) declares.

The renovation gap is gone. The latest field table reads 14 options, all measured, 0 rows not measured. The six renovation options are reached through the &hd=1 page switch.

Precondition, in this order: the operator's sign-off of the field table as an RR id; then a dated note on this card quoting it; then the manifest. The table to sign is the latest one at his sign-off. The next mock round re-runs the table and adds the ad positions and the saved concept. task-17 closes on the same signed table (RR-1269 item 4).

Not on this card: the standard element set and the ready and accepted lists (ADOPT.GEN-1, task-560); anything drawn; the engine (ADOPT.ENGINE-1, task-562). No mock label or sample value enters the manifest.

Standard: docs/specs/02-web-admin/mcadopt-standard.md

Design source: the approved phone report mock and its signed field table, both pinned by sha256 in the manifest.

Size: expected about 206,000 bytes of review diff, stop 230,000. R 55k, D 0, G 90k, F 44k. Sized at registration, RR-1238; RR-1270 item 1.

Order and dependencies: it depends on ADOPT.GEN-1 (task-560). The operator's sign-off is written here in prose and not as a dependency, because an RR id cannot be a dependency entry and would block forever. Card zero (task-558) is built and folded. ADOPT.LOADER (task-564) waits on this card.

Ids claimed in the ledger: MF-149, round-290. FE ids are claimed at plan time. No migration.

Known failure points: the sign-off may come after ADOPT.GEN-1 folds; this card does not start its manifest without it. The generated reference docs follow the generator run order (B2), with every file written named. Field keys in the manifest are schema data, not mock-only text; mock labels and sample values stay out. Named readers: report-schema.mjs and its outputs, src/tests/report-schema.logic.test.ts, and every test that reads report-page.json bindings, traced at A2. Shared failure points: readers in the plan-readers form, one path per line (scripts/analysis/plan-readers.mjs:286-295); triage quotes hold no asterisk, backtick or double quote; posting the plan review moves the plan hash, so the grounder re-issues after the post; a path under src/tests/surfaces needs a prereg file, a panel record and the McFrontend-Task trailer; the output review is one separate reviewer.

The plan carries the pre-plan checklist stages A to F in its own text (RR-1242).
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 M1: answered by the plan's trap 15 line and a result line for every part of the standard.
- [ ] #2 M2: not applicable; the manifest and RS-14 change nothing the report draws.
- [ ] #3 M3: the schema check is green with RS-14 added, and RS-13 runs strict for every accepted option.
- [ ] #4 M4: the manifest is the trace itself: every manifest row names its field-table row or page-text key.
- [ ] #5 M5: lines added and removed in the three named source trees are reported (expected none), with the generator named as reused.
- [ ] #6 M6: both seat answers are recorded as finding lines and ruled by the grounder.
- [ ] #7 M7: the manifest holds field keys and sha pins only; no mock label, sample value, page file or trial data is in the diff.
- [ ] #8 The operator's sign-off RR id is quoted in a dated note on this card before the manifest is written.
- [ ] #9 The manifest is keyed by standard element and key, not per option, and pins the field table's sha256 and the mock version.
- [ ] #10 RS-14 refuses a planted binding with no manifest row and a planted mismatched sha, proven red then green.
- [ ] #11 The ad rows ruled (ad) take manifest rows for ad positions 1 to 4.
- [ ] #12 The checklist stages A to F are in the plan (RR-1242).
<!-- AC:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dated note 2026-12-22 (plan grounder of task-560, MF-148): From task-560 (MF-148): the standard's rule 7 reads 'An option shows only when its switch-on card adds it to the accepted list'. task-560 built ready as the display switch and accepted as the gate of RS-13 and RS-15 (accepted empty hides every option, which RR-1262 does not ask). Proposed wording for the standard's owner: '7. An option shows only when it is in the ready list; its switch-on card proves it and adds it to accepted (RS-13, RS-15); the laneway option (o6) has no switch-on card and stays outside ready (RR-1262, RR-1270 item 4).' Also: the table-to-key map is in standard.$comment; RS-15 states are missing, stale, red, green, stub; o5, o6, o8 are stub until they have an app test page.

Dated note 2026-12-22 (RR-1303, operator, verbatim: "Mock Review (1) concepts title (swiped up) - 5 DESgin Concepts above (2) Bubble heart - 1 Beside the title (3) Bold figure - Figure as the main bubble figures.  Only possible improvements - the heart colour - on brand for the report (b) add more trial material and concepts for the engine - can we also add this later.  Let's sign off on the mock - if you can just include a note to change the heart colour than we are good.  No new mock"): the signed mock is phone report mock v34 (report-phone-v34.html sha256 156fcf3517666d6508df220551318c90dbbc7712daa0a19fbe8effa6f875d076) read with Concepts title 5, Bubble heart 1 and Bold figure 2. Orchestrator reading, reversible: this is his sign-off of that mock's field table, FIELD-TABLE-v34.md sha256 cf2a3c8cb1c3e196459d708123e68cd9451aadb5c3f514acd7925394d9befe3f (lane folder lanes-20261222/mock-phone-report-v34), the precondition of this card.

Dated note 2026-12-22 (from task-560, folded at aae87bd62; output review by Output-Reviewer-R7; ruled list docs/reports/red-evidence/MF-148 and the lane report docs/reports/lanes/2026-12-22/mcadoptgen/REPORT.md): review finding 4 carried here: the evidence file pattern is not read by gate RS-15, and the ad position naming (ad_oN_pK) is fixed only by a comment. The plan for this card says whether RS-14 or the manifest reads either.
<!-- SECTION:NOTES:END -->
