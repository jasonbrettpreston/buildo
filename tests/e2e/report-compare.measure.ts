// SPEC LINK: docs/specs/03-mobile/98_mobile_testing_protocol.md section 4 dated note 2026-12-22 (MF-147, task-559: the second validation route is a
//            browser measurement, not a snapshot); plan PLAN-559-v2 sections 3a (drivers), 3e (measures), 3f (pairing) and 7c.
//
// MF-147 · task-559 · the comparison tool's browser half. For each job of the plan the tool wrote (REPORT_COMPARE_PLAN), it loads the approved mock's
// report page directly (the report key plus the non-default switches, at the layout's viewport; no iframe is measured) and the app's report through the
// dev-only harness route at the same viewport, with reduced motion emulated for rm and the clock frozen for the loading screens. It measures in the page
// context, pairs the two sides with the tool's pair() in memory, and appends keys and numbers only to REPORT_COMPARE_RESULTS (never a text, a page or a
// picture). A state is claimed only if the harness draws it non-empty; otherwise the job writes "not paired: harness drew nothing".
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { test, type Page } from 'playwright/test';

/** The tool is an ES module; the runner compiles this spec to CommonJS, so the tool is loaded by a dynamic import of its file URL. */
type Tool = typeof import('../../scripts/analysis/report-compare.mjs');
const loadTool = async (): Promise<Tool> => (await import(pathToFileURL(path.join(__dirname, '..', '..', 'scripts/analysis/report-compare.mjs')).href)) as Tool;

type Box = { x: number; y: number; w: number; h: number };
type Layout = Record<string, string>;
type Job = { option: string; layout: Layout; mockQuery: string; viewport: { width: number; height: number }; appPage: { page: string; override?: Override } };
/** task-574 (MF-161, plan A15, A18): the lot the harness draws: corner, lane and storeys over the one captured page. */
type Override = { corner: boolean; lane: boolean; storeys: number };
type Plan = { mock: string; jobs: Job[] };

const ROOT = path.resolve(__dirname, '..', '..');
const PLAN_FILE = process.env.REPORT_COMPARE_PLAN;
const RESULTS = process.env.REPORT_COMPARE_RESULTS;
const plan: Plan = PLAN_FILE ? (JSON.parse(fs.readFileSync(PLAN_FILE, 'utf8')) as Plan) : { mock: '', jobs: [] };
const rj = (p: string): Record<string, unknown> => JSON.parse(fs.readFileSync(path.join(ROOT, p), 'utf8')) as Record<string, unknown>;

/** The host's content, as the phone tests build it (reportPage.behaviour.test.tsx:47): the lifecycle words and the screen's own content file. */
const content = (): Record<string, string> => {
  const pres = rj('scripts/surfaces/_schema/report-presentation.json') as { states: { lifecycle: Record<string, string> } };
  return { ...Object.fromEntries(Object.entries(pres.states.lifecycle).map(([k, v]) => [`states.lifecycle.${k}`, v])), ...(rj('scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json') as Record<string, string>) };
};

/** The harness input: the test page's fields under the host's own prop names (plan section 5). A page with no lifecycle reads loading. task-574: + the
 *  override, which the harness takes out before the host's props (report-compare.tsx). */
const inputOf = (page: string, override: Override | undefined): Record<string, unknown> => {
  const tp = rj(`src/tests/fixtures/report-page/props/${page}.mobile.json`);
  return { view: tp.view ?? null, lifecycle: tp.lifecycle ?? 'loading', screen: tp.screen, checked: tp.checked, lineElapsedMs: tp.elapsed_ms, content: content(), ...(override === undefined ? {} : { override }) };
};

/** In the mock page: apply the mock's own attributes, then every data-el element with own text that belongs to the option (no data-opt, its own, or lot). */
const collectMock = (mockId: string): { container: Box | null; els: unknown[]; counts: Record<string, number> } => {
  const w = window as unknown as { __v31k?: { apply: () => number } };
  if (w.__v31k) w.__v31k.apply();
  const bx = (r: DOMRect): Box => ({ x: r.left, y: r.top, w: r.width, h: r.height });
  const own = (e: Element): Text[] => [...e.childNodes].filter((n): n is Text => n.nodeType === 3 && (n.nodeValue ?? '').trim() !== '');
  const textWidth = (e: Element): number => { const r = document.createRange(); let lo = Infinity; let hi = -Infinity; for (const n of own(e)) { r.selectNodeContents(n); const q = r.getBoundingClientRect(); if (q.width > 0) { lo = Math.min(lo, q.left); hi = Math.max(hi, q.right); } } return hi > lo ? hi - lo : 0; };
  const els = [...document.body.querySelectorAll('[data-el]')].filter((e) => !e.closest('script, style, .fld') && own(e).length > 0).filter((e) => { const o = e.getAttribute('data-opt'); return !o || o === mockId || o === 'lot'; });
  const drawn = (e: Element): boolean => { const r = e.getBoundingClientRect(); return e.getClientRects().length > 0 && r.width > 0 && r.height > 0 && getComputedStyle(e).visibility !== 'hidden'; };
  const anchor = els.find((e) => drawn(e) && ['title', 'bylaw_specs', 'concepts'].includes(e.getAttribute('data-el') ?? ''));
  const art = (anchor ? anchor.closest('article.opt') : null) ?? [...document.querySelectorAll('article.opt')].find((a) => drawn(a)) ?? null;
  const out = els.map((e) => ({ key: e.getAttribute('data-key'), el: e.getAttribute('data-el'), text: own(e).map((n) => n.nodeValue).join(' '), box: bx(e.getBoundingClientRect()), drawn: drawn(e), textWidth: textWidth(e) }));
  return { container: art ? bx(art.getBoundingClientRect()) : null, els: out, counts: { withText: out.length, keyed: out.filter((e) => e.key).length, bypass: out.filter((e) => !e.key).length, drawn: out.filter((e) => e.drawn).length, groups: new Set(out.map((e) => e.el)).size } };
};

/** In the app page: the option container, every testID box, every text element (keyed by its nearest testID and index), and the CUT, OVERLAP and HIT
 *  measures inside the container (plan 3e). Text stays in this page and in memory. */
const collectApp = async (page: Page, containerId: string): Promise<{ container: Box | null; els: unknown[]; cut: unknown[]; overlap: unknown[]; controls: string[] }> => page.evaluate((cid) => {
  const bx = (r: DOMRect) => ({ x: r.left, y: r.top, w: r.width, h: r.height });
  const root = document.querySelector(`[data-testid="${cid}"]`);
  const own = (e: Element): Text[] => [...e.childNodes].filter((n): n is Text => n.nodeType === 3 && (n.nodeValue ?? '').trim() !== '');
  const textRect = (e: Element): DOMRect | null => { const r = document.createRange(); let u: DOMRect | null = null; for (const n of own(e)) { r.selectNodeContents(n); const q = r.getBoundingClientRect(); if (q.width > 0) u = u === null ? q : new DOMRect(Math.min(u.left, q.left), Math.min(u.top, q.top), Math.max(u.right, q.right) - Math.min(u.left, q.left), Math.max(u.bottom, q.bottom) - Math.min(u.top, q.top)); } return u; };
  const tidOf = (e: Element): string => (e.closest('[data-testid]')?.getAttribute('data-testid') ?? 'report-host');
  const scope = root ?? document.body;
  const counter = new Map<string, number>();
  const texts = [...scope.querySelectorAll('*')].filter((e) => own(e).length > 0 && e.getClientRects().length > 0);
  const keyOf = new Map<Element, string>();
  for (const e of texts) { const t = tidOf(e); const i = counter.get(t) ?? 0; counter.set(t, i + 1); keyOf.set(e, `${t}>t${i}`); }
  const els = [
    ...[...document.querySelectorAll('[data-testid]')].map((e) => ({ testID: e.getAttribute('data-testid'), text: '', box: bx(e.getBoundingClientRect()) })),
    ...texts.map((e) => { const r = textRect(e); return { testID: keyOf.get(e), text: own(e).map((n) => n.nodeValue).join(' '), box: bx(e.getBoundingClientRect()), textWidth: r ? r.width : 0 }; }),
  ];
  const cut: unknown[] = [];
  for (const e of texts) {
    const cs = getComputedStyle(e); let px = 0;
    if (cs.textOverflow === 'ellipsis' && e.scrollWidth > e.clientWidth) px = Math.max(px, e.scrollWidth - e.clientWidth);
    const clamp = cs.getPropertyValue('-webkit-line-clamp');
    if (clamp && clamp !== 'none' && e.scrollHeight > e.clientHeight) px = Math.max(px, e.scrollHeight - e.clientHeight);
    const r = textRect(e);
    if (r) for (let a = e.parentElement; a && a !== document.body; a = a.parentElement) {
      const s = getComputedStyle(a);
      const clips = ['hidden', 'clip'].includes(s.overflowX) || ['hidden', 'clip'].includes(s.overflowY);
      const scroller = ['auto', 'scroll'].includes(s.overflowX) || ['auto', 'scroll'].includes(s.overflowY);
      if (scroller) break;
      if (clips) { const q = a.getBoundingClientRect(); px = Math.max(px, q.left - r.left, r.right - q.right, q.top - r.top, r.bottom - q.bottom); }
    }
    if (px > 0.5) cut.push({ kind: 'cut', testID: keyOf.get(e), group: null, px });
  }
  const sel = '[role="button"], button, a[href], [role="link"], [role="switch"], [role="checkbox"], [role="tab"], [tabindex="0"]';
  const controls = [...scope.querySelectorAll(sel)].filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; });
  const ids = new Map<Element, string>(); const cc = new Map<string, number>();
  for (const e of controls) { const t = e.getAttribute('data-testid') ?? tidOf(e); const i = cc.get(t) ?? 0; cc.set(t, i + 1); ids.set(e, i === 0 ? t : `${t}>c${i}`); }
  const overlap: unknown[] = [];
  for (let i = 0; i < controls.length; i += 1) for (let j = i + 1; j < controls.length; j += 1) {
    const a = controls[i] as Element; const b = controls[j] as Element;
    if (a.contains(b) || b.contains(a)) continue;
    const p = a.getBoundingClientRect(); const q = b.getBoundingClientRect();
    const w = Math.min(p.right, q.right) - Math.max(p.left, q.left); const h = Math.min(p.bottom, q.bottom) - Math.max(p.top, q.top);
    if (w > 0.5 && h > 0.5) overlap.push({ kind: 'overlap', testID: ids.get(a), other: ids.get(b), group: null, px: Math.min(w, h) });
  }
  (window as unknown as { __rcControls: Element[] }).__rcControls = controls;
  return { container: root ? bx(root.getBoundingClientRect()) : null, els, cut, overlap, controls: controls.map((e) => ids.get(e) ?? '') };
}, containerId);

/** HIT (plan 3e): four-way tap reach from each control's centre with elementFromPoint, each control scrolled to the middle of the viewport first. */
const measureHits = async (page: Page, ids: string[]): Promise<unknown[]> => page.evaluate((names) => {
  const controls = (window as unknown as { __rcControls: Element[] }).__rcControls;
  const out: unknown[] = [];
  controls.forEach((el, k) => {
    el.scrollIntoView({ block: 'center', inline: 'center' });
    const r = el.getBoundingClientRect(); const cx = r.left + r.width / 2; const cy = r.top + r.height / 2;
    const hits = (x: number, y: number): boolean => { const h = document.elementFromPoint(x, y); return h !== null && (h === el || el.contains(h)); };
    const reach = (dx: number, dy: number): number => { let n = 0; while (n < 60 && hits(cx + dx * (n + 1), cy + dy * (n + 1))) n += 1; return n; };
    const centre = hits(cx, cy) ? 1 : 0;
    out.push({ kind: 'hit', testID: names[k], group: null, w: centre === 0 ? 0 : reach(-1, 0) + reach(1, 0) + 1, h: centre === 0 ? 0 : reach(0, -1) + reach(0, 1) + 1 });
  });
  return out;
}, ids);

/** Imitated text size (TRIAL.md point 2): every element holding a text node has its font-size and line-height multiplied, all read first. */
const scaleText = (s: number): number => {
  const els = [...document.querySelectorAll('body *')].filter((e) => [...e.childNodes].some((n) => n.nodeType === 3 && (n.nodeValue ?? '').trim() !== '')) as HTMLElement[];
  const cs = els.map((e) => getComputedStyle(e)); const fs0 = cs.map((c) => parseFloat(c.fontSize)); const lh0 = cs.map((c) => c.lineHeight);
  els.forEach((e, i) => { e.style.fontSize = `${(fs0[i] ?? 0) * s}px`; const lh = lh0[i]; if (lh && lh !== 'normal') e.style.lineHeight = `${parseFloat(lh) * s}px`; });
  return els.length;
};

const PAGE_STATES = new Set(['page_v21', 'page_renovation', 'page_not_evaluated', 'page_all_null', 'page_no_ad', 'page_option_hidden']);
const strip = (rows: Array<Record<string, unknown>>): Array<Record<string, unknown>> => rows.map(({ text: _t, ...r }) => r);

if (plan.jobs.length === 0) {
  test('report-compare measure: no plan (run it through scripts/analysis/report-compare.mjs run)', () => { test.skip(true, 'REPORT_COMPARE_PLAN is not set or holds no job'); });
}

for (const job of plan.jobs) {
  const name = `${job.option} ${Object.values(job.layout).join('/')}`;
  test(name, async ({ browser }) => {
    if (!RESULTS) throw new Error('report-compare: REPORT_COMPARE_RESULTS is not set');
    const reduce = job.layout.state === 'rm' ? 'reduce' : 'no-preference';
    const mockCtx = await browser.newContext({ viewport: job.viewport, reducedMotion: reduce });
    const mp = await mockCtx.newPage();
    await mp.goto(`file://${plan.mock}${job.mockQuery}`, { waitUntil: 'load' });
    await mp.waitForTimeout(1500);
    const mock = await mp.evaluate(collectMock, (job.mockQuery.match(/at=([^&]+)/) ?? [])[1] ?? '');
    await mockCtx.close();

    const appCtx = await browser.newContext({ viewport: job.viewport, reducedMotion: reduce });
    const ap = await appCtx.newPage();
    const errors: string[] = [];
    ap.on('pageerror', (e) => errors.push(String(e.message)));
    await ap.addInitScript((x) => { (globalThis as unknown as { __REPORT_COMPARE__: unknown }).__REPORT_COMPARE__ = x; }, inputOf(job.appPage.page, job.appPage.override));
    if (job.layout.state === 'slow') await ap.clock.install();
    await ap.goto('/report-compare', { waitUntil: 'load' });
    await ap.waitForSelector('[data-testid="report-host"]', { timeout: 120_000 });
    const isPage = PAGE_STATES.has(job.appPage.page);
    if (isPage) await ap.waitForSelector('[data-testid="report-page"]', { timeout: 60_000 }).catch(() => undefined);
    if (job.layout.state === 'slow') await ap.clock.pauseAt((await ap.evaluate(() => Date.now())) + 50);
    const set = await ap.evaluate(() => (globalThis as unknown as { __REPORT_COMPARE__?: unknown }).__REPORT_COMPARE__ !== undefined);
    const hasPage = await ap.locator('[data-testid="report-page"]').count();
    if (!set && hasPage === 0) throw new Error('report-compare: no fixture was set');
    if (job.layout.text !== '100') { await ap.evaluate(scaleText, Number(job.layout.text) / 100); await ap.waitForTimeout(300); }
    const containerId = isPage ? `report-${job.option}` : 'report-host';
    const drawnIds = await ap.evaluate(() => [...document.querySelectorAll('[data-testid]')].map((e) => e.getAttribute('data-testid')).filter((t) => t !== 'report-host' && t !== 'report-back'));
    const hasContainer = await ap.locator(`[data-testid="${containerId}"]`).count();
    let line: Record<string, unknown>;
    if (drawnIds.length === 0 || hasContainer === 0 || errors.length > 0) {
      line = { option: job.option, layout: job.layout, notPaired: 'not paired: harness drew nothing' };
    } else {
      const app = await collectApp(ap, containerId);
      const hit = await measureHits(ap, app.controls);
      const { pair } = await loadTool();
      const r = pair(mock as never, app as never, job.option);
      line = { option: job.option, layout: job.layout, pairs: strip(r.pairs), unpaired: r.unpaired, cut: app.cut, overlap: app.overlap, hit, mockCounts: mock.counts };
    }
    fs.appendFileSync(RESULTS, `${JSON.stringify(line)}\n`);
    await appCtx.close();
  });
}
