# REPORT — lane mcloader572 (task-572, MF-159), 2026-12-23

HEAD 463434b5c on wf2/mcloader572 (base 76bfe948e).
Station: STATION PASS 463434b5c -> ~/Buildo-scratch/push-station/pass/463434b5c2472dbcc5f50ded5cec0b89d6894fcd.pass
Review inputs (committed with this report): docs/reports/lanes/2026-12-23/mcloader572/in-out-single.txt (329,737 bytes), TASK (task-572).

## Commits
- 04912c28e C0 prereg-MF-159-1, panel record, context
- 3bc7c0613 C1 tables, 25 content keys, slice, emit checkLoader
- da09fd0b9 C2 pure frame functions (words, bubble sizes, list rows, starter, intro, band, closing frame)
- 27ba6fc0b C3a stage drawing (bubble by phone size, starter, working word, intro, band, list window)
- 2f4e1678a C3a red evidence trimmed (docs)
- 33ab8e643 C3b one landed state (tick, Achieved, Max Build label gone)
- fba736982 C4 cover deleted; house held at the closing mark; Reduce Motion house at rest
- c917784bb C5 the closing (card over the stage, three counts, locked kind, View report, dates); story ends at 35.3 s
- c5d145c64 C6 Skip pill, hook skip/skipped, reportClock, route linesFull
- b7c745fd7 station fix 1: SIZE.of record restored (engine parity), narrow factor via SIZE.kOf
- 463434b5c station fix 2: ellipsizeMode as a prop object (surface-conformance C-2b)

## Size (check-lane-close --review-diff | wc -c)
C0 9,729; C1 52,896; C2 85,975; C3a 356,872 (evidence) -> trim 142,415; C3b 168,011; C4 244,773; C5 289,961; C6 325,629; fix1 327,734; fix2 329,737.
Over the 315,000 stop-and-report line from C6 on (recorded, went on); under 345,000.

## Tests
- Wide phone run at C6: 9 suites 423/423; after fix1 10 suites 441/441 (with engineParity); after fix2 buildAnimation + reportChecked 88/88.
- Station on 463434b5c: all steps rc=0 (phone 88 suites; web suite passed).
- Station on c5d145c64 FAILED mobile-tests (engineParity 1 failed / 1694); on b7c745fd7 FAILED suite (surface-conformance C-2b 1 failed / 32412). Both fixed, evidence c7-*, c8-* in docs/reports/red-evidence/MF-159/.
- Current-checks: emit --check ok, surface registry clean, rule-lists page current.

## Departures (E2, reversible, noted on the card)
- T14, T10-T13, T40 remount written in reportChecked.behaviour (the route harness), not reportPage.behaviour.
- listSizeOf kept at C4. BA7 xml count re-pinned 4->5 at C5 (outside plan 7).
- useParcelLookup.ts and [parcelId].tsx line counts kept so cited contract lines (:354) do not move (descriptor paths not on the Files line).
- The route does not add onOpen to the story object (the host already has it).

## UNVERIFIED
- On a device: adjustsFontSizeToFit, the closing grow at three heights, 200 % text, a count word cut at 320 pt, the Skip pill's look against the mock.
- Token choices: badge colours, intro box fill, Skip pill reusing the Track button tokens.
- C4's red-at-parent behaviour run was a jest heap crash, recorded as is.

## Not done (by the orchestrator's note 6, not mine)
- Review, GROUNDER.md, close, board merge, push.
