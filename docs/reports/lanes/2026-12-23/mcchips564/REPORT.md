# task-564 (MF-152, ADOPT.LOADER, round 293) lane mcchips564: REPORT
STATUS: built; STATION PASS 7cbfee73b; review inputs committed; waiting for the output review (not closed)

## Commits (wf2/mcchips564, base ca17d434c)
C0 4c93cc059 records (prereg MF-152-1, panel record) · C1 d24a8bc2c six VIEW-S owed entries removed · C2 1230a2fbd loader rows into the page table ·
C3 8d4cfa8b9 counts on the eight response fixtures · C4 4efd17f15 the three category chips · C5 26093eb75 proof-slice load-failure row ·
7cbfee73b M2 records and close checks.
No board merge: no hook asked for the MF-152 queue row (commit e3d18b15e not merged, as instructed).

## Size readings (check-lane-close --review-diff task-564 | wc -c; in-out-single.txt 151,044 bytes over 47 files, nothing cut)
C1 44,935 · C2 77,254 · C3 100,962 · C4 140,843 · M2 records 151,044 (plan estimate 66,000; under the 185,000 report line).
The overrun is the regenerated goldens (fingerprint and counts lines over 40 page and 7 props goldens) and the test text.

## Where the build differs from the plan (for the reviewer)
1. C3: parcels-lookup-page needed two re-pins the plan did not list (the no-concepts case and the counts-absent case), plus T11.
2. C3: the T31 test in report-page.logic pinned `'counts' in response()` false, a reader the plan missed; the related run refused the first
   landing (c3-refused-t31.txt); re-pinned with the counts deleted from the fixture and counts pinned separately.
3. C1: T6b is a planted assertion inside the test (a VIEW-S entry pushed on o9 names it), not a separate fixture.
4. C4: the lock Icon colour follows the chip text (ink, white on the pressed chip) so the mark stays visible when pressed.
5. C4: T20 reads the text rule with onPress removed: the select_chip argument `category` is action data and not a non_display key in
   bindings.json, which is off the Files line (the first green attempt failed on exactly the three category strings).
6. Green evidence for each commit is the hook tail saved after landing and committed with the next commit.
7. M2 needed a second attempt with a fresh Metro cache (cause in M2.md); the chips themselves are not in the drawn compare pages.

## Evidence (docs/reports/red-evidence/MF-152/)
c1-red, c1-generators, c1-changed-lines, c1-green, c2-red, c2-survive-green, c2-generators, c2-changed-lines, c2-mobile, c2-green, c3-red,
c3-generators, c3-changed-lines, c3-mobile, c3-refused-t31, c3-green, c4-red, c4-generators, c4-changed-lines, c4-mobile, c4-green, c5-red,
c5-green, close-generators.

## Checks
Phone typecheck 0, root typecheck 0 after C2 and C4; phone suites after C4: 9 suites, 408 pass; report-schema --check current (RS-13 WARN 12,
RS-14 PASS, RS-15 PASS); slice, page goldens (56 and the sample) and the 72 report goldens current at close; system map, surface handbook and
surface registry not moved.
M2 at 26093eb75 (M2.md, compare/): o1 open 209, o3 open 203, o7 open 186; none ruled; no green claimed.

## Not proven
- The chip row against the mock: the compare draws props pages whose view carries no counts, so no chip row is drawn (a browser and device look item).
- min-w-full centring of the chip row inside a horizontal ScrollView on a device (the operator's phone walk).
- Counts on a real lot (task-544 owns the test-stack load and the phone walk).

## Operator-only items
None for the build. For the operator: the shared Metro cache in the system temp folder (metro-cache) points the expo-router app root at the removed
Buildo-wt-mcadoptmotion tree for every worktree linked to the mcadoptgen modules; clearing it would let lanes run the compare without the TMPDIR step.
This worktree's mobile/node_modules is a link to the board worktree (untracked, restored after M2).
