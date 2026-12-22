# task-563 (MF-151, ADOPT.ENGINE-2) lane mcadoptmotion: REPORT
STATUS: built; station run; review inputs committed; waiting for the output review (not closed)

## Commits (wf2/mcadoptmotion, base 8d37411d6)
C0 4e2231c40 records · C1 a24e6bdaf motion port · C2 8b6799586 loader on the one engine · C3 7f4174deb old engine deleted ·
C4 25182c246 web landing on the one engine · C5 3c2ae5007 standard note · 5a08d8956 close evidence (M2, coverage, M5).

## Size readings (check-lane-close --review-diff task-563 | wc -c)
C0 9,732 · C1 69,655 · C2 117,894 · C3 177,682 · C4 286,888 · C5 290,880 · close evidence 295,566.
Rulings: Size-Grounder-M3 after C1 (re-priced path); RR-1310 after C4 (continue; stop only past 322,000). The C4 overrun is deleted lines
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
close phone coverage 88 suites, 1638 pass, 85.01/78.94/84.84/85.25 (E1 85.55/81.19/85.07/85.84); report-schema --check green; system map not moved.
M2 at the C5 head: 120 pairs pass; open rows are report-page groups this card does not draw (owners task-566 ADOPT.OPTION, task-567 ADOPT.CONCEPTS).

## Not proven
- M2 before C2 (not run: no base tree without a checkout; first attempt timed out on the missing react-native-web).
- The landing in a real browser (jsdom has no layout): the cell landing and the look against the mock are a browser look item.
- S12's planted case shifts one block's footprint only.

## Operator-only items
None for the build. The linked mobile/node_modules (board worktree) lacks react-native-web: an install there would let lanes run the compare without re-linking.
