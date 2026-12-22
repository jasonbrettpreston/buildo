Seat: integration
Head: a0d9f2e4575c65a4fa44754845d165554d55cf03
Plan: task-563 at a0d9f2e4575c65a4fa44754845d165554d55cf03 (PLAN-563-v1)

Method. I read PLAN-563-v1 whole, the scope ruling, the card's Files line and the adoption plan's card 5 row. I grepped every reader of the old buildScene.ts exports, the deleted buildAnimation.ts rows and the sampleScene.ts exports, in mobile, src, scripts and the tests. I opened the readers the plan does not quote: web-landing.ui.test.tsx :728-840, buildFrame.logic.test.ts :320-385, buildFrame.ts :186-195 and the engine's cityLayer and thumbSVG text. I checked the web import against tsconfig.json, next.config.ts and SearchBinding.tsx:36-39. I ran nothing. The mock's field table and the later cards task-537 and task-16 were only skimmed. The forward answer rests on plan section 12, on the cards' Files and names, and on the adoption plan's card 5 row. Nothing here was run, so every claim about what a test would do is from reading.

### integration#1 HIGH: the web cover pictures (thumbSVG) are re-exported from the phone engine, and the landing tests that pin the web picture are not named or re-pinned
Plan 4.5 says "thumbSVG is re-exported from buildScene.ts" and lists web-landing.ui.test.tsx:26 under "Survives". But sampleScene.ts:458-464 draws its own picture, and the engine's thumbSVG (buildScene.ts:1354-1358, and the wrapper the plan adds) draws a different one. These tests would fail:
- web-landing.ui.test.tsx:737 `toMatch(/^<svg class="rc-svg" viewBox="-32.91 ... aria-hidden="true" focusable="false">/)`. The engine's string is `<svg viewBox=... preserveAspectRatio="xMidYMid meet">`, with no class, aria-hidden or focusable (buildScene.ts:1358).
- :827 `toContain('fill="#f59e0b" fill-opacity="0.2" stroke="#d98a00" stroke-opacity="1" stroke-width="1.3"')`. The port holds no `stroke-width="1.3"` (grep count 0).
- :830 `toContain('fill="url(#lsa-sage)" stroke="rgba(92,104,72,.18)"')`. The port has no "sage" (count 0).
- :828 `not.toContain('#e08a00')`. The port's lot colour is #e08a00 (count 1).
- :836 needs the radialGradient lsa-sage in LandingSampleAnimation.tsx:61, which only the web picture uses.
- :735 and :808 compare the DOM output with thumbSVG, so they follow the new string, but the CSS `.lsa .rc-th .rc-svg` (landing-sample.css:82) needs the class.
The scope ruling's "the landing runs the one engine" and the "artifact report-model look" pinned at :822-825 are in direct conflict, and the plan does not say which wins. landing-sample.css is not on the Files line.
Change asked: Add a decision to the plan, either (a) a web wrapper `thumbSVG` in sampleScene.ts that adds class, aria and focusable and maps the palette and ids, or (b) a ruled re-pin of :737 and :826-838 with the look change named for the operator. Quote those lines in section 6 as P10 in C4. Put landing-sample.css and LandingSampleAnimation.tsx on the Files line if the defs or CSS change.

### integration#2 HIGH: the phone cover pictures lose the ppu argument and the non-scaling pass, and the C3 claim "buildFrame.ts needs no edit" is wrong
buildFrame.ts:193 calls `thumbSVG(i + 1, scale)`. Plan 1.3 makes the C3 wrapper `thumbSVG = (n) => loaderEngine().thumbSVG(n)`, with one argument. The phone typecheck then fails at C3 with "Expected 1 arguments, but got 2". The non-scaling pass in plan 3 and 4.2 names modelSVG only. buildFrame.logic.test.ts:359-361 asserts that the cover pictures' edge, lot (`/fill="#f59e0b"[^>]*stroke-width=.../`) and trunk widths x ppu equal LN. C2 re-points F26-F28 to "non-scaling", but at C2 thumbs still come from the old export (S8 note: "wrapper (C3) or the old export (C2)"). So F28 is either red at C2 or the pictures change at C3 with no re-pin. The C3 commit would therefore be red, or its F28 re-pin would belong to C2.
Change asked: Move the thumbSVG rewire into C2. buildFrame gets the pictures from loaderEngine().thumbSVG, applies the same non-scaling pass, and drops the ppu argument and the `thumbs.scale` cache key, in C2 with F28 re-pinned there. C3 then deletes the old export with no reader. Correct the C3 line "buildFrame.ts needs no edit".

### integration#3 HIGH: the engine's cityLayer draws a fixed city stroke width, and the F27 pin plus the root stroke prop are not addressed
Old cityLayer (buildScene.ts:257) has `<g stroke=... stroke-linejoin="round">`, with no width, so BuildAnimation.tsx:198 `strokeWidth={f.city.stroke}` sets it. The port's cityLayer (buildScene.ts:1053) writes `<g stroke="rgba(110,92,64,.12)" stroke-width=".5" stroke-linejoin="round">`. buildFrame.cityXmlOf (:189) wraps cityLayer. The fixed attribute overrides the root prop, so the city line stops scaling with `city.stroke`. buildFrame.logic.test.ts:346 `expect(cityXmlOf()).not.toMatch(/stroke-width="\.5" stroke-linejoin/)` fails. Plan 3 and P3 cover only path, polygon, ellipse and circle.
Change asked: State the city rule. Either the non-scaling pass also takes the `<g>` stroke-width off the city string, or :346 and F27's `city.stroke` are re-pinned with the new look. Name the choice and its undo.

### integration#4 MED: "loaderEngine is lazy" is false once buildFrame calls marks() at module load, and useParcelLookup now imports buildFrame
buildFrame.ts:33 `const { T_FOLD, HOLD_AT, HOLD_MS, STORY_MS } = marks();` runs at import. The plan keeps it, and `marks()` now reads `E.marks()`, so it builds the engine at import time. Plan sections 4.3 and 14 say the first construction happens "inside a frame or inside startSample". useParcelLookup.ts:22 and :287 (the only use, `marks().STORY_MS`) now pull buildFrame, so every importer of the hook (about 9 phone tests, the app gate and the screens) builds the engine when it loads. The plan lists the import-time cost as UNVERIFIED but does not link it to this.
Change asked: Either keep the plan's lazy claim true (the module constants read from a lazy getter) or correct 4.3 and 14 and measure the load cost on the phone wide set at C2.

### integration#5 MED: C3 does not leave BUILD_SEQUENCES readers listed in the Files line for web code that still names old rows
The plan's reader trace for the deleted buildAnimation.ts rows is sound for src, scripts and mobile/src: I found no importer outside buildScene.ts, buildScene.logic.test.ts and the property test. Two text readers remain. buildAnimation.ts:6 and :43 name sampleScene.ts specsAll and piecesAt in comments that the deletion makes false. Plan P9 re-points the Option 2 text search (web-landing.ui.test.tsx:656-662) to ENGINE_NUMBERS.BUILD_SEQUENCES[2], but the test's piece strings are `box('f1', ...)` source text. P9 says the new values are "buildAnimation.ts:350-351", which is not source text. :663 `expect(thumbSVG(2)).not.toMatch(/NaN/)` also survives only if finding 1 is settled.
Change asked: Add a header-comment edit for buildAnimation.ts:1-19 and :43 (they name the deleted engine), and state in P9 the exact form of the new assertion (a numeric deep-equal on `ENGINE_NUMBERS.BUILD_SEQUENCES[2].pieces`).

### integration#6 LOW: the planted case p2 will not typecheck
`ENGINE_MOTION` is `as const` (buildAnimation.ts:428), so `makeMotion({ ...ENGINE_MOTION, turn: 56 })` and `knotTurn: 2.5` (plan 4.7 p2, p3) are literal-type errors in the phone typecheck, which covers mobile/__tests__.
Change asked: Type `makeMotion`'s parameter as a record of numbers (`Record<keyof typeof ENGINE_MOTION, number>`), or widen ENGINE_MOTION.

### integration#7 LOW: PV is listed as imported from buildScene, but it is not exported there
Plan 1.1 says liftH, rowFix, restsOn, growU, ease and PV come from '@/lib/buildScene' (buildScene.ts:1481-1485). Those lines export ease, liftH, rowFix, growU and restsOn only. PV is `ENGINE_MOTION.PV` (buildScene.ts:604). Plan 4.2's import list omits PV, so the plan contradicts itself.
Change asked: Say that `makeMotion` reads PV from ENGINE_MOTION.PV.

### integration#8 LOW: stale spec citations after W2, with no owner
Dropping Specs 126, 135 and 136 is justified. Spec 135, 126 and 136 are all on task-560's Files line and task-560 is RUNNING. build-animation-content.logic.test.ts is named not changed correctly: it reads kept rows (:17-21) and the planOf/listAt text (:99-100, the slice runs to the first "\n}\n" after listAt, which is unmoved). But report-no-maths.logic.test.ts:82 and the FE-05 note say sampleScene.ts is "the one web scene engine module", and it will not be one. No card owns the later correction.
Change asked: Name the owner (task-560's fold, or a note on task-16) in section 13.

### integration#9 NIT: the web-import proof is sound but proves only resolution and types
The relative import resolves: tsconfig.json excludes mobile only from the initial include, and the same form is at SearchBinding.tsx:36-39. next.config.ts has nothing blocking. buildScene.ts has one import, a relative '../constants/buildAnimation' (:542), so no '@/' alias is involved. The step E1 probe, run on the old file, counts errors in the old region too (lines 4-535, deleted in C3), so the "fix lines" count will be inflated. It also proves nothing about the runtime construction of the engine in a browser.
Change asked: Record the E1 error count for the port region (lines 536-1486) separately, and add that the first C4 green run constructs the engine in the web-landing test.

Held with no finding:
- Plan's 22-path Files line matches the card's; the three Spec drops and the build-animation-content drop are justified (see 8).
- Readers of the deleted rows (BUILD_STOPS, BUILD_CAMERA, BUILD_SEQUENCES and the rest): only buildScene.logic.test.ts :23-27, :77-115, :191-192 and buildFrame.property.test.ts :35-67. Both are on the Files line with quoted pins, and the C2 re-pointing precedes the C3 deletion.
- The phone and root importers of the moved `marks` and `sceneAt` (BuildAnimation.tsx:48, useParcelLookup.ts:22, buildAnimation.behaviour :38, reportChecked :42, useParcelLookup.test :44) are all in C2 with the old exports still present, so C2 stays green. The frameLib spies (buildAnimation.behaviour :95, :366, :397, :506; reportChecked :560) spy on frameOf and stillFrameOf only, which are unmoved.
- vi.mock aliases (property :18-19, build-animation-content :15-16) still resolve.
- FE-48 lock and the port-record readers: portedTo stays tracked and under mobile/src.
- Forward fit: task-564 (govern, finish, SIZE.of, marks hold inputs), task-568 (makeEngine, MOTION unlocked), task-537 (EngineReno) fit as plan section 12 says. The parts shaped only for this card are the web `engineTimeOf` seam (task-16 may retune it) and the hold arithmetic in `marks()`. Both are already named.
- UNVERIFIED: whether the engine's thumbs draw distinct strings for all nine pictures (web-landing.ui.test.tsx:744 `size toBe(9)`), and the byte order inside the v34 page.

STATUS: complete