# NEXT — lane mclotset574 (task-574, MF-161), 2026-12-23
Worktree /Users/brettpreston_macmini/Buildo-wt-mclotset574, branch wf2/mclotset574, launch head 488059648.
Plan: the card's Implementation Plan v2 (sections 0-13). Checklist (plan sections 6, 8, 12), ticked in order:
- [x] claim + START.snapshot.json
- [x] C0 37cacb439 (Files line widened, GROUNDER-FILES-1; plan hash re-grounding owed to orchestrator)
- [x] wide related run at first edit (pre-commit related runs + report-schema.mjs --check -> m3-first.txt)
- [x] C1 5c1605402 (T1-T6 T29 T33; mobile red/green by npm run test:ci -- <file> in mobile, as 572)
- [x] C2 72953b2ac (T7-T11 T27 T28 T34-T36; customer-report-read re-pinned per GROUNDER-FILES-2)
- [x] C3 b84fdc93d + C3b c5a3ad31b (registry, GROUNDER-FILES-3)
- [x] C4 827d81c0d (T15-T20, T31, T32; S5 S6 S14 re-pins per GROUNDER-FILES-4); device frame-rate run OWED
- [x] C5 43da2202e (T21-T24, T26, T37; GROUNDER-HARNESS-5)
- [x] C6 2ec408430 (A19 notes, T25); f8157dc47 evidence trim (GROUNDER-SIZE-6), size 265,745; M2 compare run BLOCKED: react-native-web is not installed in mobile/node_modules (the web bundle fails), OWED
- [ ] station suite on C6 head (clean tree; one run at a time; mcbylaw570 shares the lock)
- [ ] review inputs: check-lane-close --review-diff > in-out-single.txt + TASK file, one commit
- [ ] single reviewer (Explore sonnet, backlog-brief --reviewer prompt) -> GROUNDER.md committed before any fix
- [ ] TRIAGE.md, fix commit (if any) + station + FIX-CHECK.md signed by another agent
- [ ] close tool (no fold), REPORT.md, gate.mjs PASS
Known failure points: engineParity hashes any record change (572 station fail 1); surface-conformance C-2b reads string props as display text (572 fail 2); fix-tune 115 pins; red evidence files are large (trim); size stop 265,000 (review-diff | wc -c).

## State at hand-back (2026-12-23 ~14:00)
- Tip f8157dc47, tree clean (only the untracked mobile/node_modules link). Review size 265,745 (stop 265,000; GROUNDER-SIZE-6: over the stop, rule E2 mcadopt-standard.md:65, go on).
- Station NOT run: ~/Buildo-scratch/SUITE.lock is a directory held by owner-mb122recap-teststack (another lane's DB job, since 12:39:47, "no suite until c4, r-release or r-restore releases"). station-1.log: STATION REFUSED.
- Next, in order: station suite on f8157dc47 -> review inputs commit (in-out-single.txt + TASK) -> one reviewer (backlog-brief --reviewer) -> GROUNDER.md commit -> TRIAGE.md -> fix + station + FIX-CHECK.md if any -> close tool -> REPORT.md copy -> gate.mjs PASS -> release claim.
- T38 done: T38-export.txt (no __REPORT_COMPARE__, no harness override text in the android bundle).
- Rulings in this folder: GROUNDER-FILES-1..4, GROUNDER-HARNESS-5, GROUNDER-SIZE-6. Generator: tools/gen-loader.mjs (sha in engine-port-record.json; do not edit it).

## Resumed 2026-12-23 14:02 (orchestrator answer: re-point the link, run the comparison, then the station)
- [x] mobile/node_modules re-linked to Buildo-wt-mcadoptgen/mobile/node_modules (has react-native-web); the shared Metro cache drew the router's empty page, so the tool runs with TMPDIR in the lane scratch.
- [x] M2 set triples at f8157dc47: 120 pairs passed, no open row depends on storeys, lot or lane (GROUNDER-COMPARE-7); eff78a9a2.
- [x] set lots timed out at state nf (the harness throw on an override nothing carries): C7 5bc9c88d0 (GROUNDER-HARNESS-8), T39-T41 red first.
- [x] set lots at 5bc9c88d0: 1320 pairs passed, lotDependentLayouts 0; state slow 120 passed at 6ca1c32a3; 3dd258191 (GROUNDER-COMPARE-7 follow-up; nf miss-screen rows unowned, a question to the orchestrator).
- [x] station 5bc9c88d0 FAIL (option-literal scan, buildFrame.property): C8 6ca1c32a3 (GROUNDER-STATION-9).
- [x] station 6ca1c32a3: suite rc 0, refused "worktree changed during the run" (the lane wrote an evidence file mid-run; lesson: no writes during a station).
- [x] station 3dd258191 PASS.
- [x] review inputs f5068ca97; GROUNDER.md bd123fa74 (3 findings: 2 LOW, 1 NIT); review#1 fixed d00db2912, station PASS d00db2912, FIX-CHECK signed by the reviewer; TRIAGE 351cfb3bb; close commit (status BUILT); gate; claim released.
