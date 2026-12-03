# REPORT: mcapp492 (task-492, MF-111), session 1

STATUS: blocked on the operator: the fold F12 size stop. The lane stopped before S, and W was not started.

## Commits on wf2/mcapp492 (worktree /Users/brettpreston_macmini/Buildo-wt-mcapp492)
- c60baa2b7 P: scripts/analysis/bylaw-validation/coa-expected/prereg-MF-111-1.json, committed alone with the task file. Round 232 is claimed in ~/Buildo-scratch/ids/round-232. Rules FE-05/18/31/33/35/36/41/54. Totals copied from prereg-MF-110-1.json, which equal the newest prereg on the tip.
- 8785ec645 C1: mobile/src/lib/buildFrame.ts, the pure frame library.
  - BUILD_STAGE was added to buildAnimation.ts. It holds the demo's own stage drawing constants, so buildFrame types no number. BUILD_STOPS, BUILD_CAMERA and the sequences are unchanged.
  - mobile/__tests__/buildFrame.logic.test.ts has cases F1 to F15. Fold F6's case is F11; fold F17's cases F11 to F14 are numbered F12 to F15.
  - src/tests/property/buildFrame.property.test.ts is fold F18. It imports the phone files through run-time paths, so the root typecheck does not follow the phone's '@/' alias.
- 7457f9328 C2: mobile/src/components/surfaces/BuildAnimation.tsx, a binding module. Its COMPONENTS table holds the eleven REPORT parts.
  - SvgXml was added to bindings.json mapping.mobile.REPORT and to the SurfaceRenderer table.
  - The module entry was added to bindings.json. The owner descriptor and the census copy now own the file.
  - Conformance pins updated: 18→19 modules, the module list, the REPORT extras plus SvgXml, and a new two-file SvgXml import lock with its own red case. The reportScreens.golden T4 REPORT pin was also updated.
  - Added: the policy-ledger chk3 row (MD:2026-11-26:2747, with an Operator-Ruling trailer), docs/reports/panels/MF-111.json, and a Spec 126 §11b.2 dated note (RR-0532 and RR-0708 verbatim, with the reading line marked as the orchestrator's).
  - The class table BUILD_STAGE_LAYOUT is in reportPage.ts. This moves it forward from W, because the component needs its classes.
  - The two 127 pages were regenerated.
- b89bafa4c Lane records: PART1-SIZE.txt and the task note.

## Red and green (files in docs/reports/lanes/2026-12-03/mcapp492/)
- C1 phone tests: red with the module absent (C1-red.out); green, 28 of 28 with buildScene.logic (C1-green.out).
- C1 property test: red by a refused commit (C1-property-red.out); green in the C1 hook (C1-property-green.out).
- C2 buildAnimation.behaviour: red with the module absent (C2-red.out).
- C2 SR1: red on the old renderer, "unmapped component SvgXml" (C2-SR1-red.out).
- C2 conformance pins: red by a refused commit (C2-conformance-red.out); green, 66 of 66 in the C2 hook (C2-conformance-green.out).
- Phone set green: 92 of 92 (C2-green.out).
- No react-native-svg mock was needed: SvgXml renders under jest-expo.

## Measured size (fold F12; the orchestrator's stop (a))
- `node scripts/hooks/check-lane-close.mjs --review-diff task-492 | wc -c` gives 90,300 characters at head 7457f9328.
- Largest files: buildFrame.ts 15,286; BuildAnimation.tsx 11,643; buildFrame.logic 10,305; conformance 9,562; behaviour test 9,537; prereg 8,464.
- 90,300 plus the Part 2 estimate of at least 81,000 is about 171,300. That is over the card's 140,000 line, so the lane STOPPED before S, as F12 directs.
- The C2|S split (S, W and N to a successor card) is plan section 13 item 4. The operator has not decided it, so it is his decision.

## Not reached
- The frame-rate measure (fold F11, step M): needs a device Release build. It is owed before W.
- W was not started, per the orchestrator's stop (b): the operator's look at the playing mock is owed, and the SvgXml reading of RR-0708 is not yet confirmed by him.
- S and N were not started (the F12 stop).

## Station
- STATION PASS on b89bafa4c: ~/Buildo-scratch/push-station/pass/b89bafa4c3c7d754488afd190adc68aecd8d217e.pass. All steps passed: mcbylaws-gate, step-validate, spec-split, typecheck, mobile-typecheck, mobile-tests and suite.

## Refused along the way (remedy taken)
- The first C2 commit was refused at pre-commit because the 127 pages were stale. They were regenerated with the named generator.
- The second C2 commit was refused by two conformance findings, both fixed:
  - C-2b: a display attribute pointerEvents in BuildAnimation. Dropped; the stage has no press.
  - C-8m: a <Counter> tag outside the table. Changed to a plain function.
- lane-guard refused my own commands twice, and I changed the commands both times:
  - B1: a command text carried the runner name whole. I read the config file instead.
  - B4: a stray `git stash list`. I removed it.

## Decisions taken inside the plan (for the grounder)
- The stage's screen-reader label is a prop the host gives (a11yLabel). The wording is section 13 item 1, which is the operator's, so no label text was built.
- The by-law card shows id and title only, with no header (section 13 item 2 was not built).
- Simplified from the demo, to be confirmed at the look:
  - no block glow (it needs geometry buildScene does not export, and buildScene is unchanged);
  - no live model flip into its cover cell (the model fades and all eight cells are dealt);
  - the stage height is fixed.
- The camera reaches SvgXml as a view-box prop, so the cached city string and the thumbs are parsed once and only the model string changes per frame.

## Operator-only blockers
1. Plan section 13 item 4: whether S, W and N go to a successor card, given the measured 90,300-character Part 1.
2. The one look at the playing mock (RR-0696 item 11, RR-0704 item 3) and confirmation of the SvgXml reading of RR-0708, before W.
3. The device frame-rate measure (step M) needs a Release build on a phone.

## Close (2026-12-03)
- The cut: RR-0716 (operator, verbatim: "yes to all"; item 2 as put: "Split task-492 at its size stop?"). The card closes BUILT on P, C1 and C2. S, D, W and N go to task-499, together with the operator's review of the mock (RR-0714). The cut note is commit b21b73b6b.
- Output review round 1:
  - Review diff: 90,300 characters, one lens input part.
  - The code-review lens ran after RR-0718 and RR-0719 and returned 8 findings (commit 3f930539f).
  - Grounder Rowan-Rule-T3: 7 CONFIRMED (LOW or NIT; p1#1 lowered from MED to LOW) and 1 REJECTED (p1#2).
  - Outcomes: 7 pile, each carried to task-499. No fix, no round 2.
- Station: PASS on b89bafa4c (~/Buildo-scratch/push-station/pass/b89bafa4c3c7d754488afd190adc68aecd8d217e.pass). Only records changed after it.
- Departures from the approved demo, for the operator to confirm or reverse at his look on task-499:
  - no block glow (the blockGlow timing row is unused);
  - the model fades instead of flipping into its cover cell;
  - the stage height is fixed.
