// SPEC LINK: docs/specs/03-mobile/98_mobile_testing_protocol.md section 4 dated note 2026-12-22 (MF-147, task-559: the second validation route is a
//            browser measurement, not a snapshot); plan PLAN-559-v2 sections 3a (drivers), 3e (measures), 3f (pairing) and 7c.
//
// MF-147 · task-559 · the comparison tool's browser half. For each job of the plan the tool wrote (REPORT_COMPARE_PLAN), it loads the approved mock's
// report page directly (the report key plus the non-default switches, at the layout's viewport; no iframe is measured) and the app's report through the
// dev-only harness route at the same viewport, with reduced motion emulated for rm and the clock frozen for the loading screens. It measures in the page
// context, pairs the two sides with the tool's pair() in memory, and appends keys and numbers only to REPORT_COMPARE_RESULTS (never a text, a page or a
// picture). A state is claimed only if the harness draws it non-empty; otherwise the job writes "not paired: harness drew nothing".
//
// task-565 (MF-153 C6; PLAN-565-v3 section 8): the mock's own address (its .v4-addr text, the long address on state long) is fed to the app as its address,
// so one address is on both sides; the app draws between the mock's status strip and tabs (inset) with the bar's heart untracked. A shell job (set shell)
// adds the shell scenes: the rest boxes from the mock's __v12.state() (bubble, wmk, track) and its bar and #gear; the cost note (press the i), the settings
// sheet (press the gear; #set), the Tracked strip (press the mock heart; the app draws the input toast) and the bubble in m2; each paired by the tool's
// shellPairs, with the hit rows of the bar, the bubble and the strip's Undo.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { test, type Page } from 'playwright/test';

/** The tool is an ES module; the runner compiles this spec to CommonJS, so the tool is loaded by a dynamic import of its file URL. */
type Tool = typeof import('../../scripts/analysis/report-compare.mjs');
const loadTool = async (): Promise<Tool> => (await import(pathToFileURL(path.join(__dirname, '..', '..', 'scripts/analysis/report-compare.mjs')).href)) as Tool;

type Box = { x: number; y: number; w: number; h: number };
type Layout = Record<string, string>;
type Job = { option: string; layout: Layout; mockQuery: string; viewport: { width: number; height: number }; appPage: { page: string; override?: Override }; shell?: boolean };
/** task-565: the shell inputs the harness takes (report-compare.tsx). */
type ShellInput = { address: string | null; units?: 'imperial' | 'metric'; track: { tracked: boolean; toast?: { kind: 'tracked'; key: string } } };
type ShellSpec = Record<string, { scene: string; dom?: string; state?: string; relTo?: string; press?: { mock: string; app: string | null } }>;
/** task-574 (MF-161, plan A15, A18): the lot the harness draws: corner, lane and storeys over the one captured page. */
type Override = { corner: boolean; lane: boolean; storeys: number };
const ROOF_CACHE = new Map<string, Record<string, string | null>>();
type Plan = { mock: string; jobs: Job[] };

const ROOT = path.resolve(__dirname, '..', '..');
const PLAN_FILE = process.env.REPORT_COMPARE_PLAN;
const RESULTS = process.env.REPORT_COMPARE_RESULTS;
const plan: Plan = PLAN_FILE ? (JSON.parse(fs.readFileSync(PLAN_FILE, 'utf8')) as Plan) : { mock: '', jobs: [] };
const rj = (p: string): Record<string, unknown> => JSON.parse(fs.readFileSync(path.join(ROOT, p), 'utf8')) as Record<string, unknown>;

/** The host's content, as the phone tests build it (reportPage.behaviour.test.tsx:47): the lifecycle words and the screen's own content file. */
const content = (): Record<string, string> => {
  const pres = rj('scripts/surfaces/_schema/report-presentation.json') as { states: { lifecycle: Record<string, string>; null_value: string } };
  // task-565 (C5 grounder ruling G-C5-null-mark): + the page's null mark, as the slice and reportPage.behaviour build it (the bubble's dash)
  return { ...Object.fromEntries(Object.entries(pres.states.lifecycle).map(([k, v]) => [`states.lifecycle.${k}`, v])), 'states.null_value': pres.states.null_value, ...(rj('scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json') as Record<string, string>) };
};

/** The harness input: the test page's fields under the host's own prop names (plan section 5). A page with no lifecycle reads loading. task-574: + the
 *  override, which the harness takes out before the host's props (report-compare.tsx). */
// task-578 P8: + option, the option the job measures; the harness route draws the page at it (the one-option page draws only the shown option).
// task-578 P8 (grounder ruling Harness-Fidelity-Grounder Q1, Q2): the view carries what the server puts on a real lot's phone page after mobilePageView
// (src/lib/parcels/lookup-flow.ts:184-185 scenes, :194-196 counts): counts from the fixture's response_fixture (none invented where it has none), and
// scenes for each option section the mock reads a roof for, with the job's override lot values and the mock's own roof read at run time (as the
// address is), in the page table's roof words. Dev-only harness input: nothing of it enters the product, mobile/src or a fixture.
const ROOF_WORD: Record<string, string> = { pitched: 'pitched', flat: 'flat_or_shallow_roof' };
const viewOf = (tp: Record<string, unknown>, override: Override | undefined, roofs: Record<string, string | null> | undefined): unknown => {
  const v = tp.view as ({ sections: Array<{ id: string; kind: string }> } & Record<string, unknown>) | undefined;
  if (v === undefined || v === null) return null;
  const counts = (tp.response_fixture as { counts?: unknown } | undefined)?.counts;
  const out: Record<string, unknown> = { ...v, ...(counts === undefined ? {} : { counts }) };
  if (override !== undefined && roofs !== undefined && v.scenes === undefined) {
    const scenes = Object.fromEntries(v.sections.filter((x) => x.kind === 'option' && roofs[x.id] !== undefined)
      .map((x) => [x.id, { corner: override.corner, lane: override.lane, storeys: override.storeys, roof: roofs[x.id] === null ? null : (ROOF_WORD[roofs[x.id] as string] ?? null) }]));
    if (Object.keys(scenes).length > 0) out.scenes = scenes;
  }
  return out;
};
const inputOf = (page: string, override: Override | undefined, shell: ShellInput, option?: string, roofs?: Record<string, string | null>): Record<string, unknown> => {
  const tp = rj(`src/tests/fixtures/report-page/props/${page}.mobile.json`);
  return { view: viewOf(tp, override, roofs), ...(option === undefined ? {} : { option }), lifecycle: tp.lifecycle ?? 'loading', screen: tp.screen, checked: tp.checked, lineElapsedMs: tp.elapsed_ms, content: content(), ...(override === undefined ? {} : { override }),
    address: shell.address, track: shell.track, inset: true, ...(shell.units === undefined ? {} : { units: shell.units }) };
};

/** task-565: in the mock page, the shell boxes of one scene (viewport px), from __v12.state() and the named selectors; a hidden element is null. */
type ProbeSpec = Record<string, { list: string; key: string; box: string; skip?: string; app: string }>;
const collectMockShell = (arg: { spec: ShellSpec; scene: string; probes?: ProbeSpec }): Record<string, Box | null> => {
  const st = (window as unknown as { __v12?: { state: () => Record<string, unknown> } }).__v12?.state() ?? {};
  const get = (o: unknown, at: string): unknown => at.split('.').reduce<unknown>((a, k) => (a === null || a === undefined ? null : (a as Record<string, unknown>)[k]), o);
  const fromRect = (r: unknown): Box | null => (Array.isArray(r) && r.length === 4 && r[2] > r[0] && r[3] > r[1] ? { x: r[0], y: r[1], w: r[2] - r[0], h: r[3] - r[1] } : null);
  const dom = (sel: string): Box | null => { const e = document.querySelector(sel) as HTMLElement | null; if (!e || e.closest('[hidden]') || e.getClientRects().length === 0 || getComputedStyle(e).visibility === 'hidden') return null; const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 ? { x: r.left, y: r.top, w: r.width, h: r.height } : null; };
  const off: Record<string, boolean> = { topbubble: get(st, 'bubble.none') === true, costnote: get(st, 'v12.cnote.on') !== true, toast: get(st, 'v12.save.on') !== true };
  const out: Record<string, Box | null> = {};
  for (const [g, s] of Object.entries(arg.spec)) {
    if (arg.scene === 'units' ? g !== 'topbubble' : s.scene !== arg.scene) continue;
    let b = s.dom ? dom(s.dom) : fromRect(get(st, s.state ?? ''));
    if (b && s.relTo) { const o = fromRect(get(st, s.relTo)); b = o ? { ...b, x: b.x + o.x, y: b.y + o.y } : null; }
    out[g] = off[g] ? null : b;
  }
  if (arg.scene === 'rest') out.heart = fromRect(get(st, 'track.rect'));
  // task-578 P8: the rail and category chips one by one (SHELL_PROBES), as <group>#<key>
  if (arg.scene === 'rest') for (const [g, p] of Object.entries(arg.probes ?? {})) {
    const list = get(st, p.list);
    if (Array.isArray(list)) for (const c of list as Array<Record<string, unknown>>) if (!(p.skip && c[p.skip] === true)) out[`${g}#${String(c[p.key])}`] = fromRect(c[p.box]);
  }
  return out;
};

/** task-565: in the app page, every drawn testID box (the shell pairs match on these). */
const collectAppShell = (): Array<{ testID: string | null; text: string; box: Box }> => [...document.querySelectorAll('[data-testid]')].filter((e) => e.getClientRects().length > 0)
  .map((e) => { const r = e.getBoundingClientRect(); return { testID: e.getAttribute('data-testid'), text: '', box: { x: r.left, y: r.top, w: r.width, h: r.height } }; }).filter((e) => e.box.w > 0 && e.box.h > 0);

/** In the mock page: apply the mock's own attributes, then every data-el element with own text that belongs to the option (no data-opt, its own, or lot). */
// task-565 C7 (grounder ruling G-C7-shell-rows item 7c): on a host state (the miss and error screens) the mock's container is its app frame (.v4-app, the box
// the app's report-host pairs with), not the option article behind the state screen. Prior: the article always.
const collectMock = ({ mockId, hostState }: { mockId: string; hostState: boolean }): { container: Box | null; els: unknown[]; counts: Record<string, number> } => {
  const w = window as unknown as { __v31k?: { apply: () => number } };
  if (w.__v31k) w.__v31k.apply();
  const bx = (r: DOMRect): Box => ({ x: r.left, y: r.top, w: r.width, h: r.height });
  const own = (e: Element): Text[] => [...e.childNodes].filter((n): n is Text => n.nodeType === 3 && (n.nodeValue ?? '').trim() !== '');
  const textWidth = (e: Element): number => { const r = document.createRange(); let lo = Infinity; let hi = -Infinity; for (const n of own(e)) { r.selectNodeContents(n); const q = r.getBoundingClientRect(); if (q.width > 0) { lo = Math.min(lo, q.left); hi = Math.max(hi, q.right); } } return hi > lo ? hi - lo : 0; };
  const els = [...document.body.querySelectorAll('[data-el]')].filter((e) => !e.closest('script, style, .fld') && own(e).length > 0).filter((e) => { const o = e.getAttribute('data-opt'); return !o || o === mockId || o === 'lot'; });
  const drawn = (e: Element): boolean => { const r = e.getBoundingClientRect(); return e.getClientRects().length > 0 && r.width > 0 && r.height > 0 && getComputedStyle(e).visibility !== 'hidden'; };
  const anchor = els.find((e) => drawn(e) && ['title', 'bylaw_specs', 'concepts'].includes(e.getAttribute('data-el') ?? ''));
  const art = hostState ? document.querySelector('.v4-app') : (anchor ? anchor.closest('article.opt') : null) ?? [...document.querySelectorAll('article.opt')].find((a) => drawn(a)) ?? null;
  // task-565 C9 (acceptance #27): a control's own label (the state screens' buttons, .v23-sb) is measured by its text, as the app measures its label Text,
  // not by the control's box. Prior: the element box always (a 200x48 button against the app's label).
  const textBox = (e: Element): Box => { const r = document.createRange(); let u: Box | null = null; for (const n of own(e)) { r.selectNodeContents(n); const q = r.getBoundingClientRect(); if (q.width > 0) u = u === null ? bx(q) : { x: Math.min(u.x, q.left), y: Math.min(u.y, q.top), w: Math.max(u.x + u.w, q.right) - Math.min(u.x, q.left), h: Math.max(u.y + u.h, q.bottom) - Math.min(u.y, q.top) }; } return u ?? bx(e.getBoundingClientRect()); };
  const out = els.map((e) => ({ key: e.getAttribute('data-key'), el: e.getAttribute('data-el'), text: own(e).map((n) => n.nodeValue).join(' '), box: e.matches('button, [role="button"]') ? textBox(e) : bx(e.getBoundingClientRect()), drawn: drawn(e), textWidth: textWidth(e), cut: Math.max(0, e.scrollWidth - e.clientWidth) }));
  return { container: art ? bx(art.getBoundingClientRect()) : null, els: out, counts: { withText: out.length, keyed: out.filter((e) => e.key).length, bypass: out.filter((e) => !e.key).length, drawn: out.filter((e) => e.drawn).length, groups: new Set(out.map((e) => e.el)).size } };
};

/** In the app page: the option container, every testID box, every text element (keyed by its nearest testID and index), and the CUT, OVERLAP and HIT
 *  measures inside the container (plan 3e). Text stays in this page and in memory. */
const collectApp = async (page: Page, containerId: string, extra: string[] = []): Promise<{ container: Box | null; els: unknown[]; cut: unknown[]; overlap: unknown[]; controls: string[] }> => page.evaluate(({ cid, extra: more }) => {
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
  // task-565: + the controls inside the extra testIDs (the bar, the bubble), each once
  const pool = new Set<Element>([...scope.querySelectorAll(sel), ...more.flatMap((id) => [...(document.querySelector(`[data-testid="${id}"]`)?.querySelectorAll(sel) ?? [])])]);
  const controls = [...pool].filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; });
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
}, { cid: containerId, extra });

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

/** Imitated text size (TRIAL.md point 2): every element holding a text node has its font-size and line-height multiplied, all read first; a letter-spacing in
 *  px too, as Android scales it with the font (task-565 grounder ruling G-R1-SHELL58 addendum 1; the mock spaces in em, M:1324). Prior: font-size and line-height only. */
const scaleText = (s: number): number => {
  const els = [...document.querySelectorAll('body *')].filter((e) => [...e.childNodes].some((n) => n.nodeType === 3 && (n.nodeValue ?? '').trim() !== '')) as HTMLElement[];
  const cs = els.map((e) => getComputedStyle(e)); const fs0 = cs.map((c) => parseFloat(c.fontSize)); const lh0 = cs.map((c) => c.lineHeight); const ls0 = cs.map((c) => parseFloat(c.letterSpacing));
  els.forEach((e, i) => { e.style.fontSize = `${(fs0[i] ?? 0) * s}px`; const lh = lh0[i]; if (lh && lh !== 'normal') e.style.lineHeight = `${parseFloat(lh) * s}px`; const ls = ls0[i]; if (ls !== undefined && Number.isFinite(ls) && ls !== 0) e.style.letterSpacing = `${ls * s}px`; });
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
    const mock = await mp.evaluate(collectMock, { mockId: (job.mockQuery.match(/at=([^&]+)/) ?? [])[1] ?? '', hostState: !PAGE_STATES.has(job.appPage.page) });
    // task-565: the mock's drawn address (in memory only), fed to the app; then the mock's shell scenes for a shell job
    const address = await mp.evaluate(() => document.querySelector('.v4-addr b')?.textContent ?? null);
    const tool = await loadTool();
    const spec = tool.SHELL_MOCK as unknown as ShellSpec;
    const mockShell: Record<string, Record<string, Box | null>> = {};
    if (job.shell) {
      const press = async (sel: string): Promise<boolean> => mp.locator(sel).first().click({ timeout: 3000 }).then(() => true, () => false);
      mockShell.rest = await mp.evaluate(collectMockShell, { spec, scene: 'rest', probes: tool.SHELL_PROBES as unknown as ProbeSpec });
      for (const scene of ['costnote', 'settings', 'toast']) {
        const g = Object.keys(spec).find((k) => spec[k]?.scene === scene) as string;
        if (await press(spec[g]?.press?.mock ?? '')) { await mp.waitForTimeout(600); mockShell[scene] = await mp.evaluate(collectMockShell, { spec, scene }); }
        if (scene !== 'toast') { await mp.keyboard.press('Escape'); await mp.waitForTimeout(400); }
      }
      const up = await mockCtx.newPage();
      await up.goto(`file://${plan.mock}${job.mockQuery}&units=m2`, { waitUntil: 'load' });
      await up.waitForTimeout(1500);
      mockShell.units = await up.evaluate(collectMockShell, { spec, scene: 'units' });
    }
    // task-578 P8 (Harness-Fidelity-Grounder Q2): the mock's roof at every option of this lot (state().roof), read once per lot layout and kept
    let roofs: Record<string, string | null> | undefined;
    if (PAGE_STATES.has(job.appPage.page) && job.appPage.override !== undefined) {
      const lotKey = JSON.stringify({ ...job.layout, text: '', width: '', height: '' });
      roofs = ROOF_CACHE.get(lotKey);
      if (roofs === undefined) {
        roofs = {};
        const rp = await mockCtx.newPage();
        for (const o of tool.OPTION_IDS as string[]) {
          await rp.goto(`file://${plan.mock}${tool.mockQuery(job.layout, o)}`, { waitUntil: 'load' });
          await rp.waitForTimeout(600);
          roofs[o] = await rp.evaluate(() => { const r = (window as unknown as { __v12?: { state: () => { roof?: unknown } } }).__v12?.state().roof; return typeof r === 'string' ? r : null; });
        }
        ROOF_CACHE.set(lotKey, roofs);
      }
    }
    await mockCtx.close();

    // task-578 P8: a page job draws the page at its option (a host state has none)
    const at = PAGE_STATES.has(job.appPage.page) ? job.option : undefined;
    const appCtx = await browser.newContext({ viewport: job.viewport, reducedMotion: reduce });
    const ap = await appCtx.newPage();
    const errors: string[] = [];
    ap.on('pageerror', (e) => errors.push(String(e.message)));
    await ap.addInitScript((x) => { (globalThis as unknown as { __REPORT_COMPARE__: unknown }).__REPORT_COMPARE__ = x; }, inputOf(job.appPage.page, job.appPage.override, { address, track: { tracked: false } }, at, roofs));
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
      const app = await collectApp(ap, containerId, job.shell ? ['report-bar', 'report-bubble'] : []);
      // task-565 C9 (acceptance #27): a host state pairs against the column, as the mock's app frame
      if (!isPage) { const bar = await ap.evaluate(() => { const e = document.querySelector('[data-testid="report-bar"]'); if (!e) return null; const q = e.getBoundingClientRect(); return { x: q.left, y: q.top, w: q.width, h: q.height }; }); app.container = tool.hostContainerOf(app.container, bar); }
      // task-578 P8: the rest scene is read before the hit pass, whose scrollIntoView scrolls the chip strips (the mock side is read unscrolled)
      const restShell = await ap.evaluate(collectAppShell);
      const hit = await measureHits(ap, app.controls);
      const r = tool.pair(mock as never, app as never, job.option);
      line = { option: job.option, layout: job.layout, pairs: strip(r.pairs), unpaired: r.unpaired, cut: app.cut, overlap: app.overlap, hit, mockCounts: mock.counts };
      if (job.shell) {
        // task-565: the app's shell scenes, in the mock's order; the toast and m2 scenes are a fresh page with the input changed (the route is stateless)
        // review#6 (G-R1-FOLD item 4): a scene whose app control could not be pressed is null, an unpaired row in shellPairs. Prior: left out, no row.
        const appShell: Record<string, unknown[] | null> = { rest: restShell };
        const tap = async (id: string): Promise<boolean> => ap.locator(`[data-testid="${id}"]`).first().click({ timeout: 3000 }).then(() => true, () => false);
        if (mockShell.costnote) { if (await tap('report-cost-info')) { await ap.waitForTimeout(600); appShell.costnote = await ap.evaluate(collectAppShell); await tap('report-cost-info'); await ap.waitForTimeout(300); } else appShell.costnote = null; }
        if (mockShell.settings) { if (await tap('report-gear')) { await ap.waitForTimeout(1500); appShell.settings = await ap.evaluate(collectAppShell); await tap('report-settings-close'); } else appShell.settings = null; }
        const fresh = async (shell: ShellInput): Promise<Page> => {
          const ctx = await browser.newContext({ viewport: job.viewport, reducedMotion: reduce });
          const pg = await ctx.newPage();
          await pg.addInitScript((x) => { (globalThis as unknown as { __REPORT_COMPARE__: unknown }).__REPORT_COMPARE__ = x; }, inputOf(job.appPage.page, job.appPage.override, shell, at, roofs));
          await pg.goto('/report-compare', { waitUntil: 'load' });
          await pg.waitForSelector('[data-testid="report-host"]', { timeout: 120_000 });
          if (isPage) await pg.waitForSelector('[data-testid="report-page"]', { timeout: 60_000 }).catch(() => undefined);
          if (job.layout.text !== '100') { await pg.evaluate(scaleText, Number(job.layout.text) / 100); }
          await pg.waitForTimeout(600);
          return pg;
        };
        if (mockShell.toast) {
          const tp = await fresh({ address, track: { tracked: true, toast: { kind: 'tracked', key: 'compare' } } });
          appShell.toast = await tp.evaluate(collectAppShell);
          const strip2 = await collectApp(tp, 'report-toast');
          hit.push(...(await measureHits(tp, strip2.controls)));
          await tp.context().close();
        }
        if (mockShell.units) { const up = await fresh({ address, track: { tracked: false }, units: 'metric' }); appShell.units = await up.evaluate(collectAppShell); await up.context().close(); }
        const sp = tool.shellPairs(mockShell as never, appShell as never);
        line = { ...line, pairs: [...(line.pairs as unknown[]), ...sp.pairs], unpaired: [...(line.unpaired as unknown[]), ...sp.unpaired], hit };
      }
    }
    fs.appendFileSync(RESULTS, `${JSON.stringify(line)}\n`);
    await appCtx.close();
  });
}
