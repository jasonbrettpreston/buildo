// SPEC LINK: docs/specs/00-architecture/117_maxbld_brand.md 3.2 (the on-primary contrast precedent at globals.css), docs/specs/02-web-admin/126_maxbld_surface_standard.md 11a.7,
//            docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-05 (named colours only).
//
// MF-83 group 1b (D-1 (a); operator 2026-11-14, verbatim: "a as long as we get the same result"): the named --color-report-* keys (web globals.css) and their twin
// (mobile/tailwind.config.js) take the Daylight B values. "The same result": every colour the mock's :root defines is used at its exact value (an rgba becomes the
// equal 8-digit hex); a key with no mock value is DERIVED from the mock and marked so; every text/surface pair is contrast-checked. Reads the two files as text. No DB.
import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const read = (rel: string): string => fs.readFileSync(path.join(ROOT, rel), 'utf8');
const web = (): Record<string, string> => Object.fromEntries([...read('src/app/globals.css').matchAll(/--color-report-([a-z0-9-]+):\s*(#[0-9a-fA-F]{6,8});/g)].map((m) => [m[1]!, m[2]!.toLowerCase()]));
const mobile = (): Record<string, string> => Object.fromEntries([...read('mobile/tailwind.config.js').matchAll(/'report-([a-z0-9-]+)':\s*'(#[0-9a-fA-F]{6,8})'/g)].map((m) => [m[1]!, m[2]!.toLowerCase()]));

// Daylight B :root (report-themes/pub/B.html), copied: the mock is outside the repo.
const MOCK = { field: '#8a8172', paper: '#f4f1eb', card: '#ffffff', well: '#faf8f4', stage: '#efe9df', line: '#e9e3d8', line2: '#d9d0c1', ink: '#1d1b18', t2: '#4d4841', t3: '#655f55', amber: '#f59e0b', 'amber-ink': '#9a4a07', 'amber-soft': '#fdf1d8', ok: '#1a7340', no: '#b3261e' } as const;
// task-474: the landing artifact :root (landing-v11/src.html:63-72), copied: the artifact is outside the repo.
const LANDING = { band: '#ebe5da', wm: '#b45309', 'amber-hi': '#fbbf24', sh1: '0 1px 2px rgba(70,50,20,.06), 0 1px 1px rgba(70,50,20,.03)', sh3: '0 2px 4px rgba(70,50,20,.06), 0 24px 64px -12px rgba(70,50,20,.22)' } as const;
// key -> [value, source]: 'mock:<name>' is the mock's own value, 'derived:<why>' has no mock value.
const MAP: Record<string, [string, string]> = {
  page: [MOCK.paper, 'mock:paper'], card: [MOCK.card, 'mock:card'], sky: [MOCK.stage, 'mock:stage'], line: [MOCK.line, 'mock:line'], ink: [MOCK.ink, 'mock:ink'], muted: [MOCK.t2, 'mock:t2'],
  amber: [MOCK.amber, 'mock:amber'], 'count-ink': [MOCK.ink, 'derived:ink on the amber chip (the mock puts ink on amber)'], ok: [MOCK.ok, 'mock:ok'], no: [MOCK.no, 'mock:no'],
  outer: [MOCK.card, 'mock:card (.opt)'], 'outer-border': [MOCK.line, 'mock:line'], inner: [MOCK.paper, 'mock:paper (.dsheet)'], tile: [MOCK.well, 'mock:well (.key)'], 'tile-border': [MOCK.line, 'mock:line (.key)'],
  mini: [MOCK.well, 'derived:well, as the tile'], 'mini-border': [MOCK.line, 'derived:line, as the tile border'], button: [MOCK.card, 'mock:card (.how-btn)'], 'button-border': [MOCK.line2, 'mock:line2 (.how-btn)'],
  soft: [MOCK.t3, 'mock:t3'], quiet: [MOCK.t3, 'mock:t3'], dim: [MOCK.t2, 'mock:t2'], 'option-label': [MOCK['amber-ink'], 'mock:amber-ink'], refused: [MOCK.no, 'mock:no'],
  scrim: ['#1d1b1847', 'mock:rgba(29,27,24,.28) (.ds-scrim)'], shade: ['#ffffffb8', 'derived:white wash at the old .72 alpha so the ink title stays readable on a photo'], chip: ['#ffffffe0', 'mock:rgba(255,255,255,.88) (.slide figcaption)'],
  'ok-fill': ['#1a73401f', 'derived:mock ok at the old .12 alpha'], 'ok-ring': ['#1a734059', 'derived:mock ok at the old .35 alpha'], 'no-fill': ['#b3261e1f', 'derived:mock no at the old .12 alpha'], 'no-ring': ['#b3261e59', 'derived:mock no at the old .35 alpha'],
  field: [MOCK.field, 'mock:field (new name; control edges, operator fix 4)'],
  'amber-ink': [MOCK['amber-ink'], 'mock:amber-ink (new name)'], 'amber-soft': [MOCK['amber-soft'], 'mock:amber-soft (new name)'], stage: [MOCK.stage, 'mock:stage (new name)'],
  // task-474 (dated 2026-11-29, MF-100; RR-0545, RR-0546; orchestrator decision D3): the landing's three colours the report mock lacks, at the approved Lot Intelligence
  // artifact's own values (~/Buildo-scratch/mcfrontend/landing-v11/src.html:64 --band, :67 --wm and --amber-hi); each has its phone twin.
  // task-485 (dated 2026-12-10; MF-130, plan section 6 item 1; RR-0989): the three stops of the picture stage gradient of the approved mock (candidate 5 B5:88
  // radial-gradient #fbf9f4 0%, #f2ede4 48%, #e6dfd2 100%), each with its phone twin.
  'stage-hi': ['#fbf9f4', 'b5:.pic stop 0% (new name)'], 'stage-mid': ['#f2ede4', 'b5:.pic stop 48% (new name)'], 'stage-lo': ['#e6dfd2', 'b5:.pic stop 100% (new name)'],
  band: [LANDING.band, 'landing:band (new name; the band behind the figures and the footer, src.html:265, :331)'], wordmark: [LANDING.wm, 'landing:wm (new name; BLD of the wordmark, large text only, src.html:91-92)'], 'amber-hi': [LANDING['amber-hi'], 'landing:amber-hi (new name; the main button hover, src.html:100)'],
  // task-578 P5 (dated 2026-12-24; MF-165): the option rail's pressed look, the phone mock v34's own literals (.oc.on .oc-in M:1398, .oc-ck M:1400).
  'rail-on': ['#fcebd0', 'derived:v34 .oc.on fill #FCEBD0 (new name; M:1398)'], 'rail-ring': ['#c9821e', 'derived:v34 .oc.on ring #C9821E (new name; M:1398)'], 'rail-check': ['#9a5a0a', 'derived:v34 .oc-ck #9a5a0a (new name; M:1400)'],
};

const lum = (h: string): number => { const c = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * c[0]! + 0.7152 * c[1]! + 0.0722 * c[2]!; };
const ratio = (a: string, b: string): number => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p) as [number, number]; return (x + 0.05) / (y + 0.05); };

describe('MF-83 1b the Daylight B report colours (D-1 a, "the same result")', () => {
  it('the web keys are exactly the mapped keys (31 re-valued + 4 new: amber-ink, amber-soft, stage, field; task-474 + 3: band, wordmark, amber-hi; task-578 + 3: rail-on, rail-ring, rail-check), each at its mapped value', () => {
    const w = web();
    expect(Object.keys(w).sort()).toEqual(Object.keys(MAP).sort());
    for (const [k, [v]] of Object.entries(MAP)) expect([k, w[k]]).toEqual([k, v]);
  });
  it('the mobile twin carries the same keys at the same values, and the hex twins of the sheet chrome', () => {
    expect(mobile()).toEqual(web());
    const h = read('mobile/src/constants/reportPage.ts');
    expect(/amber: '([^']+)'/.exec(h)?.[1]).toBe(MAP.amber![0]);
    expect(/inner: '([^']+)'/.exec(h)?.[1]).toBe(MAP.inner![0]);
    expect(/buttonBorder: '([^']+)'/.exec(h)?.[1]).toBe(MAP['button-border']![0]);
  });
  it('every mock :root colour the report uses is used at its exact value (a mock source names a mock value that exists)', () => {
    for (const [k, [v, src]] of Object.entries(MAP)) {
      const m = /^mock:([a-z0-9-]+)/.exec(src);
      if (m && m[1]! in MOCK) expect([k, v]).toEqual([k, (MOCK as Record<string, string>)[m[1]!]]);
    }
  });
  const SURFACES = ['page', 'card', 'outer', 'inner', 'tile', 'mini', 'button', 'sky'];
  const TEXTS = ['ink', 'muted', 'dim', 'quiet', 'soft', 'option-label', 'refused', 'ok', 'no'];
  it('contrast: every text colour on every surface it sits on is at least 4.5:1 (WCAG 1.4.3), the count-ink on amber too', () => {
    const w = web();
    for (const t of TEXTS) for (const s of SURFACES) expect(ratio(w[t]!, w[s]!), `${t} on ${s}`).toBeGreaterThanOrEqual(4.5);
    expect(ratio(w['count-ink']!, w.amber!), 'count-ink on amber').toBeGreaterThanOrEqual(4.5);
    expect(ratio(w['amber-ink']!, w['amber-soft']!), 'amber-ink on amber-soft').toBeGreaterThanOrEqual(4.5);
    expect(ratio(w.t3 ?? w.soft!, w.page!), 'text-3 on paper').toBeGreaterThanOrEqual(4.5);
  });
  // Operator 2026-11-14 ("1 y 2. yes, now 3. yes", and "with fixes" for the button and the sheet): the three dark-theme component uses are fixed.
  it('the fixed pairs: ink on the solid amber button and on Recalculate (4.5:1), amber-ink on the amber-soft pressed fill, and the field edge on the surfaces it outlines (3:1, WCAG 1.4.11)', () => {
    const w = web();
    expect(ratio(w.ink!, w.amber!), 'ink on amber').toBeGreaterThanOrEqual(4.5);
    expect(ratio(w['amber-ink']!, w['amber-soft']!), 'amber-ink on amber-soft').toBeGreaterThanOrEqual(4.5);
    for (const surf of ['page', 'card', 'tile', 'inner']) expect(ratio(w.field!, w[surf]!), `field on ${surf}`).toBeGreaterThanOrEqual(3);
  });
  it('the components use the fixed names: solid amber Add lot size with ink text, ink Recalculate, amber-soft pressed state with an amber-ink edge, field edges on the sheet controls (web and mobile)', () => {
    const w = read('src/components/report/ReportPage.tsx');
    expect(w).not.toContain('text-report-amber focus-visible');
    expect(w).not.toContain('text-report-page focus-visible');
    expect(w).not.toContain('aria-expanded:bg-report-sky');
    expect(w).toContain('bg-report-amber text-[16px]/[24px] font-bold text-report-ink');
    expect(w).toContain('aria-expanded:border-report-amber-ink aria-expanded:bg-report-amber-soft');
    expect(w).toContain('border-report-field');
    const m = read('mobile/src/constants/reportPage.ts');
    expect(m).toContain('border-report-field');
    expect(m).not.toContain('text-report-page');
    expect(m).toContain('bg-report-amber-soft');
  });
  // Fix 5 (operator: one card-shadow style from the mock --sh-2 as a NAMED key, on the option cards and the lot-size box only).
  it('the card shadow is one named key equal to the mock --sh-2, used where candidate 5 draws --sh-2 (task-525 C5; the option card and the lot-size box first); no shadow literal beside them; mobile carries the nearest single shadow under the same name', () => {
    const css = read('src/app/globals.css');
    expect(/--shadow-report-card:\s*([^;]+);/.exec(css)?.[1]).toBe('0 1px 2px rgba(70,50,20,.05), 0 10px 28px -6px rgba(70,50,20,.10), 0 28px 60px -24px rgba(70,50,20,.14)');
    const w = read('src/components/report/ReportPage.tsx');
    // task-521 (MF-126, dated 2026-12-08; v3 :272 the box carries --sh-2): + the This lot box (aside data-rail, from 1100 px), 2 -> 3; prior pin 2.
    // task-525 C5 (MF-135, dated 2026-12-11; plan C5 (c), section 2): candidate 5's shadows, the later mock this card follows as task-521 did (RR-1068, RR-1070);
    // the Fix 5 approval above stays the record of the Daylight-era key. + the About this lot box (B5 :213), the gallery arrows and the inset (B5 :323, :327),
    // 3 -> 6; prior pin 3 (old-red value).
    // task-525 C5 part 3 (MF-135, dated 2026-12-11; grounder Sonnet-C5-G525 ruling 3, Sonnet-Cover-G525 ruling A): + the cover card (B5 :366), 6 -> 7; prior pin 6
    // (old-red value).
    expect(w.split('shadow-report-card').length - 1).toBe(7);
    expect(/data-report-cover [^\n]*shadow-report-card/.test(w)).toBe(true);
    expect(/rounded-\[14px\] bg-report-card px-6 py-1 shadow-report-card/.test(w)).toBe(true);
    expect(/const GAL_NAV = '[^'\n]*shadow-report-card/.test(w)).toBe(true);
    expect(/report-gal-dock [^\n]*shadow-report-card/.test(w)).toBe(true);
    expect(/const GAL_HINT = '[^'\n]*before:shadow-report-small/.test(w)).toBe(true); // B5 .hint --sh-1 (:332)
    expect(/id="report-sheet"[^\n]*shadow-report-deep/.test(w)).toBe(true); // the Add lot size sheet --sh-3 (B5 :225)
    expect(/data-rail[^\n]*shadow-report-card/.test(w)).toBe(true);
    expect(/data-section="option"[^\n]*shadow-report-card/.test(w)).toBe(true);
    expect(/data-section="lot_size"[^\n]*shadow-report-card/.test(w)).toBe(true);
    const tw = read('mobile/tailwind.config.js');
    expect(/'report-card':\s*'0 10px 28px -6px rgba\(70,50,20,0?\.10?\)'/.test(tw)).toBe(true); // the --sh-2 middle layer, the nearest single shadow React Native can carry
    const m = read('mobile/src/constants/reportPage.ts');
    // task-525 C5 (MF-135, dated 2026-12-11): + the cover (B5 :366), the About this lot box (B5 :213), the gallery arrows and the inset, 2 -> 6; prior pin 2.
    // task-550 (MF-137; Mock 10 small-pages-v9/loading.html :135-136, PLAN-545-v1 W6): + the loading by-law card, 6 -> 7; prior pin 6 (old-red value).
    // The loading cover took the page cover's classes by reference (loadCover), so it added no written copy; task-572 C4 deletes loadCover with the
    // cover (the closing replaces it), and the count stays 7.
    expect(m.split('shadow-report-card').length - 1).toBe(7);
    for (const k of ['cover', 'facts', 'galNav', 'galDock', 'card']) expect(new RegExp(`\\n  ${k}: '[^'\\n]*shadow-report-card`).test(m), k).toBe(true);
    expect(/\n  galHint: '[^'\n]*shadow-report-small/.test(m)).toBe(true);
  });
});

// task-474 (dated 2026-11-29, MF-100; orchestrator decision D3): the landing's two shadows, the artifact --sh-1 and --sh-3 at their values (landing-v11/src.html:70, :72),
// named beside --shadow-report-card (--sh-2); the phone twin carries the nearest single shadow under the same name (the main layer), as report-card does.
describe('task-474 the landing tokens (band, wordmark, amber-hi, the small and deep shadows)', () => {
  it('the two shadows equal the artifact; each has its single-shadow phone twin', () => {
    const css = read('src/app/globals.css');
    expect(/--shadow-report-small:\s*([^;]+);/.exec(css)?.[1]).toBe(LANDING.sh1);
    expect(/--shadow-report-deep:\s*([^;]+);/.exec(css)?.[1]).toBe(LANDING.sh3);
    const tw = read('mobile/tailwind.config.js');
    expect(/'report-small':\s*'0 1px 2px rgba\(70,50,20,0\.06\)'/.test(tw)).toBe(true);
    expect(/'report-deep':\s*'0 24px 64px -12px rgba\(70,50,20,0\.22\)'/.test(tw)).toBe(true);
  });
  it('the wordmark colour is for large text only: at least 3:1 on paper and on the band (WCAG 1.4.3 large text)', () => {
    const w = web();
    expect(ratio(w.wordmark!, w.page!)).toBeGreaterThanOrEqual(3);
    expect(ratio(w.wordmark!, w.band!)).toBeGreaterThanOrEqual(3);
    expect(ratio(w.ink!, w['amber-hi']!), 'ink on the hover amber').toBeGreaterThanOrEqual(4.5);
    for (const t of ['ink', 'muted', 'soft']) expect(ratio(w[t]!, w.band!), `${t} on band`).toBeGreaterThanOrEqual(4.5);
  });
});
