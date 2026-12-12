---
id: TASK-549
title: >-
  McApp card: the Tracked Lots page spacing, title tracking and top bar shadow
  match the approved mock tracked-lots.html (light path, RR-1090, RR-1101)
status: BUILT
assignee:
  - '@lane-mcphone549'
created_date: '2026-12-12T18:12:00Z'
updated_date: '2026-12-12T19:02:00Z'
labels:
  - LANE-PHONE
  - McApp
  - McFrontend
milestone: m-3
dependencies: []
references:
  - compliance:mobile-90 docs/specs/03-mobile/90_mobile_engineering_protocol.md
  - compliance:mobile-98 docs/specs/03-mobile/98_mobile_testing_protocol.md
  - compliance:mobile-99 docs/specs/03-mobile/99_mobile_state_architecture.md
  - compliance:surface-136 docs/specs/02-web-admin/136_mcfrontend_handbook.md
  - compliance:eng-all docs/specs/00_engineering_standards.md
  - compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
  - compliance:inc-1 backlog/docs/increments/doc-4 - Increment-1-requirements.md
  - >-
    compliance:ms-1 backlog/milestones/m-3 -
    increment-1·d-detached-house-+-shared-report-page-.md
  - docs/reports/lanes/2026-12-12/mcphone549/REPORT.md
  - docs/reports/lanes/2026-12-12/mcphone549/GROUNDER.md
  - docs/reports/lanes/2026-12-12/mcphone549/TRIAGE.md
priority: high
type: build
project: McIncrement
ordinal: 220210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Why: On 11 Dec 2026 the operator walked the phone and found the Tracked Lots page badly formatted. He then ruled that the Tracked Lots mock is approved and that the built page must match it. The page draws every gap and padding at 7/8 of the mock, because NativeWind's rem is 14 on the phone (PLAN-545-v1.md:175), and it lacks the mock's title tracking and top bar shadow.

What the operator will see change on the Tracked Lots page: the title row, the gaps between the white lot boxes, the box padding and corners, and the Manage button sit at the mock's exact spacing, a little looser than today. The page title letters are very slightly tighter. The top bar has the soft shadow under it. Nothing is added, removed or reworded.

Path: light

Rulings (operator, verbatim, with ids):
RR-1090 (2026-12-11, MORNING-DECISIONS.md:5915-5917; the full message is in ~/Buildo-scratch/lanes-20261211/walk/WALK-FINDINGS-20261211.md, line 10): "(2) The information within the tracked lot page - Option 1 - Detached House - these extend onto two line which looks strange. MaxBuild just has a space and then Not Yet Evlauted Latest nearby CoA approval - no space beneath it." and "Also Tracked Lots page - the Title TRACKED LOTS is huge black letters and manage is big font as well.  Formatting is an issue" and, closing: "Once approved then ensure the changes adhere to approved macks for each."
RR-1101 (2026-12-11, MORNING-DECISIONS.md:5982-5985): "(4) The Track lots - the APPROVED mock differs from the phone" and "Let's create a card with all these fixes seperate from the REPORT issues - need to finalize the Phone MOCK". Ruled: he states the Splash, Lookup, Tracked lots and Account mocks are approved.
RR-1104 (2026-12-11, MORNING-DECISIONS.md:5997): "1. changed text size to normal". The phone is now at normal text size, so the title and Manage size are judged from his next look.
Scope note: the sizes of the title (22/28), Manage (15/20) and the box text already equal the mock (PLAN-545-v1.md:175). Only spacing, title tracking and the shadow change.

Approved mock: Small Pages v9, frame 14, file ~/Buildo-scratch/mcfrontend/small-pages-v9/tracked-lots.html (index.html:76, "Updated 8 December 2026", row option C). It is outside the repo. Its values are copied below, so the lane does not need to open it.

Values to set in TRACKED_LOTS_LAYOUT (mobile/src/constants/parcelSearch.ts:83-150). Every rem step becomes the mock's px value. Sources: PLAN-545-v1.md section 1.5 (:174-196) and Part B (:209-215); mock lines in tracked-lots.html.
- top: px-4 becomes 16 px, gap-2 becomes 8 px, and shadow-report-small is added (mock .top :114, box-shadow var(--sh-1); the token exists at mobile/tailwind.config.js:72; no new token).
- title: tracking -0.22 px added, tracking-[-0.22px] (mock h1 :97, letter-spacing -.01em at 22 px).
- manage: -mr-3 px-3 become -12 px right margin and 12 px side padding (mock :118 and :162).
- column: gap-6 px-4 pt-6 become 24 px gap, 16 px sides, 24 px top (mock .screen :87).
- meta: tracking-wider becomes 0.72 px (mock .sec-h :107, .06em at 12 px).
- boxList: gap-3 pt-3 become 12 px and 12 px (mock :42).
- box: radius 12 px (not rounded-xl), gap 12 px, padding 16 top, 16 bottom, 16 left, 12 right (mock :42).
- boxText: gap 12 px (mock :44).
- boxNearby: mt-2 gap-1 become 8 px above and 4 px gap (mock :61-62).
- boxPillAfter: mt-1 becomes 4 px (mock :62 and :218).
- pill: pl-2 becomes 8 px (mock :218).
- Manage-mode keys row, rowStatic, rowText and nearby are also rem steps; convert each to the same px value as its step (12, 12, 4, 8). PLAN-545-v1.md:188 says "converted the same way" but gives no mock line for them (UNKNOWN which mock line).
- Keys that are already px or are not drawn by this plan stay as they are. Where the mock gives no value for a key, the key is left as it is and the lane reports it; the lane may read the mock file. TrackedBinding.tsx is NOT changed (PLAN-545-v1.md:214). No content, contract or binding change.

Not on this card: the Lookup pill (row P2). The operator has ruled the pill is made smaller, but no size has been shown to him on a mock and no RR approves one (task-545 note RR-1104 (d); grounder handback: "P2 held off the card until the operator approves a size on the mock"). The loading screen (rows P6 to P12), the Account page and the report page are also not here. Nothing in this card may touch mobile/src/constants/reportPage.ts, the search page files or any web file.

Generated output, by its writers, in this order: node_modules/.bin/tsx --tsconfig mobile/tsconfig.json scripts/surfaces/tracked-golden-capture.ts --write, then node scripts/surfaces/emit-mobile-surfaces.mjs --write, then both with --check (PLAN-545-v1.md:215). The class pins in trackedScreens.golden.test.ts (:119, :153-167) are edited by hand first (tests red, then green).

Files: backlog/tasks/task-549 - McApp-card-the-Tracked-Lots-page-spacing-title-tracking-and-top-bar-shadow-match-the-approved-mock-tracked-lots.html-light-path-RR-1090-RR-1101.md, .cursor/MCFRONTEND-QUEUE.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-136-1.json, docs/reports/panels/MF-136.json, docs/reports/red-evidence/MF-136/, mobile/src/constants/parcelSearch.ts, mobile/__tests__/trackedScreens.golden.test.ts, mobile/__tests__/fixtures/surfaces/mobile_tracked_lots.goldens.json, src/tests/fixtures/surfaces/mobile_tracked_lots/edge_rows.mobile.json, src/tests/fixtures/surfaces/mobile_tracked_lots/empty.mobile.json, src/tests/fixtures/surfaces/mobile_tracked_lots/error.mobile.json, src/tests/fixtures/surfaces/mobile_tracked_lots/loading.mobile.json, src/tests/fixtures/surfaces/mobile_tracked_lots/lots.mobile.json, src/tests/fixtures/surfaces/mobile_tracked_lots/manage.mobile.json, src/tests/fixtures/surfaces/mobile_tracked_lots/offline.mobile.json, src/tests/fixtures/surfaces/mobile_tracked_lots/remove_failed.mobile.json

Text: read-only drafter Sonnet-Drafter-Light2, from the grounder's ruling on the sort (GROUNDER-SORT-547-handback.txt, card 2) and PLAN-545-v1.md. Nothing here is an operator ruling except the quoted lines. This is the first card on the light path (task-547); it is timed (RR-1128).
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 In TRACKED_LOTS_LAYOUT each key listed in the Description carries the px value given; the title carries tracking -0.22 px and the top bar carries the small report shadow. The Tracked Lots golden test pins the new class strings and is red on the old code, then green.
- [x] #2 The eight Tracked Lots fixtures and the phone goldens file were rewritten by their writers, and both writers pass with their check flag. No fixture or golden was edited by hand.
- [x] #3 The Tracked Lots binding, the contract, the content file and every file off the Files line are unchanged.
- [x] #4 The station suite passed on the last work commit; the single-form review file is committed; every hook ran as for any card, including the McFrontend gate (queue row, pre-registration, panel record whose plan text reads Path: light, no plan review (Spec 137 7.1)).
- [ ] #5 The operator has looked at the Tracked Lots page on his phone at normal text size and says it matches the approved mock, or names what still differs. A defect he reports pauses the light path until he rules.
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [x] #1 The rule the task rests on is quoted with file:line in the task, or the task is a card for the missing rule — "Quote the rule first" (.cursor/MCBYLAWS-QUEUE.md:107)
- [x] #2 The tests were written first and proven red, then green — "Every lock is proven in BOTH directions" (docs/specs/00-architecture/08_agents.md:462)
- [x] #3 The work is committed through the real hooks, none bypassed — "Red tests first, then the code, through the real hooks." (docs/specs/00-architecture/08_agents.md:490)
- [x] #4 The named test is green before the task is called done — "Never declare a task done until" (CLAUDE.md:32)
- [x] #5 Any operator ruling the task needed is recorded verbatim as a dated note or a decision-log row — "A ruling enters a row as a verbatim dated note." (docs/specs/00-architecture/137_mcqueue.md:109)
- [ ] #6 The task file and its queue row are updated in the same commit as the work — "The status line changes in the same commit as the work." (docs/specs/00-architecture/137_mcqueue.md:84)
- [ ] #7 DONE carries its evidence (commit sha, test, hook result) — "The work landed and the evidence exists" (docs/specs/00-architecture/137_mcqueue.md:63)
- [x] #8 Nothing was added that the card or ruling did not name — "no change adds a tool, field or rule its card or ruling did not name" (docs/specs/01-pipeline/124a_step_standard_policy_appendix.md:988)
- [ ] #9 The principles the task serves are named — "Each task names the ones it serves." (.cursor/MCBYLAWS-QUEUE.md:104)
- [x] #10 The close-out reply ends with one STATUS line and at most one question — "Every reply ends with one line" (docs/specs/00-architecture/08_agents.md:505)
<!-- DOD:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
2026-12-12 taken on the board at lane launch (lane mcphone549, worktree /Users/brettpreston_macmini/Buildo-wt-mcphone549, branch wf2/mcphone549), RR-0240

Dated note 2026-12-12 session 1 (lane mcphone549; light path, Spec 137 7.1): operator rulings recorded verbatim. RR-1090 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5915-5917): "Once approved then ensure the changes adhere to approved macks for each." RR-1101 (MORNING-DECISIONS.md:5982-5985): "(4) The Track lots - the APPROVED mock differs from the phone". RR-1104 (MORNING-DECISIONS.md:5997): "1. changed text size to normal". Records commit: prereg-MF-136-1.json (round 275, claimed in ~/Buildo-scratch/ids/round-275) and docs/reports/panels/MF-136.json (plan field: Path: light, no plan review (Spec 137 7.1)), written once by the lane tool from prereg-MF-135-1.json (round 274, the newest prereg on this tip), alone with the card before any surface path moves. rules[] holds FE-31, RULED at this commit. The mock values of the Description were checked against tracked-lots.html lines 42-62, 87, 97, 107, 114, 118, 162, 218 and agree.

Dated note 2026-12-12 session 1 (lane mcphone549), work commit: the class pins of mobile/__tests__/trackedScreens.golden.test.ts edited by hand first (the box, list, text column, nearby group and pill pins re-pinned; two new pins for the top bar, title, Manage, column and meta line, and for the Manage rows), red on the HEAD layout (3 failed, 14 passed), then TRACKED_LOTS_LAYOUT set to the Description values (top, title, manage, column, meta, boxList, box, boxText, boxNearby, boxPillAfter, pill, row, rowStatic, rowText, nearby), green (17 passed); the eight fixtures and the phone goldens rewritten by tracked-golden-capture.ts --write then emit-mobile-surfaces.mjs --write, both --check exit 0. Evidence docs/reports/red-evidence/MF-136/red-green.txt. Keys left as they are (not in the Description list; rem steps the change does not draw): remove (gap-1 px-3), notice (gap-3 rounded-xl py-1 pl-4 pr-1), emptyHead (gap-2), primary (rounded-xl) and the keys after primaryText. The key row is converted as the Description says, but TrackedBinding.tsx reads no L.row (it draws rowStatic and box), so no pin reaches it.

Station suite on a20445bed: STATION PASS (~/Buildo-scratch/push-station/pass/a20445bed2223499b5b58b25e8ced0ddfab823a4.pass), the second run; the first run on the same commit failed with every test passed (30884) and two web runner worker RPC timeouts (Timeout calling "onTaskUpdate", ~/Buildo-scratch/push-station/fail/a20445bed2223499b5b58b25e8ced0ddfab823a4.fail), rerun with nothing changed. Review inputs committed: in-out-single.txt (22,753 characters) and TASK; the lane stops for the separate reviewer.

Output review round 1 (single form): GROUNDER.md (Sonnet-Reviewer-549-Out, Reviewed a5e89cf5a) saved unedited by save-report (dry run first, then the save; 2675 bytes, byte-identical): 2 CONFIRMED (review#1 LOW, review#2 NIT), 0 dropped, 0 CONFLICT. Committed before any outcome.

Round 1 outcomes (TRIAGE.md, check-lane-close --outcomes: checked 2 ids): review#1 and review#2 piled, no code change. review#1 is a visible side effect the card did not name, for the operator's look: the Manage key also styles the Dismiss button in the notice, so Dismiss is now 3 px wider (12 px sides, -12 px right instead of 10.5 px). STATION.pass of a20445bed copied into the lane dir (no covered path changed after it).
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
task-549 (MF-136), lane mcphone549, light path. Records commit 89c51428d: prereg-MF-136-1.json (round 275) and the panel record MF-136.json (Path: light, no plan review). Work commit a20445bed: the Tracked Lots page spacing set to the approved mock tracked-lots.html in px (top bar 16 px sides and 8 px gap, Manage -12 px right and 12 px sides, column 24/16/24, boxes radius 12, gap 12, padding 16 16 16 12, list and text gaps 12, nearby 8 px above and 4 px gap, pill margin 4 and left padding 8, Manage rows 12/12/4/8), the title tracking -0.22 px, the meta tracking 0.72 px and the top bar small report shadow; class pins red (3 failed) then green (17 passed); the eight fixtures and the phone goldens rewritten by their writers, both --check passing. Hooks passed on every commit; STATION PASS on a20445bed. Visible side effect the card did not name, for the operator's look (review#1): the Manage key also styles the Dismiss button in the notice, so Dismiss is now 3 px wider. AC#5 stays open: the operator looks at the page on his phone at normal text size. DoD#6 open: the queue row MF-136 is the orchestrator's (RR-0690 decision 4); DoD#7 and DoD#9 open as in the precedent.

Review round 1: 0 fixed, 0 task, 0 ruling, 0 wontfix, 2 pile; grounder docs/reports/lanes/2026-12-12/mcphone549/GROUNDER.md; triage docs/reports/lanes/2026-12-12/mcphone549/TRIAGE.md
<!-- SECTION:FINAL_SUMMARY:END -->
