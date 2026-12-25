/** @jest-environment node */
// SPEC LINK: docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-76 (the shell sizing, one pure function, its Lock is T-S1 here),
//            docs/specs/03-mobile/98_mobile_testing_protocol.md (pure logic tests under mobile/__tests__), docs/specs/02-web-admin/mcadopt-standard.md
//            (the mock as the standard); plan PLAN-565-v3 section 3 (T-S1 to T-S6).
//
// task-565 (MF-153, ADOPT.SHELL): mobile/src/lib/reportSizing.ts against the mock's own geometry, captured from window.__v12 in a browser
// (mobile/__tests__/fixtures/report-sizing.mock.json; the capture script stays in scratch, FE-48).
// T-S1 (red): every grid row within 1 px (the slot, the card, SHF, the three card heights and the question card, k, the bubble top and width, the wordmark),
// and the off-grid phones 412x915, 393x852, 428x926 by the nearest-row rule. T-S2 (guard): purity. T-S3 (red): the tablet column. T-S4 (red): the 667 floor.
// T-S5 (red): the bubble factor and its smallest label. T-S6 (red): every duration 0 unless the Reduce Motion read is settled and off.
import fixture from './fixtures/report-sizing.mock.json';
import { SHELL_MODEL_BOTTOM, SHELL_MODEL_BOTTOM_MOCK_SHA } from '@/constants/shellModelBottom';
import { bubbleK, firstSlot, modelBottomRow, motionOf, reportSizing, shellStylesOf, SIZING } from '@/lib/reportSizing';

type Row = { window: [number, number]; text: number; offGrid?: boolean; W: number; H: number; SY: number; SW: number; SHF: number; CH: [number, number, number]; CHQ: number; k: number; bubble: number[]; wordmark: number[]; card: number[] };
const rows = (fixture as unknown as { rows: Row[]; sha256: string }).rows;
const within = (a: number, b: number, label: string): void => {
  if (Math.abs(a - b) > 1) throw new Error(`${label}: app ${a}, mock ${b}`);
};
const sizeOf = (r: Row) => reportSizing({ slot: null, window: { w: r.window[0], h: r.window[1] }, fontScale: r.text / 100 });

describe('task-565 reportSizing against the mock capture', () => {
  it('the fixture and the model-bottom table name the same mock sha', () => {
    expect((fixture as unknown as { sha256: string }).sha256).toBe(SHELL_MODEL_BOTTOM_MOCK_SHA);
    expect(SHELL_MODEL_BOTTOM).toHaveLength(48);
  });

  it('T-S1 every grid row within 1 px: slot, card, SHF, card heights by category, k, bubble top and width, wordmark', () => {
    const grid = rows.filter((r) => !r.offGrid);
    expect(grid).toHaveLength(48);
    for (const r of grid) {
      const z = sizeOf(r);
      const at = `${r.window[0]}x${r.window[1]} at ${r.text}`;
      within(z.W, r.W, `${at} W`); within(z.H, r.H, `${at} H`);
      within(z.card.y, r.SY, `${at} card top`); within(z.card.w, r.SW, `${at} card width`); within(z.card.shf, r.SHF, `${at} SHF`);
      within(z.card.hBy.new, r.CH[0], `${at} card new`); within(z.card.hBy.rent, r.CH[1], `${at} card rent`); within(z.card.hBy.ren, r.CH[2], `${at} card ren`);
      within(z.card.hBy.q, r.CHQ, `${at} card q`);
      expect(Math.abs(z.bubble.k - r.k)).toBeLessThanOrEqual(0.001);
      within(z.bubble.top, r.bubble[1], `${at} bubble top`);
      within(z.bubble.maxW, r.bubble[2] - r.bubble[0], `${at} bubble width`);
      within(z.card.hBy.new - z.wordmark.bottom, r.wordmark[3], `${at} wordmark bottom`);
      within(z.wordmark.left, r.wordmark[0], `${at} wordmark left`);
      within(r.card[0] - (r.window[0] - z.W) / 2, z.card.x, `${at} card x in the column`);
    }
  });

  it('T-S1 off-grid phones take the nearest row not above the window, else min(SHF, room)', () => {
    for (const r of rows.filter((x) => x.offGrid)) {
      const window = { w: r.window[0], h: r.window[1] };
      const row = modelBottomRow(window, 1);
      expect(row).not.toBeNull();
      expect(row?.w).toBeLessThanOrEqual(window.w);
      expect(row?.h).toBeLessThanOrEqual(window.h);
      const z = sizeOf(r);
      within(z.card.shf, r.SHF, `${window.w} SHF`);
      within(z.bubble.k, r.k, `${window.w} k`);
      expect(z.card.hBy.new).toBeLessThanOrEqual(z.card.shf);
      expect(z.card.hBy.new).toBe(Math.min(z.card.shf, (row?.nb ?? 0) + SIZING.room.mb, z.H - 70 - 80 - 6 - 44 - 6 - z.card.y));
    }
    // a window under every captured row: no model term
    const tiny = reportSizing({ slot: null, window: { w: 320, h: 568 }, fontScale: 1 });
    expect(tiny.card.row).toBeNull();
    expect(tiny.card.hBy.new).toBe(Math.min(tiny.card.shf, tiny.H - 70 - 70 - 6 - 44 - 6 - tiny.card.y));
    expect(tiny.card.hBy.q).toBe(tiny.card.shf);
  });

  it('T-S2 (guard) purity: the same input gives the same output, and the input is not changed', () => {
    const input = { slot: { w: 390, h: 717 }, window: { w: 390, h: 844 }, fontScale: 1.3, reduceMotion: false };
    const copy = JSON.parse(JSON.stringify(input));
    expect(reportSizing(input)).toEqual(reportSizing(input));
    expect(input).toEqual(copy);
    expect(shellStylesOf(reportSizing(input))).toEqual(shellStylesOf(reportSizing(input)));
  });

  it('T-S3 the tablet column: 768 gives colW 720, 440 gives 430; the column caps the card', () => {
    const t = reportSizing({ slot: null, window: { w: 768, h: 1024 }, fontScale: 1 });
    expect(t.colW).toBe(720);
    expect(t.maxW).toBe(720);
    expect(t.W).toBe(720);
    expect(t.card.w).toBe(688);
    const n = reportSizing({ slot: null, window: { w: 440, h: 844 }, fontScale: 1 });
    expect(n.colW).toBe(430);
    expect(n.W).toBe(430);
  });

  it('T-S4 the 667 floor: a 600 high window keeps minH 667 and scrolls; the slot never reads under 540', () => {
    const z = reportSizing({ slot: null, window: { w: 390, h: 600 }, fontScale: 1 });
    expect(z.page.minH).toBe(667);
    expect(z.page.scroll).toBe(true);
    expect(z.H).toBe(540);
    expect(shellStylesOf(z).host).toEqual({ minHeight: 540 });
    const tall = reportSizing({ slot: null, window: { w: 390, h: 844 }, fontScale: 1 });
    expect(tall.page.scroll).toBe(false);
    expect(firstSlot({ w: 390, h: 844 })).toEqual({ w: 390, h: 717 });
  });

  it('T-S5 bubble k: 360x667 at 100 gives 0.790, label 10, top 8; 360x600 gives 0.74, top 7; at 200 % k is 1 and the label 11', () => {
    const a = reportSizing({ slot: null, window: { w: 360, h: 667 }, fontScale: 1 });
    expect(a.bubble.k).toBe(0.79);
    expect(a.bubble.label.size).toBe(10);
    expect(a.bubble.top).toBe(8);
    expect(a.bubble.scaleText).toBe(false);
    const b = reportSizing({ slot: null, window: { w: 360, h: 600 }, fontScale: 1 });
    expect(b.bubble.k).toBe(0.74);
    expect(b.bubble.top).toBe(7);
    const c = reportSizing({ slot: null, window: { w: 360, h: 667 }, fontScale: 2 });
    expect(c.bubble.k).toBe(1);
    expect(c.bubble.label.size).toBe(11);
    expect(c.bubble.scaleText).toBe(true);
    expect(bubbleK({ w: 390, h: 844 }, 1)).toBe(1);
  });

  it('T-S6 every motion value is 0 with Reduce Motion on or unresolved, the mock values otherwise', () => {
    for (const r of [true, null, undefined]) {
      const m = motionOf(r);
      expect([m.cardEaseMs, m.sheetSlideMs, m.toastFadeMs, m.popMs, ...m.roll]).toEqual([0, 0, 0, 0, 0, 0]);
    }
    // task-578 P4, P5 (dated 2026-12-24; prior pin without them): + loopMs (CCT 420, M:6858), railMs (380, M:6836), railFadeMs (.25s, M:1388) and noteFadeMs
    // (260, M:6855), each 0 with Reduce Motion on or unresolved
    for (const r of [true, null, undefined]) expect([motionOf(r).loopMs, motionOf(r).railMs, motionOf(r).railFadeMs, motionOf(r).noteFadeMs]).toEqual([0, 0, 0, 0]);
    const on = motionOf(false);
    expect(on).toEqual({ cardEaseMs: 300, sheetSlideMs: 300, toastFadeMs: 220, toastHoldMs: 4000, popMs: 300, popScale: 1.22, roll: [0, 900], loopMs: 420, railMs: 380, railFadeMs: 250, noteFadeMs: 260 });
    expect(reportSizing({ slot: null, window: { w: 390, h: 844 }, fontScale: 1, reduceMotion: true }).motion.cardEaseMs).toBe(0);
  });
});

// task-578 (MF-165 P4; E7, RR-1381 item 3; grounder Sonnet-RailFit-G578): mobile/src/constants/railFit.ts against the mock's own rail fit, captured in a
// browser (mobile/__tests__/fixtures/rail-fit.mock.json; the capture stays in scratch, FE-48).
describe('task-578 railFit against the mock capture', () => {
  const { RAIL_FIT, RAIL_FIT_MOCK_SHA, railFitOf } = require('@/constants/railFit') as typeof import('@/constants/railFit');
  type Cap = { step: number; over: boolean; max: number | null; catRows: number };
  const cap = require('./fixtures/rail-fit.mock.json') as { sha256: string; rows: Array<{ w: number; text: number } & Record<'option-1' | 'option-3' | 'option-r1', Cap>> };
  it('every captured row is in the table (the Renovate step, the New Build and Rental scroll room), from the same mock sha', () => {
    expect(RAIL_FIT_MOCK_SHA).toBe(cap.sha256);
    expect(RAIL_FIT).toEqual(cap.rows.map((r) => ({ w: r.w, text: r.text, ren: r['option-r1'].step, nb: r['option-1'].max, rent: r['option-3'].max })));
    expect(cap.rows.every((r) => r['option-1'].catRows === 1 && r['option-3'].catRows === 1)).toBe(true); // the mock's loop is one row at every text size
  });
  it('the lookup: the widest captured width not above the window, the largest text not above the phone; under the grid, the first row', () => {
    expect(railFitOf(375, 2)).toEqual({ w: 360, text: 200, ren: 2, nb: 263, rent: 0 });
    expect(railFitOf(412, 1.3)).toEqual({ w: 390, text: 130, ren: 1, nb: 69, rent: 0 });
    expect(railFitOf(320, 0.85)).toEqual({ w: 360, text: 100, ren: 0, nb: 33, rent: 0 });
    expect(railFitOf(1024, 2.5).nb).toBe(0);
  });
});
