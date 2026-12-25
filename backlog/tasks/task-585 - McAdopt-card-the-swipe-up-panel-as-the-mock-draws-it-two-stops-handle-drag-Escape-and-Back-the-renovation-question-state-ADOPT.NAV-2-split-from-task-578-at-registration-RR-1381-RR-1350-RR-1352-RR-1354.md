---
id: TASK-585
title: >-
  McAdopt card: the swipe-up panel as the mock draws it: two stops, handle,
  drag, Escape and Back, the renovation question state (ADOPT.NAV-2; split from
  task-578 at registration, RR-1381; RR-1350, RR-1352, RR-1354)
status: LATER
assignee: []
created_date: '2026-12-24T16:42:00Z'
updated_date: '2026-12-25T01:09:00Z'
labels:
  - LANE-PHONE
  - McApp
  - McAdopt
milestone: m-3
dependencies:
  - TASK-578
priority: high
type: build
ordinal: 256210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Full title: McAdopt card: the swipe-up panel as the mock draws it: two stops, handle, drag, Escape and Back, the renovation question state (ADOPT.NAV-2; split from task-578 at registration, RR-1381; RR-1350, RR-1352, RR-1354)

This card is ADOPT.NAV-2, the second half of ADOPT.NAV (task-578), split at registration by orchestrator decision RR-1381 under RR-1238 because the pre-plan size of task-578 came to about 390,000 bytes against the 350,000 bound (RR-1270 item 1). It replaces part of a registered card (RR-0693).

Why: RR-1350 says the swipe-up page changes with the option as the mock; the app page is a plain scrolling view under the card with no panel.

What: the swipe-up panel with its two stops, rest and full; the handle; the drag rules; the panel step in the Escape and Back chain; the renovation question state where the panel cannot open; the comparison rows for the handle and the panel stop that task-578 leaves ruled open to this card.

Ruling: RR-1350: "Depending on the option selected the siwpe up page changes as per the mock". RR-1347: "the app should mirror the mock 100%". RR-1329: re-use existing components.

Not in scope: the chips, the rail and the one shown option (task-578); the per-option page contents (OPTPAGE); the viewer's move, the hint and the hold (576).

Standard: docs/specs/02-web-admin/mcadopt-standard.md

Design source: the approved phone report mock v34, pinned by sha at this card's plan; the mock's own code is the guide for the port, adapted to the phone and never pasted (RR-1354, RR-1278).

Size: expected about 100,000 bytes of review diff, high about 170,000 (task-565 grew 70 percent over its estimate), stop 175,000. Sized at registration, RR-1238; RR-1270 item 1.

Order: directly after task-578 and before 575 (it shares ReportBinding.tsx, ReportPageHost.tsx and the comparison tool with both; planned only after task-578 folds).

Ids claimed in the ledger: MF-170. A round id and FE ids are claimed at plan time.

Draft paths, which the planner confirms (no Files line is written at registration): mobile/src/components/surfaces/ReportPageHost.tsx, ReportBinding.tsx, SurfaceRenderer.tsx, mobile/src/hooks/useReportShell.ts, mobile/src/lib/reportSizing.ts, mobile/src/constants/reportPage.ts, mobile/__tests__ (behaviour, goldens, props goldens regenerated), scripts/analysis/report-compare.mjs, tests/e2e/report-compare.measure.ts, the phone screen content file (keys panel.handle.more and panel.handle.less), the spec notes.

Source: ~/Buildo-scratch/mcfrontend/card578/SCOPE-GROUNDER-N3.txt (sections A12 to A14, B panel, E7, E14, G) and the whole-mock inventories in ~/Buildo-scratch/lanes-20261223/storeys-lot-lane/ (RR-1357).

The plan carries the pre-plan checklist stages A to F in its own text (RR-1242) and the rules L1 to L6 of RR-1379.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 M1: answered by the plan's trap 15 line and a result line for every part of the standard.
- [ ] #2 M2: applies; the comparison evidence for the handle and the panel stop at every option is generated at the current page-table sha and green, each failed pair fixed or ruled narrowly with its measure, bound and closing card.
- [ ] #3 M3: the schema check is green at the first step and at close, and RS-13 runs strict for every option the panel touches.
- [ ] #4 M4: every word the panel shows traces to the signed field table or a page-text key; no literal in a binding.
- [ ] #5 M5: lines added and removed in the three named source trees are reported, with the code it replaces named as deleted and the existing components named as reused.
- [ ] #6 M6: both seat answers are recorded as finding lines and ruled by the grounder.
- [ ] #7 M7: the panel is rebuilt with existing components (the installed bottom sheet, RR-1329); no mock page file, mock-only text or trial data is in the diff.
- [ ] #8 M8: the plan lists every behaviour of this card's area that the mock performs (cite the mock function and lines, the mock setting or query key that drives it, and the test that fails if the app does not do it); a behaviour in the mock's area that no row and no test names fails the card (RR-1352, RR-1354).
- [ ] #9 The swipe-up panel has two stops, rest and full: a handle (22 px, role button, aria-expanded, key panel.handle.more); a drag locks to vertical after 6 px, clamps FULL minus 20 to rest plus 40, and on release a velocity above 0.3 px/ms decides, otherwise the nearer stop; 300 ms ease-out (1 ms under Reduce Motion); tap or Enter or Space on the handle toggles; Escape or Back returns it to rest after the cost note and the settings sheet have closed; content scrolls only at full and resets at rest; a drag at full moves the panel only when pulled down from the top (panelTo M:6911-6918, grab M:6906-6950, M:7041). Moved from task-578 #19.
- [ ] #10 At the renovation question the page is the form and the panel cannot be dragged or opened (M:6912, M:6921). Moved from task-578 #21 (the hidden rail stays on task-578).
- [ ] #11 Tests: the comparison pairs the handle and the panel stop at every option, lane 0 and 1, widths 360, 390, 768 and text 100 to 200; the map gains handle and the panel stop; the rows task-578 ruled open to this card read green. Moved from task-578 #22 (the chips and rail rows stay on task-578).
- [ ] #12 Choosing an option while the panel is full returns it to rest before the page changes (choose M:6951-6972).
- [ ] #13 The checklist stages A to F are in the plan (RR-1242).
- [ ] #14 The Renovate Existing rail rows, two rows of three, ADD ON: Back + up (option-r2), Back (option-r1, key back.text), Envelope (option-r3); INSIDE: Gut job (option-r4), Basement (option-r6), Underpinning (option-r5): each chip's aria-label is the full option title (a content ref); pressing the chip already on only recentres and opens nothing; no sideways scroll; at width 360 the rows step tighter (fitRows M:6813); tests and M8 rows for each (REN_GROUPS M:6763-6765, click M:7026). Moved from task-578 #13 and the renovation part of #16 (Design ruling F1, RR-1381); the rail data stays in task-578's page-table rail list.
- [ ] #15 An option change cross-fades the page 260 ms out and 300 ms in with a 120 ms delay (setPanel M:6884-6901), run by one animation owner that stops a pending fade on a page-key change; test: a rapid double press ends on the second option at opacity 1; instant under Reduce Motion. Moved from task-578 #20 (Design ruling F1).
- [ ] #16 The rail top follows the picture card's height with the mock's 0.3 s move (.v11-rail transition, M:1526), using RAIL_H, RAIL_H2, the 6 gap and railTopOf that task-578 puts in reportSizing.ts. Moved from task-578 #11 (Design ruling F1).
- [ ] #17 On an option change a screen reader hears the new option, the page heading takes focus, and focus is kept for the user who pressed the chip; a test pins each. Moved from task-578 (regression#13, Design ruling F1).
- [ ] #18 The page scroll goes back to the top at an option change (pbody.scrollTop = 0, M:6900); test: scroll one option's page, press another chip, the new page starts at the top. Owed from task-578 (Design ruling I1, RR-1018).
- [ ] #19 The press-path walk: from Renovate at lane 0 and 1, with house details entered, pressing the rows reaches option-r2 to option-r6 and every drawn renovation section on the renovation fixtures, so with task-578's walk every drawn option is reachable once the sheet and list go. Owed from task-578 (regression#4, the fold check of Plan-Grounder-W8, RR-1018).
- [ ] #20 Owed from task-578 (RR-1018; orchestrator routing, RR-1401): in the mock comparison the renovation pages draw no category chips because that page's fixture carries no chip counts, while a real stored lot always carries them. This card gives the renovation fixture the counts as the server sends them, so the chips are drawn and measured against the mock on those pages, and the open comparison rows task-578 recorded there are closed or ruled.
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 The rule the task rests on is quoted with file:line in the task, or the task is a card for the missing rule — "Quote the rule first" (.cursor/MCBYLAWS-QUEUE.md:107)
- [ ] #2 The tests were written first and proven red, then green — "Every lock is proven in BOTH directions" (docs/specs/00-architecture/08_agents.md:462)
- [ ] #3 The work is committed through the real hooks, none bypassed — "Red tests first, then the code, through the real hooks." (docs/specs/00-architecture/08_agents.md:490)
- [ ] #4 The named test is green before the task is called done — "Never declare a task done until" (CLAUDE.md:32)
- [ ] #5 Any operator ruling the task needed is recorded verbatim as a dated note or a decision-log row — "A ruling enters a row as a verbatim dated note." (docs/specs/00-architecture/137_mcqueue.md:109)
- [ ] #6 The task file and its queue row are updated in the same commit as the work — "The status line changes in the same commit as the work." (docs/specs/00-architecture/137_mcqueue.md:84)
- [ ] #7 DONE carries its evidence (commit sha, test, hook result) — "The work landed and the evidence exists" (docs/specs/00-architecture/137_mcqueue.md:63)
- [ ] #8 Nothing was added that the card or ruling did not name — "no change adds a tool, field or rule its card or ruling did not name" (docs/specs/01-pipeline/124a_step_standard_policy_appendix.md:988)
- [ ] #9 The principles the task serves are named — "Each task names the ones it serves." (.cursor/MCBYLAWS-QUEUE.md:104)
- [ ] #10 The close-out reply ends with one STATUS line and at most one question — "Every reply ends with one line" (docs/specs/00-architecture/08_agents.md:505)
<!-- DOD:END -->
