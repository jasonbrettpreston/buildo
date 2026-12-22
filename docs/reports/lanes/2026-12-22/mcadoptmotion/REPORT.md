# task-563 (MF-151, ADOPT.ENGINE-2) lane mcadoptmotion: REPORT
STATUS: BUILT (closed after output review round 1: 4 MED and 2 NIT, all fixed; STATION PASS b5cbcfb12)

## Commits (wf2/mcadoptmotion, base 8d37411d6)
C0 4e2231c40 records · C1 a24e6bdaf motion port · C2 8b6799586 loader on the one engine · C3 7f4174deb old engine deleted ·
C4 25182c246 web landing on the one engine · C5 3c2ae5007 standard note · 5a08d8956 close evidence (M2, coverage, M5) ·
0a692a7b9 review inputs · faba24d5f GROUNDER.md · 2ffd96455 review fix · b5cbcfb12 review fix-2 · 4baf13f18 round 1 records.

## Size readings (check-lane-close --review-diff task-563 | wc -c)
C0 9,732 · C1 69,655 · C2 117,894 · C3 177,682 · C4 286,888 · C5 290,880 · close evidence 295,566 · review fix 306,605 · fix-2 314,157.
Two size stops and their rulings: Size-Grounder-M3 after C1 (re-priced path); RR-1310 after C4 (continue; stop only past 322,000). The C4 overrun is deleted lines
counted in full (buildScene.ts old engine, sampleScene.ts engine copy).

## Where the build differs from the plan (for the reviewer)
1. S12: the engine rows measure 0 m3 overlap in Options 1, 2 and 8 (plan assumed the 109.5 / 12 / 156.8 overlaps kept); re-pinned to 0 with a planted case.
2. S14: the eight sample sizes do not move (plan expected them to).
3. S11: titles move only for Options 1, 4 and 8 (7540, 18804.04, 31585.75); F17 re-scaled to end at 7240.
4. S9: the merged case keeps two number sets (both timing tables outside the port; ENGINE_NUMBERS only inside), else the port's two 0.22 count.
5. C4 red a and b both stop at the root typecheck (missing webCameraOf / engineTimeOf), not at the related run.
6. The engine's url(#soft)/url(#softer) are drawn as url(#lsa-soft)/url(#lsa-softer) by the web player, so the lsa-defs svg and its css rule stay;
   only the crown pin is re-pinned (#dfe3d2, rgba(110,92,64,.14)); the lot, #ece6da and warm pins hold.
7. OPTION_EACH added below the END line (the web reads its pace from buildScene.ts only); not on the plan's export list.
8. Option 2's engine row has 5 pieces, not the plan's six.
Also: the root-typecheck fixes are 42 port lines (under the plan's 60), x ?? 0 / ?. / destructuring defaults / gs typed by key; parity frames unchanged.
The E1 probe imported makeEngine (loaderEngine did not exist before C2). C1 exported makeSize and moved imports into C1.

## Evidence (docs/reports/red-evidence/MF-151/)
e1-web-import, e1-coverage, c1-motion-red, c1-motion-planted, m2-compare-before, c2-phone-red, c2-property-red, c2-before-after,
c3-s9-red, c4-web-red-a, c4-web-red-b, c4-before-after, m2-compare-after, close-coverage.

## Checks
Phone typecheck 0; root typecheck 0; phone wide set 236 pass (wall 14 s before C2, 10 s after); C4 hook related run 538 pass (web-landing.ui 64/64);
close phone coverage at C5 88 suites, 1638 pass, 85.01/78.94/84.84/85.25; after fix-2 88 suites, 1640 pass, 85.02/81.61/84.85/85.26
(E1 85.55/81.19/85.07/85.84); phone wide set 238 pass after fix-2; report-schema --check green; system map not moved.
M2 at the C5 head: 120 pairs pass; open rows are report-page groups this card does not draw (owners task-566 ADOPT.OPTION, task-567 ADOPT.CONCEPTS).

## Output review round 1 (Output-Reviewer-N2, single form)
6 findings, all CONFIRMED: review#1 to review#4 MED, review#5 and review#6 NIT; 8 dropped after verifying; 0 CONFLICT. All six fixed:
- review#1 (MED): the model picture drew url(#soft)/url(#softer) with no filter defs; frameOf now draws the mock soft/softer defs (SHADOW_DEFS), test F27b.
- review#2 (MED) and review#5 (NIT): the S12 planted case now runs overlapOf itself; its header comment reworded.
- review#3 (MED): phone branch coverage 78.94 under the 80 minimum; the C4 fallbacks (about 190 branches no path takes) replaced by
  non-null assertions on the same lines; 81.61. Reversible: the fallback form is kept in the lane folder (buildScene.withfallbacks.ts).
- review#4 (MED): the top-level ISO_VB export built the engine at import; dropped, engineBuilt added, a fresh import builds none.
- review#6 (NIT): the comment naming the deleted old engine reworded.
TRIAGE.md: review#1, #2, #4, #5, #6 fixed:2ffd96455; review#3 fixed:b5cbcfb12; fix checks FIX-CHECK.md and FIX-CHECK-2.md.

## Station failure on the first fix and its remedy
The station refused 2ffd96455 on the Spec 00 section 2.3 rule (every non-null assertion needs a why comment; buildScene.ts not in the pin, 108).
Remedy (fix-2, b5cbcfb12, RR-1311 decision): a why comment on each of the 38 lines holding the 108 assertions (what guarantees the value;
the mock reads it unguarded); no code change; every fix path re-touched in that commit; STATION PASS b5cbcfb12.

## Outcomes check refusal at close
The first TRIAGE.md put all six findings at b5cbcfb12 (the orchestrator instruction to put every line at one sha); --outcomes refused
review#2 and review#5 (b5cbcfb12 does not touch mobile/__tests__/buildScene.logic.test.ts). Remedy: the reviewer re-issued the fix check
(FIX-CHECK-2.md) with each finding at the commit that fixed it, and TRIAGE.md follows it. The six GROUNDER.md quote lines --outcomes prints
sit on the Reviewed commit lines (0a692a7b9), which the fixes changed.

## Not proven
- M2 before C2 (not run: no base tree without a checkout; first attempt timed out on the missing react-native-web). M2 after C5 ran
  with the link re-pointed read-only at the mcadoptgen tree (restored after).
- The landing in a real browser (jsdom has no layout): the cell landing and the look against the mock are a browser look item.
- The device pass on the phone (no device run in this lane).
- S12's planted case shifts one block's footprint only.

## M5 (git diff --numstat 8d37411d6..b5cbcfb12 -- mobile/src src/lib src/components)
mobile/src +303 -710; src/lib 0; src/components +70 -461 (sampleScene.ts kept as glue and player, its engine copy deleted);
old exports and the old engine deleted from buildScene.ts; buildFrame.ts kept in place.

## Operator-only items
None for the build. For the operator: this worktree mobile/node_modules is a link to the board worktree (untracked, not committed). The linked mobile/node_modules (board worktree) lacks react-native-web: an install there would let lanes run the compare without re-linking.
