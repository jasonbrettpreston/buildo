// SPEC LINK: docs/specs/00_engineering_standards.md section 5 (a property test for a pure rule); docs/specs/03-mobile/98_mobile_testing_protocol.md
//            section 4 dated note 2026-12-22 (MF-147, task-559); plan PLAN-559-v2 sections 3c, 3d and 10.
//
// MF-147 (task-559, McAdopt card 1): two properties of the comparison tool scripts/analysis/report-compare.mjs. (1) judge is monotonic in its tolerances:
// a row that passes at a narrower tolerance never fails at a wider one. (2) the full set is a pairwise cover: every pair of switch values meets in at
// least one layout, and every layout uses only values in the switch map.
// re-pin 2026-12-23 (task-565 MF-153 C6): the width switch gains 768, so the cover now holds every pair with 768 too (prior: 390 and 360).
import { describe, it, expect } from 'vitest';
import fc from 'fast-check';
import { SWITCHES, TOLERANCES, fullSet, judge } from '../../../scripts/analysis/report-compare.mjs';

const px = fc.double({ min: 0, max: 80, noNaN: true });
const tol = fc.record({ edgePx: px, textWidthShare: fc.double({ min: 0, max: 0.5, noNaN: true }), cutPx: px, hitMinPx: px });
const row = fc.oneof(
  fc.record({ dx: px, dw: px, mw: fc.double({ min: 1, max: 400, noNaN: true }), aw: fc.double({ min: 0, max: 400, noNaN: true }) }).map((r) => ({
    kind: 'pair', mock: { x: 0, y: 0, w: 100, h: 20 }, app: { x: r.dx, y: 0, w: 100 + r.dw, h: 20 }, mockTextWidth: r.mw, appTextWidth: r.aw,
  })),
  px.map((p) => ({ kind: 'cut', px: p })),
  px.map((p) => ({ kind: 'overlap', px: p })),
  fc.record({ w: px, h: px }).map((r) => ({ kind: 'hit', w: r.w, h: r.h })),
);

describe('the comparison tool (property)', () => {
  it('judge: passing at a tolerance implies passing at any wider tolerance', () => {
    fc.assert(fc.property(row, tol, fc.record({ e: px, t: fc.double({ min: 0, max: 0.5, noNaN: true }), c: px, h: px }), (r, narrow, more) => {
      const wide = { edgePx: narrow.edgePx + more.e, textWidthShare: narrow.textWidthShare + more.t, cutPx: narrow.cutPx + more.c, hitMinPx: Math.max(0, narrow.hitMinPx - more.h) };
      if (judge(r, narrow).length === 0) expect(judge(r, wide)).toEqual([]);
    }), { numRuns: 500 });
    expect(judge({ kind: 'cut', px: 1 }, TOLERANCES)).toEqual([]);
  });
  it('the full set meets every pair of switch values at least once', () => {
    const rows = fullSet();
    const names = SWITCHES.map((s) => s.name);
    for (const r of rows) for (const s of SWITCHES) expect(s.values).toContain(r[s.name]);
    expect(SWITCHES.find((s) => s.name === 'width')?.values).toEqual(['390', '360', '768']);
    fc.assert(fc.property(fc.integer({ min: 0, max: names.length - 1 }), fc.integer({ min: 0, max: names.length - 1 }), fc.nat(), fc.nat(), (i, j, vi, vj) => {
      const a = SWITCHES[i]; const b = SWITCHES[j];
      if (i === j || a === undefined || b === undefined) return;
      const va = a.values[vi % a.values.length]; const vb = b.values[vj % b.values.length];
      expect(rows.some((r) => r[a.name] === va && r[b.name] === vb)).toBe(true);
    }), { numRuns: 1000 });
  });
});
