/** @jest-environment node */
// SPEC LINK: docs/specs/02-web-admin/128_surface_standard_policy.md §2.1 exception 4 (animation motion is client-side),
//            docs/specs/03-mobile/98_mobile_testing_protocol.md (pure logic tests under mobile/__tests__)
//
// task-481 A2 (MF-109; PLAN-481-v3 section 5 with folds F3, F5, F6 and launch note N5): the phone's loading animation engine and its data rows.
// S1 the eight options in the operator's order, both houseplexes (RR-0518 MD:2687, :2689; RR-0609 MD:3128); S2 the marks 34,600 / 35,850 / 38,770
// derived from the table; S3 the turn never reverses (RR-0667 item 4), proven both ways on a planted copy of the demo's stops (DEMO:334);
// S4 in each option's turn the camera scale moves one way, so option 6 zooms out, proven both ways on a planted demo frame (DEMO:713-718,
// the frame measured at the current angle); S5-S7 the counter's roll (RR-0580; a target present for the whole turn, F5); S8 the same t gives the
// same paths; S9 the engine types no number of the timing table; S10 the stops equal the current data rows (N5: a change after the operator's look
// at the mock updates the rows and S10 together).
import fs from 'node:fs';
import path from 'node:path';
import {
  BUILD_OPTION_KEYS,
  BUILD_SEQUENCES,
  BUILD_STOPS,
  BUILD_TIMING,
} from '@/constants/buildAnimation';
import {
  camAt,
  cityLayer,
  fitScale,
  landAt,
  marks,
  modelSVG,
  optFrame,
  piecesAt,
  rollerAt,
  thetaAt,
  thumbSVG,
  turnStart,
  type Frame,
} from '@/lib/buildScene';

const STEP = 16;
const EACH = BUILD_TIMING.options.each;
const range = (a: number, b: number, step = STEP): number[] => { const out: number[] = []; for (let t = a; t < b; t += step) out.push(t); return out; };

describe('task-481 A2 the phone animation engine (buildScene.ts) and its data (buildAnimation.ts)', () => {
  it('S1 eight options in the ruled order, both houseplexes among them (options 3 and 8)', () => {
    expect(BUILD_OPTION_KEYS).toEqual(['detached_pitched', 'detached_flat', 'houseplex_4', 'secondary_suite', 'garden_suite', 'laneway_suite', 'renovation', 'houseplex_6']);
    expect(BUILD_OPTION_KEYS[2]).toBe('houseplex_4');
    expect(BUILD_OPTION_KEYS[7]).toBe('houseplex_6');
    expect(BUILD_SEQUENCES).toHaveLength(BUILD_OPTION_KEYS.length + 1);
  });

  it('S2 the marks are 34,600, 35,850 and 38,770 ms, computed from the table', () => {
    expect(marks()).toEqual({ T_FOLD: 34600, T_READY: 35850, STORY_MS: 38770 });
  });

  const neverRises = (stops: readonly number[]): boolean => {
    const { T_FOLD } = marks();
    let prev = thetaAt(BUILD_TIMING.options.start, stops);
    for (const t of range(BUILD_TIMING.options.start, T_FOLD + STEP)) { const th = thetaAt(t, stops); if (th > prev + 1e-9) return false; prev = th; }
    return true;
  };
  it('S3 the turntable angle never rises from 7,000 ms to the fold (sampled every 16 ms)', () => {
    expect(neverRises(BUILD_STOPS)).toBe(true);
  });
  it('S3 lock, the other way: a planted copy of the demo stops (DEMO:334, 100 then 114) fails', () => {
    expect(neverRises([118, 108, 100, 114, 86, 64, 40, 40])).toBe(false);
  });

  const oneWay = (xs: number[]): boolean => {
    const d = xs.slice(1).map((x, i) => x - (xs[i] ?? x)).filter((v) => Math.abs(v) > 1e-9);
    return d.every((v) => v > 0) || d.every((v) => v < 0);
  };
  it('S4 in each option\'s turn the camera scale moves one way only', () => {
    for (let k = 1; k <= BUILD_OPTION_KEYS.length; k++) {
      expect({ k, oneWay: oneWay(range(turnStart(k), turnStart(k) + EACH).map((t) => camAt(t).s)) }).toEqual({ k, oneWay: true });
    }
  });
  it('S4 option 6 never zooms in: across its turn the scale never rises (at the phone view it holds the zoomed-out scale of option 5)', () => {
    const v = range(turnStart(6), turnStart(6) + EACH).map((t) => camAt(t).s);
    expect(v.slice(1).every((x, i) => x <= (v[i] ?? x) + 1e-9)).toBe(true);
    expect(camAt(turnStart(7) - 1).s).toBeLessThan(camAt(turnStart(5)).s);
  });
  it('S4 lock, the other way: the demo frame, measured at the current angle (DEMO:713-718), does not move one way in every turn', () => {
    const lerpF = (a: Frame, b: Frame, m: number): Frame => ({ cx: a.cx + (b.cx - a.cx) * m, cy: a.cy + (b.cy - a.cy) * m, bw: a.bw + (b.bw - a.bw) * m, bh: a.bh + (b.bh - a.bh) * m, cap: a.cap + (b.cap - a.cap) * m, fy: a.fy + (b.fy - a.fy) * m });
    const ease = (x: number): number => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
    const demoScale = (t: number, k: number): number => {
      const th = thetaAt(t);
      const m = ease(Math.min(1, Math.max(0, (t - turnStart(k)) / BUILD_TIMING.options.frameDur)));
      return fitScale(lerpF(optFrame(k - 1, th), optFrame(k, th), m));
    };
    const turns = [];
    for (let k = 2; k <= BUILD_OPTION_KEYS.length; k++) turns.push(oneWay(range(turnStart(k), turnStart(k) + EACH).map((t) => demoScale(t, k))));
    expect(turns.every(Boolean)).toBe(false);
  });

  it('S5 with no target the counter never repeats within a turn and never rests', () => {
    for (let k = 1; k <= BUILD_OPTION_KEYS.length; k++) {
      const v = range(turnStart(k), turnStart(k) + EACH).map((t) => rollerAt(t, k, null));
      expect(v.slice(1).every((x, i) => x > (v[i] ?? x))).toBe(true);
    }
  });
  it('S6 with a target it lands exactly on the target as the turn\'s last piece lands, and stays there', () => {
    for (let k = 1; k <= BUILD_OPTION_KEYS.length; k++) {
      const land = turnStart(k) + landAt(k);
      expect(rollerAt(land, k, 4137)).toBe(4137);
      expect(rollerAt(turnStart(k) + EACH - 1, k, 4137)).toBe(4137);
      expect(rollerAt(land - STEP, k, 4137)).not.toBe(4137);
    }
  });
  it('S7 when it has passed the target it rolls back down to it', () => {
    const k = 3, target = 120;
    const v = range(turnStart(k), turnStart(k) + landAt(k) + STEP).map((t) => rollerAt(t, k, target));
    const peak = Math.max(...v);
    expect(peak).toBeGreaterThan(target);
    const after = v.slice(v.indexOf(peak));
    expect(after.slice(1).every((x, i) => x <= (after[i] ?? x))).toBe(true);
    expect(v[v.length - 1]).toBe(target);
  });

  it('S8 the same t gives the same paths', () => {
    for (const t of [0, 7000, 12345.6, 20000, 33000]) {
      const st = { g: 4.95, dz: 4.6, disc: 1, plinth: 1, lot: 1 };
      expect(modelSVG(thetaAt(t), st, piecesAt(t))).toBe(modelSVG(thetaAt(t), st, piecesAt(t)));
      expect(camAt(t)).toEqual(camAt(t));
    }
    expect(cityLayer()).toBe(cityLayer());
    expect(thumbSVG(8)).toBe(thumbSVG(8));
  });

  it('S9 buildScene.ts types no number of the timing table (every length is read from BUILD_TIMING)', () => {
    const nums = new Set<number>();
    // integers of 100 or more and every non-integer (4.6, 0.45, 0.5, 0.55); small integers (0, 60, ...) are too common to guard
    const walk = (v: unknown): void => { if (typeof v === 'number') { if (v >= 100 || !Number.isInteger(v)) nums.add(v); } else if (v && typeof v === 'object') Object.values(v).forEach(walk); };
    walk(BUILD_TIMING);
    const typedIn = (s: string): number[] => [...s.replace(/\/\/[^\n]*|\/\*[\s\S]*?\*\//g, '').matchAll(/(?<![\w.])\d+(?:\.\d+)?(?![\w.])/g)].map((m) => Number(m[0])).filter((n) => nums.has(n));
    const src = fs.readFileSync(path.resolve(__dirname, '../src/lib/buildScene.ts'), 'utf8');
    // geometry, not timing, that happens to equal a table decimal, the same as the web scene (sampleScene.ts:113 light, :119 projection,
    // :127 easing midpoint, :278 highlight radius, :385 turntable ellipse); pinned by count, so one more 0.5 or 0.55 fails too
    expect(typedIn(src)).toEqual([0.5, 0.5, 0.5, 0.55, 0.5]);
    // the guard catches a typed table decimal: planted in a copy of the source, never in the file
    expect(typedIn(`${src}\nconst h = 4.6, k = 0.45;`)).toEqual([0.5, 0.5, 0.5, 0.55, 0.5, 4.6, 0.45]);
  });

  it('S10 the stops equal the current data rows', () => {
    expect(BUILD_STOPS).toEqual([118, 108, 100, 92, 80, 68, 56, 44]);
  });
});
