/** @jest-environment node */
// SPEC LINK: docs/specs/02-web-admin/128_surface_standard_policy.md §2.1 exception 4 (animation motion is client-side),
//            docs/specs/03-mobile/98_mobile_testing_protocol.md (pure logic tests under mobile/__tests__),
//            docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-05 (the counter rests on the server's text)
//
// task-492 C1 (MF-111; PLAN-492-v1 section 4 C1 with folds F6 and F17): the pure frame of the phone's loading animation (mobile/src/lib/buildFrame.ts).
// F1 elapsedAt never below 0 and clamped to STORY_MS (F17); F2 the option up is optionAt; F9 the by-law card rolls the roll rows and ticks the settled
// ones; F10 the file types no number of the timing table; F11 each engine string has one svg root (F6); F15 the story ends before the hook's give-up.
// task-499 F (MF-114; PLAN-499-v4 section 6 F; the approved Mock 10, RR-0757): re-pins and new cases. The counter rolls by a quartic ease-out, never
// above its target and never back down (RR-0769 (6) "retirn the roll back", retiring RR-0580's roll-back): F4-F8, F12-F14 re-pinned to alertOf (no
// figure: roll to the sample, then Achieved, R2; the form fixed at the landing). F3 the swap at the first new block (L1); F16 the hold; F17-F22 the
// fixed check list (RR-0770, RR-0750 (3), RR-0756 (1) (2)); F20 the alert forms and pulses; F23 glow, flip and growth; F24 the list window; F25 the
// ready line's parts.
// task-510 C1 (MF-133; PLAN-510-v3b section D; RR-1017, RR-1018): F29 option 8's picture as the flip's target and the cover pictures' scale equal their
// derivation from the page cover's classes (typed here: column 430 and 16 a side, cover 14 a side and 16 below, the glance item 31.5 % and 147 high,
// the picture 56 high, the fit's 20); F30 the room, the grown stage (never below its base) and the Reduce Motion stage. Re-pinned for the planned code:
// F10 (flipOf's 0.5 leaves; prior pin [0.5, 0.7, 0.5, 0.35, 0.7]), F23 (flipOf takes the target in points, stageGrowOf returns stageH; prior
// {share 1, listH 0, listOpacity 0, stageExtra 186}) and F28 (the picture's points per unit in the page glance item, at fit 1 with no cover measured).
// task-550 (MF-137; light path, Spec 137 7.1; RR-1102, RR-1132; Mock 10 small-pages-v9/loading.html :111, :148, :91, :350-358, :8769-8784, a reference
// never copied): the loading cover is laid out at the mock's card width min(340, stage) with three equal left-aligned columns (option 8 the middle
// item of the last row), its title 18 pt on screen by the four-pass fit and its title line on the bubble title's line, never above 4 pt from the stage
// top; the room takes the list window's 16 pt gap. Re-pinned: F10 (the caption's two 0.3 shares now equal BUILD_STAGE.cover.markGap by chance; prior pin
// [0.5, 0.7, 0.35, 0.7]), F28 and F29 (cw 340 for the page column, the item 152 high, option 8 in the middle column, the title-line placing; prior: the
// column min(W, 430) - 32, the item 147, option 8 at the right, the cover centred), F30 (the room less 16). New: F31 the fit loop, F32 the list size key.
import fs from 'node:fs';
import path from 'node:path';
import { BUILD_LIST, BUILD_OPTION_KEYS, BUILD_STAGE, BUILD_TIMING } from '@/constants/buildAnimation';
import { engineFor, glowXOf, loaderEngine, makeEngine } from '@/lib/buildScene';
import { SEMI_CONTINUE_WAIT_MS } from '@/lib/semiQuestion';
import * as frameLib572 from '@/lib/buildFrame';
import {
  alertOf, atScreenWidth, blockGlowOf, cityXmlOf, drawLotOf, INTERIOR, elapsedAt, figureOf, frameOf, groupDigits, listAt, listSizeOf, markXmlOf,
  marks, readyParts, roomOf, sampleOf, sceneAt, stageGrowOf, STILL_FRAME, stillFrameOf, storyOver, titleAt, wordmarkParts, type AlertView,
  type ListWords, type StoryRow,
} from '@/lib/buildFrame';

// task-563 C2 (MF-151; PLAN-563-v4 P3): the frame draws the one shared engine; its option, turn, landing and camera come from loaderEngine() (the camera
// in the phone view, 358 by 440), the thin functions from buildFrame.ts.
// task-574 C4 (MF-161, plan A10): the loader times by its own interior no-lane engine (engineFor; T13 pins all four keys equal); prior: loaderEngine()
const E = engineFor({ corner: false, lane: false });
const { landAt, optionAt, turnStart } = E;
const ISO_VB = E.ISO_VB as readonly number[]; // task-563 review#4: from the engine instance (buildScene.ts exports no ISO_VB, so its import builds no engine)
const camAt = (t: number) => E.camAt(t, { W: 358, H: 440, K: 1, Hn: 440 });

const { STORY_MS, T_FOLD, HOLD_AT, HOLD_MS } = marks();
const CARD = { roll: 14, settled: 4 };
const NOPT = BUILD_OPTION_KEYS.length;
const row = (value: string | null, pending = false): StoryRow => ({ value, unit: 'sq ft', pending });
const landing = (k: number): number => turnStart(k) + landAt(k);
/** task-563 C1 (MF-151; PLAN-563-v4 P1, F10b): the motion port region of buildFrame.ts and the text outside it; exactly one of each marker, else refused. */
const MOTION_BEGIN = '// MOTION PORT BEGIN (task-563)', MOTION_END = '// MOTION PORT END';
function motionCut(s: string): { region: string; outside: string } {
  const nb = s.split(MOTION_BEGIN).length - 1, ne = s.split(MOTION_END).length - 1;
  if (nb !== 1 || ne !== 1 || s.indexOf(MOTION_END) < s.indexOf(MOTION_BEGIN)) throw new Error(`motion markers: BEGIN x${nb}, END x${ne}`);
  const a = s.indexOf(MOTION_BEGIN), b = s.indexOf(MOTION_END) + MOTION_END.length;
  return { region: s.slice(a, b), outside: s.slice(0, a) + s.slice(b) };
}
/** The numbers typed in the motion port region, in order (measured at C1 from the ported text): equal to the literals of the pinned motion file's ported
 *  lines (:19-98, :142-147) less PV's 1.875, which is read from ENGINE_MOTION.PV. */
const MOTION_LITERALS: number[] = [10, 3, 360, 540, 360, 180, 390, 390, 100, 100, 0, 1, 3, 100, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 1, 1e-6, 1000, 100, 1, 1, 0, 1, 0, 1, 3, 1, 1, 0, 1, 3, 0, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 0.001, 1000, 1, 0, 1, 1, 1, 0, 1e-9, 1e-9, 0, 0,
  1, 0.001, 1000, 1, 0, 0.5, 0, 0.5, 1, 0, 40, 0, 1, 1, 0, 1, 0, 2, 0, 1, 1, 2, 0, 0, 1, 1, 1, 0.05, 0.05, 0.0005, 0.2, 1, 0, 0.02, 0, 1000, 1000, 60, 1000, 60, 1, 0, 0, 1e-6, 1, 0, 0, 1, 0, 1, 1, 1, 1e-6, 900, 770,
  375, 1, 2, 2, 2, 2, 2, 2];
const digitsOf = (v: AlertView): number => (v.kind === 'rolling' ? Number(v.digits.replace(/,/g, '')) : NaN);
// task-572 C3b re-pin (PLAN-572-v2 D3; mock v34 :7708-7712, no tick, no Achieved): one landed state, the lot's digits when its row is in and readable at
// the drawn time, else Not yet evaluated; prior forms 'number', 'late' and 'none' fixed at the landing, with the tick, Achieved and the pulses
const formOf = (v: AlertView): string => (v.kind === 'landed' ? (v.text === null ? 'notEvaluated' : 'number') : v.kind);
const landedOf = (v: AlertView): [string | null, string | null] | null => (v.kind === 'landed' ? [v.text, v.unit] : null);
const range = (a: number, b: number, step = 16): number[] => { const out: number[] = []; for (let t = a; t < b; t += step) out.push(t); return out; };
const nonDecreasing = (xs: number[]): boolean => xs.slice(1).every((x, i) => x >= (xs[i] ?? x));
// the list's words as the content will give them (illustrative; the content file and its keys land in commit W)
const WORDS: ListWords = {
  load: Object.fromEntries(BUILD_LIST.map((r) => [r.key, `Loading ${r.key}…`])),
  done: Object.fromEntries(BUILD_LIST.map((r) => [r.key, r.t !== undefined ? '{n} checks across {t} types' : r.n !== undefined ? `{n} ${r.key}` : r.key])),
  count: '{k} of {total} · {name}', optionDone: 'Option {k} · {name}', checkOn: '{check}… {j} of {m}', checkDone: '{check} · {j} of {m}',
  checks: ['Height', 'Setbacks', 'Lot coverage', 'Building depth', 'Best build fit', '3D concepts', 'Blueprints'],
  names: BUILD_OPTION_KEYS.map((k) => `Name ${k}`),
};
const rowAt = (t: number, key: string) => listAt(t, WORDS).find((r) => r.key === key);

describe('task-492 C1 and task-499 F the stage frame (buildFrame.ts)', () => {
  // task-572 C5 re-pin (PLAN-572-v2 2.13): the story ends at the closing mark CLOSE_AT (prior: STORY_MS, 39,790)
  it('F1 elapsedAt is now - mark, never below 0 and never past the closing mark', () => {
    const END = frameLib572.CLOSE_AT;
    expect(frameLib572.STORY_END_MS).toBe(END);
    expect(elapsedAt(1_000_500, 1_000_000)).toBe(500);
    expect(elapsedAt(999_000, 1_000_000)).toBe(0);
    expect(elapsedAt(1_000_000 + STORY_MS + 300_000, 1_000_000)).toBe(END);
    expect(storyOver(END)).toBe(true);
    expect(storyOver(END - 1)).toBe(false);
  });

  it('F2 the option up at the middle of each turn is optionAt, for the eight options in order', () => {
    expect(frameOf(turnStart(1) - 1, CARD).label).toBeNull();
    BUILD_OPTION_KEYS.forEach((_, i) => {
      const k = i + 1, mid = turnStart(k) + BUILD_TIMING.options.each / 2;
      expect([k, frameOf(mid, CARD).label?.turn, frameOf(mid, CARD).label?.index]).toEqual([optionAt(mid), k, i]);
    });
  });

  it('F3 the label swaps with the option\'s first new block (L1): the last option until titleAt, then this one fully in', () => {
    const L = BUILD_STAGE.label;
    for (let k = 2; k <= NOPT; k++) {
      expect(frameOf(turnStart(k) + titleAt(k) - 1, CARD).label?.turn).toBe(k - 1);
      const inF = frameOf(turnStart(k) + titleAt(k) + L.swapIn, CARD).label;
      expect([inF?.turn, inF?.textOpacity, inF?.textY]).toEqual([k, 1, 0]);
    }
    // the other way: Option 3's name waits for its first block at 400 ms, not the landed 180
    expect(frameOf(turnStart(3) + L.swapAt + 1, CARD).label?.turn).toBe(2);
    expect(frameOf(T_FOLD + HOLD_MS + BUILD_TIMING.fold.labelOut, CARD).label).toBeNull();
  });

  it('F4 with no number the counter rolls to the option\'s sample, never down, lands on it, then reads Not yet evaluated (task-572; prior: Achieved, late form)', () => {
    for (let k = 1; k <= NOPT; k++) {
      const v = range(turnStart(k), landing(k)).map((t) => alertOf(t, k, null, null));
      expect(v.every((x) => x.kind === 'rolling')).toBe(true);
      const d = v.map(digitsOf);
      expect({ k, up: nonDecreasing(d), max: Math.max(...d) <= sampleOf(k) }).toEqual({ k, up: true, max: true });
      expect(formOf(alertOf(landing(k), k, null, null))).toBe('notEvaluated');
    }
  });

  it('F5 a number present all turn rolls up to it and shows the server text verbatim at the landing (task-572; prior: with Achieved)', () => {
    const k = 3;
    expect(alertOf(landing(k) - 1, k, row('2,670'), 0).kind).toBe('rolling');
    const v = alertOf(landing(k), k, row('2,670'), 0);
    expect(landedOf(v)).toEqual(['2,670', 'sq ft']);
    expect(formOf(alertOf(landing(k) + 900, k, row('2,670'), 0))).toBe('number');
  });

  it('F6 a number arriving after the landing: Not yet evaluated until it arrives, then its digits (task-572 D3; prior: the late form, fixed at the landing)', () => {
    const k = 2, end = turnStart(k) + BUILD_TIMING.options.each;
    expect(formOf(alertOf(end - 3, k, row('2,670'), end - 2))).toBe('notEvaluated');
    expect(landedOf(alertOf(end - 1, k, row('2,670'), end - 2))).toEqual(['2,670', 'sq ft']);
    expect(formOf(alertOf(end + 10, k, row('2,670'), landing(k) + 1))).toBe('number');
  });

  it('F7 a number below the sample is never passed: the roll rises to it and never rolls back (RR-0769 (6))', () => {
    const k = 4, d = range(turnStart(k), landing(k)).map((t) => digitsOf(alertOf(t, k, row('300'), 0)));
    expect(Math.max(...d)).toBeLessThanOrEqual(300);
    expect(nonDecreasing(d)).toBe(true);
    const v = alertOf(landing(k), k, row('300'), 0);
    expect(landedOf(v)?.[0]).toBe('300');
  });

  it('F8 a pending option or a text that is not a figure reads Not yet evaluated (task-572; prior: the no-number form); the cover reads Loading…, the value or Not yet evaluated', () => {
    expect(figureOf('Not yet available')).toBeNull();
    expect(formOf(alertOf(landing(1) + 100, 1, row('Not yet available'), 0))).toBe('notEvaluated');
    expect(alertOf(landing(1) - 1, 1, row(null, true), 0).kind).toBe('rolling');
    expect(digitsOf(alertOf(landing(1) - 1, 1, row(null, true), 0))).toBeLessThanOrEqual(sampleOf(1));
    expect(formOf(alertOf(landing(1), 1, row(null, true), 0))).toBe('notEvaluated');
    // task-572 C4: the cover cell lines go with the cover (coverCellsOf: Loading…, the value, Not yet evaluated)
  });

  it('F9 the by-law card scrolls past the roll rows, then ticks the settled rows', () => {
    const B = BUILD_TIMING.bylaw;
    expect(frameOf(B.roll, CARD).bylaw.rollY).toBe(0);
    expect(frameOf(B.roll + B.rollDur, CARD).bylaw.rollY).toBe(-CARD.roll * BUILD_STAGE.bylaw.rowH);
    expect(frameOf(B.check - 1, CARD).bylaw.ticks.map((x) => x.opacity)).toEqual([0, 0, 0, 0]);
    expect(frameOf(B.check + 3 * B.checkStep + B.checkDur, CARD).bylaw.ticks.map((x) => x.opacity)).toEqual([1, 1, 1, 1]);
    expect(frameOf(B.out + B.outDur, CARD).bylaw.opacity).toBe(0);
    expect(frameOf(B.roll).bylaw.ticks).toHaveLength(4); // the card's counts are data (BUILD_CARD_PAIRS)
  });

  it('F10 buildFrame.ts types no number of the timing table (the S9 form)', () => {
    const nums = new Set<number>();
    const walk = (v: unknown): void => { if (typeof v === 'number') { if (v >= 100 || !Number.isInteger(v)) nums.add(v); } else if (v && typeof v === 'object') Object.values(v).forEach(walk); };
    walk(BUILD_TIMING);
    walk(BUILD_STAGE);
    const typedIn = (s: string): number[] => [...s.replace(/\/\/[^\n]*|\/\*[\s\S]*?\*\//g, '').matchAll(/(?<![\w.])\d+(?:\.\d+)?(?![\w.])/g)].map((m) => Number(m[0])).filter((n) => nums.has(n));
    // task-563 C1 (MF-151; PLAN-563-v4 P1): the motion port region is cut out here (its mock text is pinned by F10b)
    const src = motionCut(fs.readFileSync(path.resolve(__dirname, '../src/lib/buildFrame.ts'), 'utf8')).outside;
    // equal to a table value by chance, not timing: the easing midpoint 0.5 (eInOut, buildScene.ts) and the flip's stage centre share 0.5 (both equal
    // BUILD_STAGE.bylaw.tickFrom); the plinth's 0.35 m (the model's g, landed; BUILD_STAGE.alert.low, task-499); the caption's 0.7 and 0.3 shares are
    // not table values. Pinned by count, so one more fails. task-499 lines re-pin: BUILD_STAGE.lines.edge is 0.7, so the caption's two 0.7 shares now
    // equal a table value by chance (prior pin [0.5, 0.5, 0.35]). task-510 re-pin: flipOf's stage-centre 0.5 leaves (the target comes in points; prior
    // pin [0.5, 0.7, 0.5, 0.35, 0.7]).
    // task-550 re-pin: BUILD_STAGE.cover.markGap is 0.3, so the caption's two 0.3 shares now equal a table value by chance (prior pin [0.5, 0.7, 0.35, 0.7])
    // task-572 C4 re-pin (PLAN-572-v2 D10, T34), read from the final text: the cover deletion removes the caption shares and BUILD_STAGE.cover.markGap
    // (0.3), and BUILD_STAGE.alert.low (0.35) leaves with the pulses, so the plinth 0.35 and the context fade 0.3 equal no table value; left: the easing
    // midpoint 0.5 and the context fade 0.7 (BUILD_STAGE.lines.edge by chance). Prior pin [0.5, 0.7, 0.3, 0.35, 0.7, 0.3].
    expect(typedIn(src)).toEqual([0.5, 0.7]);
    expect(typedIn(`${src}\nconst e = 3450, f = 0.97;`)).toEqual([0.5, 0.7, 3450, 0.97]);
  });

  it('F10b the motion port region: one BEGIN and one END marker, a missing or doubled marker refused by name, its typed numbers the mock text as written', () => {
    const src = fs.readFileSync(path.resolve(__dirname, '../src/lib/buildFrame.ts'), 'utf8');
    const { region } = motionCut(src);
    expect(region.length).toBeGreaterThan(0);
    // measured: the pinned motion file's inline literals, ported as written (PLAN-563-v4 4.1); every number is read from the code text, comments cut
    const lits = [...region.replace(/\/\/[^\n]*|\/\*[\s\S]*?\*\//g, '').matchAll(/(?<![\w.])\d+(?:\.\d+)?(?:e-?\d+)?(?![\w.])/g)].map((m) => Number(m[0]));
    expect(lits).toEqual(MOTION_LITERALS);
    expect(() => motionCut('no markers')).toThrow('motion markers: BEGIN x0, END x0');
    expect(() => motionCut(`${MOTION_BEGIN}\n${MOTION_BEGIN}\n${MOTION_END}`)).toThrow('motion markers: BEGIN x2, END x1');
  });

  it('F11 each engine string reaches SvgXml in one svg root, with the disc, plinth, lot and shadow layers; the cover mark is the house icon', () => {
    const xml = frameOf(BUILD_TIMING.lift.start + BUILD_TIMING.lift.dur, CARD).model.xml;
    expect(xml.startsWith('<svg viewBox=')).toBe(true);
    expect(xml.endsWith('</svg>')).toBe(true);
    expect(xml.match(/<svg/g)).toHaveLength(1);
    expect(xml).toContain('<ellipse');           // the turntable disc
    expect(xml).toContain('fill="#f59e0b"');     // the lot tint
    expect(xml).toContain('fill-opacity=".15"'); // the shadows
    expect(xml).toContain('<g opacity="1">');    // the plinth group
    expect(cityXmlOf()).toBe(cityXmlOf());
    expect(cityXmlOf().match(/<svg/g)).toHaveLength(1);
    // task-572 C4: the cover pictures' line (thumbXmls) goes with the cover
    expect(markXmlOf()).toContain('d="M7 20V12l7-5 7 5v8"');
    expect(markXmlOf().match(/<svg/g)).toHaveLength(1);
  });

  it('F12 unreadable figure texts give no target: the roll goes to the sample and the size row reads Not yet evaluated (task-572; prior: the no-number form)', () => {
    for (const s of ['', ',', '2 670', '2,670 sq ft', '2.5', '-30', '1,2345']) {
      expect([s, figureOf(s)]).toEqual([s, null]);
      expect([s, formOf(alertOf(landing(2) + 50, 2, row(s), 0))]).toEqual([s, 'notEvaluated']);
    }
    expect(figureOf(null)).toBeNull();
    expect(figureOf('870')).toBe(870);
    expect(groupDigits(1234567)).toBe('1,234,567');
  });

  it('F13 a number arriving mid-roll still lands on the server text (the digits may jump to the new target)', () => {
    const k = 5, mid = turnStart(k) + landAt(k) * 0.75;
    expect(alertOf(mid - 20, k, row('3,000'), mid).kind).toBe('rolling');
    expect(digitsOf(alertOf(mid + 20, k, row('3,000'), mid))).toBeLessThanOrEqual(3000);
    const v = alertOf(landing(k), k, row('3,000'), mid);
    expect(landedOf(v)?.[0]).toBe('3,000');
  });

  it('F14 a number arriving after the landing inside the turn: Not yet evaluated, then its digits once in (task-572 D3; prior: the late form, no number)', () => {
    const k = 6, late = landing(k) + 100;
    expect(landedOf(alertOf(late - 50, k, row('3,000'), late))).toEqual([null, null]);
    expect(landedOf(alertOf(late + 50, k, row('3,000'), late))).toEqual(['3,000', 'sq ft']);
  });

  it('F15 the story ends before the hook gives up (39,790 ms below 60,000)', () => {
    expect(STORY_MS).toBe(39790);
    expect(STORY_MS).toBeLessThan(SEMI_CONTINUE_WAIT_MS);
    // task-572 C4 re-pin (D5): the still frame is the house at rest (model drawn, no label, no card; prior: the cover whole, no model); the closing mark
    // is under the give-up too
    expect(frameLib572.CLOSE_AT).toBeLessThan(SEMI_CONTINUE_WAIT_MS);
    expect(STILL_FRAME.label).toBeNull();
    expect(STILL_FRAME.model.opacity).toBe(1);
    expect(STILL_FRAME.bylaw.opacity).toBe(0);
  });

  it('F16 the build\'s last frame holds from 34,280 to 35,300 ms while the list finishes (RR-0750 (2))', () => {
    expect([HOLD_AT, HOLD_MS]).toEqual([34280, 1020]);
    const a = frameOf(HOLD_AT, CARD), b = frameOf(HOLD_AT + HOLD_MS - 1, CARD);
    expect([b.viewBox, b.model.xml, b.label, b.wordmark]).toEqual([a.viewBox, a.model.xml, a.label, a.wordmark]);
    expect(sceneAt(HOLD_AT + HOLD_MS + 100)).toBe(HOLD_AT + 100);
    expect(frameOf(HOLD_AT + HOLD_MS + BUILD_TIMING.fold.clear, CARD).model.xml).not.toBe(a.model.xml); // the neighbours have faded
  });

  it('F17 section one: the ten rows at their landed times scaled to end one beat before Option 1\'s name (RR-0756 (2))', () => {
    // task-563 re-pin: Option 1's name now comes in at 7,540 (the engine rows, BUILD_PACE 2), so the facts scale by 7240 / 9100 (prior: 6940 / 9100,
    // starts [0, 800.77, 1372.75, 1944.73, 2516.70, 3965.71, 4385.16, 4804.62, 5719.78, 6253.63], ticks [648.24, 1220.22, ..., 6062.97, 6940.00])
    const starts = [0, 835.38, 1432.09, 2028.79, 2625.49, 4137.14, 4574.73, 5012.31, 5967.03, 6523.96];
    const ticks = [676.26, 1272.97, 1869.67, 2466.37, 3063.08, 4495.16, 4932.75, 5370.33, 6325.05, 7240.00];
    BUILD_LIST.forEach((r, i) => {
      const a = starts[i] ?? NaN, tk = ticks[i] ?? NaN, key = `s1-${r.key}`;
      if (a > 0) expect([key, rowAt(a - 0.5, key)]).toEqual([key, undefined]);
      expect([key, rowAt(a + 0.5, key)?.on]).toEqual([key, true]);
      expect([key, rowAt(tk - 0.5, key)?.on, rowAt(tk + 0.5, key)?.on]).toEqual([key, true, false]);
    });
    // each option's section starts with its name (titleAt); the mock's 0.06 s is its 320 ms fade crossing half opacity
    expect(turnStart(1) + titleAt(1)).toBe(7540); // task-563 re-pin (prior 7240)
  });

  it('F18 each option\'s section: the count row and one check row whose last tick is one beat before the next name; the last at 35,000 ms', () => {
    for (let k = 1; k <= NOPT; k++) {
      const a = turnStart(k) + titleAt(k), e = k < NOPT ? turnStart(k + 1) + titleAt(k + 1) : HOLD_AT + HOLD_MS;
      const tk = e - BUILD_TIMING.list.beat;
      expect([k, rowAt(a + 0.5, `h${k}`)?.text]).toEqual([k, `${k} of ${NOPT} · Name ${BUILD_OPTION_KEYS[k - 1]}`]);
      expect([k, rowAt(tk - 0.5, `c${k}`)?.on, rowAt(tk + 0.5, `c${k}`)?.text]).toEqual([k, true, 'Blueprints · 7 of 7']);
      expect([k, rowAt(tk + 0.5, `h${k}`)?.text]).toEqual([k, `Option ${k} · Name ${BUILD_OPTION_KEYS[k - 1]}`]);
      if (k < NOPT) expect([k, rowAt(e + BUILD_TIMING.factScroll, `c${k}`)]).toEqual([k, undefined]);
    }
    expect(rowAt(35000.5, 'c8')?.on).toBe(false);
    expect(rowAt(34999.5, 'c8')?.on).toBe(true);
    // the zone row names the by-law alone (RR-0770): no lot zone, no colon
    expect(rowAt(turnStart(2) + titleAt(2) + 0.5, 'c2')?.text).toBe('Zoning By-law 569-2013…');
  });

  it('F19 the list follows the build: each section starts on the frame the option\'s name comes in (drift 200 ms at most)', () => {
    for (let k = 1; k <= NOPT; k++) {
      const a = turnStart(k) + titleAt(k);
      const shown = range(a - 200, a + 200, 1).find((t) => rowAt(t, `h${k}`) !== undefined) ?? NaN;
      const named = range(a - 200, a + 200, 1).find((t) => frameOf(t, CARD).label?.turn === k) ?? NaN;
      expect([k, Math.abs(shown - named) <= 200]).toEqual([k, true]);
    }
  });

  // task-572 C3b re-pin (mock v34 :7708-7712 "no spinner, tick or Achieved"): one landed state, steady, with no tick and no word fade; prior: the tick
  // popped, Achieved faded in, then calm pulses down to BUILD_STAGE.alert.low, then steady
  it('F20 the landed state: steady at full opacity, no tick and no Achieved; the digits, or Not yet evaluated for an absent or pending row', () => {
    const k = 1, L = landing(k), pop = BUILD_TIMING.bylaw.checkDur;
    const at = (dt: number): AlertView => alertOf(L + dt, k, row('2,670'), 0);
    for (const dt of [0, pop, pop + 200, pop + 2000]) expect([dt, at(dt)]).toEqual([dt, { kind: 'landed', text: '2,670', unit: 'sq ft', opacity: 1, y: 0 }]);
    expect([formOf(alertOf(L, k, row('2,670'), 0)), formOf(alertOf(L, k, null, null)), formOf(alertOf(L, k, row(null, true), 0))]).toEqual(['number', 'notEvaluated', 'notEvaluated']);
  });

  it('F21 Reduce Motion: the still list has 19 rows, every one ticked (section one, eight count rows and Option 8\'s check row)', () => {
    const s = listAt(0, WORDS, true);
    expect(s).toHaveLength(19);
    expect(s.every((r) => !r.on && r.opacity === 1)).toBe(true);
    expect(s[s.length - 1]?.text).toBe('Blueprints · 7 of 7');
  });

  it('F22 the list is the same for every lot: it reads only the data rows and the words (RR-0770)', () => {
    for (const t of [500, 5000, 9000, 20000, 34990]) expect(listAt(t, WORDS)).toEqual(listAt(t, { ...WORDS }));
    expect(listAt.length).toBe(2); // t and the words; the still flag defaults: no lot or checked value is a parameter
    expect(rowAt(7000, 's1-lots')?.text).toBe('496,536 lots');
  });

  it('F23 the block outline, the fold\'s flip and the stage growing over the list window', () => {
    expect([blockGlowOf(0), blockGlowOf(1500), blockGlowOf(3000)]).toEqual([0, 1, 0]);
    // task-572 C4: the flip into option 8's picture goes with the cover (flipOf); the stage grows from its base to the room
    expect(stageGrowOf(HOLD_AT - 1, 461, 474).listH).toBe(BUILD_STAGE.listWin.height);
    expect(stageGrowOf(HOLD_AT - 1, 461, 474).stageH).toBe(461);
    expect(stageGrowOf(HOLD_AT + BUILD_STAGE.stageGrow.dur, 461, 474)).toEqual({ share: 1, listH: 0, listOpacity: 0, stageH: 474 });
    expect(frameOf(HOLD_AT + HOLD_MS - 1, CARD).grow.listH).toBe(BUILD_STAGE.listWin.height); // the window stays through the hold
    expect(frameOf(HOLD_AT + HOLD_MS + BUILD_STAGE.stageGrow.dur, CARD).grow.listH).toBe(0);
  });

  // task-572 C3a re-pin (mock v34 listRowsOf :7594): 3 rows by default in 102 pt clipped at 84; prior 6 rows in 186 clipped at 168
  it('F24 the list window: 3 rows of 28 pt in 102 pt, clipped at 84; once the scroll to a new row settles, no shown row sits below the window', () => {
    const W = BUILD_STAGE.listWin;
    expect([W.rows, W.rowH, W.height, W.clip, W.sub]).toEqual([3, 28, 102, 84, 26]);
    const keys = (t: number): string => listAt(t, WORDS).map((r) => r.key).join();
    for (const t of range(0, HOLD_AT + HOLD_MS, 50)) {
      if (keys(t - BUILD_TIMING.factScroll - 1) !== keys(t)) continue; // in motion only: a new row is below the window while the list scrolls to it (as the mock)
      const low = listAt(t, WORDS).filter((r) => r.opacity > 0.01).map((r) => r.y);
      expect([t, low.every((y) => y <= (W.rows - 1) * W.rowH + 0.01)]).toEqual([t, true]);
    }
  });

  it('F25 the ready line in two parts, the report name and the rest; the MAXBLD mark in two parts', () => {
    expect(readyParts('The Building Possibilities Report™ for 306 Cranbrooke Ave is ready.', 'The Building Possibilities Report™'))
      .toEqual({ name: 'The Building Possibilities Report™', rest: ' for 306 Cranbrooke Ave is ready.' });
    expect(readyParts('Your report is ready.', 'The Building Possibilities Report™')).toEqual({ name: '', rest: 'Your report is ready.' });
    expect(wordmarkParts('MaxBLD')).toEqual({ lead: 'Max', tail: 'BLD' });
  });
});

// task-499 lines (RR-0787 "every image has really thick permiter lines"; RR-0789: Mock 10 is the final animation): the mock keeps every stage path at a
// constant screen width (~/Buildo-scratch/lanes-20261204/mock-animation-v10/loading-animation-mock-v10.html:116, `.stage svg path { vector-effect:
// non-scaling-stroke }`; the cover cells are inside the stage, so their paths too); circles and ellipses scale (the disc edge, the tree crowns).
// The phone draws the same widths in points: each path's width is the mock's width over the frame's points per model unit. F26-F28 check the
// drawn width (attribute x points per unit) at the lot scale and at the largest option rest scale, at two stage sizes, within 1 percent.
describe('task-499 lines: the stage paths keep the mock\'s screen width (F26-F28)', () => {
  const LN = BUILD_STAGE.lines;
  const width = (xml: string, re: RegExp): number => { const m = re.exec(xml); if (!m) throw new Error(`no match ${re}`); return Number(m[1]); };
  const EDGE = /<g stroke="rgba\(104,86,58,\.26\)" stroke-width="([\d.]+)"/;
  const LOT = /fill="#f59e0b"[^>]*stroke-width="([\d.]+)"/;
  const GLOW = /fill="none" stroke="#e08a00"[^>]*stroke-width="([\d.]+)"/;
  const RIM = new RegExp(`stroke="${BUILD_STAGE.rim.stroke}" stroke-width="([\\d.]+)"`);
  const TRUNK = /stroke="#c9bfad" stroke-width="([\d.]+)"/;
  const DISC = /fill="#efede8" stroke="rgba\(110,92,64,\.18\)" stroke-width="([\d.]+)"/;
  const CROWN = /<circle [^>]*stroke-width="([\d.]+)"/;
  const near = (got: number, want: number): void => expect(Math.abs(got - want) / want).toBeLessThan(0.01);
  const lotT = BUILD_TIMING.reframe.start + BUILD_TIMING.reframe.dur + 200; // the camera framed on the lot, before the options
  const bigT = turnStart(2) + 3200;                                          // Option 2 held at its rest scale 9, the largest
  const glowT = BUILD_TIMING.blockGlow.in + 600;                               // the block outline on, during the approach
  const sizes = [{ w: 358, h: 440 }, { w: 320, h: 320 * 440 / 358 }];
  it('F26 the model paths: edges, lot outline, rim and tree trunks at the lot scale and the largest rest scale; the disc edge and tree crowns scale', () => {
    const scales: number[] = [];
    for (const size of sizes) for (const t of [lotT, bigT]) {
      const s = camAt(sceneAt(t)).s, ppu = (s * size.w) / 358;
      scales.push(s);
      const xml = frameOf(t, CARD, size).model.xml;
      near(width(xml, EDGE) * ppu, LN.edge);
      near(width(xml, LOT) * ppu, LN.lot);
      near(width(xml, RIM) * ppu, BUILD_STAGE.rim.width);
      near(width(xml, TRUNK) * ppu, LN.trunk);
      expect([width(xml, DISC), width(xml, CROWN)]).toEqual([0.6, 0.5]); // in model units: they grow with the camera, as the mock's do
    }
    expect(Math.min(...scales)).toBeLessThan(5);
    expect(Math.max(...scales)).toBeCloseTo(9, 6);
  });
  it('F27 the block outline during the approach and the city lines keep their screen width', () => {
    for (const size of sizes) {
      const s = camAt(sceneAt(glowT)).s, ppu = (s * size.w) / 358;
      const f = frameOf(glowT, CARD, size);
      near(width(f.model.xml, GLOW) * ppu, LN.glow);
      near(f.city.stroke * ppu, LN.city);
    }
    expect(cityXmlOf()).not.toMatch(/stroke-width="\.5" stroke-linejoin/); // the city's width is the root prop, not a fixed attribute
  });
  it('F27 task-563: no outline before blockGlow.in; the city group carries no width attribute, and a planted copy that keeps the engine\'s fails', () => {
    expect(frameOf(BUILD_TIMING.blockGlow.in - 1, CARD).model.xml).not.toMatch(GLOW);
    expect(frameOf(glowT, CARD).model.xml).toMatch(GLOW);
    const noGroupWidth = (xml: string): boolean => !/<g [^>]*stroke-width=/.test(xml);
    expect(noGroupWidth(cityXmlOf())).toBe(true);
    expect(noGroupWidth(`<svg viewBox="0 0 358 440">${E.cityLayer()}</svg>`)).toBe(false);
  });
  // task-572 C4: F28 (the cover pictures' line widths at the cell's drawn width) deleted with the cover
  it('F27b task-563 review#1: every url(#X) in the model xml names one element with id X in the same svg (the blurred shadows keep their filters)', () => {
    for (const t of [5200, 8000, turnStart(3) + 1500, turnStart(6) + 3000, marks().T_FOLD - 50]) {
      const xml = frameOf(t, CARD).model.xml;
      const ids = [...new Set([...xml.matchAll(/url\(#([\w-]+)\)/g)].map((m) => m[1] ?? ''))];
      expect([t, ids.length > 0]).toEqual([t, true]);
      for (const id of ids) expect([t, id, xml.split(`id="${id}"`).length - 1]).toEqual([t, id, 1]);
    }
    // the blur is the mock's (v34 defs: soft 0.45, softer 2.2, box -30 % and 160 %)
    expect(frameOf(8000, CARD).model.xml).toContain('<filter id="softer" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="2.2"/></filter>');
  });
  // task-572 C4: F28 task-563 (the cover pictures through the width pass) deleted with the cover; atScreenWidth's own case kept
  it('F28 atScreenWidth: path and group widths over the scale; ellipse widths untouched', () => {
    expect(atScreenWidth('<path stroke-width="1.5"/><g stroke-width=".7"><ellipse stroke-width=".6"/>', 2)).toBe('<path stroke-width="0.75"/><g stroke-width="0.35"><ellipse stroke-width=".6"/>');
  });
});

// task-510 C1 (MF-133; PLAN-510-v3b sections C, D and F; RR-1017 "yes they shouldbe the same"; Small Pages v8 what-we-checked-demo.html:809-813,
// :874-877 and Mock 10 loading-animation-mock-v10.html:8682-8683, :8769-8772, references never copied): the cover is the page's cover tree at the page
// column width, fitted whole by one scale and centred; the stage grows to the measured room, never below its base box.
describe('task-510 the room and the grown stage (F30; task-572 C4: F29 and F31 deleted with the cover)', () => {
  // task-572 C4: the cover's derivation (F29) deleted with the cover
  it('F30 the room, the grown stage (never below the base) and the Reduce Motion stage', () => {
    // task-550 re-pin: the room is less the list window's 16 pt gap under the stage (Mock 10 :8683 pslot - 4 - 16 - END_H; prior 695 - 103 - 118, 366)
    expect(roomOf(695, 103)).toBe(695 - 103 - 16 - 118);
    expect(roomOf(560, 76)).toBe(350);
    expect(BUILD_STAGE.listWin.gap).toBe(16);
    expect([roomOf(null, 103), roomOf(695, null)]).toEqual([null, null]);
    expect(BUILD_STAGE.endH).toBe(118);
    const done = HOLD_AT + BUILD_STAGE.stageGrow.dur;
    expect(stageGrowOf(done, 461, 474).stageH).toBe(474);
    expect(stageGrowOf(done, 461, 366).stageH).toBe(461);
    expect(stageGrowOf(done, 461, null).stageH).toBe(461);
    // task-572 C4 re-pin (D5): the Reduce Motion stage is the house at rest in its base box: frameOf(HOLD_AT) with no label and no card (prior: the
    // cover plus 24, the cover at fit 1, 340 wide, 4 below the stage top)
    const still = stillFrameOf(375);
    expect([still.grow.share, still.label, still.bylaw.opacity, still.model.opacity]).toEqual([0, null, 0, 1]);
    expect(still.model.xml).toBe(frameOf(HOLD_AT, CARD, { w: 375, h: Math.round(((375 * 440) / 358) * 100) / 100 }).model.xml);
  });
  // task-572 C4: F31 (the cover's fit loop) deleted with the cover
  it('F32 the list rows take the 14 pt keys above a 380 pt root and the 13 pt twins at 380 or less (Mock 10 :167, :303)', () => {
    expect(listSizeOf(390)).toEqual({ text: 'listText', on: 'listTextOn' });
    expect(listSizeOf(430)).toEqual({ text: 'listText', on: 'listTextOn' });
    expect(listSizeOf(380)).toEqual({ text: 'listTextNarrow', on: 'listTextOnNarrow' });
    expect(listSizeOf(375)).toEqual({ text: 'listTextNarrow', on: 'listTextOnNarrow' });
    expect(listSizeOf(null)).toEqual({ text: 'listText', on: 'listTextOn' });
    expect(BUILD_STAGE.listWin.narrowAt).toBe(380);
  });
});

// task-572 (MF-159; PLAN-572-v2 section 5 T1-T5, T8, T35): the closing frame, the working word, the list rows by phone height and the settle beat.
// The Trade words as the content gives them (scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json, the mock's texts).
describe('task-572 the closing, the working word and the list rows (buildFrame.ts)', () => {
  const F = jest.requireActual('@/lib/buildFrame') as typeof import('@/lib/buildFrame');
  const TRADE = {
    pre: ['Finding the lot', 'Reading the by-laws', 'Measuring the lot', 'Measuring the house', 'Checking permits'],
    step: ['Checking zoning', 'Checking height', 'Checking setbacks', 'Checking coverage', 'Checking depth', 'Fitting the best build', 'Drawing the house', 'Drawing blueprints'],
    last: 'Finishing the model',
  };
  const C = BUILD_TIMING.close, H = 760, W = 390, H0 = 300;
  const govT = (px: number, base: number): number => Math.max(base, 1000 * F.MOTION.needT(px, F.MOTION.lims(W).P));
  it('T1 the closing at 0 ms: the bubble and the list whole, the band complete, the reframe not started', () => {
    const c = F.closeFrameOf(0, H, W, H0);
    expect([c.bubble, c.list, c.reframe.x, c.grow.h, c.grow.share, c.band.done, c.band.segs, c.done]).toEqual([1, 1, 0, H0, 0, true, [1, 1, 1], false]);
  });
  it('T2 the closing at 900 ms: the bubble and the list gone, the reframe done (900 ungoverned, longer when the rules need it)', () => {
    const c = F.closeFrameOf(C.closeReframe, H, W, H0);
    expect([c.bubble, c.list]).toEqual([0, 0]);
    expect(c.reframe.T).toBeCloseTo(govT(H0, C.closeReframe), 1);
    expect(c.reframe.T).toBeGreaterThanOrEqual(C.closeReframe);
    if (c.reframe.T === C.closeReframe) expect(c.reframe.x).toBe(1);
    expect(F.closeFrameOf(C.closeReframe, H, W, 10).reframe).toEqual({ x: 1, T: C.closeReframe }); // a short travel: exactly closeReframe
  });
  it('T3 the closing at 1200 ms: the layer between H0 and the top at the governed share, the band fading, not done while the grow runs on', () => {
    const tall = 1400, c = F.closeFrameOf(1200, tall, W, H0), T = govT(tall - H0, C.grow);
    expect(c.grow.T).toBeCloseTo(T, 1);
    expect(T).toBeGreaterThan(1200);
    expect(c.grow.h).toBeGreaterThan(H0);
    expect(c.grow.h).toBeLessThan(tall);
    expect(c.band.opacity).toBeCloseTo(1 - c.grow.share, 2);
    expect(c.done).toBe(false);
    expect(F.closeFrameOf(Math.max(T, c.reframe.T), tall, W, H0).done).toBe(true);
    expect(F.closeFrameOf(-50, H, W, H0).bubble).toBe(1); // a clock set back draws the first frame
  });
  // T4 as the mock's wordsOpen runs: the opening words are the pool's, or Checking zoning when one falls within a fade of Option 1's start (the plan's
  // "then S.step[0]" holds only when an opening word falls there; on the shipped clock none does, so the option's own steps follow the pool).
  it('T4 the word plan: gaps 1 to 2 s except the held last, never the previous word, the opening from the pool, the last word held past the last tick', () => {
    const plan = F.wordsOf(WORDS, TRADE);
    expect(plan.length).toBeGreaterThan(NOPT * 2);
    expect(plan[0]?.w).toBe(TRADE.pre[0]);
    const name1 = turnStart(1) + titleAt(1);
    const opening = plan.filter((e) => e.t < name1);
    expect(opening.length).toBeGreaterThan(1);
    opening.forEach((e) => expect([...TRADE.pre, TRADE.step[0]]).toContain(e.w));
    plan.slice(1).forEach((e, i) => {
      expect([i, e.w === plan[i]?.w]).toEqual([i, false]);
      const gap = e.t - (plan[i]?.t ?? 0);
      if (!e.hold) { expect(gap).toBeGreaterThanOrEqual(BUILD_TIMING.word.min - 1); expect(gap).toBeLessThanOrEqual(BUILD_TIMING.word.max + 1); }
    });
    const last = plan[plan.length - 1];
    expect([last?.w, last?.hold]).toEqual([TRADE.last, true]);
    expect(F.wordAt(F.CLOSE_AT, plan).cur).toBe(TRADE.last);
    // planted: an empty Trade word (an absent key) gives no schedule and no word
    expect(F.wordsOf(WORDS, { ...TRADE, last: '' })).toEqual([]);
    expect(F.wordsOf(WORDS, { ...TRADE, pre: TRADE.pre.slice(0, 2) })).toEqual([]);
    expect(F.wordAt(5000, [])).toEqual({ cur: null, prev: null, q: 1, out: 0 });
  });
  it('T5 the word cross-fade: q 0 at the word start, 0.5 at +75 ms, 1 at +150 ms; prev is the word before', () => {
    const plan = F.wordsOf(WORDS, TRADE), e = plan[3]!, before = plan[2]!.w;
    expect(F.wordAt(e.t, plan)).toEqual({ cur: e.w, prev: before, q: 0, out: 1 });
    expect(F.wordAt(e.t + BUILD_TIMING.word.fade / 2, plan).q).toBe(0.5);
    expect(F.wordAt(e.t + BUILD_TIMING.word.fade, plan).q).toBe(1);
    expect(BUILD_TIMING.word).toEqual({ fade: 150, each: 1500, min: 1000, max: 2000, minPx: 10 });
  });
  it('T8 the list rows by phone height and text scale (mock listRowsOf): 0 below 700, 2 with big text under 770, else 3; the window rows x 28 + 18', () => {
    expect([F.listRowsOf(650, 1), F.listRowsOf(760, 1.5), F.listRowsOf(760, 1), F.listRowsOf(900, 1.5), F.listRowsOf(760, 1.45), F.listRowsOf(700, 1)]).toEqual([0, 2, 3, 3, 2, 3]);
    expect([F.listHOf(3), F.listHOf(2), F.listHOf(0)]).toEqual([102, 74, 0]);
    expect([BUILD_STAGE.listWin.noListBelowH, BUILD_STAGE.listWin.shortAt, BUILD_STAGE.listWin.bigText, BUILD_STAGE.listWin.pad]).toEqual([700, 770, 1.45, 18]);
  });
  it('T35 the last option lands settleBeat or more before the closing; CLOSE_AT is the hold end and under the give-up', () => {
    expect(F.CLOSE_AT).toBe(HOLD_AT + HOLD_MS);
    expect(F.CLOSE_AT).toBe(35300);
    expect(landing(NOPT) + C.settleBeat).toBeLessThanOrEqual(F.CLOSE_AT);
    expect(F.CLOSE_AT).toBeLessThan(STORY_MS);
    // planted: a beat of 2000 would not fit
    expect(landing(NOPT) + 2000).toBeGreaterThan(F.CLOSE_AT);
  });
  it('the starter, the intro and the band: the count rolls to 4,356 before Option 1; the intro gone at 3,400; the band label from 3,000 with its percent', () => {
    const name1 = turnStart(1) + titleAt(1);
    expect(F.starterOf(BUILD_TIMING.intro.end - BUILD_TIMING.intro.labelLead - 1)).toBeNull();
    expect(F.starterOf(name1 - BUILD_TIMING.intro.countLead)?.digits).toBe('4,356');
    expect(F.introOf(BUILD_TIMING.intro.end)).toBeNull();
    const i0 = F.introOf(0)!;
    expect(i0.kids.map((k) => k.opacity)).toEqual([0, 0, 0, 0]);
    expect(F.introOf(BUILD_TIMING.intro.step + BUILD_TIMING.intro.in)?.kids[1]?.opacity).toBe(1);
    const words = { lot: 'The lot', laws: 'The by-laws', options: 'Options · {pct}% complete' };
    expect(F.bandOf(2999, F.CLOSE_AT, words).label).toBeNull();
    expect(F.bandOf(3000, F.CLOSE_AT, words).label).toBe('The lot');
    expect(F.bandOf(BUILD_TIMING.bylaw.in, F.CLOSE_AT, words).label).toBe('The by-laws');
    expect(F.bandOf(name1, F.CLOSE_AT, words).label).toBe('Options · 0% complete');
    expect(F.bandOf(F.CLOSE_AT, F.CLOSE_AT, words)).toMatchObject({ label: 'Options · 100% complete', segs: [1, 1, 1] });
    expect([F.sizeOf(700, 390).bubble, F.sizeOf(800, 390).bubble, F.sizeOf(950, 390).bubble].map(F.bubbleClass)).toEqual(['label1', 'label2', 'label3']);
  });
});

// task-574 C3 (MF-161, plan A10, T30): the loader's engines are its own. Each engineFor key is an instance of the one factory with its flags inside
// the MKENG closure; a viewer instance built with makeEngine and mutated cannot reach them, and no loader or landing file sets the shared tilt.
describe('task-574 T30 engine isolation', () => {
  const A = { corner: true, lane: true }, B = { corner: false, lane: false };
  const loaderFrame = (lot: { corner: boolean; lane: boolean }): string => {
    const L = engineFor(lot), t = L.turnStart(4) + 1000, th = L.thetaAt(t), dz = L.dzAt(t);
    return L.modelSVG(th, { dz, g: dz + 0.6, disc: 1, plinth: 1, lot: 1, ctx: 1, fill: 0.22 }, L.piecesAt(t));
  };
  it('T30 engine isolation: a mutated viewer instance leaves the loader frame unchanged; key A, key B, key A give equal A frames; no setEngineTilt on the loader or landing path', () => {
    const a1 = loaderFrame(A);
    const viewer = makeEngine({ garden: 'back' });
    viewer.setNeighbours([]); viewer.setLane(false); viewer.setCorner(false); viewer.setCityX(0);
    viewer.modelSVG(viewer.thetaAt(9000), { dz: 0, g: 0.6, disc: 1, plinth: 1, lot: 1, ctx: 1, fill: 0.22 }, viewer.piecesAt(9000));
    expect(loaderFrame(A)).toBe(a1);
    const b = loaderFrame(B);
    expect(b).not.toBe(a1);
    expect(loaderFrame(A)).toBe(a1);
    expect(engineFor(A)).not.toBe(loaderEngine());
    for (const f of ['mobile/src/lib/buildFrame.ts', 'mobile/src/components/surfaces/BuildAnimation.tsx', 'src/components/surfaces/web/sampleScene.ts'])
      expect({ f, tilt: /setEngineTilt\s*\(/.test(fs.readFileSync(path.resolve(__dirname, '../..', f), 'utf8')) }).toEqual({ f, tilt: false });
  });
});

// task-574 C4 (MF-161, plan A10, A11, A17; T15-T17, T31): the frame draws its lot's engine. Four keys: corner true or false, lane on or off.
describe('task-574 the loader frame per lot', () => {
  const C = { corner: true, lane: false }, IL = { corner: false, lane: true }, CL = { corner: true, lane: true };
  const at = (t: number, lot: { corner: boolean; lane: boolean }) => frameOf(t, CARD, undefined, null, lot);
  const glowD = (t: number, corner: boolean): string => {
    const L = engineFor({ corner, lane: false }), s = sceneAt(t), { BW, BD } = L.scope(), x0 = glowXOf(corner);
    L.setTheta(L.thetaAt(s)); return `d="${L.flatD(x0, x0 + BW, 0, BD, 0.36)}"`;
  };
  it('T15 corner false: no side street, interior neighbours and city; corner true: side street, corner neighbours, corner city, glow x -15 LW', () => {
    const { LW, BX0 } = E.scope();
    expect(glowXOf(false)).toBe(BX0);
    expect(glowXOf(true)).toBe(-15 * LW);
    const t = 1500, fi = at(t, INTERIOR), fc = at(t, C);
    expect(fi.model.xml).toContain(glowD(t, false));
    expect(fc.model.xml).toContain(glowD(t, true));
    expect(fc.model.xml).not.toContain(glowD(t, false));
    expect(at(t, INTERIOR)).toEqual(frameOf(t, CARD)); // no lot: the interior, as before
    expect(cityXmlOf(INTERIOR)).not.toContain('transform="translate(');
    expect(cityXmlOf(C)).toContain('transform="translate(');
    // the model frames differ (side street, corner neighbours) at the middle of each option's turn
    for (let k = 1; k <= NOPT; k++) expect(at(turnStart(k) + 1200, C).model.xml).not.toBe(at(turnStart(k) + 1200, INTERIOR).model.xml);
  });
  it('T16 lane false and null: no lane strip; lane true: the strip', () => {
    expect(drawLotOf({ corner: null, lane: null })).toEqual(INTERIOR);
    expect(drawLotOf(undefined)).toEqual(INTERIOR);
    expect(drawLotOf({ corner: true, lane: true })).toEqual(CL);
    for (const k of [1, 5, 8]) {
      const t = turnStart(k) + 1200;
      expect(at(t, IL).model.xml).not.toBe(at(t, INTERIOR).model.xml);
      expect(at(t, CL).model.xml).not.toBe(at(t, C).model.xml);
    }
  });
  it('T17 frames identical for any page storeys; no storeys input', () => {
    const src = fs.readFileSync(path.resolve(__dirname, '../src/components/surfaces/BuildAnimation.tsx'), 'utf8');
    const props = src.slice(src.indexOf('export type BuildAnimationProps = {'), src.indexOf('};', src.indexOf('export type BuildAnimationProps = {')));
    expect(props).toContain('lot?:');
    expect(/\bstoreys\??:/.test(props)).toBe(false);
    expect(frameOf.length).toBeLessThanOrEqual(5);
    for (const k of [2, 4]) expect(at(turnStart(k) + 900, C)).toEqual(at(turnStart(k) + 900, C));
  });
  it('T31 two lots in one module: interior, corner, interior again, with the right city string and still frame each time', () => {
    const ci = cityXmlOf(INTERIOR), si = stillFrameOf(null, INTERIOR);
    const cc = cityXmlOf(C), sc = stillFrameOf(null, C);
    expect(cc).not.toBe(ci);
    expect(sc.model.xml).not.toBe(si.model.xml);
    expect(cityXmlOf(INTERIOR)).toBe(ci);
    expect(stillFrameOf(null, INTERIOR)).toEqual(si);
    expect(stillFrameOf(null, INTERIOR)).toEqual(STILL_FRAME);
    expect(cityXmlOf(C)).toBe(cc);
  });
});

// task-565 (MF-153 C5; PLAN-565-v3 section 2 U3, U9; section 5.5): the report bubble's figure helpers. T-R1 the area split, T-R2 the roll frames, T-R3 the cost
// parse and format on the priced fixture (mobile/__tests__/fixtures/report-cost-priced.json) and the mock's sample form.
describe('task-565 the report bubble figures (T-R1 to T-R3)', () => {
  const { areaSplitOf, rollFrame, costParse, costFormat } = frameLib572;
  const priced = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures', 'report-cost-priced.json'), 'utf8')) as {
    mock: Array<{ text: string; dollars: number; format: string }>; server: Array<{ text: string; dollars: number }>; dash: string[];
  };
  it('T-R1 areaSplitOf splits the server string at its last space; the dash, an empty and a non-string part are never split', () => {
    expect(areaSplitOf('248 m²')).toEqual({ num: '248', unit: 'm²' });
    expect(areaSplitOf('1,234 m²')).toEqual({ num: '1,234', unit: 'm²' });
    expect(areaSplitOf('2,670 sq ft')).toBeNull(); // a two-word unit: imperial reads size.value and the build.unit word instead
    for (const bad of ['—', '', ' ', 'm²', '248', 'Not yet evaluated', null, undefined, 248, { text: '248 m²' }]) expect([bad, areaSplitOf(bad)]).toEqual([bad, null]);
  });
  it('T-R2 the last roll frame is the server text; the middle frames climb and never pass the target; an unreadable target is the text at once', () => {
    expect(rollFrame('size', '2,670', '2,885', 1)).toBe('2,885');
    expect(rollFrame('size', null, '248', 1.5)).toBe('248');
    const xs = [0, 0.1, 0.25, 0.5, 0.75, 0.9, 0.99];
    const up = xs.map((x) => Number(rollFrame('size', '2,670', '4,435', x).replace(/,/g, '')));
    expect(up[0]).toBe(2670);
    for (let i = 1; i < up.length; i += 1) { expect(up[i]!).toBeGreaterThanOrEqual(up[i - 1]!); expect(up[i]!).toBeLessThanOrEqual(4435); }
    const down = xs.map((x) => Number(rollFrame('size', '4,435', '2,670', x).replace(/,/g, '')));
    for (let i = 1; i < down.length; i += 1) { expect(down[i]!).toBeLessThanOrEqual(down[i - 1]!); expect(down[i]!).toBeGreaterThanOrEqual(2670); }
    expect(rollFrame('size', null, '2,670', 0)).toBe('0');
    expect(rollFrame('size', '2,670', '—', 0.5)).toBe('—');
    expect(rollFrame('cost', '$741K', '$1.78M', 1)).toBe('$1.78M');
    const cost = xs.map((x) => costParse(rollFrame('cost', '$741K', '$1.78M', x)) ?? -1);
    for (let i = 1; i < cost.length; i += 1) expect(cost[i]!).toBeGreaterThanOrEqual(cost[i - 1]!);
    expect(rollFrame('cost', '$741K', 'Not yet evaluated', 0.5)).toBe('Not yet evaluated');
  });
  it('T-R3 costParse and costFormat on the mock sample form and the priced fixture; the dash texts give null', () => {
    for (const r of priced.mock) expect([r.text, costParse(r.text), costFormat(r.dollars)]).toEqual([r.text, r.dollars, r.format]);
    for (const r of priced.server) expect([r.text, costParse(r.text)]).toEqual([r.text, r.dollars]);
    for (const d of priced.dash) expect([d, costParse(d)]).toEqual([d, null]);
    expect([costFormat(999499), costFormat(999500)]).toEqual(['$999K', '$1.00M']);
  });
});
