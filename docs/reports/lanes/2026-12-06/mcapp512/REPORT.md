# mcapp512 lane report, task-512, session 1 (2026-12-05)

Status line (Spec 137 rule 3): mcapp512 lane · McApp card 10b: the Opening page with a larger MaxBLD, the house app icon with the MaxBLD brand beneath it, and the splash image, in Daylight (the later half of task-479)

## Landed (worktree /Users/brettpreston_macmini/Buildo-wt-mcapp512, branch wf2/mcapp512, through the real hooks, no push)
- 81f062f80 C0: prereg-MF-103-2.json, round 249 (claimed ~/Buildo-scratch/ids/round-249), alone with the card. Totals copied by script from prereg-MB-118-2.json (work/prereg.mjs sha256:2e8de34920b4; re-checked: totals equal in all six totals keys).
- 4d1091baf C1: Opening page two-tone lockup. PageTableBinding (headings, accentTail, centre), SurfaceRenderer accentTail split, authPage OPENING_LOCKUP, OpeningBinding LOADING/SMALL tables, census + descriptor + 127 pages, 6 goldens + mobile copy, Spec 117 section 6 note, MF-103 panel note, context-r4.md. Red docs/reports/lanes/2026-12-06/mcapp512/red-1.out (9 failing); green green-1.out (203 pass), green-1-pins.out (128 pass, unedited pins), coverage-1.out. All three generator --checks clean. First attempt refused by check-task-files (mobile/coverage staged by my coverage run); remedy taken (coverage removed), second attempt landed.
- 97063ff20: card notes, RR-0823 verbatim, the stop with its numbers.

## Deviations (on the card)
1. The plan's premise "the Opening column has gap-6 (parcelSearch.ts:93)" is false at the head: :93 is TRACKED_LOTS_LAYOUT.column; the Opening column is PARCEL_SEARCH_LAYOUT.column 'w-full px-4' (parcelSearch.ts:256). The plan's negative margins would overlap the small tagline onto the wordmark. Built the plan's measured spacings with positive margins: small mt-6 / mt-1 (24 top, 4 apart), big tagline mt-3 (12), status mt-4 (16), columnCentre 'w-full px-4 items-center' (so the plan's pin to LOT_MAP_LAYOUT.column holds). Tests assert those margins instead of "no mt-6" / "only its negative margin".
2. Census purpose of mobile_parcel_opening said "the plain wordmark": a dated sentence appended (prior text kept).
3. The MF-103 panel note moved from C0 to C1 (the prereg commit may hold only prereg + card, loop-task-file.mjs soleOrWithOwnTaskFile).

## STOP before C2 (measured; probe files in this dir: work/probe-faces.cjs, work/probe-extents.cjs, work/PROBE.out)
sharp 0.34.5, librsvg 2.61.2, bundled fontconfig 2.17.1.
1. Fallback face: the approved family list resolves to Helvetica Neue; no family gives an 800. "MaxBLD" at 170 px trims to 647 px at 700, 800 and 900, and the serif face is also 647 px. The plan's --preview check (stop if 800 width = 700 width or = serif width) stops the script (plan section 8 P2; orchestrator instruction: a fallback face stops the lane). P2 arm B in the plan is "the operator supplies the PNGs".
2. Adaptive circle: with that face the 0.71 stack reaches 318.3 px from the centre (box x 282..744, y 263..733), past the 313 px radius of the 626 circle. The C3 pixel case and the text corners in the C2 anchor case would fail at the approved sizes. This is not covered by binding note 3; reported for a ruling.
3. Binding note 3 (splash circle) would PASS: farthest pixel 267.7 of 288 px; tagline 488 px (163 pt) wide, not the estimated 187 pt.
4. Icon: content box x 189..839, y 162..824, inside the [123, 901] clear space.
Not built: C2 (brand-images.ts and its test), the preview still, C3 (assets, app.json, appIcon), C4 (account-linking sheet descriptor). The still folder ~/Buildo-scratch/lanes-20261206/mcapp512/still/ was not made (the script was not written).
RR-0823 (S1 waived) is recorded on the card; it does not lift the face check.

## Owed / open
- A ruling on the face and the adaptive fit (for example: accept 700/Bold as rendered and shrink the adaptive scale, or the operator supplies the PNGs per P2 arm B). The lane did not choose.
- surface-conformance.logic was not run in C1: the pre-commit related run skipped (no staged src/ or scripts/ source file); it runs at the station.
- Board/ID: ~/Buildo-scratch/ids/round-249 claimed (outside the lane write scope, per the ID ledger rule).

STATUS: blocked

# Session 2 (2026-12-05): measuring, spacing units, binding note 2

## 1. Measure only (lane work files; nothing in the worktree)
Chromium 147.0.7727.15 (repo playwright, already installed), sharp 0.34.5; script work/probe-chromium.cjs, output work/PROBE-chromium.out.
| render | trimmed w x h | resolved face |
|---|---|---|
| MaxBLD 170 px, stack, 700 | 607 x 123 | .SF NS (.SFNS-Bold) |
| MaxBLD 170 px, stack, 800 | 620 x 123 | .SF NS (.SFNS-Regular_wdth_opsz600000_GRAD_wght3200000), a true 800 instance |
| MaxBLD 170 px, serif, 800 | 648 x 119 | Times (Times-Bold) |
At 800: adaptive 0.71 stack farthest ink 308.3 px vs 313 (inside); splash lockup 260.7 px vs 288 (inside); icon box 206..825 x 162..823, inside [123, 901].
PROBE.out provenance: its rows came from the scratchpad copies m2.cjs (after a sed that changed its family list) and m3.cjs; the first probe-faces.cjs copy was taken before that sed. Now work/probe-faces.cjs and work/probe-extents.cjs are the exact scripts, and work/PROBE-rsvg.out reproduces the PROBE.out rows (diff empty).

## 2. Spacing units
rem is 14: mobile/node_modules/react-native-css-interop/dist/css-to-rn/parseDeclaration.js:1132 (inlineRem default 14), dist/runtime/native/unit-observables.js:7 (rem 14); mobile/metro.config.js:7 passes no inlineRem; global.css sets no root font-size. Fixed: tagline mt-[4px], taglineBig mt-[12px], status mt-[16px] (small wordmark mt-6 kept). Red red-1b.out (2 fail), green green-1b.out (64 pass). Commit 838400bcb (hooks pass).

## 3. Binding note 2
surfaceRenderer.smoke.test.tsx alone: 36 pass (binding-note-2-smoke.out). surface-conformance.logic.test.ts not run: it is a root test, and standing rule 18 allows root tests only through the pre-commit related run, which skips commits with no staged src/ or scripts/ source. It is owed to the station.
Hook note: a first card-note call was refused by lane-guard B6 (its text quoted the root runner phrase); the note was re-sent reworded, and no test ran.

STATUS: blocked

# Session 3 (2026-12-05): C2, S1 (waived), C3, C4
Commits (wf2/mcapp512, real hooks, no push): 67498b27f C2, 38584c056 C3, 7942e5043 C4.
- C2: scripts/surfaces/brand-images.ts (pure builders and checks; main renders through the repo's Chromium, sharp only converts; macOS only) and src/tests/surfaces/brand-images.logic.test.ts. Red: red-2.out (refused at the pre-commit typecheck, module missing). First green attempt refused by the related run: my own test expected 308.39 where hypot(280,123) = 305.83; the expectation was corrected (a test arithmetic slip, no design number changed), then landed.
- S1 (waived, RR-0823): still folder /Users/brettpreston_macmini/Buildo-scratch/lanes-20261206/mcapp512/still/ (still-preview.out). Face checks PASS: 800 620 px (.SF NS wght 800) vs 700 607 vs serif 648; adaptive 308.3/313; splash 260.7/288; ink widths 620/481/470 under the declared 624/492/500; repeat renders identical (in-run and a second whole run). sha256 icon f6fe5325...15998, adaptive 2084261f...7b1d1, splash 6212c194...89fa9; sharp 0.34.5, Chromium 147.0.7727.15. Hand-off: the Opening wordmark sits 20.0 pt above the splash wordmark (shown, not proven).
- C3: --write sha256 equal the S1 record (write-3.out); assets, app.json splash entry (image, imageWidth 200), appIcon re-pin and splash case, root pixel cases, Spec 117 section 5 note. Red red-3-mobile.out, red-3.out (refused by the related run); green green-3-mobile.out and the commit's run (19 pass).
- C4: account-linking sheet census row, descriptor and 127-surface-registry.md re-pointed at useProviderSignIn.ts. Clean before, red-4.out, green-4.out. First attempt refused by gate J (SPEC-DIFF); remedy B taken (Spec-diff: N-A line).
- Current-checks at 7942e5043: emit-mobile-surfaces, generate-surface-registry, rule-lists page and opening goldens all clean (docs/reports/lanes/2026-12-06/mcapp512/current-checks.out, uncommitted, for the records commit).
- Deviation 5 (binding note 4, render route) recorded verbatim on the card.
- Hooks: lane-guard B1 refused a Bash heredoc that would write the test file (it names the test runner import); per its remedy the text went in a file, written with the Write tool.
- Owed: the station suite (surface-conformance.logic first runs there), review inputs, grounder, close.

STATUS: ready

# Session 4 (2026-12-05): station FAIL, stop
Records commit 82910d023; station suite on it: STATION FAIL (~/Buildo-scratch/push-station/fail/82910d0238ca6baad63a876ead15110df540566b.fail; run ~/Buildo-scratch/push-station/runs/82910d023-20261205-200928). Every gate before the suite passed. Four suite failures, one cause: SV-SBIND (scripts/surfaces/screen-checks.mjs:360-361) reads accentTail (six Opening goldens) and contentContainerStyle flexGrow / justifyContent (loading golden) as display values. Fix by precedent: add accentTail, flexGrow, justifyContent to non_display_keys in scripts/surfaces/_schema/bindings.json with a dated note: not on the Files line, so STOP. Card note commit 168b29118. No review inputs made.

STATUS: blocked

# Session 5 (2026-12-05): C5, station PASS, review refused at lens-input
- e2aa4912e C5: bindings.json non_display_keys + accentTail, flexGrow, justifyContent (dated note); contract-binding pin 88 -> 91; Files line + deviation 6 (Turnstone-Rule-S512b) on the card. Red: station fail file + red-5.out (related run refused the re-pin). No copy of the key list exists (git grep: readers only).
- 00dbe19d5 records (current-checks-5.out, context-r10). STATION PASS: ~/Buildo-scratch/push-station/pass/00dbe19d57be37458951a4bde64a5c7229934412.pass (every step rc 0; surface-conformance.logic passes).
- e5bab0b85 records (card notes, the plain-words review note, context-r11).
- Output review NOT made: lens-input refused mobile/assets/icon.png (85,757 characters of binary patch; at most 82,407 fit; bound 120,000); its own remedy is a report to the orchestrator (exempt row for a generated file, or a raised bound by an operator ruling naming task, file and number).
STATUS: blocked

# Session 6 (2026-12-06): station PASS, output review round 1 made
- 6c2f0549e records (RR-0824 on the card, context-r12); STATION PASS ~/Buildo-scratch/push-station/pass/6c2f0549e220abb728c551c6eaca7a91242e0cea.pass.
- a8276c9b5 review inputs: context-r13, 4 parts in-out-code-review-p1..p4, out-code-review-p1..p4, TASK, FINDINGS.md in docs/reports/lanes/2026-12-06/mcapp512/. Diff 22 files, 406,362 characters. 16 findings: MED 2, LOW 9, NIT 5. Untriaged; grounder owed.
- lens-input takes its bound as --max (it has no --max-chars or --ruling flag); the review tool took --max-chars 125000 --ruling RR-0824 on part 2 (icon.png alone) and printed "Size bound: 125000 (RR-0824)".
- current-checks at a8276c9b5 clean (work/current-checks-6.out).
STATUS: ready

# Sessions 7 to 11 (2026-12-06): round 1 fix, round 2, close
- f0c6203e0 round 1 fix (p3#1 MED lookbehind removed; p3#2 occurrence key; p3#3 comment); red red-6.out, green green-6.out.
- Station PASS on e354584d2 (~/Buildo-scratch/push-station/pass/e354584d2cdeca5a2daf0cc66670e2f4c687a752.pass); earlier runs: FAIL on f9f2526b5 only for a worktree change by ticket generation.
- 7a6eee690 round 2 review (four parts, 130,000 bound for icon.png, orchestrator decision under RR-0710); 14 findings, no CRITICAL or HIGH.
- f34bc55f4 round 1 grounder and triage kept outside the lane folder (~/Buildo-scratch/lanes-20261206/mcapp512/grounder-r1/, cmp identical), RR-0841.
- Round 2 grounder Godwit-Rule-O512 saved by save-report; TRIAGE.md 12 pile lines; outcomes check: checked 12 ids, rc 0.
- Size correction: 406,362 was bytes; 287,566 / 289,453 characters.
- Close: status BUILT, records commit (sha in the hand-back). Not folded.
STATUS: ready
