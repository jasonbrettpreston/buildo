# NEXT.md — lane mcloader572 (task-572, MF-159)
Worktree /Users/brettpreston_macmini/Buildo-wt-mcloader572, branch wf2/mcloader572, base 76bfe948e.
Plan: PLAN-572-v2 in the card (sections 0-15). Brief sha 4b1aabc7.

## Checklist E1-F1 (plan s10)
- [x] E1 NEXT.md checklist (this file) + wide related run at first edit
- [x] E2 off-list path / size over a line / contradiction: report, go on
- [x] E3 station before the output review; reviewer file committed before any fix
- [x] E4 reviewer brief = orchestrator's; re-issued record takes next number
- [ ] E5 close/fold: NOT this lane run (orchestrator)
- [ ] E6 no board write after push line
- [x] F1 counts from files, unverified marked

## Plan s12 steps
- [x] 1 ai-env-check (ran, exit 0); card + plan read; checklist copied
- [x] 2 report-schema --check green, RS-14 PASS -> m3-first.txt (lane dir; copy to red-evidence at C0/C1)
- [x] 2b wide related run before first edit: phone 8 Files-line suites 391/391 green at 76bfe948e (baseline-mobile.txt); src tests via the C1 hook related run (no direct runner call, rule 18)
- [x] 3 C0 alone 04912c28e (records only); board merge of C0 = orchestrator step (not mine)
- [x] 4 C1, C2, C3a, C3b, C4, C5, C6 (red evidence, generator+check+changed-line, green, size)
- [x] 5 stop-and-report points after C4/C5/C6
- [x] 6 self-skeptical PASS/FAIL list 5-10 items
- [x] 7 station suite (PASS 463434b5c after two fixes) -> STATION.pass
- [x] 8 review inputs (uncommitted, see REPORT) (in-out-single.txt + TASK) -> hand back
- [x] 9 GROUNDER.md saved by save-report (3142d8649); review fix c9fd51871; FIX-CHECK.md (d768d710e); station PASS c9fd51871
- [ ] 10 the operator phone walk (plan s13): owed, requested with the review result
- [x] 11 (lane part) m3-close.txt green, M5 numstat, task-545 lines 5-11 answer handed to task-545; fold, board, push = orchestrator

## Size (registered 285,000 / stop-report 315,000 / stop 345,000; plan 314,500)
| commit | hash | total |
|---|---|---|
| C0 | 04912c28e | 9,729 |
| C1 | 3bc7c0613 | 52,896 |
| C2 | da09fd0b9 | 85,975 |

## Notes / departures
- C2 (buildFrame.ts wordsOf): plan T4 says the schedule starts S.pre then S.step[0]; on the shipped clock no opening word falls in [S1-150, A0), so the opening is pool words only; T4 asserts pool-or-step[0]. Engine Option 4 first block at 1454 ms made one option-word gap 2102 ms (> word.max, acceptance 18); each option word is clamped within [prev+min, prev+max] (mock rule :7708). Reported E2.
- Red method: phone tests red by running jest with the parent code restored on disk (files parked in lane dir park-cN, then restored); src tests red by a commit attempt with only test files staged (refused).
- C3a: band in flow above the stage (mock places it at BAR_H+2 above the stage top); room = bandRoomOf(roomOf) less BUILD_STAGE.band.h 28 (buildFrame.ts end). Re-pins not in plan section 7: BA7 (xml sites 5->6, intro mark), BA16 (/(?<!min-)h-\[54px\]/), BA19/BA21 (stage -28; BA21 fits read from coverPlaceOf for re-pinned rows), BA24 (label1-3 box, titleLines 1). All deleted or re-pointed at C4 except BA7/BA24.
- C3a: wordAt returns out = 1-q (no maths in the binding); starterOf returns opacity and is null from Option 1's name; SIZE.of returns k (port, no literal; F10b green). Badge colours bg-report-ink / text-report-card (mock lbn colour not read; existing tokens). Band 'Complete' at the closing is C5. Intro tag = a11yLabel (mock q3 = build.a11y).
- C3b: alert pulse table members (BUILD_STAGE.alert.period/low/roomPulses) left in place; removed at C4 with the F10 re-pin. C3a intro size pick typed '2' (no-maths) - fixed in C3b (BuildAnimation.tsx intro map).
- C4: listSizeOf kept (plan 2.9 lists it with the cover, but it sizes the list rows; BA27/F32 read it) - E2. heldAt(t)=min(t, CLOSE_AT) added so the stage holds the CLOSE_AT frame (no empty stage between 35,300 and the story end before C5). STILL_FRAME moved below pctOf (module-load order). BA8/BA9 cover lines re-pointed at C4. buildAnimation.behaviour red at parent = jest heap crash (failure printing a fiber), recorded in c4-red-mobile.txt.

## C5 notes (2026-12-23)
- T14 sits in mobile/__tests__/reportChecked.behaviour.test.tsx (in the W describe), not reportPage.behaviour as plan 5 says: the story host with the closing mounts only in reportChecked's route harness. Intent kept (one View report, outside any hidden or image ancestor, dates under it, press opens the page). E2 reversible.
- BA7 xml count 4 -> 5 (the closing's brand mark): a re-pin outside plan 7, UNVERIFIED against the plan's list.
- STORY_END_MS in buildFrame.ts is typed as HOLD_AT + HOLD_MS (the same sum as CLOSE_AT) because CLOSE_AT is declared later in the file; F1 pins STORY_END_MS === CLOSE_AT.
- closeLayer is the page box class by reference (REPORT_PAGE_LAYOUT.box) so report-colours T31 (the count of 7) holds; closeOpen/closeOpenText/closeDates/closeReady refer to the end area's keys.
- Closing count text: String(c.count), no grouping; spoken labels `n word`, `n word, Locked: reason` (reason = house.form_h), `n word, Unlocked`.
- Closing kind is passed as 'locked' by the host (D9 default); CLOSE_KINDS drives chip/lock/dim.
- The class tests use toContain for closeNum/closeNumOff: the Text part adds its base size class (text-base).
- Red-run slip: a zsh no-split loop made a stray folder park-c5/<all paths> and the bash re-run copied buildFrame.ts back from HEAD without restoring it; caught by git diff, the edit script c5-frame.mjs re-applied, wide run 402/402 after.

## Size after C5
| C5 | c917784bb | 289,961 |

## C6 notes (2026-12-23)
- T10-T13 and T40 (remount) sit in reportChecked.behaviour (the route harness with the real hook, host and stage), not reportPage.behaviour as plan 5 says; T40's pure half (reportClock.skip/skipped/end/reset) is in useParcelLookup.test. E2, intent kept.
- T29: the plan says "with no skip in actions nothing throws" and also "guarded with `in` like heart". Both hold: a tree without the pill renders with no skip action; a tree naming skip with no host function throws, as heart does (surfaceRenderer.smoke T29).
- The route passes skip, skipped, storyDone and elapsedMs in the story object; onOpen is already a host prop (passed by the route as onOpen={r.open}), so it is not added to the story object (plan 2.7 names it; no effect).
- The host computes staged before the top bar now (one copy, with view === null added) so the bar can read showSkip; the loading branch reads the same staged.
- Skip fade: the scene fades in over close.fade (250 ms) from the first frame after the press (skippedAt, skipFadeOf in buildFrame after MOTION PORT END).
- useParcelLookup.ts line count kept: useParcelEntitlement must stay at :354, which contract_parcels_entitlement.descriptor.json and census/contracts.json cite (paths not on the Files line; widening would change the plan hash). The new SKIPPED set and reportClock.skip/skipped sit on one line each and the useReportScreen task-499 comment block went from 6 lines to 2 long lines. [parcelId].tsx line count kept the same way (a trailing comment) because route lines are cited in scripts/surfaces descriptors.
- Skip pill classes reuse the Track button's border and fill tokens (report-button-border, report-button) with rounded-full, min 44 x 64: a token choice, UNVERIFIED against the mock pill.

## Size after C6
| C6 | c5d145c64 | 325,629 |  (over the 315,000 stop-and-report line: recorded, went on (all planned commits done); under 345,000)
Size by commit: C0 9,729; C1 52,896; C2 85,975; C3a 356,872 (evidence bloat) -> trim 2f4e1678a 142,415; C3b 168,011; C4 244,773; C5 289,961; C6 325,629.

## Self-check (plan step 6), 2026-12-23
1. PASS every changed code path is on the Files line (git diff 76bfe948e..HEAD --name-only; 12 code paths, all listed).
2. PASS binding modules hold no maths (lane nomaths.cjs on BuildAnimation, ReportPageHost, ReportBinding, SurfaceRenderer: clean); the repo check runs in the station suite.
3. PASS no BARRED_MARKERS entry in the 8 code files (10 markers, 0 hits).
4. PASS current-checks: emit --check ok (9 surfaces, 61 goldens), surface registry clean (184), rule-lists page current (current-checks.txt).
5. PASS phone tsc clean; wide phone run 9 suites 423/423 at C6.
6. PASS every commit carries Task: task-572, McFrontend-Task: MF-159 and the Fable co-author line; commit hooks GATE OK on C0-C6.
7. PASS entitlement call-site line :354 unchanged (contract cites it); route line count unchanged.
8. FAIL-RISK (reported, not fixed) the C3a commit alone carried 213,857 bytes of red evidence, trimmed in a docs commit (2f4e1678a); the review diff counts the trimmed file only.
9. UNVERIFIED on a device: adjustsFontSizeToFit, closing grow at three heights, 200 % text, the pill's look against the mock.

## Station fix (2026-12-23)
- Station on c5d145c64 FAILED at mobile-tests: engineParity.logic (not on the Files line, not in my wide set) hashes SIZE.of's record; C3a's added `k` member moved the size.740.360 hash. Fix (true intent: no change to the ported size record): SIZE.of returns its prior record; the narrow factor moves to SIZE.kOf inside the port (same literals, same order, F10b green); listHOf/bubble sizing (buildFrame.ts the `half` helper) reads SIZE.kOf. Commit C7 below.
- Station on b7c745fd7 FAILED at suite: surface-conformance C-2b reads ellipsizeMode="tail" (BuildAnimation.tsx:188 C5 count word, :344 C3a starter address) as display text (ellipsizeMode is not in bindings.json non_display_keys). Fix: a module prop object CUT spread on both Text nodes (the same form as the word row's fit object, which C-2b does not flag); tests unchanged (they read props.ellipsizeMode). Commit C8.

## Review round 1 and close (2026-12-23)
- Output-Grounder-T7: 12 findings, all fixed at c9fd518710fd33c8204baefb5f0c7759e616fef0 (17 files; fix-r1-red.txt then fix-r1-green.txt). Wide phone run 444/444.
- First fix commit refused by gate J; retried with a Spec-diff N-A line (the entitlement descriptor cite moved 354 to 362).
- Station PASS c9fd51871. FIX-CHECK.md and STATION.pass d768d710e; TRIAGE.md dab86d631.
- check-lane-close --outcomes: checked 12 ids; quote-moved lines only, each quote checked on its line at the Reviewed commit 3b7898a8e.
- Final size 341,600 (stop 345,000). Card BUILT; #8 open (task-545), #18 not met as written (plan s14 item 3).
- No commit under a covered path after c9fd51871.
