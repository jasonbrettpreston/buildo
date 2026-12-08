// @vitest-environment jsdom
// SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md §11b.5 (the first web consumer of SEARCH: one planted-defect case and one render
//            smoke), §11b.2 (every declared state maps to a library state component), docs/specs/02-web-admin/135_mcfrontend_decisions_register.md
//            FE-33 (every displayed string from content), FE-31, docs/specs/02-web-admin/33_web_admin_engineering_protocol.md section 9 (44 px).
//
// MF-44 · the web SEARCH render smoke (operator "01-a 0-2 b as long as they are complaint"). Cases:
//   (a) every committed web golden of mobile_parcel_search renders through the one provider with its situation's data: no throw, no console error
//       outside a commented allowlist, every content string it names present (templates filled), no raw ref left in the markup;
//   (b) the run-time `disabled` option (the live switch is off) disables the input and every button;
//   (c) actions reach the mount's callbacks (a chip sets the input; SELECT pushes the web route of the checked lot);
//   Dated 2026-11-25 (task-465 McFixV2.1, RR-0487, RR-0495; prior text kept): a row tap pushes the web route of its lot and Enter fires submit; there
//   is no SELECT, no radio card, no count badge and no prompt line.
//   (d) RED: an unknown component, a missing content key, an unresolved ref and an unknown action each throw.
//   task-480 commit 6 (dated 2026-12-01; items 1 to 7 of the phone walk on the web, RR-0584, RR-0585, RR-0587 D2 "glass right and clock rows as on the
//   phone"; the accepted mock screens 1 and 2, RR-0517 MD:2681): (f) the glass slot at the right, (f2) the titled clock rows, (g) the 375 px class case,
//   (g2) the Small Pages top bar (task-481 A5, carried item p7#7: it was a second "(g)"), (h) the classes of items 1, 3, 4 and 7.
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { createElement as h, type ReactElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { AdminMantineProvider } from '../../components/surfaces/web/AdminMantineProvider';
import { SearchBinding, searchWebData, searchWebTree, type WebNode, type WebSituation } from '../../components/surfaces/web/SearchBinding';
import { SEARCH_CONTENT as C, WEB_ERROR_SITUATION, WEB_STATIC_SITUATION, WEB_UNAUTHORIZED_SITUATION } from '../../lib/surfaces/maxbld-web';
import { WEB_STATIC_LAYOUT as W } from '../../components/surfaces/web/StaticBinding';

type Json = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any -- golden JSON
// task-481 A5 (carried task-480 review item p7#6): one walk of a golden tree for every describe below (it was copied into four describes).
const nodesOf = (n: Json): Json[] => [n, ...((n.children ?? []) as unknown[]).flatMap((c) => (c && typeof c === 'object' && 'component' in (c as Json) ? nodesOf(c as Json) : []))];
const ROOT = process.cwd();
const DIR = path.join(ROOT, 'src/tests/fixtures/surfaces/mobile_parcel_search');
const SITUATIONS: Record<string, WebSituation> = JSON.parse(fs.readFileSync(path.join(ROOT, 'mobile/__tests__/fixtures/parcelSearch.situations.json'), 'utf8'));
const GOLDENS = fs.readdirSync(DIR).filter((f) => f.endsWith('.web.json')).sort().map((f) => JSON.parse(fs.readFileSync(path.join(DIR, f), 'utf8')) as Json);
// task-474 (FE-61, dated 2026-11-29): the provider is light, as the parcel-tool layout now forces (prior: scheme dark).
const provided = (el: ReactElement): ReactElement => h(AdminMantineProvider, { scheme: 'light', children: el });
const decode = (s: string): string => s.replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&');
const bind = (s: WebSituation, extra: Json = {}): ReactElement => h(SearchBinding, { tree: searchWebTree(s), content: C, data: searchWebData(s), ...extra });
// task-450 AC4 (L5): the minimum length comes from the generated slice's setting (config.min_query_len), never a typed 3; the input description is a
// template filled with it. Dated 2026-11-25 (task-465, RR-0495; prior text kept as text: "the prompt and the input description"): the prompt is dropped.
const MIN = String((JSON.parse(fs.readFileSync(path.join(ROOT, 'mobile/src/generated/surfaces/mobile_parcel_search.json'), 'utf8')) as Json).config.min_query_len);
const HINT = (C['search.input.hint'] as string).replace('{min}', MIN);

// Console errors a library prints during a server render that are not defects of the binding. Empty today: any entry needs a comment naming why.
const CONSOLE_ALLOW: RegExp[] = [];
// jsdom has no matchMedia or ResizeObserver; the Mantine provider reads them on mount (the render-smoke.logic.test.ts stubs, verbatim).
beforeAll(() => {
  Object.defineProperty(window, 'matchMedia', { writable: true, value: (q: string) => ({ matches: false, media: q, onchange: null, addListener: () => undefined, removeListener: () => undefined, addEventListener: () => undefined, removeEventListener: () => undefined, dispatchEvent: () => false }) });
  if (!('ResizeObserver' in globalThis)) Object.defineProperty(globalThis, 'ResizeObserver', { writable: true, value: class { observe(): void { /* jsdom stub */ } unobserve(): void { /* jsdom stub */ } disconnect(): void { /* jsdom stub */ } } });
});
let errors: string[] = [];
beforeEach(() => {
  errors = [];
  vi.spyOn(console, 'error').mockImplementation((...a: unknown[]) => { const m = a.map(String).join(' '); if (!CONSOLE_ALLOW.some((r) => r.test(m))) errors.push(m); });
});
afterEach(() => { vi.restoreAllMocks(); cleanup(); });

/** Every display string a tree names: content texts, template texts filled from the data. */
const textsOf = (n: unknown, s: WebSituation): string[] => {
  if (Array.isArray(n)) return n.flatMap((x) => textsOf(x, s));
  if (n === null || typeof n !== 'object') return [];
  const o = n as Json;
  if (Object.keys(o).length === 1 && typeof o.content === 'string') return [C[o.content] as string];
  if ('text' in o && 'vars' in o) return [];
  return Object.entries(o).filter(([k]) => k !== 'ariaLabel' && k !== 'ariaDescription' && k !== 'placeholder').flatMap(([, v]) => textsOf(v, s));
};

describe('(a) every web golden renders with its situation', () => {
  // Dated 2026-11-25 (task-465; prior title kept: "11 goldens: ..."): 12, the typing state's golden suggest.
  it('12 goldens: equal to searchWebTree(situation), rendered, every content string present, no raw ref, no console error', () => {
    expect(GOLDENS).toHaveLength(12); // SRCH.A6 (task-320, dated 2026-11-19): 10 -> 11, the new state reports_left; task-465: 12, suggest
    for (const g of GOLDENS) {
      const s = SITUATIONS[g.situation] as WebSituation;
      expect(searchWebTree(s)).toEqual(g.props);
      const html = decode(renderToStaticMarkup(provided(h(SearchBinding, { tree: g.props as WebNode, content: C, data: searchWebData(s) }))));
      for (const t of textsOf(g.props, s)) expect([g.state, html.includes(t)], t).toEqual([g.state, true]);
      expect(html).not.toMatch(/\{"(content|contract|derived)"/);
      expect(html.indexOf(C['search.legal'] as string)).toBeGreaterThan(-1);
    }
    expect(errors).toEqual([]);
  });
  // Dated 2026-11-25 (task-465; prior title kept: "templates are filled: the 429 seconds, the candidate count and a chip label"): the count badge is
  // gone; the miss line is the new template.
  it('templates are filled: the 429 seconds, the miss line and a chip label', () => {
    const rl = decode(renderToStaticMarkup(provided(bind(SITUATIONS.rate_limited as WebSituation))));
    expect(rl).toContain((C['search.ratelimit'] as string).replace('{seconds}', String((SITUATIONS.rate_limited as WebSituation).errors.retryAfterSeconds)));
    const miss = SITUATIONS.miss as WebSituation;
    expect(decode(renderToStaticMarkup(provided(bind(miss))))).toContain((C['search.miss'] as string).replace('{query}', miss.input));
    const st = SITUATIONS.static as WebSituation;
    expect(decode(renderToStaticMarkup(provided(bind(st))))).toContain(`aria-label="${(C['search.chip.label'] as string).replace('{query}', st.recent[0] as string)}"`);
    // task-450 AC4 (L5): the input description carries the setting's value, no "{min}" left and no typed 3 in the content (task-465: the prompt is dropped).
    expect([C['search.input.hint']].every((t) => (t as string).includes('{min}') && !(t as string).includes('3'))).toBe(true);
    expect(C).not.toHaveProperty('search.prompt');
    const idle = decode(renderToStaticMarkup(provided(bind(WEB_STATIC_SITUATION))));
    expect(idle).toContain(`aria-description="${HINT}"`);
    expect(idle).not.toContain('{min}');
    expect(errors).toEqual([]);
  });
  // Dated 2026-11-25 (task-465 O14, RR-0495; prior title kept: "the mount situations: idle (prompt, no chips), unauthorized (entitlement notice, no prompt), ...").
  it('the mount situations: idle (no prompt line, no chips), unauthorized (entitlement notice), error (notice with Retry)', () => {
    const idle = decode(renderToStaticMarkup(provided(bind(WEB_STATIC_SITUATION))));
    expect([idle.includes('parcel-search-prompt'), idle.includes('parcel-search-suggestion'), idle.includes('parcel-search-drop')]).toEqual([false, false, false]);
    const no = decode(renderToStaticMarkup(provided(bind(WEB_UNAUTHORIZED_SITUATION))));
    expect([no.includes(C['search.entitlement'] as string), no.includes('parcel-search-prompt')]).toEqual([true, false]);
    const err = decode(renderToStaticMarkup(provided(bind(WEB_ERROR_SITUATION))));
    expect([err.includes(C['search.error'] as string), err.includes(C['search.retry.text'] as string)]).toEqual([true, true]);
    expect({ ...WEB_STATIC_SITUATION, recent: [] }).toEqual({ ...(SITUATIONS.static as WebSituation), recent: [] });
    expect(errors).toEqual([]);
  });
});

// task-474 McWeb card 9 (dated 2026-11-29; PLAN-474-v1 T3; FE-61, RR-0546 "Every web or app page is in Dayligtht - no confusion"): the web search
// binding draws the one Daylight table: the screen is bg-report-page, no node of any golden names a dark class, and the render under the light
// provider carries no dark class either (the Loader keeps its Mantine yellow, legible on paper). Every button stays lg (44 px).
describe('(a2) task-474 the web search page is Daylight', () => {
  const nodes = (n: Json): Json[] => [n, ...((n.children ?? []) as unknown[]).flatMap((c) => (c && typeof c === 'object' && 'component' in (c as Json) ? nodes(c as Json) : []))];
  const DARK = /zinc-|amber-500|text-white|bg-black|red-400/;
  it('every golden: the screen class is bg-report-page; no node names a dark class; every Button is lg', () => {
    for (const g of GOLDENS) {
      expect([g.state, String(g.props.props.className)]).toEqual([g.state, 'min-h-screen w-full bg-report-page']);
      for (const n of nodes(g.props)) {
        expect([g.state, n.props.key, DARK.test(String(n.props.className ?? ''))]).toEqual([g.state, n.props.key, false]);
        if (n.component === 'Button') expect([g.state, n.props.key, n.props.size]).toEqual([g.state, n.props.key, 'lg']);
      }
    }
  });
  it('the render under the light provider carries bg-report-page and no dark class', () => {
    for (const g of GOLDENS) {
      const html = renderToStaticMarkup(provided(bind(SITUATIONS[g.situation] as WebSituation)));
      expect([g.state, html.includes('bg-report-page'), DARK.test(html)]).toEqual([g.state, true, false]);
    }
    expect(errors).toEqual([]);
  });
});

describe('(b) the live switch off: every control disabled', () => {
  it('the input and every button are disabled with runtime.disabled, even with every callback supplied', () => {
    const all = { change_input: vi.fn(), set_input: vi.fn(), retry: vi.fn(), select: vi.fn(), push: vi.fn() };
    // Dated 2026-11-25 (task-465, third addendum; prior lines kept as text: the ambiguous state's radio cards and SELECT were the buttons): the rows
    // are real links now (a route, like the footer links: the live switch does not disable a link), so the buttons are the static page's chips.
    render(provided(bind(SITUATIONS.static as WebSituation, { actions: all, runtime: { disabled: true } })));
    expect((screen.getByTestId('parcel-search-input') as HTMLInputElement).disabled).toBe(true);
    expect(screen.queryAllByRole('radio')).toHaveLength(0);
    const buttons = screen.getAllByRole('button');
    expect(buttons.length).toBeGreaterThanOrEqual(3);
    for (const b of buttons) expect((b as HTMLButtonElement).disabled).toBe(true);
  });
  it('a button whose action has no callback is disabled (no dead control)', () => {
    render(provided(bind(SITUATIONS.static as WebSituation))); // task-465: no callbacks given; the static page recent chips are the buttons (the ambiguous page has only link rows)
    expect(screen.queryByTestId('parcel-search-account')).toBeNull();
    const btns = screen.queryAllByRole('button'); expect(btns.length).toBeGreaterThanOrEqual(3); for (const b of btns) expect((b as HTMLButtonElement).disabled).toBe(true);
  });
});

describe('(c) actions reach the mount', () => {
  // Dated 2026-11-25 (task-465; prior title kept: "a chip sets the input; a card selects; SELECT pushes the web route of the checked lot").
  // task-465 third addendum (NAV-6): a lot row is a real link to the web route of its lot (Button component={Link} href), never an imperative push.
  it('a chip sets the input; a lot row is a link to the web route of its lot; a map-kind row has no web route; Enter in the field fires submit; no SELECT', () => {
    const set_input = vi.fn(); const push = vi.fn(); const submit = vi.fn();
    const st = SITUATIONS.static as WebSituation;
    render(provided(bind(st, { actions: { set_input } })));
    fireEvent.click(screen.getByTestId(`parcel-search-suggestion-${st.recent[0] as string}`));
    expect(set_input).toHaveBeenCalledWith(st.recent[0]);
    cleanup();
    const amb = SITUATIONS.ambiguous as WebSituation;
    const first = amb.rows[0] as { parcelId: string };
    render(provided(bind(amb, { actions: { push, submit } })));
    const row = screen.getByTestId(`parcel-candidate-${first.parcelId}`) as HTMLAnchorElement;
    expect([row.tagName, row.getAttribute('href')]).toEqual(['A', `/parcel-tool/${encodeURIComponent(first.parcelId)}`]);
    expect(screen.queryByTestId('parcel-search-select')).toBeNull();
    const map = searchWebTree(SITUATIONS.navigating_multi_parcel as WebSituation);
    const nodes = (n: Json): Json[] => [n, ...((n.children ?? []) as Json[]).filter((c) => c && typeof c === 'object' && 'component' in c).flatMap(nodes)];
    const mapRow = nodes(map as unknown as Json).find((n) => n.props?.testID === 'parcel-candidate-100026') as Json;
    expect([mapRow.props.href, mapRow.props.onClick]).toEqual([undefined, null]); // no web route: no link, no handler (S-7)
    expect(JSON.stringify(map)).not.toContain('disambiguate');
    fireEvent.keyDown(screen.getByTestId('parcel-search-input'), { key: 'Enter' });
    expect(submit).toHaveBeenCalledTimes(1);
  });  // MF-46 follow-up (P35-D18 a, dated 2026-11-12): "Report incorrect address match" is a real link to Help & Support, the query in the fragment.
  // Dated 2026-11-24 (task-450 AC6, B.7 doc-2:49; prior title kept: "...with topic address_match..."): the topic is wrong-lot ("Wrong address or lot").
  it('the report link opens /help with topic wrong-lot and the encoded input in the fragment', () => {
    const amb = { ...(SITUATIONS.ambiguous as WebSituation), input: 'Queen & Spadina #2' };
    render(provided(bind(amb)));
    const a = screen.getByTestId('parcel-search-report') as HTMLAnchorElement;
    expect([a.tagName, a.getAttribute('href'), a.textContent]).toEqual(['A', `/help#topic=wrong-lot&q=${encodeURIComponent('Queen & Spadina #2')}`, C['list.report']]);
  });
  // task-474 session 15 (dated 2026-11-30; RR-0620 item 2, operator "2. yes": the six older Help topic mail links come off): the topic lands on an option of the contact form's Topic select (the prefill picks it). Prior: a mailto topic of web_help.
  it('task-450 AC6: the search link topic is a Topic option of the web_help contact form in static-page.json', () => {
    const table = JSON.parse(fs.readFileSync(path.join(ROOT, 'scripts/surfaces/_schema/static-page.json'), 'utf8')) as Json;
    const topics = (table.pages.web_help.static.sections as Json[]).flatMap((sec) => (sec.parts ?? []) as Json[]).filter((p) => p.role === 'option').map((p) => p.topic);
    render(provided(bind(SITUATIONS.ambiguous as WebSituation)));
    const href = (screen.getByTestId('parcel-search-report') as HTMLAnchorElement).getAttribute('href') as string;
    const topic = /#topic=([^&]+)/.exec(href)?.[1];
    expect(topics).toContain(topic);
    expect(topic).toBe('wrong-lot');
  });
});

describe('(d) RED: gaps are loud', () => {
  const s = WEB_STATIC_SITUATION;
  it('an unknown component throws', () => {
    const tree = { component: 'Card', props: { key: 'x' }, children: [] };
    expect(() => renderToStaticMarkup(provided(h(SearchBinding, { tree, content: C, data: searchWebData(s) })))).toThrow('SearchBinding: unmapped component "Card"');
  });
  it('a missing content key throws', () => {
    const { ['search.legal']: _gone, ...rest } = C; // eslint-disable-line @typescript-eslint/no-unused-vars -- the key is removed on purpose
    expect(() => renderToStaticMarkup(provided(h(SearchBinding, { tree: searchWebTree(s), content: rest, data: searchWebData(s) })))).toThrow('unknown content key "search.legal"');
  });
  it('an unresolved ref and an unknown action throw', () => {
    const ref = { component: 'Text', props: { key: 'x' }, children: [{ derived: 'nope' }] };
    expect(() => renderToStaticMarkup(provided(h(SearchBinding, { tree: ref, content: C, data: searchWebData(s) })))).toThrow('unresolved ref');
    const act = { component: 'Button', props: { key: 'x', size: 'lg', onClick: { action: 'delete_everything' } }, children: [] };
    expect(() => renderToStaticMarkup(provided(h(SearchBinding, { tree: act, content: C, data: searchWebData(s) })))).toThrow('unknown action "delete_everything"');
  });
});

// SRCH.A6 (task-320; RR-0307): the reports-left line, executed through the real web binding (the root run executes this; the mobile tree is
// executed by search-golden-capture.ts --check, and the mobile jest cases are not run by the hook: UNVERIFIED).
describe("(e) the reports-left line renders the v8 copy from the served fields only", () => {
  it("the new state shows exactly \"6 of 10 reports left until 9 Dec 2026\" with no placeholder left, and an undrawn state shows no such line", () => {
    const s = SITUATIONS.reports_left as WebSituation;
    const { container } = render(provided(bind(s)));
    const line = container.querySelector("[data-testid=parcel-search-reports-left], #parcel-search-reports-left");
    expect(line?.textContent).toBe("6 of 10 reports left until 9 Dec 2026");
    expect(line?.textContent).not.toContain("{");
    // RR-0310 (task-351): the date is the served Toronto label, the same string the mobile situation carries; no instant reaches the binding
    expect((searchWebData(s) as { contract: Record<string, unknown> }).contract.contract_parcels_entitlement).toEqual({ reportsLeft: 6, reportsLimit: 10, resetsOnDisplay: "9 Dec 2026" });
    cleanup();
    const none = render(provided(bind(SITUATIONS.static as WebSituation)));
    expect(none.container.textContent).not.toContain("reports left");
    cleanup();
    // task-523 C1 (RR-0896 (3)(b)): the pill is drawn also while the drop-down is open (showCount false), from the same served fields.
    const open = render(provided(bind({ ...s, showCount: false } as WebSituation)));
    expect(open.container.querySelector("[data-testid=parcel-search-reports-left], #parcel-search-reports-left")?.textContent).toBe("6 of 10 reports left until 9 Dec 2026");
  });
});

// task-480 commit 6 (dated 2026-12-01; RR-0587 D2; MOCK = ~/Buildo-scratch/mcfrontend/search-loading-v2/index.html :38-63; RR-0651 item 1 report-soft).
describe('(f) task-480 item 2: one slot at the right of the bar, the glass at rest and the Loader while fetching, never both', () => {
  it('every golden: the bar is the input then the slot; the slot holds exactly one child', () => {
    for (const g of GOLDENS) {
      const s = SITUATIONS[g.situation] as WebSituation;
      const bar = nodesOf(g.props).find((n) => n.props.key === 'bar') as Json;
      expect([g.state, bar.children.map((c: Json) => c.props.key)]).toEqual([g.state, ['input', 'go']]);
      const go = bar.children[1] as Json;
      expect([g.state, go.props.className, go.children.length]).toEqual([g.state, 'h-11 w-11 flex-none items-center justify-center', 1]);
      const one = go.children[0] as Json;
      expect([g.state, one.component, one.props.name ?? one.props.testID]).toEqual(s.isFetching ? [g.state, 'Loader', 'parcel-search-spinner'] : [g.state, 'Icon', 'search']);
      if (!s.isFetching) expect([g.state, one.props.className]).toEqual([g.state, 'h-5 w-5 text-report-muted']);
    }
  });
  it('the glass renders as the closed-list icon, hidden from screen readers', () => {
    const html = renderToStaticMarkup(provided(bind(WEB_STATIC_SITUATION)));
    expect(html).toMatch(/<svg[^>]*aria-hidden="true"[^>]*data-icon="search"/);
    expect(errors).toEqual([]);
  });
});

describe('(f2) task-480 item 5: Recent searches, a title then one clock row per recent search, newest first', () => {
  it('three recent searches: the title ref, the rows in order with their testIDs and a clock each, a hairline above every row but the first; set_input still fires', () => {
    const st = SITUATIONS.static as WebSituation;
    const tree = searchWebTree(st);
    const column = (tree.children as WebNode[]).find((c) => c.props?.testID === 'parcel-search-column') as WebNode; // by testID: the web bar is first (commit 6a)
    const recent = column.children.find((c) => (c as WebNode).props?.key === 'recent') as WebNode;
    const [title, ...rows] = recent.children as WebNode[];
    expect([title!.props.testID, title!.children]).toEqual(['parcel-search-recent-title', [{ content: 'search.recent.title' }]]);
    expect(C['search.recent.title']).toBe('Recent searches');
    expect(rows.map((r) => r.props.testID)).toEqual(st.recent.map((q) => `parcel-search-suggestion-${q}`));
    expect(rows.map((r) => String(r.props.className).split(' ').includes('border-t'))).toEqual([false, true, true]);
    const set_input = vi.fn();
    const { container } = render(provided(bind(st, { actions: { set_input } })));
    expect(container.querySelectorAll('[data-testid^="parcel-search-suggestion-"] svg[data-icon="clock"]')).toHaveLength(3);
    fireEvent.click(screen.getByTestId(`parcel-search-suggestion-${st.recent[2] as string}`));
    expect(set_input).toHaveBeenCalledWith(st.recent[2]);
  });
  it('no recent searches (the mounted static page): no title and no rows', () => {
    const html = renderToStaticMarkup(provided(bind(WEB_STATIC_SITUATION)));
    expect([html.includes('parcel-search-recent-title'), html.includes('parcel-search-suggestion-')]).toEqual([false, false]);
  });
});

describe('(g) task-480: the 375 px class case', () => {
  const FIXED = /^(min-|max-)?w-(\d|\[)/;
  it('no fixed width on the lockup, the bar, the drop-down or a clock row; the column stays w-full max-w-md px-5', () => {
    for (const g of GOLDENS) {
      const col = nodesOf(g.props).find((n) => n.props.testID === 'parcel-search-column') as Json;
      expect([g.state, col.props.className]).toEqual([g.state, 'mx-auto w-full max-w-md px-5 pb-24']);
      for (const n of nodesOf(g.props).filter((x) => ['header', 'wordmark', 'tagline', 'box', 'bar', 'drop', 'recent'].includes(x.props.key) || String(x.props.testID ?? '').startsWith('parcel-search-suggestion-'))) {
        expect([g.state, n.props.key, String(n.props.className).split(' ').filter((x) => FIXED.test(x))]).toEqual([g.state, n.props.key, []]);
      }
    }
  });
});

// task-480 commit 6a (dated 2026-12-01; RR-0587 D2 "the web search page keeps the Small Pages top bar", RR-0652 "keep both.", W1 default RR-0651: the
// wordmark and Account; round 3 folds 13, 14 and 20): the bar is the screen's first child, its classes are WEB_STATIC_LAYOUT's (read, never copied), its
// two links stay live while the switch is off, both wordmarks draw BLD in report-wordmark (one amber), and the links reach 44 px (Spec 90 section 9).
describe('(g2) task-480 commit 6a: the Small Pages top bar on the search page', () => {
  it('every golden: the bar is first, holds the wordmark to / and Account to /account, with the static bar classes', () => {
    for (const g of GOLDENS) {
      const bar = g.props.children[0] as Json;
      expect([g.state, bar.props.testID, bar.props.component, bar.props.className]).toEqual([g.state, 'parcel-search-bar', 'header', W.bar]);
      const inner = bar.children[0] as Json;
      expect([g.state, inner.props.component, inner.props.className]).toEqual([g.state, 'nav', `${W.container} ${W.barInner}`]);
      const links = nodesOf(bar).filter((n) => typeof n.props.href === 'string');
      expect([g.state, links.map((n) => [n.props.href, n.props.className])]).toEqual([g.state, [['/', W.wordmark], ['/account', W.navLink]]]);
      expect([g.state, links[1]!.children]).toEqual([g.state, [{ content: 'nav.account' }]]);
      const bld = nodesOf(links[0] as Json).find((n) => n.props.key === 'bar-wordmark-bld') as Json;
      expect([g.state, bld.props.className, bld.children]).toEqual([g.state, W.wordmarkBld, [{ content: 'search.wordmark.bld' }]]);
    }
    expect(C['nav.account']).toBe('Account');
  });
  it('both wordmarks draw BLD in report-wordmark; the bar links and the wordmark carry min-h-11', () => {
    const tree = searchWebTree(WEB_STATIC_SITUATION) as unknown as Json;
    const accents = nodesOf(tree).filter((n) => n.props.key === 'wordmark-accent' || n.props.key === 'bar-wordmark-bld');
    expect(accents.map((n) => String(n.props.className).split(' ').includes('text-report-wordmark'))).toEqual([true, true]);
    for (const n of nodesOf(tree).filter((x) => typeof x.props.href === 'string' && nodesOf(tree.children[0] as Json).includes(x))) expect(String(n.props.className).split(' ')).toContain('min-h-11');
  });
  it('the live switch off: the input is disabled, the two bar links stay live links (exempt on purpose)', () => {
    render(provided(bind(WEB_STATIC_SITUATION, { runtime: { disabled: true } })));
    expect((screen.getByTestId('parcel-search-input') as HTMLInputElement).disabled).toBe(true);
    const bar = screen.getByTestId('parcel-search-bar');
    expect([...bar.querySelectorAll('a')].map((a) => [a.getAttribute('href'), a.hasAttribute('disabled'), a.getAttribute('aria-disabled')])).toEqual([['/', false, null], ['/account', false, null]]);
    expect(screen.getByTestId('parcel-search-screen').firstElementChild).toBe(bar);
  });
  it('the input still carries ph-no-capture; no href on the page, the bar included, holds the typed text or an addr param', () => {
    const typed = { ...(SITUATIONS.ambiguous as WebSituation), input: '18 Preston Pl' };
    const { container } = render(provided(bind(typed)));
    expect(screen.getByTestId('parcel-search-input').closest('.ph-no-capture')).not.toBeNull();
    const hrefs = [...container.querySelectorAll('a')].map((a) => a.getAttribute('href') ?? '');
    expect(hrefs.length).toBeGreaterThan(2);
    for (const h of hrefs.filter((x) => !x.startsWith('/help#'))) expect([h, h.includes('Preston') || h.includes('addr=')]).toEqual([h, false]);
  });
});

describe('(h) task-480 items 1, 3, 4 and 7: the classes', () => {
  const cls = (t: WebNode, pick: (n: Json) => boolean): string[] => String((nodesOf(t as unknown as Json).find(pick) as Json).props.className).split(' ');
  it('the placeholder colour; the lockup at rest and open; the reports-left line; the drop-down, its rows and its lines', () => {
    expect(cls(searchWebTree(WEB_STATIC_SITUATION), (n) => n.props.testID === 'parcel-search-input')).toEqual(expect.arrayContaining(['ph-no-capture', '[&_input]:placeholder:text-report-soft']));
    expect(C['search.input.placeholder']).toBe('Search Toronto Addresses');
    for (const g of GOLDENS) {
      const s = SITUATIONS[g.situation] as WebSituation;
      const h0 = cls(g.props as WebNode, (n) => n.props.key === 'header').filter((x) => /^(pt|pb|gap)-/.test(x));
      // task-523 C1 (dated 2026-12-07; RR-0896 (3)(c); mock search.html:38 gap 2px): gap-0.5 at rest and open; prior pin gap-1.5.
      expect([g.state, h0]).toEqual([g.state, s.showCount ? ['gap-0.5', 'pt-24', 'pb-9'] : ['gap-0.5', 'pt-11', 'pb-6']]);
      // task-523 C1 (mock search.html:41-42): the closed box carries sh-1 and the open box sh-2, exactly one shadow token; prior: no shadow on the web box.
      const bx = cls(g.props as WebNode, (n) => n.props.testID === 'parcel-search-box').filter((x) => x.startsWith('shadow-'));
      expect([g.state, bx]).toEqual([g.state, s.showCount ? ['shadow-report-small'] : ['shadow-report-card']]);
    }
    const st = searchWebTree(SITUATIONS.reports_left as WebSituation);
    expect(cls(st, (n) => n.props.key === 'wordmark')).toEqual(expect.arrayContaining(['text-[40px]', 'leading-[44px]', 'font-extrabold', 'tracking-[-0.035em]']));
    expect(cls(st, (n) => n.props.key === 'tagline')).toEqual(expect.arrayContaining(['text-[9px]', 'leading-[12px]', 'font-semibold', 'tracking-[0.18em]', 'text-report-soft']));
    expect(cls(st, (n) => n.props.key === 'tagline')).not.toContain('font-mono');
    expect(cls(st, (n) => n.props.key === 'bar')).toEqual(expect.arrayContaining(['min-h-[52px]', 'pl-5', 'pr-1.5']));
    // task-523 C1 (RR-0896 (3)(b); mock search.html:48 .count): the pill, last in the column (the footer holds the estimate line); prior pin mt-7 11/15 report-soft.
    expect(cls(st, (n) => n.props.testID === 'parcel-search-reports-left')).toEqual(['mt-7', 'self-center', 'rounded-full', 'border', 'border-report-button-border', 'bg-report-card', 'px-[14px]', 'py-[6px]', 'text-[12px]', 'leading-[16px]', 'font-semibold', 'text-report-muted']);
    const col = nodesOf(st as unknown as Json).find((n) => n.props.testID === 'parcel-search-column') as Json;
    expect(((col.children ?? []) as Json[]).filter((c) => c && typeof c === 'object' && 'component' in c).map((c) => (c.props as Json).testID ?? (c.props as Json).key).at(-1)).toBe('parcel-search-reports-left');
    expect(cls(searchWebTree(SITUATIONS.static as WebSituation), (n) => n.props.key === 'recent')).toContain('mt-10');
    const sug = searchWebTree(SITUATIONS.suggest as WebSituation);
    expect(cls(sug, (n) => n.props.testID === 'parcel-search-drop')).toEqual(expect.arrayContaining(['pt-2.5', 'pb-1.5']));
    expect(cls(sug, (n) => n.props.testID === 'parcel-candidate-100102')).toEqual(expect.arrayContaining(['min-h-[52px]', 'px-5', 'py-1.5']));
    expect(cls(searchWebTree(SITUATIONS.miss as WebSituation), (n) => n.props.key === 'miss')).toEqual(expect.arrayContaining(['px-5', 'pt-3.5', 'pb-3']));
  });
});
