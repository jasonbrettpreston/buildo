Seat: regression
Head: a0d9f2e4575c65a4fa44754845d165554d55cf03
Plan: task-563 at a0d9f2e4575c65a4fa44754845d165554d55cf03 (PLAN-563-v1)

Method. I read the plan, the A4 ruling header, the old engine region (buildScene.ts 1-535), the port's return block and its camAt4, rollerAt, marks and cityLayer, buildFrame.ts, BuildAnimation.tsx 160-195, useParcelLookup.ts, sampleScene.ts 1-107 and 505-612 and 833-866, and the S3, S9 and S9b tests. I also read the report-no-maths exemption, the planOf pin and both vi.mock lines, RR-0750 (MORNING-DECISIONS.md:3892-3895), and git log and show for 754b094da. I ran no test and wrote no file. The A4 ruling file was not read beyond what the plan quotes (UNVERIFIED).

### regression#1 HIGH: The ported city string carries a typed stroke-width, which silently defeats the task-499 L screen-width fix
Old cityLayer (buildScene.ts:255-257) put no width on the city group. The comment says so: "the stage gives the city its width as the svg root prop each frame (frame.city.stroke)". The ported cityLayer (buildScene.ts:1053) reads `<g stroke="rgba(110,92,64,.12)" stroke-width=".5" stroke-linejoin="round">`. An inner attribute beats the root-prop strokeWidth that buildFrame.ts:388 and :334 still compute as ST.lines.city / ppu. The city lines would then scale with the camera, up to s 7.5. That is the defect operator RR-0787 reported ("every image has really thick permiter lines"). Origin: fix 754b094da (task-499 L), RR-0787 and RR-0789. Plan 3 (line 83) lists only path, polygon, ellipse and circle for the non-scaling pass, and F26 to F28 are re-pointed to model strokes only. No test covers the city string.
Change asked: Add to C2 either (a) a string pass on the cityXmlOf string that strips or rewrites that group's stroke-width so frame.city.stroke governs, or (b) vector-effect on the city paths with its width stated. Add an F-case that asserts the city xml has no stroke-width that overrides the root prop, with a planted case showing it fails.

### regression#2 HIGH: The screen-width guarantee for model strokes moves from a computed, tested width to an unverified device feature
Old modelSVG took `ppu` and divided every width (buildScene.ts:482 `w(pt)`). F26 to F28 proved width x ppu equals the mock's screen widths at two scales and two stage sizes. The plan drops ppu and adds `vector-effect="non-scaling-stroke"`. Plan 17 lists react-native-svg honouring it as UNVERIFIED and "on device". On the plan's own reading, F26 to F28 become "attribute present and width equals BUILD_STAGE.lines". That cannot detect thick lines if the renderer ignores the attribute, so the fix 754b094da would have no surviving proof and no fallback. The disc edge and tree crowns (kept in model units by the old code) would also change, because the pass is applied to all paths.
Change asked: Keep the width conversion in the thin layer as a pure string pass, rewriting each `stroke-width="x"` to x/ppu for the classes the old code converted (glow, lot, rim, edge, trunk, and the city). Keep the disc edge and crown widths in model units, as before. Pin it with F26 to F28 unchanged. Use vector-effect only if the operator's device pass proves it, and then retire the pass by a ruling.

### regression#3 MED: The cover pictures lose their ppu, and the plan does not say who converts their widths
buildFrame.ts:193 calls `thumbSVG(i + 1, scale)` and caches by scale, so cover widths follow cover.thumbScale (754b094da, BUILD_STAGE.cover.thumb). The C3 wrapper is `thumbSVG = (n) => loaderEngine().thumbSVG(n)`, with no ppu. Plan 4.2 applies the non-scaling pass only to modelSVG output. Nothing says thumbXmls still applies a pass, or that its cache key still means something. S8 and F26 cover thumbs only through the same re-pointed tests.
Change asked: State that thumbXmls applies the same width pass (finding 2) to the engine thumbSVG string at `scale`. Keep the cache key. Add a thumb case to F26 to F28.

### regression#4 MED: The plan overrides RR-0750 only as a derived `marks()`, and the hold arithmetic has one proof
RR-0750 (2), "List ends at 35s", is kept as HOLD_MS = max(0, list.end + list.beat - HOLD_AT) = 1,020 and STORY_MS = 39,790 (34,600 + 1,250 + 420 + 2,500 + 1,020). Check: the engine's STORY_MS is 38,770, and 38,770 + 1,020 = 39,790. That survives, but only through S2 (:81) and the :194, :413 and :364 pins. The hook decision `elapsedMs >= marks().STORY_MS` (useParcelLookup.ts:287) now imports buildFrame, so the hook module pulls in the whole frame module and its eager engine construction. The plan says "lazy", but buildFrame.ts:33 destructures `marks()` and the plan adds a module-level `const E = loaderEngine()`, both at import time. The plan also lists "import-time cost in phone tests" as UNVERIFIED. The surviving proof for the hook is the 39,790 pin, which only holds if the thin `marks()` is the one the hook calls.
Change asked: Add one case that useParcelLookup's storyDoneOf flips at exactly the buildFrame `marks().STORY_MS` minus 1 and plus 0. Say that `E` is resolved inside functions, not at module top level, or drop the word "lazy".

### regression#5 MED: S12's removed overlap guard may be dropped on a measurement
Plan P2 says that if all eight options measure 0 the "approved rows' measured overlap" case (109.5, 12 and 156.8 m3 at 260-400, 1370-1430 and 250-470 ms) is deleted. That case locks rowFix's grow-from-the-face behaviour against the old rows. After deletion nothing detects a regression of that fence. Origin: task-499 D, 62a00a4cc.
Change asked: Do not delete it. Widen the first case to options 1-8 and add a planted case: a copy of the rows with a block shifted, which must report more than 0.5 m3. The prior pins stay in the comment.

### regression#6 MED: The web player's own camera, angles and `fy` constants are deleted with no replacement proof for the fold's cover-cell landing
Deleted: THETA = ISO_TH (the last option stops at its report thumbnail angle, so the fold shrinks into its own cell), optFrame's per-option framing caps, and the VIEW 0.52 / 0.54 `fy`. In their place, E.camAt(te, {W, H, K, Hn: H}) pins the plate at 0.672 x 424 points from the top (buildScene.ts:1446). That is a fixed 285 pt whatever the web stage height H is, and the plan names no web stage height (the "--stage-h" grep finds no definition in src). The engine's stops (116, 130, 90, 70, 40, 10, 0, 100) differ from ISO_TH (116, 108, 100, 92, 80, 70, 96, 100) for options 1 to 7. The two agree for option 8, so T13 (o6, o7 and o8) still ends at 100. The plate's place on a short web stage, and the angle match at the fold, have no pin (the plan's :630, :640-650 and :671-680 pin numbers only).
Change asked: Add a web case that, at engineTimeOf(webT_FOLD, ns), thetaAt equals the last built option's ISO_TH. Add a case that the plate's y at each web frame is inside the stage at 360 px width. Name the web stage height.

### regression#7 LOW: The hasModel and null guards rest on an unrun value
hasModel will read ENGINE_NUMBERS.BUILD_SEQUENCES.length (:334 holds the row table). Plan P2 marks 9 as UNVERIFIED. The guard "o9 to o13 draw nothing" is also pinned by T13 at :902. If the engine table ever gains a row, hasModel quietly admits o9.
Change asked: Assert `ENGINE_NUMBERS.BUILD_SEQUENCES.length === 9` and `hasModel(9) === false` in the T13 case, with a planted 10-row copy.

### regression#8 LOW: Commit order leaves the old region's S9 guard and the F10 pin to be re-cut twice
C1 re-pins F10 over a cut region. C2 moves the thin functions into buildFrame.ts, which F10 covers by count, while the thin layer's numbers are not asserted to be unchanged. C3 merges S9 and S9b. Between C2 and C3 no state loses a guard (the old region still exists), so the order is safe. The only gap is that the old S9 pin `TYPED` is deleted while buildFrame.ts takes the old-region functions. They contain 0.22 and 0.5-type literals, and F10's count must be re-measured in C2, not left as "survives".
Change asked: Mark P1 as re-measured in C2 as well. Name the F10 count after the moved functions land.

### Held with no finding
- The loader's hold (HOLD_MS 1,020, HOLD_AT 34,280) and the 35,000 ms list end, from RR-0750 (2): kept as derived inputs. S2 (:81) and the 39,790 pins are the proof (see finding 4).
- The lot-tint fade (P5): lotFillAt stays in the thin layer reading BUILD_TIMING.lotTint, which stays. S16 survives. The ported modelSVG applies `st.fill` at buildScene.ts:1313.
- rollerAt: the mock's version rises with no target and can roll back down. The repo's keeps RR-0769 (6) "no roll-back" and R2. S5 to S7 survive. The plan correctly keeps the thin one.
- The frame loop's try/catch, onFailed, the AppState guard and Reduce Motion in BuildAnimation.tsx: untouched except the one import line. stillFrameOf is in buildFrame.ts.
- The `planOf` text pin: listAt and planOf are unchanged, and the thin functions go before planOf. It stays green so long as nothing is inserted between planOf and listAt.
- The report-no-maths exemption: it is by exact path, `src/components/surfaces/web/sampleScene.ts`. The in-place edit keeps the path. Deleting the engine copy shrinks what the exemption covers, which is harmless. The player's remaining glue still holds maths that the exemption must cover (builtShare, engineTimeOf).
- Both vi.mock alias lines: the specifiers are unchanged. The property and content tests re-point their casts (P6), and the content test's mock still resolves buildScene.
- The old engine's PACE (retimeDrop mutation at buildScene.ts:752): the port deep-copies its own tables, so deleting BUILD_PIECE_MOTION from buildAnimation.ts does not reach it.
- The depth sort and cyc counter: ported (buildScene.ts:1468 `cyc`). S13 re-points.
- The camera pin: the engine's default pin mode is 'options' (buildScene.ts:1450), the same blend (O.start - reframeLead, reframeDur) as the old camAt.
- The web guards (visibility IntersectionObserver, replay, calm, cleanup) are kept: lines 833-866 sit in the DOM player that the plan keeps.

STATUS: complete