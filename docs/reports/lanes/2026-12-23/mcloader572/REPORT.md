# REPORT — lane mcloader572 (task-572, MF-159, ADOPT.LOADER-2), 2026-12-23

Branch wf2/mcloader572 (base 76bfe948e). Last code commit c9fd518710fd33c8204baefb5f0c7759e616fef0 (the review fix).
Station: PASS c9fd51871 -> STATION.pass beside this file (push station pass file, home written as ~).
Output review round 1, single form, Output-Grounder-T7: 12 findings, 12 fixed at c9fd51871, signed in FIX-CHECK.md.

## What the operator will see (on the phone report, once it is on the board and pushed)
- The loader bubble sized by phone height (three classes), the address starter, then the working word changing on the mock's Trade plan.
- The opening: the intro over the stage fading out in three bands, the progress band (Lot, Laws, Options, Complete), no caption.
- The check list: 3, 2 or 0 rows by phone height, each one line, a long row cut.
- No tick, no Achieved, no Max Build label, no Mock 10 cover.
- At 35.3 s the closing: the report card grows over the stage with the brand line, the ready line, the headline, the three counts (a locked count above 0 dimmed with a lock and Locked; 0 dimmed, no chip), View report, and the dates line under it.
- A Skip pill in the top bar from the server's after_ms; Skip ends the story at once and goes to the closing once the page is in.
- Reduce Motion: the house at rest, the still list and View report; no Skip, no closing.

## Commits
- 04912c28e C0 prereg-MF-159-1, panel record, context
- 3bc7c0613 C1 tables, 25 content keys, slice, emit checkLoader
- da09fd0b9 C2 pure frame functions
- 27ba6fc0b C3a stage drawing; 2f4e1678a its red evidence trimmed (docs)
- 33ab8e643 C3b one landed state (tick, Achieved, Max Build label gone)
- fba736982 C4 cover deleted; house held at the closing mark
- c917784bb C5 the closing; story ends at 35.3 s
- c5d145c64 C6 Skip pill, hook skip/skipped, route linesFull
- b7c745fd7 station fix 1: SIZE.of record restored (engine parity), narrow factor in SIZE.kOf
- 463434b5c station fix 2: ellipsizeMode as a prop object (surface-conformance C-2b)
- d7ffb72dd records; 3b7898a8e review inputs (in-out-single.txt 329,737 bytes, 47 files); 3142d8649 GROUNDER.md
- c9fd51871 review fix (review#1 to review#12, 17 files; red then green in docs/reports/red-evidence/MF-159/fix-r1-*.txt)
- d768d710e STATION.pass and FIX-CHECK.md; dab86d631 TRIAGE.md; then the close commit (records and card)

## Size (check-lane-close --review-diff | wc -c)
C0 9,729; C1 52,896; C2 85,975; C3a 356,872 -> trim 142,415; C3b 168,011; C4 244,773; C5 289,961; C6 325,629; fix1 327,734; fix2 329,737; review fix 341,600.
Final 341,600 against the 345,000 stop (over the 315,000 report line from C6 on, recorded, went on).

## Station runs
1. c5d145c64 FAIL at mobile-tests: engineParity hashes SIZE.of's record; C3a had added a member. Fixed by b7c745fd7.
2. b7c745fd7 FAIL at the web suite: surface-conformance C-2b read ellipsizeMode="tail" as display text. Fixed by 463434b5c.
3. 463434b5c PASS (before the review inputs).
4. c9fd51871 PASS (the review fix; the last commit under a covered path).

## Tests and checks
- Phone wide run after the review fix: 10 suites 444/444; phone tsc clean; nomaths clean on BuildAnimation and ReportBinding.
- emit --check ok (9 surfaces, 61 goldens); surface registry check clean (184).
- report-schema.mjs --check exit 0 at the first step (m3-first.txt) and at close (m3-close.txt): RS-13 WARN (12), RS-14 PASS.
- check-lane-close.mjs --outcomes: checked 12 ids (single form); its only lines are quote-moved lines for review#2-5 and #8-12, whose quotes were each checked on their line at the Reviewed commit 3b7898a8e.

## M5
mobile/src +672 -308, src/lib 0, src/components 0 (git diff --numstat 76bfe948e..c9fd51871); mobile/app +7 -2, scripts/surfaces +46 -8.
Deleted: the cover tree, cover helpers and keys, most of the BUILD_STAGE cover block, the tick, Achieved forms, the Max Build label. Reused: COMPONENTS (View, Text, Button, Icon, SvgXml), the end area's classes, the page box class, the report tokens.

## Acceptance
#1 to #7 and #9 to #17 met (plan section 11; tests in the commits above). #8 open, owner task-545 (its lines 5 to 11 are answered not applicable at its close, citing this card). #18 not met as written: above text scale 1 the word stays on the size line, cut, by the ruled departure in plan section 14 item 3 (the reviewer ruled it settled); undo in the plan.

## Departures (E2, reversible, on the card)
- T14, T10-T13 and the T40 remount in reportChecked.behaviour, not reportPage.behaviour.
- listSizeOf kept; BA7, BA16, BA19, BA21, BA24, BA8, BA9 re-pins outside plan section 7.
- The route does not add onOpen to the story object (the host already has it).
- The card's Files line widened (dated note) for the entitlement call-site cite moved to :362 (review#4).

## Hand-overs
- task-537: passes the unlocked kind (CLOSE_KINDS unlocked is built) and owns the renovation headline and button words.
- task-545: answers its acceptance lines 5 to 11 not applicable, citing task-572.
- Board merge, fold, push: the orchestrator's steps.
- The operator's phone walk (plan section 13).

## UNVERIFIED on a device
- The intro fade drawn as three layered fills.
- The Skip pill (32 pt pill inside a 44 pt target) against the mock.
- The closing chip (Lock + Locked) sizes.
- adjustsFontSizeToFit of the working word, the closing grow at three heights, 200 % text.
