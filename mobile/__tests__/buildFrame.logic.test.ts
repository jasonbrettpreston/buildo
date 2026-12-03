/** @jest-environment node */
// SPEC LINK: docs/specs/02-web-admin/128_surface_standard_policy.md §2.1 exception 4 (animation motion is client-side),
//            docs/specs/03-mobile/98_mobile_testing_protocol.md (pure logic tests under mobile/__tests__),
//            docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-05 (the counter rests on the server's text)
//
// task-492 C1 (MF-111; PLAN-492-v1 section 4 C1 with folds F6 and F17): the pure frame of the phone's loading animation (mobile/src/lib/buildFrame.ts).
// F1 elapsedAt never below 0 and clamped to STORY_MS (F17); F2 the option up is optionAt; F3 the label swaps inside each turn; F4 no target: the counter
// never rests and rises; F5 a target present all turn lands on the server text verbatim (RR-0704 item 2); F6 a target after the landing: no landing
// (RR-0669); F7 a passed target rolls down (RR-0580); F8 a pending-free non-figure text never rests; F9 the by-law card rolls the roll rows and ticks the
// settled ones (RR-0579); F10 the file types no number of the timing table; F11 each engine string has one svg root (F6); F12 unreadable figure texts
// (F17's F11); F13 a number arriving between the peak and the landing; F14 a number arriving after the landing inside the turn; F15 the story ends
// before the hook's give-up (F17's F14). Numbering: fold F6 named its case F11 and fold F17 named its cases F11 to F14, so F17's run on as F12 to F15.
import fs from 'node:fs';
import path from 'node:path';
import { BUILD_OPTION_KEYS, BUILD_STAGE, BUILD_TIMING } from '@/constants/buildAnimation';
import { landAt, marks, optionAt, rollerAt, turnStart } from '@/lib/buildScene';
import { SEMI_CONTINUE_WAIT_MS } from '@/lib/semiQuestion';
import { cityXmlOf, counterAt, coverCellsOf, elapsedAt, figureOf, frameOf, groupDigits, markXmlOf, STILL_FRAME, storyOver, thumbXmlOf, type StoryRow } from '@/lib/buildFrame';

const { STORY_MS, T_FOLD } = marks();
const CARD = { roll: 14, settled: 4 };
const row = (value: string | null, pending = false): StoryRow => ({ value, unit: 'sq ft', pending });
const landing = (k: number): number => turnStart(k) + landAt(k);
const digitsOf = (v: ReturnType<typeof counterAt>): number => (v.kind === 'rolling' ? Number(v.digits.replace(/,/g, '')) : NaN);

describe('task-492 C1 the stage frame (buildFrame.ts)', () => {
  it('F1 elapsedAt is now - mark, never below 0 and never past STORY_MS', () => {
    expect(elapsedAt(1_000_500, 1_000_000)).toBe(500);
    expect(elapsedAt(999_000, 1_000_000)).toBe(0);
    expect(elapsedAt(1_000_000 + STORY_MS + 300_000, 1_000_000)).toBe(STORY_MS);
    expect(storyOver(STORY_MS)).toBe(true);
    expect(storyOver(STORY_MS - 1)).toBe(false);
  });

  it('F2 the option up at the middle of each turn is optionAt, for the eight options in order', () => {
    expect(frameOf(turnStart(1) - 1, CARD).label).toBeNull();
    BUILD_OPTION_KEYS.forEach((_, i) => {
      const k = i + 1, mid = turnStart(k) + BUILD_TIMING.options.each / 2;
      expect([k, frameOf(mid, CARD).label?.turn, frameOf(mid, CARD).label?.index]).toEqual([optionAt(mid), k, i]);
    });
  });

  it('F3 the label swaps inside each turn: the last option until swapAt, then this one fully in', () => {
    const L = BUILD_STAGE.label;
    for (let k = 2; k <= BUILD_OPTION_KEYS.length; k++) {
      expect(frameOf(turnStart(k) + L.swapAt - 1, CARD).label?.turn).toBe(k - 1);
      const inF = frameOf(turnStart(k) + L.swapAt + L.swapIn, CARD).label;
      expect([inF?.turn, inF?.textOpacity, inF?.textY]).toEqual([k, 1, 0]);
    }
    expect(frameOf(T_FOLD + BUILD_TIMING.fold.labelOut, CARD).label).toBeNull(); // faded out at the fold: not drawn
  });

  it('F4 with no number the counter never rests and rises through the turn', () => {
    for (let k = 1; k <= BUILD_OPTION_KEYS.length; k++) {
      let last = -1;
      for (let t = turnStart(k); t < turnStart(k) + BUILD_TIMING.options.each; t += 50) {
        const v = counterAt(t, k, null, null);
        expect(v.kind).toBe('rolling');
        expect(digitsOf(v)).toBeGreaterThan(last);
        last = digitsOf(v);
      }
    }
  });

  it('F5 a number present all turn rolls, then rests on the server text verbatim at the landing', () => {
    const k = 3;
    expect(counterAt(landing(k) - 1, k, row('2,670'), 0).kind).toBe('rolling');
    expect(counterAt(landing(k), k, row('2,670'), 0)).toEqual({ kind: 'rest', text: '2,670', unit: 'sq ft' });
    expect(counterAt(landing(k) + 900, k, row('2,670'), 0)).toEqual({ kind: 'rest', text: '2,670', unit: 'sq ft' });
  });

  it('F6 a number arriving after the turn ends does not land (hand-off)', () => {
    const k = 2, end = turnStart(k) + BUILD_TIMING.options.each;
    expect(counterAt(end - 1, k, row('2,670'), end).kind).toBe('rolling');
    expect(counterAt(end + 10, k, row('2,670'), end).kind).toBe('rolling');
  });

  it('F7 a number below the free roll rolls back down to it', () => {
    const k = 4, a = digitsOf(counterAt(landing(k) - 300, k, row('300'), 0)), b = digitsOf(counterAt(landing(k) - 20, k, row('300'), 0));
    expect(a).toBeGreaterThan(b);
    expect(b).toBeGreaterThanOrEqual(300);
    expect(counterAt(landing(k), k, row('300'), 0)).toEqual({ kind: 'rest', text: '300', unit: 'sq ft' });
  });

  it('F8 a text that is not a figure gives no target: the counter never rests; a pending option reads Not yet evaluated at its landing', () => {
    expect(figureOf('Not yet available')).toBeNull();
    expect(counterAt(landing(1) + 100, 1, row('Not yet available'), 0).kind).toBe('rolling');
    expect(counterAt(landing(1) - 1, 1, row(null, true), 0).kind).toBe('rolling');
    expect(counterAt(landing(1), 1, row(null, true), 0)).toEqual({ kind: 'notEvaluated' });
    expect(coverCellsOf(null).every((c) => c.kind === 'finding')).toBe(true);
    expect(coverCellsOf(BUILD_OPTION_KEYS.map((_, i) => (i === 0 ? row('1,650') : row(null, true))))[0]).toEqual({ kind: 'value', text: '1,650', unit: 'sq ft' });
    expect(coverCellsOf(BUILD_OPTION_KEYS.map(() => row(null, true)))[7]).toEqual({ kind: 'notEvaluated' });
  });

  it('F9 the by-law card scrolls past the roll rows, then ticks the settled rows', () => {
    const B = BUILD_TIMING.bylaw;
    expect(frameOf(B.roll, CARD).bylaw.rollY).toBe(0);
    expect(frameOf(B.roll + B.rollDur, CARD).bylaw.rollY).toBe(-CARD.roll * BUILD_STAGE.bylaw.rowH);
    expect(frameOf(B.check - 1, CARD).bylaw.ticks.map((x) => x.opacity)).toEqual([0, 0, 0, 0]);
    expect(frameOf(B.check + 3 * B.checkStep + B.checkDur, CARD).bylaw.ticks.map((x) => x.opacity)).toEqual([1, 1, 1, 1]);
    expect(frameOf(B.out + B.outDur, CARD).bylaw.opacity).toBe(0);
  });

  it('F10 buildFrame.ts types no number of the timing table (the S9 form)', () => {
    const nums = new Set<number>();
    const walk = (v: unknown): void => { if (typeof v === 'number') { if (v >= 100 || !Number.isInteger(v)) nums.add(v); } else if (v && typeof v === 'object') Object.values(v).forEach(walk); };
    walk(BUILD_TIMING);
    walk(BUILD_STAGE);
    const typedIn = (s: string): number[] => [...s.replace(/\/\/[^\n]*|\/\*[\s\S]*?\*\//g, '').matchAll(/(?<![\w.])\d+(?:\.\d+)?(?![\w.])/g)].map((m) => Number(m[0])).filter((n) => nums.has(n));
    const src = fs.readFileSync(path.resolve(__dirname, '../src/lib/buildFrame.ts'), 'utf8');
    // the easing midpoint 0.5 (the engine's own eInOut, buildScene.ts:79) equals BUILD_STAGE.bylaw.tickFrom by chance; pinned by count
    expect(typedIn(src)).toEqual([0.5]);
    expect(typedIn(`${src}\nconst e = 3450, f = 0.97;`)).toEqual([0.5, 3450, 0.97]);
  });

  it('F11 each engine string reaches SvgXml in one svg root, with the disc, plinth, lot and shadow layers', () => {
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
    expect(thumbXmlOf(8).startsWith('<svg viewBox=')).toBe(true);
    expect(markXmlOf()).toContain('<rect');
  });

  it('F12 unreadable figure texts give no target and never rest', () => {
    for (const s of ['', ',', '2 670', '2,670 sq ft', '2.5', '-30', '1,2345']) {
      expect([s, figureOf(s)]).toEqual([s, null]);
      expect(counterAt(landing(2) + 50, 2, row(s), 0).kind).toBe('rolling');
    }
    expect(figureOf(null)).toBeNull();
    expect(figureOf('870')).toBe(870);
    expect(groupDigits(1234567)).toBe('1,234,567');
  });

  it('F13 a number arriving between the peak and the landing still lands on the server text (the digits may jump)', () => {
    const k = 5, peak = turnStart(k) + landAt(k) * 0.75 + 10;
    expect(counterAt(peak - 20, k, row('3,000'), peak).kind).toBe('rolling');
    expect(counterAt(landing(k), k, row('3,000'), peak)).toEqual({ kind: 'rest', text: '3,000', unit: 'sq ft' });
  });

  it('F14 a number arriving after the landing inside the turn does not land (accepted motion: it rolls on)', () => {
    const k = 6, late = landing(k) + 100;
    expect(counterAt(late + 50, k, row('3,000'), late).kind).toBe('rolling');
    expect(digitsOf(counterAt(late + 50, k, row('3,000'), late))).toBe(rollerAt(late + 50, k, null));
  });

  it('F15 the story ends before the hook gives up', () => {
    expect(STORY_MS).toBeLessThan(SEMI_CONTINUE_WAIT_MS);
    expect(STILL_FRAME.cover.opacity).toBe(1);
    expect(STILL_FRAME.label).toBeNull();
    expect(STILL_FRAME.model.opacity).toBe(0);
  });
});
