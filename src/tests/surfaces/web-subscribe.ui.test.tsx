// @vitest-environment jsdom
// SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md §11b.5 (render smoke of every STATIC golden), §11b.7 W3 (dated note 2026-11-28, MF-86),
//            docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-33 (every displayed string from content), FE-59 (the Daylight look and the
//            plan action), docs/specs/02-web-admin/33_web_admin_engineering_protocol.md section 9 (44 px).
//
// task-466 T14 (MF-86 · McWeb card 7; PLAN-466-v1 section 5 T14; RR-0541 "Daylight only", "Page after purchase A") · each of the 11 committed goldens of
// web_plans, web_checkout_success and web_checkout_cancel equals a fresh tree of its page and renders through the real binding inside the parcel-tool
// provider (forced dark, as the layout): no throw, no console error, every content string present, no raw ref; the Daylight screen (bg-report-page,
// no dark screen class) and a report-* text colour on every text part and button; every control lg (44 px); each plan button a form submit; the
// operator's line "Open the MaxBLD app on your phone and log in with the same account." verbatim on the three pages that direct the buyer to the app.
// The values are test fixtures (never the operator's amounts).
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { createElement as h, type ReactElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { cleanup } from '@testing-library/react';
import { AdminMantineProvider } from '../../components/surfaces/web/AdminMantineProvider';
import { StaticBinding, staticWebTree, type StaticNode } from '../../components/surfaces/web/StaticBinding';
import { keepValued, staticPage } from '../../lib/surfaces/maxbld-static';

type Json = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any -- golden JSON
const ROOT = process.cwd();
const GROOT = path.join(ROOT, 'src/tests/fixtures/surfaces');
const IDS = ['web_plans', 'web_checkout_success', 'web_checkout_cancel'];
const GOLDENS: Json[] = IDS.flatMap((id) => fs.readdirSync(path.join(GROOT, id)).filter((f) => f.endsWith('.web.json')).sort().map((f) => JSON.parse(fs.readFileSync(path.join(GROOT, id, f), 'utf8')) as Json));
const VALUES = { trial_length: '1 month', trial_reports: '10', basic_reports: '10', pro_reports: '25', price_basic: '$9.99', price_pro: '$14.99', reports_limit: '10', period_end: '11 Dec 2026', plan_price: '$9.99', plan_name: 'Basic', next_billing: '11 Dec 2026' };
const APP_LINE = 'Open the MaxBLD app on your phone and log in with the same account.'; // RR-0541 Q3, verbatim
const choosePlan = async (_f: FormData): Promise<void> => undefined;
// task-474 (FE-61, dated 2026-11-29): the provider is light, as the parcel-tool layout now forces (prior: scheme dark).
const provided = (el: ReactElement): ReactElement => h(AdminMantineProvider, { scheme: 'light', children: el });
// task-468 (D-94; dated 2026-11-28; station fail ~/Buildo-scratch/push-station/fail/563b8019ea555cc66f2642a12b8089519618b887.fail, T14 :61): the html is
// decoded by the whole table React escapes text with (escapeTextForBrowser, node_modules/react-dom/cjs/react-dom-server-legacy.node.development.js:688-717:
// & < > " '), so every content string compares raw; the approved "Cancel any time in Account > Manage plan." (RR-0553) holds a ">". &amp; last, so an
// escaped entity in the text is decoded once. Prior helper: only ' " and &.
const decode = (s: string): string => s.replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const ssr = (tree: StaticNode, content: Record<string, string>): string => decode(renderToStaticMarkup(provided(h(StaticBinding, { tree, content, values: VALUES, actions: { choosePlan } }))));
const nodes = (n: StaticNode): StaticNode[] => [n, ...n.children.flatMap((c) => ('component' in c ? nodes(c as StaticNode) : []))];
const refsOf = (n: unknown): string[] => {
  if (Array.isArray(n)) return n.flatMap(refsOf);
  if (n === null || typeof n !== 'object') return [];
  const o = n as Json;
  if (Object.keys(o).length === 1 && typeof o.content === 'string') return [o.content];
  return Object.values(o).flatMap(refsOf);
};

beforeAll(() => {
  Object.defineProperty(window, 'matchMedia', { writable: true, value: (q: string) => ({ matches: false, media: q, onchange: null, addListener: () => undefined, removeListener: () => undefined, addEventListener: () => undefined, removeEventListener: () => undefined, dispatchEvent: () => false }) });
});
let errors: string[] = [];
beforeEach(() => { errors = []; vi.spyOn(console, 'error').mockImplementation((...a: unknown[]) => { errors.push(a.map(String).join(' ')); }); });
afterEach(() => { vi.restoreAllMocks(); cleanup(); });

describe('task-466 T14 the plans, success and cancel pages render', () => {
  it('11 goldens: equal to a fresh tree, rendered, every string present, no raw ref, no console error', () => {
    expect(GOLDENS.map((g) => `${g.surface}/${g.state}`)).toEqual([
      'web_plans/degraded', 'web_plans/empty', 'web_plans/error', 'web_plans/hit', 'web_plans/partial', 'web_plans/static', 'web_plans/unauthorized', // task-474 session 15 (dated 2026-11-30; RR-0586 item 2 plans reachable signed out; RR-0594 only /subscribe goes public): + web_plans/static
      'web_checkout_success/hit', 'web_checkout_success/loading', 'web_checkout_success/miss', 'web_checkout_success/static', 'web_checkout_cancel/static',
    ]);
    for (const g of GOLDENS) {
      const { page, content } = staticPage(g.surface, g.state);
      expect(staticWebTree(page)).toEqual(g.props);
      const html = ssr(g.props as StaticNode, content);
      for (const k of refsOf(g.props)) {
        const [before, after] = String(content[k]).split('{value}') as [string, string | undefined];
        expect([g.surface, g.state, k, html.includes(before) && (after === undefined || html.includes(after))]).toEqual([g.surface, g.state, k, true]);
      }
      expect(html).not.toMatch(/\{"content"|\{value\}/);
      const main = /<main\b[^>]*data-testid="static-page"[^>]*>/.exec(html)?.[0] ?? '';
      expect([g.surface, g.state, /class="[^"]*\bbg-report-page\b/.test(main)]).toEqual([g.surface, g.state, true]);
      expect(html).not.toContain('bg-zinc-950');
      expect(html.match(/<h1\b/g)).toHaveLength(1);
    }
    expect(errors).toEqual([]);
  });
  it('the Daylight look: every text part and button names a report-* text colour; nothing of the dark table', () => {
    for (const g of GOLDENS) {
      for (const n of nodes(g.props as StaticNode)) {
        const cls = String(n.props.className ?? '');
        expect([g.surface, g.state, n.props.key, /zinc/.test(cls)]).toEqual([g.surface, g.state, n.props.key, false]);
        if (['Text', 'Title', 'ListItem', 'Button'].includes(n.component)) expect([g.surface, g.state, n.props.key, /\btext-report-[a-z-]+\b/.test(cls)]).toEqual([g.surface, g.state, n.props.key, true]);
      }
    }
  });
  it('every control is lg (44 px); each plan button submits the closed key inside its own form', () => {
    for (const g of GOLDENS) for (const n of nodes(g.props as StaticNode).filter((x) => x.component === 'Button')) expect([g.surface, g.state, n.props.key, n.props.size]).toEqual([g.surface, g.state, n.props.key, 'lg']);
    const empty = GOLDENS.find((g) => g.surface === 'web_plans' && g.state === 'empty')!;
    const html = ssr(empty.props as StaticNode, staticPage('web_plans', 'empty').content);
    const forms = [...html.matchAll(/<form\b[^>]*>([\s\S]*?)<\/form>/g)].map((m) => m[1] as string);
    expect(forms.length).toBe(3);
    for (const f of forms) {
      expect(f.match(/<button\b/g)).toHaveLength(1);
      expect(f).toMatch(/<button\b[^>]*type="submit"[^>]*name="plan"[^>]*value="(basic|pro)"|<button\b[^>]*name="plan"[^>]*value="(basic|pro)"[^>]*type="submit"|<button\b[^>]*value="(basic|pro)"[^>]*name="plan"/);
      expect(f).not.toMatch(/<a\b|<input\b/);
    }
    expect(html).toContain('$9.99');
    expect(html).toContain('$14.99');
  });
  it('the use-the-app line, verbatim, on the trial, plan-started and already-have-a-plan pages; no Lookup button', () => {
    for (const [id, st] of [['web_checkout_success', 'hit'], ['web_checkout_success', 'static'], ['web_plans', 'hit']] as const) {
      const g = GOLDENS.find((x) => x.surface === id && x.state === st)!;
      const html = ssr(g.props as StaticNode, staticPage(id, st).content);
      expect([id, st, html.includes(APP_LINE)]).toEqual([id, st, true]);
      expect(html).not.toMatch(/href="\/parcel-tool"|Go to Lookup/);
    }
  });
  it('the success page lines: one value each, the mark decorative', () => {
    const g = GOLDENS.find((x) => x.surface === 'web_checkout_success' && x.state === 'hit')!;
    const html = ssr(g.props as StaticNode, staticPage('web_checkout_success', 'hit').content);
    for (const line of ['You have 10 reports in your free trial.', 'Your free trial ends on 11 Dec 2026.', 'After that you pay $9.99 + HST a month.']) expect(html).toContain(line);
    expect(html).toMatch(/<p[^>]*aria-hidden="true"[^>]*data-testid="static-mark"|<p[^>]*data-testid="static-mark"[^>]*aria-hidden="true"/);
  });
});

// task-474 session 16 (dated 2026-11-30; RR-0622/RR-0623 the plan price ids set on the local test stack, so the boxes could be pictured; NEXT.md
// session 15 LEFT item 1, the plans-frame items 1-11; Small Pages v8 plans.html:157-158 .plans, :191 .price, :197-200 .ticks, :229 .card, :126-128
// .btn .p .s, :79 .small, :247-249 the 1120 screen with its 24 gap and 48 padding): the plans boxes drawn as frame 1 (First plan) and frame 2 (Had a plan).
describe('task-474 session 16 the plans boxes as the v8 frame', () => {
  const tree = (st: string): StaticNode => staticWebTree(staticPage('web_plans', st).page);
  const all = (st: string): StaticNode[] => nodes(tree(st));
  const keyOf = (n: StaticNode): string[] => n.children.flatMap((c) => ('component' in c ? keyOf(c as StaticNode) : [String((c as Json).content)]));
  it('four boxes in one row from 900 px (one column below), 12 apart, stretched; each box a white 20 px card, 16 padding, the soft shadow, no border', () => {
    for (const st of ['static', 'empty', 'partial']) {
      const boxes = all(st).find((n) => n.props.testID === 'landing-plans')!;
      expect([st, boxes.props.className]).toEqual([st, 'grid grid-cols-4 items-stretch gap-3 max-[899px]:grid-cols-1']);
      for (const b of boxes.children as StaticNode[]) expect([st, b.props.className]).toEqual([st, 'flex-nowrap gap-3 rounded-[20px] bg-report-card p-4 shadow-report-card']);
    }
    const col = all('static').find((n) => n.props.testID === 'static-column')!;
    // task-474 session 17 step 1 (plans.html:62 .screen padding 24 16 32 below 900, :247 48 above): prior 48 top and bottom at every width.
    expect(col.props.className).toBe('w-full gap-6 pt-12 pb-12 max-[899px]:pt-6 max-[899px]:pb-8');
  });
  it('one amber action per screen: the first box action; every other plan button and Contact us white with the button border', () => {
    for (const [st, first] of [['static', 'plans.trial.action'], ['empty', 'plans.trial.action'], ['partial', 'plans.basic.action']] as const) {
      const btns = all(st).filter((n) => n.component === 'Button' && (n.props.name === 'plan' || String(n.props.testID).startsWith('static-link-/help#')));
      expect(btns.filter((b) => /\bbg-report-amber\b/.test(String(b.props.className))).map(keyOf)).toEqual([[first]]);
      for (const b of btns.slice(1)) expect([st, keyOf(b), /\bbg-report-button\b/.test(String(b.props.className)) && /\bborder-report-button-border\b/.test(String(b.props.className))]).toEqual([st, keyOf(b), true]);
    }
  });
  it('the price and its per on one 28/34 line, the tax a 13/18 line; the note under a name is that line (1 month free, Call for a quote)', () => {
    const ns = all('static');
    const price = ns.filter((n) => n.props.testID === 'landing-price');
    expect(price.map(keyOf)).toEqual([['plans.price', 'plans.per'], ['plans.price', 'plans.per']]);
    for (const p of price) expect(p.props.className).toBe('text-[28px] leading-[34px] font-bold tracking-[-.02em] tabular-nums text-report-ink');
    const head = ns.filter((n) => n.props.className === 'text-[28px] leading-[34px] font-bold tracking-[-.02em] tabular-nums text-report-ink').map(keyOf);
    expect(head).toEqual([['plans.trial.length'], ['plans.price', 'plans.per'], ['plans.price', 'plans.per'], ['plans.enterprise.note']]);
    expect(ns.filter((n) => n.props.testID === 'landing-tax').map((n) => n.props.className)).toEqual(['text-[13px] leading-[18px] text-report-soft', 'text-[13px] leading-[18px] text-report-soft']);
  });
  // task-474 session 17 step 0 (dated 2026-11-30; RR-0589, MORNING-DECISIONS.md:3039-3041 "We are removing the Extra reports need a paid plan and you
  // can set the montly limit"): the trial box's third tick comes off (prior: three ticks, the third "Extra reports need a paid plan"). The unpriced
  // "$0.99" extra-report lines stay out by the same ruling.
  it('the trial ticks are two (10 reports, Card required); the Then line and the trial-end email line are 13/18 after the button', () => {
    const ns = all('static');
    const ticks = ns.filter((n) => n.props.testID === 'static-tick').map(keyOf);
    expect(ticks).toEqual([['plans.trial.reports'], ['plans.trial.card'], ['plans.basic.reports'], ['plans.pro.reports']]);
    for (const st of ['empty', 'partial']) expect([st, all(st).filter((n) => keyOf(n).includes('plans.trial.extra')).length]).toEqual([st, 0]);
    const box = (ns.find((n) => n.props.testID === 'landing-plans')!.children[0] as StaticNode).children as StaticNode[];
    expect(box.slice(-2).map((n) => [keyOf(n), n.props.className])).toEqual([[['plans.trial.then'], 'text-[13px] leading-[18px] text-report-soft'], [['plans.trial.email'], 'text-[13px] leading-[18px] text-report-soft']]);
    const c = staticPage('web_plans', 'static').content;
    expect([c['plans.trial.extra'], c['plans.trial.email'], c['plans.help']]).toEqual([undefined, 'We’ll email you before your trial ends.', 'Questions? Help & Support']);
  });
  it('RR-0589: no web content file carries "Extra reports need a paid plan" or "You can set a monthly limit in Account."', () => {
    const dir = path.join(ROOT, 'scripts/surfaces');
    const files = (d: string): string[] => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? files(path.join(d, e.name)) : /^web_.*\.content\.json$/.test(e.name) ? [path.join(d, e.name)] : []));
    const found = files(dir);
    expect(found.length).toBeGreaterThan(10);
    for (const p of found) expect([path.relative(ROOT, p), /extra reports need a paid plan|set a monthly limit in account/i.test(fs.readFileSync(p, 'utf8'))]).toEqual([path.relative(ROOT, p), false]);
  });
  // task-474 session 17 step 0 (plans.html:68 .head {gap:var(--sp-2)}, :264 the h1 and the lead in one .head): the lead sits 8 under the title, the
  // section's 16 gap less 8 (prior: 16).
  it('the title and the lead 8 apart: the paragraph after the plans title carries -mt-2 in the 16 gap section', () => {
    for (const st of ['static', 'empty', 'partial']) {
      const sec = all(st).find((n) => n.props.testID === 'static-plans')!;
      const kids = sec.children as StaticNode[];
      expect([st, sec.props.className, keyOf(kids[0]!), keyOf(kids[1]!)[0]?.startsWith('plans.lead.'), kids[1]!.props.className]).toEqual([st, 'gap-4', ['plans.title'], true, 'text-base leading-6 text-report-muted -mt-2']);
    }
  });
  it('below the boxes: the foot lines 13/18; the sample report and Questions? Help & Support text links 13/18', () => {
    for (const st of ['static', 'empty', 'partial']) {
      const ns = all(st);
      const feet = ns.filter((n) => ['plans.foot', 'plans.cancel'].includes(keyOf(n)[0] ?? '') && n.component === 'Text'); expect(feet.length).toBeGreaterThan(0); for (const f of feet) expect([st, f.props.className]).toEqual([st, 'text-[13px] leading-[18px] text-report-soft']);
      const more = ns.find((n) => n.props.testID === 'static-more')!;
      // task-474 session 17 step 1 (plans.html:282, frame 2 Had a plan before): no sample report link for a person who had a plan (prior: both states).
      const links: [string[], string][] = st === 'partial' ? [[['plans.help'], '/help']] : [[['plans.sample'], '/#sample'], [['plans.help'], '/help']];
      expect([st, (more.children as StaticNode[]).map((n) => [keyOf(n), n.props.href])]).toEqual([st, links]);
      for (const l of more.children as StaticNode[]) expect([st, /\btext-\[13px\] leading-\[18px\]/.test(String(l.props.className))]).toEqual([st, true]);
    }
  });
});

// task-474 session 17 step 2 (dated 2026-11-30; RR-0622/RR-0623 pictured signed in as mctest-trial and mctest-paid; Small Pages v8 checkout-return.html
// :147-152 .screen.focus centred with its 32 gap, :225 .ok-mark the 56 px pale green circle, :68 .head the title and the lead 8 apart): the page after
// purchase is the centred focus column; the mark is the circle (prior: a bare 36 px glyph, left); the trial lead sits 8 under the title (prior 16).
describe('task-474 session 17 the page after purchase as the v8 frame', () => {
  const all = (st: string): StaticNode[] => nodes(staticWebTree(staticPage('web_checkout_success', st).page));
  it('the focus column is centred with the 32 gap; the mark the 56 px pale green circle, centred', () => {
    for (const st of ['hit', 'static']) {
      const ns = all(st);
      expect([st, ns.find((n) => n.props.testID === 'static-column')!.props.className]).toEqual([st, 'mx-auto w-full max-w-[480px] gap-8 py-12 text-center']);
      expect([st, ns.find((n) => n.props.testID === 'static-mark')!.props.className]).toEqual([st, 'grid size-14 place-items-center self-center rounded-full bg-report-ok-fill text-2xl leading-none text-report-ok']);
    }
  });
  it('the trial lead 8 under the title', () => {
    const sec = all('hit').find((n) => n.props.testID === 'static-done')!;
    const kids = sec.children as StaticNode[];
    const t = kids.findIndex((n) => n.props.testID === 'static-title');
    // session 19 step 1 (dated 2026-11-30; checkout-return.html:147 .screen.focus gap 32, :68 .head gap 8): the focus section has the 32 gap, so the
    // lead pulls up 24 (-mt-6) to sit 8 under the title. Prior: -mt-2 in the 16 gap section.
    expect(kids[t + 1]!.props.className).toBe('text-base leading-6 text-report-muted -mt-6');
  });
});

// task-474 session 17 step 2b (dated 2026-11-30; Small Pages v8 checkout-return.html frame 3 Cancelled, :285-296 the .screen.focus): the cancel page is
// the centred focus column (prior: the left 608 column), the lead 8 under the title, Back to plans centred (prior: at the left).
describe('task-474 session 17 the checkout cancel page as the v8 frame', () => {
  const ns = nodes(staticWebTree(staticPage('web_checkout_cancel', 'static').page));
  it('the centred focus column; the lead 8 under the title; Back to plans centred', () => {
    expect(ns.find((n) => n.props.testID === 'static-column')!.props.className).toBe('mx-auto w-full max-w-[480px] gap-8 py-12 text-center');
    const kids = ns.find((n) => n.props.testID === 'static-cancel')!.children as StaticNode[];
    // session 19 step 1 (dated 2026-11-30; checkout-return.html:147 gap 32, :288 .head): -mt-6 in the 32 gap focus section (prior -mt-2 in the 16 gap).
    expect(kids[1]!.props.className).toBe('text-base leading-6 text-report-muted -mt-6');
    // session 18 (dated 2026-11-30; RR-0629 Q2): Back to plans is now the full-width amber button (the block below); it fills the column, so it is
    // neither centred nor at the left. Prior: the centred text link ([self-center, self-start] = [true, false]).
    const back = ns.find((n) => n.props.testID === 'static-link-/subscribe')!;
    expect([/\bw-full\b/.test(String(back.props.className)), /\bself-start\b/.test(String(back.props.className))]).toEqual([true, false]);
  });
});

// task-474 session 18 (dated 2026-11-30; RR-0629 Q2 "build now": the new part the frame draws; Small Pages v8 checkout-return.html frame 3 Cancelled
// :293 <a href="/plans" class="btn p">Back to plans</a>, :126-127 .btn (100% wide, 48 tall, 12 radius, 600 16/24) .btn.p (amber, ink text, 700, the
// warm shadow), :153 centred in the focus column; :125 "primary (amber, once per app screen)"): the prose role primary is a same-origin link drawn as
// the full-width amber button (the plan button's classes, L.planBtnP), and a screen carries at most one amber action (a primary or Keep my account).
describe('task-474 session 18 the cancel page Back to plans as the full-width amber button', () => {
  it('Back to plans is a filled amber lg Button link to /subscribe, full width, 48 tall, 12 radius; no text link is left', () => {
    const { page, content } = staticPage('web_checkout_cancel', 'static');
    const ns = nodes(staticWebTree(page));
    const back = ns.filter((n) => n.props.testID === 'static-link-/subscribe');
    expect(back.map((n) => [n.component, n.props.variant, n.props.color, n.props.size, n.props.className])).toEqual([[
      'Button', 'filled', 'amber', 'lg',
      'h-12 min-h-12 w-full rounded-xl bg-report-amber px-4 text-base leading-6 font-bold text-report-count-ink shadow-[0_1px_2px_rgba(70,50,20,.12),0_6px_16px_rgba(217,119,6,.2)] hover:bg-report-amber-hi',
    ]]);
    const html = ssr(staticWebTree(page), content);
    expect(html).toMatch(/<a\b[^>]*href="\/subscribe"[^>]*>[\s\S]*?Back to plans/);
  });
  it('one amber action per screen: a second primary, or a primary beside Keep my account, throws', () => {
    const two = structuredClone(staticPage('web_checkout_cancel', 'static').page) as Json;
    two.sections[1].parts.push({ role: 'primary', content: 'cancel.back', href: '/subscribe' });
    expect(() => staticWebTree(two as never)).toThrow('one amber action per screen');
    const keep = structuredClone(staticPage('web_checkout_cancel', 'static').page) as Json;
    keep.sections[1].parts.push({ role: 'action', content: 'cancel.back', act: 'keep_account' });
    expect(() => staticWebTree(keep as never)).toThrow('one amber action per screen');
  });
});

// task-474 session 18 Q2b (dated 2026-11-30; RR-0629 Q2 "build now": the new part the frame draws; Small Pages v8 checkout-return.html frame 2 Your plan
// has started :265 <dl class="rows"> Plan / Reports this month / Next billing date, :180-185 .rows (52 tall, 12 padding, a rule above each row and
// under the last; dt muted 16/24; dd 600 16/24 right, tabular), :151 .screen.focus .rows text-align left): the prose role fact is one ruled row, the
// label from content and the value the stored read it names; a row whose read is not stored is left out by the server (keepValued), never invented.
describe('task-474 session 18 the page after purchase for a paid plan as label-and-value rows', () => {
  const tree = (values?: Record<string, string>): StaticNode => {
    const { page } = staticPage('web_checkout_success', 'static');
    return staticWebTree(values === undefined ? page : keepValued(page, values));
  };
  it('one dl of three ruled rows in the frame order: Plan, Reports this month, Next billing date', () => {
    const ns = nodes(tree());
    const dl = ns.find((n) => n.props.testID === 'static-facts')!;
    expect([dl.component, dl.props.component, dl.props.className]).toEqual(['Stack', 'dl', 'gap-0 border-b border-report-line']);
    const rows = dl.children as StaticNode[];
    expect(rows.map((r) => [r.component, r.props.testID, r.props.component, r.props.className])).toEqual(['plan_name', 'reports_limit', 'next_billing'].map((v) => [
      'Group', `static-fact-${v}`, 'div', 'flex-nowrap min-h-[52px] items-center justify-between gap-3 border-t border-report-line py-3',
    ]));
    for (const r of rows) {
      const [dt, dd] = r.children as StaticNode[];
      expect([dt!.props.component, dt!.props.className, dd!.props.component, dd!.props.className]).toEqual(['dt', 'text-left text-base leading-6 text-report-muted', 'dd', 'm-0 text-right text-base leading-6 font-semibold tabular-nums text-report-ink']);
    }
    expect(ns.some((n) => n.component === 'List')).toBe(false);
  });
  it('rendered: each label in its dt and the stored value in its dd; no "Label: value" line is left', () => {
    const html = ssr(tree(), staticPage('web_checkout_success', 'static').content);
    for (const [label, value] of [['Plan', 'Basic'], ['Reports this month', '10'], ['Next billing date', '11 Dec 2026']]) {
      expect(html).toMatch(new RegExp(`<dt\\b[^>]*>${label}</dt><dd\\b[^>]*>${value}</dd>`));
    }
    expect(html).not.toMatch(/Plan: |Next billing date: |Reports this month: /);
  });
  it('a row whose read is not stored is left out, never invented', () => {
    const rows = nodes(tree({ plan_name: 'Basic', reports_limit: '10' })).find((n) => n.props.testID === 'static-facts')!.children as StaticNode[];
    expect(rows.map((r) => r.props.testID)).toEqual(['static-fact-plan_name', 'static-fact-reports_limit']);
  });
  it('a fact names its stored value; a fact with none throws', () => {
    const p = structuredClone(staticPage('web_checkout_success', 'static').page) as Json;
    delete p.sections[1].parts[2].value;
    expect(() => staticWebTree(p as never)).toThrow('a fact names its stored value');
  });
});

// task-474 session 18 step 3 (dated 2026-11-30; the Account pairs, step15/3*: Small Pages v8 account.html:281, :415, :441 and delete-account.html:331
// draw Log out as `btn g`, :129-131 .btn.g: ink 600 16/24, underlined 4 below in the soft colour, 44 tall, no padding, on the left axis). Prior: the
// subtle grey button (its padding set the word in from the left edge, the muted colour, no underline).
describe('task-474 session 18 Log out as the v8 text button', () => {
  it('on every Account state with Log out: ink, underlined, no padding, at the left', () => {
    for (const st of ['hit', 'partial', 'miss', 'empty', 'degraded', 'unauthorized', 'error']) {
      const b = nodes(staticWebTree(staticPage('web_account', st).page)).find((n) => n.props.testID === 'static-act-sign_out-button')!;
      expect([st, b.props.className]).toEqual([st, 'self-start h-auto min-h-11 rounded-none px-0 text-base leading-6 font-semibold text-report-ink underline decoration-report-soft underline-offset-4 hover:bg-transparent']);
    }
  });
});

// task-474 session 19 step 1 (dated 2026-11-30; Small Pages v8 checkout-return.html:147 .screen.focus gap 32 between the groups (the mark, the .head,
// the rows, the button, the small line), :68 .head gap 8 (the title and its lead lines), :79 .small 13/18 t3, :266/:279 the closing small line): in a
// focus section (one with the mark, or a FOCUS_SECTIONS id) the groups are 32 apart; the paragraphs right after the title sit 8 apart (the head);
// a paragraph that closes the section is the small line. Prior: every part 16 apart (the prose gap-4) and the closing line 16/24.
describe('task-474 session 19 the focus column gaps', () => {
  const sec = (id: string, st: string, testID: string): StaticNode[] => nodes(staticWebTree(staticPage(id, st).page)).find((n) => n.props.testID === testID)!.children as StaticNode[];
  const SMALL = 'text-[13px] leading-[18px] text-report-soft';
  const LEAD = 'text-base leading-6 text-report-muted -mt-6';
  it('the done and cancel sections have the 32 gap', () => {
    for (const [id, st, t] of [['web_checkout_success', 'hit', 'static-done'], ['web_checkout_success', 'static', 'static-done'], ['web_checkout_cancel', 'static', 'static-cancel']] as const) {
      expect([id, st, nodes(staticWebTree(staticPage(id, st).page)).find((n) => n.props.testID === t)!.props.className]).toEqual([id, st, 'gap-8']);
    }
  });
  it('trial: the three lines after the title are the head, 8 apart; the app line closes the section as the small line', () => {
    const kids = sec('web_checkout_success', 'hit', 'static-done');
    const t = kids.findIndex((n) => n.props.testID === 'static-title');
    expect(kids.slice(t + 1).map((n) => n.props.className)).toEqual([LEAD, LEAD, LEAD, SMALL]);
  });
  it('paid: the app line after the rows is the small line', () => {
    const kids = sec('web_checkout_success', 'static', 'static-done');
    expect(kids[kids.length - 1]!.props.className).toBe(SMALL);
  });
  it('the pages without a focus section keep the 16 gap and the -mt-2 lead', () => {
    const plans = nodes(staticWebTree(staticPage('web_plans', 'static').page)).find((n) => n.props.testID === 'static-plans')!;
    expect(plans.props.className).toBe('gap-4');
    const miss = nodes(staticWebTree(staticPage('web_checkout_success', 'miss').page)).find((n) => n.props.testID === 'static-miss')!;
    expect(miss.props.className).toBe('gap-4');
  });
});

// task-474 session 19 step 2 (dated 2026-11-30; Small Pages v8 account.html frame 6 Web · Account :398-417: Profile and Plan are `h2.sec-h` (:82 600
// 12/16 .06em uppercase soft) in a .section (:66 gap 12); Email and Plan are dl.rows label-and-value rows (:180-185, the fact row of RR-0629 Q2);
// :416 Delete account is `a.btn.d` (:130 the error red, 44 tall, no underline until hover; :131 no padding, at the left)). Prior: the 18/24 bold
// heading in the 16 gap, "Email: {value}" and "Plan: {value}" as paragraphs, Delete account the ink underlined prose link.
describe('task-474 session 19 the Account page rows, labels and Delete account', () => {
  const ROWED = ['hit', 'partial', 'miss', 'error'];
  const noop = async (): Promise<void> => undefined;
  const secs = (st: string): StaticNode[] => nodes(staticWebTree(staticPage('web_account', st).page));
  it('Email and Plan are fact rows: Email in the profile dl, Plan first in the plan dl', () => {
    for (const st of ROWED) {
      const ns = secs(st);
      const facts = (id: string): string[] => ns.find((n) => n.props.testID === `static-${id}`)!.children.filter((c) => (c as StaticNode).props?.testID === 'static-facts')
        .flatMap((dl) => ((dl as StaticNode).children as StaticNode[]).map((r) => String(r.props.testID)));
      // task-523 (the Account commit, C4; account.html:268-272): the count rows follow Plan in the mock's order; miss has no count row (prior: Plan alone).
      const plan = st === 'miss' ? ['static-fact-plan_name'] : ['static-fact-plan_name', 'static-fact-period_end', 'static-fact-reports_used', 'static-fact-tracked_count'];
      expect([st, facts('profile'), facts('plan')]).toEqual([st, ['static-fact-email'], plan]);
    }
  });
  it('rendered: the labels Email and Plan in their dt beside the stored value; no "Email: " or "Plan: " line is left', () => {
    const { page, content } = staticPage('web_account', 'hit');
    const html = decode(renderToStaticMarkup(provided(h(StaticBinding, { tree: staticWebTree(page), content, values: { email: 'a@example.test', plan_name: 'Basic', period_end: '9 Dec 2026', reports_used: '4 of 10', tracked_count: '3' }, actions: { signOut: noop, managePlan: noop, paymentMethods: noop, invoices: noop } }))));
    expect(html).toMatch(/<dt\b[^>]*>Email<\/dt><dd\b[^>]*>a@example.test<\/dd>/);
    expect(html).toMatch(/<dt\b[^>]*>Plan<\/dt><dd\b[^>]*>Basic<\/dd>/);
    expect(html).not.toMatch(/Email: |Plan: /);
    expect(html).toMatch(/<dt\b[^>]*>Current period ends<\/dt><dd\b[^>]*>9 Dec 2026<\/dd>/);
    expect(html).toMatch(/<dt\b[^>]*>Reports used<\/dt><dd\b[^>]*>4 of 10<\/dd>/);
    expect(html).toMatch(/<dt\b[^>]*>Tracked Lots<\/dt><dd\b[^>]*>3<\/dd>/);
  });
  it('the Profile and Plan headings are the small-caps section label in the 12 gap section', () => {
    for (const st of [...ROWED, 'empty']) {
      for (const id of ['profile', 'plan']) {
        const sec = secs(st).find((n) => n.props.testID === `static-${id}`)!;
        const head = (sec.children as StaticNode[])[0]!;
        expect([st, id, sec.props.className, head.props.component, head.props.className]).toEqual([st, id, 'gap-3', 'h2', 'text-xs leading-4 font-semibold uppercase tracking-[.06em] text-report-soft']);
      }
    }
  });
  it('Delete account is the error red text link at the left, 44 tall, no underline until hover', () => {
    for (const st of ['hit', 'partial', 'miss', 'empty', 'degraded', 'error']) {
      const del = secs(st).find((n) => n.props.testID === 'static-link-/account/delete')!;
      expect([st, del.props.className]).toEqual([st, 'inline-flex min-h-11 items-center self-start text-base leading-6 font-semibold text-report-no no-underline hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-report-amber']);
    }
  });
  it('the delete page keeps its Keep link (not the red)', () => {
    const ns = nodes(staticWebTree(staticPage('web_account_delete', 'static').page));
    const links = ns.filter((n) => String(n.props.testID ?? '').startsWith('static-link-') && n.props.testID !== 'static-link-/account/delete');
    for (const l of links) expect(String(l.props.className)).not.toMatch(/text-report-no/);
  });
});

// task-474 session 19 step 3 (dated 2026-11-30; Small Pages v8 delete-account.html frame 6 :331 <div class="btns"> Keep my account then Log out, :138
// .btns gap 12): on pending deletion Keep my account and Log out are one group, Log out 12 under Keep (the section's 16 gap less 4). Prior: Log out in
// its own section, 32 + its own inset below (about 48 in the picture, step15/3e2).
describe('task-474 session 19 pending deletion: Log out 12 under Keep my account', () => {
  it('Keep and Log out in the one account section; the Log out form pulls up 4', () => {
    const ns = nodes(staticWebTree(staticPage('web_account', 'unauthorized').page));
    const sec = ns.find((n) => n.props.testID === 'static-account')!;
    const ids = (sec.children as StaticNode[]).map((n) => String(n.props.testID));
    expect(ids.slice(-2)).toEqual(['static-act-keep_account', 'static-act-sign_out']);
    expect([sec.props.className, (sec.children as StaticNode[]).at(-1)!.props.className]).toEqual(['gap-4', 'w-full -mt-1']);
    expect(ns.some((n) => n.props.testID === 'static-session')).toBe(false);
  });
  it('a Log out not after Keep keeps its place', () => {
    const f = nodes(staticWebTree(staticPage('web_account', 'hit').page)).find((n) => n.props.testID === 'static-act-sign_out')!;
    expect(f.props.className).toBe('w-full');
  });
});
