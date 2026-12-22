Grounder: Plan-Grounder-T5
Lane: mcadoptmotion
Ruled: plan-compliance-inc-1.txt sha256:4454c68e4f46 findings:5
Ruled: plan-compliance-mobile-90.txt sha256:fb2bcd24f09f findings:6
Ruled: plan-compliance-mobile-98.txt sha256:676589ebb6d2 findings:4
Ruled: plan-compliance-mobile-99.txt sha256:b733b47b3765 findings:3
Ruled: plan-compliance-ms-1.txt sha256:8f5f0ce8b77d findings:6
Ruled: plan-compliance-plan-protocol.txt sha256:04e379305bc6 findings:4
Ruled: plan-compliance-surface-136.txt sha256:e57aec1c78b3 findings:6
Ruled: plan-engineering-eng-all.txt sha256:3eeb9aacc1dc findings:4
Ruled: plan-error-paths.txt sha256:9b1a3d1064a8 findings:4
Ruled: plan-ux.txt sha256:12c6589a1d62 findings:5
Seat: integration docs/reports/reviews/task-563/seat-integration-1.md sha256:35ff32ce6f2e
Seat: reality-check docs/reports/reviews/task-563/seat-reality-check-1.md sha256:51e00c539986
Seat: regression docs/reports/reviews/task-563/seat-regression-1.md sha256:afe43753b74e

Fold check note (this file is the whole ruling re-issued after the fold check of PLAN-563-v4, unchanged from GROUNDER-PLAN-2 except this note and the last line): the one planner fold was checked and passed. The conflict about PHONE_VIEW was ruled to reading (a): the old export stays through C2 and C3 adds it below END. F-5 (the web cover-picture wrapper) and F-12 (the time map) are amended under RR-1306, RR-1307 and RR-1308: the landing sample on the new engine looks like the mock, so the engine's palette stands and the landing takes the engine's pace of 3450 ms an option. Two reader lines (report-page.ui.test.tsx and globals.css, both readers of landing-sample.css) were added at the fold check. The Plan review round block was then posted on the card; it adds no plan text, and the plan hash moved to 25ca37845fc0. The amended text is marked "amended" below. Every verdict quote was re-read at the board head, 212894aff.

Method: read-only at board head 212894aff (first read at 7e70eb42b). I read the scope ruling A4, FINDINGS-PLAN.md, the three seat reports and PLAN-563-v1 whole, and checked each finding against the files named on its verdict line. I ran no test, generator or git write. All 71 verdict quotes were found on their cited lines again at the current head.

plan-compliance-inc-1#1 CONFIRMED src/components/report/ReportView.tsx:34 "a sponsored slot is an <aside> that is a SIBLING of the card" LOW because the sponsor slots are drawn by ReportView and the scene draws none, but the plan never says so for the landing; fold F-23
plan-compliance-inc-1#2 CONFIRMED mobile/__tests__/fixtures/engine/scene.parity.json:3 "e098715e98995bd5d15ddcca1348f3df21a559c9db525992987458b34f603670" LOW because the motion role is already in the mocks list at scene.parity.json:3, so nothing is added there, but the plan rests this on ruling 2e, which is a scope-ruling point and not an operator ruling; fold F-15
plan-compliance-inc-1#3 CONFIRMED docs/specs/02-web-admin/mcadopt-standard.md:36 "A3 Ids claimed in the ledger and each confirmed free at the board head." LOW because A3 says no FE id is claimed but does not say why none is due; fold F-16
plan-compliance-inc-1#4 REJECTED docs/specs/02-web-admin/mcadopt-standard.md:74 "The card reports lines added and removed in mobile/src, src/lib and src/components" the standard itself names these three trees and the plan's numstat command uses exactly them; src/lib simply reports zero lines, so the claim that the trees are unnamed is wrong
plan-compliance-inc-1#5 CONFIRMED src/components/surfaces/web/sampleScene.ts:78 "options: { start: 7000, each: 2400, turn: 1100, turnDelay: 300, drift: 0.45" LOW because the web's 2400 ms option window against the engine's 3450 was new behaviour that no ruling named; ruled in F-12 (first as a time map kept with undo, amended under RR-1306 so the landing takes the engine's pace and the map only places a built subset) and F-34 records it as a ruled line in section 12
plan-compliance-mobile-90#1 REJECTED scripts/analysis/rule-lists.mjs:174 "const abs = q.source.startsWith('~/') ? path.join(home, q.source.slice(2))" the no-asterisk rule binds triage and verdict quotes; a plan Mock quote is checked by quoteErrors with l.includes(q.text) at rule-lists.mjs:177 with no stripping, so a mock line holding an asterisk comment is valid as written
plan-compliance-mobile-90#2 CONFIRMED src/tests/surfaces/report-no-maths.logic.test.ts:81 "the one exempt file, by exact repo path (the illustrative landing animation)" LOW because the pasted M5 still reads sampleScene.ts as deleted while the file stays as the landing's glue and player, so M5 must be recorded as read with AC10 and item 3 as the scope ruling amends them; fold F-17
plan-compliance-mobile-90#3 CONFIRMED mobile/src/lib/buildScene.ts:426 "export function rollerAt(t: number, turn: number, target: number | null): number {" LOW because the three additions (time map, width pass, rollerAt kept thin) rest on no pasted ruling; this grounder rules all three before C2 and C4: rollerAt kept (F-14), width pass kept as the computed pass (F-1), time map kept as the subset seam at the engine's pace (F-12, amended)
plan-compliance-mobile-90#4 CONFIRMED mobile/package.json:11 "jest --coverage --ci" LOW because test:ci carries coverage by default and every scheduled phone run overrides it with coverage=false, so Spec 90 section 10's 80 percent threshold is never read after the motion region is added and the old region deleted; fold F-19
plan-compliance-mobile-90#5 CONFIRMED docs/specs/03-mobile/90_mobile_engineering_protocol.md:112 "has a frame-rate pass mark: 30 frames a second with no stall over 100 ms" LOW because the plan's operator-only device pass names neither this pass mark nor a file that records its figure; fold F-35
plan-compliance-mobile-90#6 REJECTED scripts/hooks/check-lane-close.mjs:190 "expected: covered.filter((p) => !matchesAny(exempt, p)" docs/reports/lanes/** is on the exempt list, so a compare output there is neither expected nor off-list for the Files line; the evidence summary is copied to red-evidence anyway by F-18
plan-compliance-mobile-98#1 CONFIRMED mobile/src/constants/buildAnimation.ts:244 "lines: { edge: 0.7, lot: 1.5, lotIso: 1.3, glow: 1.5, trunk: 1.2, city: 0.5 }" MED because a vector-effect pass is new rendering behaviour with no ruling and no proof that SvgXml honours it; ruled in F-1: the thin layer keeps the computed width pass with ppu, the attribute only after a device pass
plan-compliance-mobile-98#2 CONFIRMED src/tests/surfaces/web-landing.ui.test.tsx:583 "expect(timesOf(options.length)).toEqual({ T_FOLD: 26200, T_READY: 27450, T_DONE: 29250 });" MED because the 3450 over 2400 time map was a planner reading; ruled in F-12, first kept with the undo stated, then amended under RR-1306 to RR-1308: the landing takes the engine's pace, so this pin is re-pinned to 34600, 35850 and 37650 with the prior pin in a comment
plan-compliance-mobile-98#3 CONFIRMED mobile/src/lib/buildScene.ts:1466 "return { optionAt, turnStart, marks, reno: RENO, ostart: O.start" LOW because the plan inserts one line inside the port markers while saying no ported text changes; fold F-2 rewords the sentence and moves the line and its record entry to C2
plan-compliance-mobile-98#4 REJECTED docs/specs/02-web-admin/mcadopt-standard.md:70 "M1. The plan answers trap 15 and applies this file whole." section 10 carries a result line for every item A1 to F1 of standard section 4, section 11 answers M1 to M7 and section 12 holds the seats, so a result line exists for every part and no change is needed
plan-compliance-mobile-99#1 CONFIRMED mobile/src/lib/buildFrame.ts:15 "(RR-0769 (6)). listAt builds the fixed check list from BUILD_LIST" LOW because the Ruled text of RR-0769 item 6 is retire the roll-back, and R2 is task-499's own label and not a ruling; the plan's words no roll-back and R2 are quoted as operator words; fold F-14
plan-compliance-mobile-99#2 CONFIRMED mobile/__tests__/fixtures/engine/scene.parity.json:3 "c48b8751c98f9e88bb5ed045a8deef6473fc155bff3888c151a725a08d62c69e" LOW because the settings role is already in the mocks list at scene.parity.json:3, so the note's requirement is met with no edit, and the plan must say that instead of citing 2e; fold F-15
plan-compliance-mobile-99#3 CONFIRMED docs/specs/02-web-admin/mcadopt-standard.md:73 "M4. Every shown field traces to the signed field table or a page-text key" LOW because M4 as the plan answers it leaves the literal reading open; fold F-17 states that inline literals occur only inside the buildFrame maths region
plan-compliance-ms-1#1 CONFIRMED mobile/__tests__/buildScene.logic.test.ts:191 "expect(BUILD_STOPS).toEqual([116, 130, 90, 70, 40, 10, 0, 100]);" LOW because git grep at this head finds the deleted rows read only by buildScene.ts, buildScene.logic.test.ts and buildFrame.property.test.ts, all on the Files line, but the plan does not print that trace; fold F-37
plan-compliance-ms-1#2 CONFIRMED mobile/__tests__/fixtures/engine/scene.parity.json:3 "28f5dab513a05daa1abb86a69414a06b9774813394da37476b27b3f8700eec39" LOW because the same line carries all three roles including the engine, and the plan cites an unpasted ruling 2e for placing the frames in a new file; fold F-15
plan-compliance-ms-1#3 CONFIRMED mobile/src/lib/buildScene.ts:1485 "export const restsOn = ENGINE_PORT.restsOn;" LOW because buildScene.ts exports ease, liftH, rowFix, growU and restsOn at :1481-1485 and not PV, so the import claim in 1.1 is wrong; fold F-24
plan-compliance-ms-1#4 CONFIRMED docs/specs/02-web-admin/mcadopt-standard.md:74 "and what it deleted and reused (RR-1267)" LOW because the standard's three trees are used correctly but most changed lines land in mobile/__tests__ and src/tests outside them; fold F-17 adds a second numstat over the test trees
plan-compliance-ms-1#5 CONFIRMED src/tests/surfaces/report-no-maths.logic.test.ts:84 "const EXEMPT: readonly string[] = ['src/components/surfaces/web/sampleScene.ts'];" LOW because the file stays, so M5 cannot name sampleScene.ts as deleted; fold F-17 records M5 as read with AC10 and item 3
plan-compliance-ms-1#6 CONFIRMED docs/specs/02-web-admin/mcadopt-standard.md:71 "M2. Where the card changes what the report draws, once ADOPT.COMPARE (card 1) has folded" LOW because M2 applicability must follow the regenerated compare evidence and not a prior guess; fold F-18
plan-compliance-plan-protocol#1 CONFIRMED scripts/analysis/rule-lists.mjs:546 "export function lensSet({ type, files }) {" LOW because the plan names the standard's seat list only, while the close check enforces the lensSet output; the review at hand ran that set, so only the wording is missing; fold F-20
plan-compliance-plan-protocol#2 CONFIRMED mobile/src/constants/engine-port-record.json:32 "ease (:18), xy, restsOn, growU, rowFix (:103-135), liftH (:137) and PV (:19)" LOW because the record's motion scope line is the place the note says to append to, and the plan places the frames in a new file on the strength of a scope-ruling point, not an operator ruling; fold F-15
plan-compliance-plan-protocol#3 CONFIRMED docs/specs/00-architecture/plan-protocol.md:44 "every task carries an estimate (MEASURED with source, or GUESS labelled)" LOW because the size bands carry no MEASURED or GUESS tag and no time estimate; fold F-20
plan-compliance-plan-protocol#4 CONFIRMED docs/specs/00-architecture/plan-protocol.md:45 "INFRASTRUCTURE that caused today's errors is fixed only where it blocks this plan" NIT because the Expo web gap is named but neither recorded with a source nor ruled as not applicable; fold F-20
plan-compliance-surface-136#1 CONFIRMED src/components/surfaces/web/landing-sample.css:16 ".lsa .stage svg path { vector-effect:non-scaling-stroke }" MED because the landing already gets screen-width lines from this css rule on its stage paths, so the web needs no pass, but the plan left the web treatment unstated; fold F-1 states it
plan-compliance-surface-136#2 CONFIRMED mobile/src/constants/buildAnimation.ts:428 "export const ENGINE_MOTION = { grow: 14, PV: 1.875 } as const;" LOW because the new thresholds sit in the constants data module that fe.47 treats as data, but the plan does not say so; fold F-22
plan-compliance-surface-136#3 CONFIRMED docs/specs/02-web-admin/126_maxbld_surface_standard.md:987 "### 11b.3 The pages (card §1.1, §1.2)" LOW because fe.53 is prose-only and Spec 126 is not changed (trap 4); the row cite in the register (126:963) is stale, the heading is now at 126:987, and a worded waiver closes it; fold F-22
plan-compliance-surface-136#4 CONFIRMED src/components/surfaces/web/sampleScene.ts:480 "export type SampleController = { TIMING: typeof TIMING; T_FOLD: number;" LOW because the time map and the T13 approximation are planner-chosen and bounded to the landing sample; fold F-12 and F-13 (F-12 amended under RR-1306: the web TIMING takes the engine's each, so the controller's TIMING and T_FOLD pins are re-pinned at 3450 and 34,600)
plan-compliance-surface-136#5 CONFIRMED src/components/surfaces/web/sampleScene.ts:485 "export function startSample(root: HTMLElement, model: SampleModel): SampleController {" LOW because the landing's lazy engine build happens in startSample and the plan names only the phone's onFailed; fold F-8 states what the landing does
plan-compliance-surface-136#6 CONFIRMED src/components/report/ReportView.tsx:34 "the disclosure is always visible" LOW because no box count should move, but the plan never states it; fold F-23
plan-engineering-eng-all#1 CONFIRMED src/tests/property/buildFrame.property.test.ts:67 "expect(BUILD_STOPS).toHaveLength(8);" HIGH because Spec 00 section 12.12 requires a fast-check property for pure functions with arithmetic invariants and the new motion functions have only fixed frames; fold F-30
plan-engineering-eng-all#2 CONFIRMED docs/specs/00_engineering_standards.md:223 "### 10.2 Boundary Rules During Frontend Phase" LOW because the prereg file under scripts/analysis/bylaw-validation/coa-expected/ is the CoA record the card's own Files line names (task-562 did the same at f03f55e00) and no pipeline script, migration or scripts/lib file changes, but the plan carries no boundary-check line; fold F-21
plan-engineering-eng-all#3 CONFIRMED docs/specs/00_engineering_standards.md:287 "### Pre-Review Self-Checklist (always applies, every WF):" MED because the always-applies self-skeptical checklist and the sibling-bug list appear nowhere in the plan; fold F-19
plan-engineering-eng-all#4 REJECTED src/components/surfaces/web/sampleScene.ts:498 "const ctl = frame?.querySelector<HTMLAnchorElement>(" the Skip and Replay control is the frame bar's link, found by the player and not drawn or styled by this card, which edits only the engine calls; the 44 pixel rule binds elements a change adds or alters, and none here is
plan-error-paths#1 CONFIRMED src/components/surfaces/web/sampleScene.ts:502 "const ANIM = OPTIONS;" LOW because the finding misreads the windows (the web option windows cover only the built options, ANIM is the options with a model, so T13 has three windows and ns[i] is always defined inside them), but an empty list and the edge i equal to the built count are real and unguarded; fold F-12 adds the clamp and the tests
plan-error-paths#2 REJECTED mobile/src/components/surfaces/BuildAnimation.tsx:164 "if (reduceMotion || failed) return undefined;" the catch at :174-178 never schedules another frame, so a per-frame throw stops the loop and calls onFailed once (the effect guard above reads failed); a construction throw happens at buildFrame import (F-8), is deterministic and fails every phone test, so no failure memo is needed
plan-error-paths#3 CONFIRMED mobile/src/constants/engine-port-record.json:80 "renames over the frames file only after the whole run succeeds" LOW because the temp file beside the frames file stays in a Files folder when a run fails; fold F-31 moves it to the scratch folder
plan-error-paths#4 REJECTED mobile/src/lib/buildFrame.ts:111 "export function coverCellsOf(rows: readonly StoryRow[] | null): CoverCell[] {" the card does not change coverCellsOf, its loading case is already pinned at buildFrame.logic.test.ts:122, and the story ends at STORY_MS whatever the page state, so the cell is bounded by the story's own end
plan-ux#1 CONFIRMED mobile/src/components/surfaces/BuildAnimation.tsx:198 "strokeWidth={f.city.stroke}" HIGH because dropping the computed width for an unproven attribute would let lines thicken with zoom again (RR-0787, RR-0789, fix 754b094da); fold F-1 keeps the computed pass so no device gate is needed
plan-ux#2 CONFIRMED src/components/surfaces/web/sampleScene.ts:645 "const O = TIMING.options, F = TIMING.fold;" MED because the landing's motion played 1.4375 times faster than the phone loader; the quoted mock comment is irrelevant, but the speed change was real; fold F-12 first recorded it as a visible change and an operator look item, and under RR-1306 the landing now takes the engine's pace, so there is no speed difference left and only the length change (26,200 to 34,600 ms at the fold) is recorded
plan-ux#3 CONFIRMED src/components/surfaces/web/sampleScene.ts:511 "const SPECS: Spec[] = [ix(SPECS_ALL, 0, spec([])), ...ANIM.map((o) => ix(SPECS_ALL, o.n, spec([])))];" LOW because on a built subset the engine grows an option from its own previous row, a landing-demo approximation; fold F-13 names it in the task-16 note
plan-ux#4 CONFIRMED src/tests/surfaces/web-landing.ui.test.tsx:838 "expect(defs?.querySelector('filter#lsa-soft')).not.toBeNull();" LOW because the engine emits only url(#soft) and url(#softer) at this head and no test asserts that no dangling url(#id) remains; fold F-5 adds the assertion (F-5 amended under RR-1306: the lsa defs and this pin are re-pinned or removed with the dead svg)
plan-ux#5 CONFIRMED scripts/analysis/report-compare.mjs:79 "slow: 'checking', off: 'error'" LOW because the slow switch pairs with the checking page that may draw the loader and the plan leaves the run conditional; fold F-18
integration#1 CONFIRMED src/tests/surfaces/web-landing.ui.test.tsx:737 "expect(t.innerHTML).toMatch(/^<svg class=" HIGH because the engine thumb string has no class, aria-hidden or focusable and no sage crown fill, so :737 and :830 would fail (but the seat misreads :827 and :828: the engine draws the iso lot at 1.3 in #d98a00 through a template at buildScene.ts:1313); ruled in F-5, first as a wrapper that keeps the pinned look, amended under RR-1306: the wrapper keeps only the root tag (so :737 stands) and the palette pins are re-pinned to the engine's look
integration#2 CONFIRMED mobile/src/lib/buildFrame.ts:193 "if (thumbs === null || thumbs.scale !== scale) thumbs = { scale, xmls: BUILD_OPTION_KEYS.map((_, i) => thumbSVG(i + 1, scale)) };" HIGH because the one-argument wrapper at C3 breaks this two-argument call and F28 would be red at C2 or C3; fold F-2 moves the rewire into C2
integration#3 CONFIRMED mobile/__tests__/buildFrame.logic.test.ts:346 "expect(cityXmlOf()).not.toMatch(" HIGH because the port's city group carries stroke-width .5 at buildScene.ts:1053, which overrides the root prop and fails this pin; fold F-3
integration#4 CONFIRMED mobile/src/lib/buildFrame.ts:33 "const { T_FOLD, HOLD_AT, HOLD_MS, STORY_MS } = marks();" MED because buildFrame builds the engine at import and the hook imports buildFrame, so the plan's word lazy is false for the phone; fold F-8
integration#5 CONFIRMED mobile/src/constants/buildAnimation.ts:6 "// build sequences are the web port's rows (src/components/surfaces/web/sampleScene.ts specsAll" MED because comments at :6, :43, :78, :94, :104 and :145 name the deleted engine copy, and the P9 assertion form is unstated; fold F-25 and F-26
integration#6 CONFIRMED mobile/src/constants/buildAnimation.ts:424 "export type EngineNumbers = typeof ENGINE_RAW;" LOW because ENGINE_MOTION is as const (:428) and the planted p2 and p3 spreads would not typecheck under the phone tsconfig; fold F-33
integration#7 CONFIRMED mobile/src/lib/buildScene.ts:1484 "export const growU = ENGINE_PORT.growU;" LOW because PV is not exported from buildScene.ts; fold F-24
integration#8 CONFIRMED src/tests/surfaces/report-no-maths.logic.test.ts:82 "the engine moved unchanged into the one web scene engine module sampleScene.ts" LOW because this comment and the FE-05 note will no longer be true, and no card is named to fix them; fold F-36
integration#9 CONFIRMED tsconfig.json:8 "noUncheckedIndexedAccess" NIT because the E1 probe counts errors in the old region too and does not prove runtime construction; fold F-19
reality-check#1 CONFIRMED mobile/src/lib/buildScene.ts:1451 "if (w >= 1) return { s, fy: py / Hn, ts: pc, py };" MED because the camera does match at rest (fy is 0.672 times 424 over 440 in both) but the piece rows, label times and sample numbers visibly change and the plan re-pins them by measurement only; fold F-9
reality-check#2 CONFIRMED mobile/src/lib/buildScene.ts:778 "return { T_FOLD, T_READY, STORY_MS: T_READY + BUILD_TIMING.readyMove + BUILD_TIMING.hold };" LOW because the marks add up (38,770 plus the 1,020 hold is 39,790) but only the sum is pinned, not the link to list.end; fold F-9
reality-check#3 CONFIRMED src/components/surfaces/web/sampleScene.ts:26 "const hasModel = (n: number): boolean => { modelCount ??= specsAll().length; return n >= 1 && n < modelCount; };" MED because o9 to o13 draw the existing house with no build step, which differs from mock v34's renovation loader until task-537, and the notes are owed; fold F-9 and F-38
reality-check#4 CONFIRMED mobile/src/lib/buildScene.ts:1445 "function camAt4(t: number, view: { W: number; H: number; K: number; Hn?: number }" LOW because only Hn matters to the pin and no test shows fy times Hn constant across stage heights; fold F-32
reality-check#5 CONFIRMED src/components/surfaces/web/sampleScene.ts:87 "export function timesOf(n: number): { T_FOLD: number; T_READY: number; T_DONE: number } {" LOW because the 1.4375 compression was a visible change not stated as one; fold F-12 (amended under RR-1306: the compression is gone; the landing takes the engine's pace and the length change is stated)
reality-check#6 CONFIRMED mobile/__tests__/engineParity.logic.test.ts:38 "export function mocksProblems(mocks: Mock[], rec: PortRecord): string[] {" MED because the frames lack a real-loader-scale track and an acceleration-bound case (the seat is wrong about guardWindow and noSpin: v29-motion.js holds no reference to either, they are page code); fold F-10
reality-check#7 REJECTED mobile/src/lib/buildFrame.ts:331 "export function stillFrameOf(w: number | null, coverH: number | null): StageFrame {" the seat reports no defect, only that Reduce Motion and a failed frame behave as they do today, and the still frame reads the same camera
regression#1 CONFIRMED mobile/src/lib/buildScene.ts:255 "// task-499 lines: no stroke width here; the stage gives the city its width as the svg root prop each frame" HIGH because the port's city group carries a fixed width that defeats the task-499 fix; the same defect as integration#3; fold F-3
regression#2 CONFIRMED mobile/__tests__/buildFrame.logic.test.ts:334 "expect([width(xml, DISC), width(xml, CROWN)]).toEqual([0.6, 0.5]);" HIGH because the operator reported thick lines (RR-0787, RR-0789) and the plan removed the tested computed width for an unverified attribute; fold F-1 keeps the pass and F26 to F28
regression#3 CONFIRMED mobile/__tests__/buildFrame.logic.test.ts:358 "const xml = thumbXmls(f.cover.thumbScale)[0] ?? '';" MED because the cover pictures lose their ppu and the plan does not say who converts their widths; fold F-1 and F-2
regression#4 CONFIRMED mobile/__tests__/useParcelLookup.test.ts:375 "expect(storyDoneOf({ ...q, elapsedMs: S - 1 })).toBe(false);" MED because the hook flip at STORY_MS is already pinned here from marks(), but the plan's lazy claim is false and the literal 39,790 flip is not pinned; fold F-8
regression#5 CONFIRMED mobile/__tests__/buildScene.logic.test.ts:224 "const rec: Record<number, Run> = { 1: { max: 109.5, from: 260, to: 400 }" MED because deleting the measured overlap case on a zero reading removes the guard of rowFix's grow-from-the-face behaviour; fold F-27
regression#6 CONFIRMED src/components/surfaces/web/sampleScene.ts:105 "const ISO_TH = [116, 108, 100, 92, 80, 70, 96, 100];" MED because deleting the web camera and angles leaves the plate placement and the fold landing unpinned; fold F-6 and F-7
regression#7 CONFIRMED mobile/__tests__/buildScene.logic.test.ts:77 "expect(BUILD_SEQUENCES).toHaveLength(BUILD_OPTION_KEYS.length + 1);" LOW because hasModel will read an unrun table length; fold F-28
regression#8 CONFIRMED mobile/__tests__/buildFrame.logic.test.ts:150 "expect(typedIn(src)).toEqual([0.5, 0.7, 0.3, 0.35, 0.7, 0.3]);" LOW because the F10 count must be re-measured in C2 after the thin functions move into buildFrame; fold F-29

FOLDS (for the planner; each replaces the text it quotes; each is decided; the decisions marked MINE are this grounder's readings, not operator rulings, each with its undo). F-5, F-12, F-6 (the sink line), F-11, F-34, F-35 and the task-16 note of F-38 are amended under RR-1306 to RR-1308; the amended text is marked.

Facts found while grounding that the lenses missed (they drive F-4 and F-6):
- The engine's modelSVG draws no block outline. st.glow is read only at buildScene.ts:488, inside the old region that C3 deletes. The mock draws that outline in page code (v34 page :6088-6090, before the model body). Without a fix, deleting the old region silently removes the amber block outline during the approach on the phone. F27 at buildFrame.logic.test.ts:343 would be red.
- The web's own modelSVG reads state the engine ignores: discScale, lane, block, sink and body. Plan 4.5 passes the web state straight to E.modelSVG.
- The engine's camera pins the plate at 0.672 x 424 points from the top (buildScene.ts:1446). With Hn set to the web stage height H (340, or 300 on a small phone), fy would be 0.838 or higher and the plate would sit near the stage bottom. That is why F-6 and F-7 set Hn to the phone view height.

F-1. (a) Line widths: the thin layer keeps the computed width pass with ppu. The attribute is used only after the operator's device pass proves it.
- Rule: RR-0787 and RR-0789 (thick perimeter lines), fix 754b094da, and RR-1221 (nothing cut). Standard 2.4 says the existing pattern is reused. The pass is MINE and pending the operator's device pass on the attribute (item 1 of F-35). If that pass shows SvgXml honouring vector-effect, a later card retires the pass by a ruling. Until then the pass stands.
- Section 3 and 4.2: add one pure function atScreenWidth(xml, ppu) in the buildFrame.ts thin layer. For every opening tag that starts with path or g, each stroke-width attribute x becomes Math.round((x / ppu) * 1e4) / 1e4. Ellipse and circle tags are left alone, so the disc edge .6 and the crowns .5 stay in model units, as the old code and test :334 have it.
- It is applied to three strings:
- the model string, with the ppu frameOf already computes (c.s x size.w / PHONE_VIEW.W, buildFrame.ts:364);
- the cover pictures, with ppu = the scale argument of thumbXmls (cover.thumbScale), keeping its cache key;
- the city string (see F-3).
- The pass is a string pass over engine output. No ported text changes.
- F26 to F28 stay as written (buildFrame.logic.test.ts:330-334, :343, :346, :359-361) with no re-pin. They multiply each width by ppu and compare with LN, so they now prove the pass. Add one case to F28 for the cover pictures' pass: the glow, edge, lot and trunk widths read at two thumbScale values. The city pin at :346 is kept.
- The web gets no pass. landing-sample.css:16 already gives every stage path a screen width through non-scaling-stroke, and the web cover pictures stay in model units as today.
- Replace: "buildFrame adds that attribute to the engine strings' path, polygon, ellipse and circle elements as one string pass."
- Replace: "MINE; undo: accept scaling lines and re-pin F26 to F28."
- Replace in 4.2: "modelSVG becomes E.modelSVG(th, st, E.piecesAt(s)) followed by the non-scaling pass. The ppu argument goes; buildFrame's own ppu stays for the city stroke prop."
- Replace in P3: the whole F26 to F28 sentence "They are re-pointed to "every drawn path carries vector-effect non-scaling-stroke and its width equals BUILD_STAGE.lines.<key>" (edge 0.7, lot 1.5, trunk 1.2, glow 1.5; rim 1.6, buildAnimation.ts:239)."
- New text: "They are unchanged: the pass divides each width by ppu, so width x ppu equals BUILD_STAGE.lines.<key> as before."
- Replace in 4.6: "read by the non-scaling assertions (F26 to F28)" with "read by the width pass and F26 to F28".
- Replace in section 17: "lines at screen width through react-native-svg's vector-effect support in SvgXml" with "the lines at screen width drawn by the computed pass".
- Undo: replace the pass by vector-effect on the drawn paths and re-pin F26 to F28, which is plan v1's reading.

F-2. Cover pictures and the return-member line: the rewire lands in C2, so every commit typechecks.
- C2 adds, inside the port, the one return member "thumbSVG, ISO_VB," after buildScene.ts:1466. The dated line in engine-port-record.json for it also moves to C2.
- C2 buildFrame.thumbXmls takes the picture from E.thumbSVG(i + 1) and applies atScreenWidth at the scale argument. It keeps the cache key and drops the ppu argument. buildFrame.ts reads ISO_VB from E.ISO_VB in C2.
- C2 also re-points F28 and the F28 case in F-1. At C2 the old thumbSVG export (with ppu) still exists below, but buildFrame no longer calls it. F28 is green at C2.
- C3 deletes the old thumbSVG and ISO_VB, then adds below END export const ISO_VB = ... and export const thumbSVG = (n) => loaderEngine().thumbSVG(n) (one argument). Nothing in buildFrame.ts calls them with two arguments by then.
- S8 (buildScene.logic.test.ts :153-157) reads thumbSVG(8) from the old export in C2 and from the wrapper in C3, unchanged.
- Replace in section 1.3: "No ported text changes." with "One line is added inside the port markers (the return member, C2), recorded in engine-port-record.json in C2; no other ported text changes."
- Replace in C3: "buildFrame.ts needs no edit: its thumbSVG and ISO_VB names now resolve to the wrappers." with "buildFrame.ts no longer imports thumbSVG or ISO_VB from buildScene.ts (C2); C3 adds no buildFrame edit."
- Replace in C3 Files: "the return-member line, and the thumbSVG and ISO_VB wrappers below END" with "and the thumbSVG and ISO_VB wrappers below END".
- Replace in C3 Files: "engine-port-record.json: one dated line for the return-member addition." (moved to C2).
- Replace in P2 :153-157: "S8: thumbSVG(8) from the wrapper (C3) or the old export (C2)." with "S8: thumbSVG(8) from the old export in C2 and from the wrapper in C3, same string".
- Conflict ruled to reading (a): the old export PHONE_VIEW at buildScene.ts:353 stays through C2 (C2 adds no PHONE_VIEW). C3 deletes lines 4-535 and adds PHONE_VIEW (= ENGINE_NUMBERS.PHONE_VIEW) below END. The web reads it in C4. The order of this ruling over F-6 is: F-6's "PHONE_VIEW below END (C2)" is read as C3.

F-3. The city string: the engine's city group carries its own stroke-width, which overrides the root prop.
- Facts: the old city group had no width (buildScene.ts:255-257); the port's has stroke-width .5 at :1053; the stage sets the width through the SvgXml root prop strokeWidth (BuildAnimation.tsx:198).
- C2: cityXmlOf removes the one attribute stroke-width=".5" from the engine city string, once, cached as today. The root prop stays the width source, frame.city.stroke = ST.lines.city / ppu.
- The pin at buildFrame.logic.test.ts:346 stays and F27's city.stroke x ppu stays.
- Add one F27 case: the city xml holds no stroke-width attribute on its group, and a planted copy that keeps it fails the same check (a red-detecting case).
- Web: unchanged. The web city goes into the stage through city.innerHTML and takes its width from the css rule; the .5 attribute is the same literal as before.
- Undo: re-pin :346 and let the city line scale (the thick-line defect), which is not recommended.

F-4. The block outline (the glow): a defect the lenses missed. The thin layer draws it.
- Add below END in buildScene.ts (C2) export const glowOf = (th, op, widthPt) => string. It runs E.setTheta(th), reads { BX0, BW, BD } from E.scope(), and returns the path d from E.flatD(BX0, BX0 + BW, 0, BD, 0.36), with fill none, stroke #e08a00, stroke-opacity f1(op), and stroke-width widthPt. This is the mock's own glow (v34 :6088-6090).
- buildFrame frameOf prefixes glowOf(th, st.glow, LN.glow) to the engine model string when st.glow > 0.001, then atScreenWidth runs over the whole string, so the glow width is LN.glow / ppu exactly as the old code drew it. Pass LN.glow raw into glowOf, and let the pass divide it. Document that.
- The web uses the same glowOf for its block state (F-6), so there is one copy.
- Pin: F27 :343 (GLOW regex) stays unchanged and now proves the outline survives the C3 deletion. Add a case that at a time before blockGlow.in the xml holds no glow path.
- Replace in 4.2: the "modelSVG becomes ..." sentence (see F-1).

F-5 (AMENDED under RR-1306 to RR-1308). (b) The web cover pictures: the sample on the new engine looks like the mock, so the engine's own look stands; the wrapper changes only what is not look.
- Rule: RR-1306, RR-1307 and RR-1308 (the operator: the mock is the web version and the sample report should look like it, an exact replica apart from the database). The mock wins over the landing's earlier pinned look (RR-0545, RR-0546); sample content stays illustrative (RR-0601 to RR-0603); the page around the sample (Daylight, layout, words) is not changed. RR-1248 (one engine) fixes where the geometry comes from.
- Plan 4.5: sampleScene.ts exports its own thumbSVG(n) = the engine string for n (0 draws the existing house) after these string edits only:
- the root tag becomes <svg class="rc-svg" viewBox="..." preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">, with attributes in exactly the order :737 matches (class, aria-hidden and focusable are for the css and accessibility, not look);
- url(#soft) and url(#softer) become url(#lsa-soft) and url(#lsa-softer) only if the C4 red run shows a duplicate or dangling id; the iso thumbs draw no filter (buildScene.ts:522), so this edit is expected not to be needed.
- The crown fill mapping to lsa-sage is removed: the engine's crown fill and stroke stand.
- Pins: :737 (the root tag) stays as written. :826-834 are re-pinned to the engine's measured strings with the prior pins in comments, each change named in c4-before-after.txt; :827-828 (#d98a00 at 1.3, buildScene.ts:1313) are expected to hold; a warm colour in the loop at :832-834 is accepted only where it comes from an engine row. :835-838 and :841 (the lsa defs svg, the lsa-sage, lsa-sph and lsa-soft gradients and filter, and the css rule at landing-sample.css:79) are re-pinned: when a grep finds no url(#lsa- consumer after C4, the defs svg in LandingSampleAnimation.tsx and that css rule are removed and the pins assert their absence.
- Geometry (angles, rows) is the engine's. BUILD_THUMB_ANGLES equals ISO_TH (buildAnimation.ts:79 and :315 against sampleScene.ts:105), so the picture angles do not change.
- Add one C4 case to web-landing.ui.test.tsx: every url(#X) in the rendered .lsa markup has an element with id="X" in the same container (no dangling reference).
- Files line: landing-sample.css joins it (the Files line has 23 paths). LandingSampleAnimation.tsx is on it for the defs removal. The readers of landing-sample.css are listed in section 9: the pins at web-landing.ui.test.tsx:840-841, report-page.ui.test.tsx:727-730 (reads css :104-105 as adjacent lines, unaffected by removing :79) and src/app/globals.css:6 (imports the file whole).
- Replace in 4.5: "thumbSVG is re-exported from buildScene.ts (web-landing.ui.test.tsx:26 imports it from sampleScene)." with "sampleScene.ts exports its own thumbSVG(n), the engine string with the root-tag edit of F-5; web-landing.ui.test.tsx:26 still imports it from sampleScene".
- Undo: restore the wrapper's crown mapping (fill url(#lsa-sage), stroke rgba(92,104,72,.18)) and the defs from the prior lines kept in comments, and ask the operator to re-pin :737 and :826-838 with the look change named.

F-6. The web player's model state and camera inputs.
- Replace in 4.5: "The player calls E.thetaAt(te), E.camAt(te, { W, H, K, Hn: H }), E.piecesAt(te) and E.modelSVG(th, st, pcs, iso)." with the following text.
- The player calls E.thetaAt(te), E.camAt(te, { W, H, K, Hn: PHONE_VIEW.H }), E.piecesAt(te) and E.modelSVG(th, st, pcs, false), with te = engineTimeOf(t, ns).
- Hn is the constant phone view height 440, not the live stage height. The engine's pin is held in points from the top (buildScene.ts:1446), so with Hn = H the plate would sit at 285/H of the stage, 0.838 on the 340 point stage. With 440 it sits at 0.6475 of any stage height, the same fraction as the phone loader.
- K keeps today's formula min(W / 358, H / 360) (sizing, not look).
- buildScene.ts exports below END: loaderEngine, glowOf and MODEL_ROWS (= ENGINE_NUMBERS.BUILD_SEQUENCES.length, a number read at import, which builds no engine) in C2; PHONE_VIEW (= ENGINE_NUMBERS.PHONE_VIEW) in C3 (reading (a)). The web reads PHONE_VIEW.H and MODEL_ROWS from there and imports no other file than buildScene.ts (scope ruling 4).
- The web's ModelState maps to the engine's state as follows:
- dz, g, disc, plinth, lot, ctx and fill pass by name.
- block becomes a glowOf(th, block, 1.5) prefix, with no ppu because the css rule gives screen width.
- body below 0.999 wraps the engine string in a group with opacity f1(body).
- sink, discScale and lane are not read by the engine and are dropped. Each is listed in the before and after record (F-9) as the mock's look under RR-1306 (amended; it was an operator look pass).
- The engine's camera uses its own rows and stops. That is the one-engine ruling (RR-1248, RR-1278) and the look-like-the-mock ruling (RR-1306). The visible effect is listed in F-9 and checked in F-35.

F-7. (c) The landing camera: the pins that make the fold land in its cover cell.
- Add one exported pure function in sampleScene.ts, webCameraOf(te, W, H) returning { s: c.s x K, fy: c.fy, ts: c.ts, y: H x c.fy }, with K = min(W / 358, H / 360). The player's render calls it.
- C4 tests (web-landing.ui.test.tsx), each at (W, H) of (358, 440), (330, 300), (390, 340) and (1100, 340), for ns [1 to 8], [6, 7, 8] and []:
- Every 100 ms of web time from 0 to the web fold, the values of webCameraOf(engineTimeOf(t, ns), W, H) are finite, with no NaN.
- For engine time at or after BUILD_TIMING.options.start - reframeLead + reframeDur (7630, read from ENGINE_NUMBERS, not typed), fy equals 0.672 x 424 / 440 to 6 places and 0.5 x H is at most y, and y is at most 0.75 x H. This pins the plate's vertical place inside the stage.
- At the web fold, thetaAt of the engine time equals ENGINE_NUMBERS.BUILD_THUMB_ANGLES[last built n - 1] to within 0.05 degree (the player rounds theta to 0.05 steps, sampleScene.ts:646). For [1 to 8] and [6, 7, 8] the last built is 8 and both sides are 100. Measure and keep the prior ISO_TH value in a comment. A difference above 0.5 degree goes to the grounder at E2.
- THUMB[i].p (the target point inside a picture, sampleScene.ts:611-617) is set to [0, 0] for every cell. The engine's ts is the plate centre (0, -dz) (buildScene.ts:1426), and the picture is drawn with dz 0, so its plate centre is the projection origin. Delete optFrame and the SPECS arrays with it.
- jsdom has no layout, so the cell landing itself cannot be proven by a test. It is an operator look item (F-35) in a browser at 360 and 1280 pixels wide.
- Undo: keep optFrame for THUMB only, rewritten over E.proj, E.setTheta and E.specAt, which keeps the old box-centre target at about +1,500 characters.

F-8. (d) Engine construction at import and the hook's STORY_MS proof.
- Rule: buildFrame.ts:33 builds the engine at import (marks() reads E.marks()), and useParcelLookup.ts imports buildFrame, so the phone builds it when either first loads. The plan's word lazy is false for the phone.
- The cost is accepted. An engine that throws fails every phone test at import, so it cannot ship (the parity frames run first).
- The web never imports buildFrame. loaderEngine() builds at startSample's first call. hasModel reads MODEL_ROWS (F-6), so the server render of sceneOptionsOf builds no engine.
- Replace in 4.3: "loaderEngine is lazy: let L: Engine | null = null; export const loaderEngine = (): Engine => (L ??= makeEngine())." with "loaderEngine is a memoised getter: let L: Engine | null = null; export const loaderEngine = (): Engine => (L ??= makeEngine()). The phone builds it at the import of buildFrame.ts (const { T_FOLD, HOLD_AT, HOLD_MS, STORY_MS } = marks(), buildFrame.ts:33) and so at the import of useParcelLookup.ts; the web builds it at the first call inside startSample."
- Replace in section 14, read error: "loaderEngine() is lazy, so its first construction happens inside a frame or inside startSample." with "A throw while the engine is built happens at the import of buildFrame.ts on the phone (every phone test fails, deterministic, so it cannot ship) and inside startSample on the web, where the effect fails as before and the landing keeps its server markup (fe.54: the static sample stays, no blank)."
- Replace in 4.5: "hasModel reads ENGINE_NUMBERS.BUILD_SEQUENCES.length at its first call." with "hasModel reads MODEL_ROWS (buildScene.ts below END, ENGINE_NUMBERS.BUILD_SEQUENCES.length)."
- The hook proof is mobile/__tests__/useParcelLookup.test.ts:375-376 (storyDoneOf false at S - 1, true at S), re-pointed in P5 so that S comes from buildFrame's marks().
- Add one case in the same file with literals: storyDoneOf false at elapsedMs 39789 and true at 39790, and marks().STORY_MS toBe 39790.
- It proves the hook reads the thin marks() and not the engine's 38,770.
- C2 commit message records the phone wide-set wall time before and after C2. A rise above 25 percent goes to the grounder at E2.

F-9. (e) What visibly changes in the loader, the before and after record, the hold link and the renovation line.
- Section 12 (Reality-2) and 4.2: add the sentence "The camera at rest is identical: fy = 0.672 x 424 / 440 and the stops and scales equal the old BUILD_STOPS and restScales. The pieces' rows move: the engine paces every piece's start and duration by BUILD_PACE 2 (buildScene.ts:751), so the label times (firstInAt, titleAt), the landing times and the counter's illustrative sample numbers change. The cover pictures come from the engine's thumb string at the same angles. The block outline is drawn by the thin layer (F-4)."
- C2 writes docs/reports/red-evidence/MF-151/c2-before-after.txt with one row per moved pin: file:line, old value, new value, and a one-line judgement against the mock engine's row. The rows are:
- S11 firstInAt [240, 600, 400, 500, 560, 520, 0, 240] and S11 titles;
- S12 grow and overlap;
- S14 sample sizes [3184, 3184, 2198, 3184, 2476, 2847, 2045, 3484];
- the :197-:200 time arrays and F3 :219;
- the camera at eight times, old camAt against E.camAt(t, { W: 358, H: 440, K: 1, Hn: 440 }) (expected equal; UNVERIFIED until run).
- A measured value is not accepted by reflection. Each new value is checked against ENGINE_NUMBERS rows (buildAnimation.ts:315 on). The commit message carries the counts only.
- Add one assertion at S2 (:81): marks().STORY_MS equals loaderEngine().marks().STORY_MS plus max(0, BUILD_TIMING.list.end + BUILD_TIMING.list.beat - (loaderEngine().marks().T_FOLD - BUILD_TIMING.fold.clear)). A retune of list.end can then not desync the hold from the engine's marks. The literal 39790 pin stays.
- Section 12 Reality-3 and 13: add the line "o9 to o13 draw the existing house on the loader and the landing (cover thumbSVG(0), no build step), which differs from mock v34's renovation loader (v34 :3672 and :4005 play RENO rows in place of the eight options) until task-537." The notes of F-38 are on the cards before the fold check (D2).
- Renovation options: keep the eight rows and hasModel (A4 point 2g, RR-1221: nothing cut, the renovation loader is task-537's card). The singleton loaderEngine() has no reno hook. The F-38 note says task-537 turns it into a keyed getter.

F-10. (f) Motion frames: coverage added; frame and byte count re-priced.
- The mock's motion.js reads none of guardWindow and noSpin (v29-motion.js: 0 hits). They are page code, so they are not exercised and the plan says so. grow is read by rowFix, covered by the scene frames (task-562).
- Add two synthetic tracks to 4.7:
- M9, locked, w 390, anchor 'end': the real loader's run, th keyframes at BUILD_CAMERA_V4 stops and lz at its scales (ENGINE_NUMBERS), one move per option every 3450 ms from 7000, rests of 400 ms, ending at the 34,600 fold. About 35,000 ms. The sampler writes no stored arrays.
- M10, unlocked, w 390: th 0 to 20 over 300 to 1000 ms, then rest to 1500. The 700 ms is under needT 1.025 s (the acceleration ceiling binds where the speed ceiling needs 0.68 s), so f is above 1.
- Records: knots 1, govern 1 and at at 12 times 1 each, so 3 per track. The total becomes 93 records (6 more).
- Bytes: 13,000 expected / 24,000 high become about 14,800 / 26,500.
- Replace in 4.7: "Total 87 records. Bytes expected about 13,000, high 24,000 (high if any list must be stored whole for a readable failure)." with "Total 93 records. Bytes expected about 14,800, high 26,500 (high if any list must be stored whole for a readable failure)."
- Replace in section 8: "motion.parity.json: 13,000 / 24,000" with "motion.parity.json: 14,800 / 26,500".
- Add to 4.7: "Not exercised: guardWindow and noSpin (page code, not read by the motion file); grow is covered through rowFix by the scene frames."

F-11 (AMENDED). (g) SIZE re-priced after the folds and RR-1306, against the stop of 340,000.
- Added by the folds, as expected / high (characters in the review diff; red evidence counts):

| Fold | Added (expected / high) |
|---|---|
| F-1, F-3, F-4 (pass, city string, glow, F28 and F27 cases) | 4,000 / 7,000 |
| F-5 (web wrapper and its tests; palette mapping gone, RR-1306) | 3,000 / 5,500 |
| F-6, F-7 (state map, webCameraOf, pins) | 3,500 / 7,000 |
| F-8 (hook case, comment edits) | 500 / 1,000 |
| F-9 (before and after record, hold assertion) | 3,000 / 6,000 |
| F-10 (frames) | 1,800 / 2,500 |
| F-12 (clamp and tests; scale gone, RR-1306) | 800 / 1,500 |
| RR-1306 (pace and look re-pins, the seek and fold pins, the defs and css removal) | 3,000 / 5,500 |
| F-19, F-27 to F-29, F-32 (assertions) | 2,500 / 5,000 |
| F-30 (property block) | 2,500 / 5,000 |
| F-25, F-26 (comments, P9 form) | 1,200 / 2,000 |
| prereg growth | 1,000 / 2,000 |
| Total added | about 28,000 / about 51,000 |

- Replace in A1 (section 10): "re-measured here at 176k/270k (section 8)" with "re-priced after the grounder folds and RR-1306 at about 204k / about 322k (section 8)".
- Replace in section 8: "Total: about 176,000 expected / about 270,000 high, against the stop of 340,000" with "Total: about 204,000 expected / about 322,000 high, against the stop of 340,000".
- Replace the path: "Expected path of the readings: C0 8.4k, C1 50k, C2 72k, C3 126k, C4 176k, C5 178k." with "Expected path of the readings: C0 9.4k, C1 53k, C2 89k, C3 144k, C4 202k, C5 204k."
- Replace: "or any reading over 270,000 (the high)" with "or any reading over 322,000 (the high)".
- The high does not pass the stop. It is under the stop by about 18,000. On the plan's measured basis, nothing is cut.
- On the A4 registration basis (222k / 312k) the same folds would give a high of about 365,000, over the stop by about 25,000. I rule the plan's measured rows stand: A4's rows were priced before the measurements, and the plan measured sampleScene 31.6k against 33.2k, buildFrame 28k against 33k, and tests 79.5k against 118k.
- If a reading passes 15 percent over its path or passes 322,000, E2 applies. Options then are:
- the grounder re-prices;
- the stop is the operator's, and RR-1297 is the precedent (355.9k accepted on card 4);
- no split (RR-1238, RR-1305) and nothing cut (RR-1221).

F-12 (AMENDED under RR-1306 to RR-1308). The time map: the landing takes the engine's pace; engineTimeOf stays only as the subset seam, with the clamp and the tests (MINE; undo below).
- Rule: RR-1306 says the sample on the new engine looks like the mock, and the operator confirmed it whole in RR-1307 and RR-1308 (the mock is what the sample report should look like, an exact replica apart from the database). The mock engine's BUILD_TIMING.options.each is 3450, so the pace is part of the look. TIMING.options.each is read from ENGINE_NUMBERS.BUILD_TIMING.options.each and never typed. The web fold moves from 26,200 ms to 34,600 ms (7,000 + 8 x 3,450, 8.4 s longer), which equals E.marks().T_FOLD. The earlier reading (keep 2400 each and run the engine 1.4375 times faster) is withdrawn.
- engineTimeOf (4.5), with n = ns.length: if n is 0, it returns min(t, E.turnStart(1)); before TIMING.options.start (7000) it returns t; in web option i (0-based) it returns E.turnStart(ns[j]) + (t - (TIMING.options.start + i x TIMING.options.each)), with j = min(i, n - 1), so the scale is 1 and on a full set the map is the identity; after the web fold it returns E.turnStart(ns[n - 1]) + E.each + (t - webT_FOLD). For ns ending in 8 this equals E.marks().T_FOLD + (t - webT_FOLD).
- C4 tests (section 7): controller.TIMING.options.each equals ENGINE_NUMBERS.BUILD_TIMING.options.each (3450; prior 2400); engineTimeOf(8200, [1..8]) is 8200; engineTimeOf(webT_FOLD, ns) is E.marks().T_FOLD (34600); engineTimeOf(5000, ns) is 5000; for ns [6, 7, 8], web option 1 maps into E.turnStart(6); ns [6, 7, 8] is finite at every option window boundary and 1 ms either side; ns [] is finite.
- Re-pins in web-landing.ui.test.tsx (prior pins in comments, each change named in c4-before-after.txt): :583 timesOf 26200, 27450, 29250 become 34600, 35850, 37650 (the lane measures; offsets over the fold as before); the seeks at :630-:680 keep their offset in the window: 10400 to 11450, 14100 to 17250, 24800 to 32150, 26100 to 34500, and the NaN loop :664 to [9500, 11450, 13900, 14100, 15100]; the 5 s seek (scaleX 0.182, before options.start) and the end figures 4,137 and 5,420 are unchanged.
- Visible effect: the landing's build runs from 7 s to 34.6 s instead of to 26.2 s. The sample's pace equals the phone loader's.
- Undo: restore the scale E.each / TIMING.options.each and each 2400, with the prior pins kept in comments.
- Replace: "MINE: the time map, with undo: adopt the engine's 3450 (task-16's call)." with "RR-1306 to RR-1308: the pace is the engine's; the time map is the subset seam (F-12 as amended). Undo: restore the scale and each 2400, with the prior pins."

F-13. The subset approximation: keep the sentence in 4.5 and add "named in the task-16 note (F-38)". The sample's T13 (o6, o7, o8) is a landing demo and no ruling rules it.

F-14. The RR-0769 citation.
- Replace in 1.2: "That breaks RR-0769 (6) "no roll-back" and R2 (roll to the sample), which the repo's rollerAt honours" with "That breaks RR-0769 Ruled item (6), retire the roll-back (the counter never rolls back down), and the roll to the option's sample that task-499 labelled R2 (a plan label in buildFrame.ts:12, not a ruling), which the repo's rollerAt honours".
- rollerAt stays a thin function in buildFrame.ts. It is MINE as a finding against A4's four-function list, with the undo of adopting the engine's rollerAt and re-pinning S5 to S7.

F-15. The motion frames' placement and the mocks roles: wording.
- Replace in section 3: "The motion frames go into a new motion.parity.json (ruling 2e allowed both)." with "The motion frames go into a new motion.parity.json (the scope grounder's point 2e, a reading and not an operator ruling: a new motion.parity.json plus role entries in scene.parity.json mocks). The roles engine, motion and settings are already in scene.parity.json at :3, so the note's mocks-list requirement is met with no edit."
- Replace in section 3: "scene.parity.json "mocks" already holds the roles engine, motion and settings (scene.parity.json:3). Nothing is added there." Keep it; it is true.
- The port record's motion entry (engine-port-record.json:32) takes the portedTo append and the scope extension in C1, as section 2 says. No change there.

F-16. A3 and B4. Replace "No FE id is claimed." with "No FE id is claimed: no register row is added (B4), so no FE id is due at plan time; the FE ids in the prereg rules are existing rows."

F-17. M4 and M5.
- M4: add "Inline literals occur only inside the buildFrame.ts maths region (the report-no-maths scope); none sit in a component or a prop binding."
- M5: keep the command "git diff --numstat <C0 parent>..HEAD -- mobile/src src/lib src/components", which is the standard's three trees (src/lib reports zero). Add a second command, "git diff --numstat <C0 parent>..HEAD -- mobile/__tests__ src/tests", labelled tests.
- M5, deleted and kept: add "M5 is read with AC10 and item 3 as the scope ruling's point 3 amends them: sampleScene.ts is named kept (its engine copy deleted); recorded at close".

F-18. M2.
- Replace "If 'checking' draws no loader, M2 is recorded as not applicable with that evidence." with "The compare run before C2 and the run at close decide M2; each failed pair the card causes is fixed or ruled, and the loader frame diff is recorded. A third run is made after C2 lands and before C2 closes, on the slow state, and its result recorded."
- The runs write under docs/reports/lanes/<date>/mcadoptmotion/compare, which is exempt. The summary lines of each run are copied to docs/reports/red-evidence/MF-151/m2-compare-before.txt, m2-compare-c2.txt and m2-compare-close.txt.

F-19. E1 additions.
- E1 runs the phone coverage (npm --prefix mobile run test:ci, without coverage=false) at the first edit and at close. The percentage is recorded against Spec 90 section 10's 80 percent threshold, in docs/reports/red-evidence/MF-151/e1-coverage.txt and close-coverage.txt.
- Before any Green Light, E1 writes a 5 to 10 item self-skeptical checklist from the spec section that governs the change, walks each item against the actual files, and lists 3 to 5 sibling bugs that could share a root cause (Spec 00 section 11 Pre-Review Self-Checklist).
- The E1 root-typecheck probe records the error count for the port region (buildScene.ts 536 to 1486) separately from the old region (4 to 535), which C3 deletes. The first green C4 run constructs the engine in the web-landing test.

F-20. Lens set, estimates and the 5.6 line.
- Replace in C3: "Seats asked as in standard section 3. Result: owed." with "Seats asked as in standard section 3 (integration, reality-check, regression); the lens set is the one scripts/analysis/rule-lists.mjs lensSet returns for this task (the review at hand ran it), with the separate plan grounder. Result: owed."
- Replace in section 8: "Estimates are mine unless marked measured." with "Each size line is GUESS unless it names its measuring command: the three deleted-line rows and the file sizes are MEASURED (wc -c and sed -n at 2d43a3305); every other band is GUESS. Time estimate (GUESS): C0 0.5 h, C1 3 h, C2 5 h, C3 1.5 h, C4 4 h, C5 0.5 h."
- Replace in section 13: "The Expo web target's react-native-web gap in the linked mobile/node_modules: environment, named in 4.8, no card. Raised to the orchestrator." with "The Expo web target's react-native-web gap in the linked mobile/node_modules (source: the mcadoptengine lane REPORT.md): plan-protocol 5.6 does not apply, because it blocks neither this plan nor this card; named in 4.8; raised to the orchestrator."

F-21. In section 10, add "Frontend Boundary Check: the prereg file under scripts/analysis/bylaw-validation/coa-expected/ is the CoA record the card's Files line names (task-562's f03f55e00 did the same); no pipeline script, migration or scripts/lib file changes (Spec 00 section 10.2)."

F-22. fe.47 and fe.53 wording.
- Section 1.1: add "ENGINE_MOTION and ENGINE_SIZES sit in mobile/src/constants/buildAnimation.ts, the data module; the thresholds are data there and none is typed in a src module (fe.47: OWED, its lock owed)."
- Section 9: add "fe.53 is prose-only: Spec 126 is not changed (trap 4), so the landing page's row (11b.3 at 126:987) and the 11b.7 words (126:1070) are not changed by this card; the landing's look follows the engine and the mock (RR-1306, F-5). Waived by the plan grounder."

F-23. Section 4.5: add "The scene draws no sponsor box. The sponsor slots are drawn by ReportView.tsx from the sample json for the shown options; this card changes neither and the shown set (thirteen cards, web-landing.ui.test.tsx:815) is pinned and unchanged."

F-24. Replace in 1.1: "The return members liftH, rowFix, restsOn, growU, ease and PV are imported from '@/lib/buildScene' (buildScene.ts:1481-1485) and never copied." with "The return members liftH, rowFix, restsOn, growU and ease are imported from '@/lib/buildScene' (buildScene.ts:1481-1485) and never copied; makeMotion reads PV from its R.PV (ENGINE_MOTION.PV), the one source."

F-25. C3 edits the comments in buildAnimation.ts (:1-19, :43, :78, :94, :104, :145) that name sampleScene.ts's deleted engine copy.

F-26. P9 assertion form: replace the text search of sampleScene.ts for Option 2's piece strings with a numeric deep-equal on ENGINE_NUMBERS.BUILD_SEQUENCES[2].pieces for the six pieces (f1 to f4 and roofF2, with their grow, drop and u and d values) and the out map. Keep the prior strings in a comment.

F-27. P2 S12: do not delete the second case. Replace "If all eight options measure 0, the second case is deleted with the reason" and its whole sentence with: "The overlap case (buildScene.logic.test.ts:224) is kept: the first case widens to options 1 to 8 and the measured values are pinned with the prior pins in a comment. A planted case is added: a copy of the rows with one block shifted must report more than 0.5 m3."

F-28. Add to T13 (:902): ENGINE_NUMBERS.BUILD_SEQUENCES.length toBe 9 and MODEL_ROWS toBe 9, and o9 not built. No planted 10-row copy, because hasModel reads a number, not a table.

F-29. P1: F10's count is re-measured in C2, after the moved thin functions land in buildFrame.ts. Replace "survives" for C2 with "re-measured in C2; the count after the move is named".

F-30. Add a property block to src/tests/property/buildFrame.property.test.ts (C2, root vitest):
- wrap(x) is in [-180, 180) and wrap(x + 360) equals wrap(x).
- ease(0) is 0, ease(1) is 1, ease is monotone and clamps outside 0 and 1.
- allow(needT(d, L), L) is at least |d| minus 1e-9, needT is monotone in |d|, and allow is monotone in T.
- For arbitrary unlocked single-channel tracks, every governed move lasts at least needT of each channel's travel, f is at least 1, and moves are time-ordered.
- SIZE.cls is monotone in height.
- The bounds: wrap is [-180, 180), and ENGINE_MOTION turn and turnAcc are the ceilings the duration property reads.

F-31. Section 4.7 generator: it writes its temp file in the scratch folder (the lane's mcadoptmotion folder, same volume) and copies it over motion.parity.json only after the whole run succeeds. A failed run leaves nothing in mobile/__tests__/fixtures/engine/. The lane checks git status clean for that folder before staging C1.

F-32. Add to the C2 buildScene.logic tests: E.camAt at t at or after 7630 with Hn 440 and Hn 480 gives fy x Hn equal to 0.672 x 424 in both. Add a plan line: "SIZE has no caller on screen until task-564 or task-568."

F-33. makeMotion's parameter is typed { [K in keyof typeof ENGINE_MOTION]: number }, so { ...ENGINE_MOTION, turn: 56 } in p2 and knotTurn 2.5 in p3 typecheck under the phone tsconfig.

F-34 (AMENDED). Section 12: add ruled lines from this grounder: the web takes the engine's pace and the time map is the subset seam (F-12, amended under RR-1306); the computed width pass is kept (F-1); rollerAt, sampleOf, titleAt, lotFillAt, sceneAt, marks and glowOf are thin functions (F-4, F-14); the web wrapper changes only the root tag and, if needed, filter ids, and the engine's palette stands (F-5, amended).

F-35 (AMENDED). Section 17 operator-only list, replacing "It is not a close gate" and its device-pass sentence:
- Operator-only items (device pass, none is a close gate):
1. The phone device pass on Hermes. It checks the loader's line widths at screen width, the motion code running, and whether react-native-svg's SvgXml honours vector-effect (to retire the pass). Pass mark: 30 frames a second with no stall over 100 ms on a Release build (Spec 90 section 12, 2026-12-04). Figure recorded in docs/reports/red-evidence/MF-151/device-pass.txt.
2. A browser look at the landing at 360 and 1280 pixels wide. It checks that the sample reads like the mock (RR-1306): the fold landing in its cell, the plate's vertical place, and the engine's pace, with the turntable scale-in, lane slide and neighbour sink dropped.
- The default is built and pending these items. If either pass finds a fault, the lane's fix is a follow-up under the same card ruling.

F-36. Section 13: add "report-no-maths.logic.test.ts:82 and the FE-05 note call sampleScene.ts the one web scene engine module; after this card it holds the glue and the player. The correction is owned by task-16 (note F-38); no edit here."

F-37. Section 9: add the trace of the deleted rows' importers, one per line: buildScene.ts (old region), buildScene.logic.test.ts (:23-27, :77-115, :191-192) and buildFrame.property.test.ts (:35-67). No other importer exists in mobile, src, scripts or docs/specs. The git grep at the head of this ruling finds no others.

F-38 (task-16 note AMENDED). NOTES OWED on other cards. The orchestrator writes these on the board before the fold check (D2); the lane writes none.
- task-564 (A4 text): "ADOPT.ENGINE-2 keeps the old loader's hold (HOLD_MS 1020), list end 35,000 ms and STORY_MS 39,790 as buildFrame.ts inputs over the engine's marks (STORY_MS 38,770); this card adopts the mock loader's timings and re-pins them."
- task-568: "ADOPT.ENGINE-2 keeps eight model rows and draws nothing for o9 to o13 (hasModel reads MODEL_ROWS); the report's 13 options against the engine's 8 rows, and the stage-height gap (camAt4 takes Hn; the loader and the landing pass the constant 440), are task-568's."
- task-537: "ADOPT.ENGINE-2 builds one default engine, loaderEngine(), with no reno hook; the renovation loader of mock v34 (:3672, :4005) needs a second instance built with EngineReno (buildScene.ts:546-557) selected per lot, so loaderEngine() and the module constant E in buildFrame.ts must become a keyed getter; o9 to o13 draw the existing house until then."
- task-16: "ADOPT.ENGINE-2 moved the landing onto the one engine at the engine's own pace (each 3450, RR-1306), so the sample looks like the mock; engineTimeOf now only maps a built subset onto the engine's rows, and its web fold is 34,600 ms (prior 2400 each, 26,200 ms); on a built subset (T13) the engine grows an option from its own previous row; the sponsor boxes are drawn by ReportView.tsx and the sample json, not by the scene; report-no-maths.logic.test.ts:82 and the FE-05 note still call sampleScene.ts the one web scene engine module and need rewording."
- task-562 (folded; optional record): "task-563 deletes the old region above ENGINE CORE PORT BEGIN; the markers stay; S9 and S9b merge."

SIZE (re-priced, F-11): about 204,000 expected / about 322,000 high, against the stop of 340,000 (under by about 18,000). Path: C0 9.4k, C1 53k, C2 89k, C3 144k, C4 202k, C5 204k. Decision point: any reading over 322,000. No split (RR-1305); nothing cut (RR-1221).

OPERATOR-ONLY: the phone device pass on Hermes, with the 30 frames a second and 100 ms pass mark, and one browser look at the landing at 360 and 1280 pixels (F-35). Nothing else needs him. The pace and look are ruled (RR-1306 to RR-1308). The split is not asked (RR-1305: one card). The defaults are built and pending those items.

NOTES OWED: the five notes of F-38 above (task-564, task-568, task-537, task-16 as amended, task-562 optional). The orchestrator writes them on the board; the lane writes none.

UNVERIFIED:
- That the root tsc accepts the 80k of ported text, and that next build resolves the import (E1).
- The measured values of S11, S12, S14 and F3 :219 on the engine rows, and that S1 length is 9, S7 :147 is 0 and the S13 cycle delta is 0 (C2).
- The engine iso palette against the re-pinned :826-838 (measured at the C4 red run, RR-1306).
- Whether camAt at Hn 440 reproduces old camAt pixels at all eight times (expected equal; C2 record).
- Whether the engine's thetaAt at the fold equals the thumb angle to 0.05 degree (C4).
- The re-pinned jsdom seeks at 11.45 s, 17.25 s, 32.15 s and 34.5 s under the engine's pace, and the offsets +1250 and +3050 over the fold (C4; the lane measures them).
- Whether the C4 grep finds no url(#lsa- consumer, so that the defs svg and the css rule at :79 can be removed (C4).
- Whether SvgXml honours vector-effect (the device pass); the pass does not depend on it.
- The order of the pinned lines inside the v34 page; the position of Spec 126 11b.3's landing row and 11b.7's words (read only as headings).
- That the plan length after the folds passes the standard's A1 figure of about 70,000 characters; no split applies (RR-1238, RR-1305).

Plan: task-563 sha256:25ca37845fc0
