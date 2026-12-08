/** @jest-environment node */
// SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md §11b.2 and its dated note 2026-11-10 (one props golden per state per target;
//            refs only; contract paths; component names in bindings.json mapping), docs/specs/02-web-admin/135_mcfrontend_decisions_register.md
//            FE-31, FE-32, docs/specs/00-architecture/117_maxbld_brand.md §6.1 and its dated note 2026-11-10, Spec 117 §3.5 (44 px).
//
// MF-35 · the mobile golden test of mobile_parcel_search (plan v3 §7, §9). The committed goldens (src/tests/fixtures/surfaces/mobile_parcel_search,
// copied by scripts/surfaces/emit-mobile-surfaces.mjs into __tests__/fixtures/surfaces) must equal searchProps(situation) exactly; every situation
// is used by a golden or a named case; every content key is used by a committed golden (SV-SBIND counts only goldens, CR3-2); derived names are the
// declared closed list; and the layout rules hold on every tree: Text carries size, weight and colour; Button and Input carry min-h-[44px] and no
// other min-h-; each dark: token of a vendored variant in use has a twin with the same chain (P35-D2 a); a checked card has border-primary twins;
// SELECT is disabled with nothing checked; every component is in mapping.mobile.SEARCH; every child node carries a key (RG-15).
// Dated 2026-11-25 (task-465 McFixV2.1; RR-0483, RR-0487, RR-0495; prior text kept): the radio cards and SELECT are gone, so their two rules
// (a checked card's border twins, SELECT disabled with nothing checked) and their planted proofs go with them; a new rule refuses any radio role,
// the Select testID and an Alert around the outside-Toronto line. 12 goldens (the typing state `partial`, golden `suggest`).
import fs from 'node:fs';
import path from 'node:path';
import { DERIVED_NAMES, SEARCH_CANDIDATE_LIMIT, SEARCH_DEBOUNCE_MS, SEARCH_MIN_QUERY_LEN, SEARCH_SLICE, searchProps, type PropsNode } from '@/components/surfaces/SearchBinding';
import type { SearchSituation } from '@/lib/parcelSearchMatch';

type Json = Record<string, unknown>;
const MOBILE = path.resolve(__dirname, '..');
const REPO = path.resolve(MOBILE, '..');
const rj = (p: string): Json => JSON.parse(fs.readFileSync(p, 'utf8'));
const situations = rj(path.join(__dirname, 'fixtures/parcelSearch.situations.json')) as Record<string, SearchSituation>;
const goldens = (rj(path.join(__dirname, 'fixtures/surfaces/mobile_parcel_search.goldens.json')).goldens ?? {}) as Record<string, Json>;
const bindings = rj(path.join(REPO, 'scripts/surfaces/_schema/bindings.json')) as { mapping: { mobile: { SEARCH: string[] } }; touch_targets: { mobile: Record<string, string[]> } };

/** The named cases (plan v3 §7): situations that are not committed goldens but are asserted below. */
// Dated 2026-11-25 (task-465; prior list kept as text: none_checked and prompt_type_more): typing_unique, deleting and short_query_enter.
export const NAMED_CASES = [
  'rate_limited_zero', 'fetching_with_candidates', 'typing_unique', 'deleting', 'short_query_enter', 'blank_idle', 'outside_toronto', 'typing_ahead',
  'navigating_intersection', 'navigating_multi_parcel', 'navigating_unlinked',
];

// ---- tree helpers ------------------------------------------------------------------------------------------------------------------------------
const isNode = (v: unknown): v is PropsNode => typeof v === 'object' && v !== null && 'component' in v;
const nodes = (t: PropsNode): PropsNode[] => [t, ...t.children.filter(isNode).flatMap(nodes)];
const refs = (v: unknown, kind: string): string[] => {
  if (Array.isArray(v)) return v.flatMap((x) => refs(x, kind));
  if (typeof v !== 'object' || v === null) return [];
  const o = v as Json;
  if (Object.keys(o).length === 1 && kind in o) return [String(o[kind])];
  return Object.values(o).flatMap((x) => refs(x, kind));
};
const byTestID = (t: PropsNode, id: string): PropsNode | undefined => nodes(t).find((n) => n.props.testID === id);
const tokens = (n: PropsNode): string[] => String(n.props.className ?? '').split(/\s+/).filter(Boolean);

/** Every problem of the layout rules on one tree (each rule's planted case is below). */
export function layoutProblems(t: PropsNode, darkChains: { outline: string[]; input: string[] }): string[] {
  const out: string[] = [];
  const allowed = bindings.mapping.mobile.SEARCH;
  const touch = bindings.touch_targets.mobile;
  const walk = (n: PropsNode, parent: PropsNode | null): void => {
    const at = String(n.props.key ?? n.props.testID ?? n.component);
    if (!allowed.includes(n.component)) out.push(`${at}: ${n.component} is not in mapping.mobile.SEARCH`);
    if (parent && n.props.key === undefined) out.push(`${at}: a child node without a key`);
    const tk = tokens(n);
    if (n.component === 'Text') {
      if (!tk.some((x) => /^text-(xs|sm|base|lg|xl|2xl|\[\d+px\])$/.test(x))) out.push(`${at}: Text without a size`);
      // task-480 commit 6 (dated 2026-12-01; item 3, MD:2681, the accepted mock .wm .w "font:800"): extrabold joins the weights (the wordmark); prior list normal|medium|semibold|bold.
      if (!tk.some((x) => /^font-(normal|medium|semibold|bold|extrabold)$/.test(x))) out.push(`${at}: Text without a weight`);
      if (!tk.some((x) => /^text-(zinc-\d+|red-\d+|report-[a-z-]+|\[#[0-9a-f]{6}\])$/.test(x))) out.push(`${at}: Text without a colour`);
    }
    if (touch[n.component]) {
      const mins = tk.filter((x) => /(^|:)min-h-/.test(x));
      if (!touch[n.component].some((x) => tk.includes(x)) || mins.length !== 1) out.push(`${at}: ${n.component} min-h tokens ${JSON.stringify(mins)} (need exactly one of ${touch[n.component]!.join('|')})`);
    }
    const chains = n.component === 'Input' ? darkChains.input : n.component === 'Button' && n.props.variant === 'outline' ? darkChains.outline : [];
    for (const c of chains) if (!tk.some((x) => x.startsWith(c))) out.push(`${at}: no ${c} twin`);
    if (n.props.role === 'radio') out.push(`${at}: a radio card (task-465: rows are taps, RR-0487)`);
    if (n.props.testID === 'parcel-search-select') out.push(`${at}: a Select button (task-465: RR-0487)`);
    if (n.component === 'Alert' && n.props.testID === 'parcel-search-outside-toronto') out.push(`${at}: the outside-Toronto line is an Alert (task-465: a drop-down line)`);
    for (const c of n.children) if (isNode(c)) walk(c, n);
  };
  walk(t, null);
  for (const name of refs(t, 'derived')) if (!DERIVED_NAMES.some((re) => re.test(name))) out.push(`derived name ${name} is not declared`);
  return out;
}

/** The dark: chains of the vendored variants in use (Button outline, the Input base), read from the vendored files: the twins the layout owes. */
export function vendorDarkChains(): { outline: string[]; input: string[] } {
  const ui = path.join(MOBILE, 'src/vendor/rnr/components/ui');
  const chain = (s: string): string[] => [...new Set((s.match(/(?<![\w-])dark:[\w:-]*?(?:bg|border|text)-/g) ?? []).map((x) => x))];
  const button = fs.readFileSync(path.join(ui, 'button.tsx'), 'utf8');
  const outline = /outline: cn\(\s*'([^']*)'/.exec(button)?.[1] ?? '';
  const input = fs.readFileSync(path.join(ui, 'input.tsx'), 'utf8');
  const base = /'(dark:bg-input[^']*)'/.exec(input)?.[1] ?? '';
  return { outline: chain(outline), input: chain(base) };
}

describe('mobile_parcel_search goldens (FE-31; plan v3 §7)', () => {
  const names = Object.keys(goldens);
  // Dated 2026-11-20 (task-354, MOBILE.CI-1; Mobile CI run 44741125636): the committed set is 11 since ace05ccee (2026-11-19, SRCH.A6, the reports_left
  // golden of the reports-left line); the pin said 10 and was never run. The check is unchanged: the exact set of names, then each golden equals searchProps.
  // Dated 2026-11-25 (task-465; prior title kept: "11 committed goldens, ..."): 12, the typing state's golden suggest added.
  it('12 committed goldens, one per declared state, each naming a situation; searchProps(situation) equals the golden props exactly', () => {
    expect(names.sort()).toEqual(['ambiguous', 'empty', 'error', 'loading', 'miss', 'rate_limited', 'redirect', 'reports_left', 'schema_drift', 'static', 'suggest', 'unauthorized']);
    for (const n of names) {
      const g = goldens[n] as { situation: string; props: PropsNode; target: string; surface: string };
      expect([n, g.surface, g.target, g.situation in situations]).toEqual([n, 'mobile_parcel_search', 'mobile', true]);
      expect(searchProps(situations[g.situation] as SearchSituation)).toStrictEqual(g.props);
    }
  });
  it('every situation is used by a golden or a named case, and every named case is a situation (both directions)', () => {
    const used = new Set([...Object.values(goldens).map((g) => g.situation as string), ...NAMED_CASES]);
    expect(Object.keys(situations).filter((k) => k !== '$comment' && !used.has(k))).toEqual([]);
    expect([...used].filter((k) => !(k in situations))).toEqual([]);
  });
  it('OUTPUT fold LOW: every declared derived name is used by some golden or named case (no dead name)', () => {
    const used = [...names.map((n) => goldens[n]!.situation as string), ...NAMED_CASES].flatMap((k) => refs(searchProps(situations[k] as SearchSituation), 'derived'));
    expect(DERIVED_NAMES.filter((re) => !used.some((u) => re.test(u))).map(String)).toEqual([]);
  });
  // Dated 2026-11-20 (task-354; Mobile CI run 44741125636): the content file serves BOTH targets of this surface. d2cd0d5a2 (2026-11-19, SRCH.FOOTER, MF-91)
  // added the four footer.* keys for the WEB search page only (RR-0270: the mobile page keeps its A.10 line under the box and draws no footer). A key is
  // used when a committed golden of either target of the surface names it: the mobile goldens above, or the web goldens committed beside them
  // (src/tests/fixtures/surfaces/mobile_parcel_search/<state>.web.json, the same files SV-SBIND counts). A key no golden of any target uses still fails.
  const WEB_GOLDEN_DIR = path.join(REPO, 'src/tests/fixtures/surfaces/mobile_parcel_search');
  const webGoldenFiles = (): string[] => fs.readdirSync(WEB_GOLDEN_DIR).filter((f) => f.endsWith('.web.json')).sort();
  it('every content key is used by a committed golden of either target, and every content ref names a key (CR3-2)', () => {
    // Review r1 fold (task-354): read inside the test, and one web golden per mobile golden state (fe.31: one golden per reachable state per target).
    expect(webGoldenFiles().map((f) => f.slice(0, -'.web.json'.length))).toEqual(Object.keys(goldens).sort());
    const webGoldenProps = webGoldenFiles().map((f) => rj(path.join(WEB_GOLDEN_DIR, f)).props);
    const used = new Set([...Object.values(goldens).map((g) => g.props), ...webGoldenProps].flatMap((p) => refs(p, 'content')));
    // Review r1 fold (task-354): the keys no MOBILE golden uses are exactly the four web-only footer keys (RR-0270), so a mobile-only key dropping out of the mobile goldens still fails.
    const usedByMobile = new Set(Object.values(goldens).flatMap((g) => refs(g.props, 'content')));
    // task-480 commit 6a (dated 2026-12-01; RR-0587 D2): + nav.account, the web top bar's Account link (web only, as the footer keys); prior list the four footer keys.
    expect(Object.keys(SEARCH_SLICE.content).filter((k) => !usedByMobile.has(k))).toEqual(['footer.copyright', 'footer.help', 'footer.privacy', 'footer.terms', 'nav.account']);
    expect(Object.keys(SEARCH_SLICE.content).filter((k) => !used.has(k))).toEqual([]);
    expect([...used].filter((k) => !(k in SEARCH_SLICE.content))).toEqual([]);
  });
  it('the layout rules hold on every golden and every named case', () => {
    const chains = vendorDarkChains();
    expect(chains).toEqual({ outline: ['dark:bg-', 'dark:border-', 'dark:active:bg-'], input: ['dark:bg-'] });
    for (const k of [...names.map((n) => goldens[n]!.situation as string), ...NAMED_CASES]) expect([k, layoutProblems(searchProps(situations[k] as SearchSituation), chains)]).toEqual([k, []]);
  });
  // Dated 2026-11-25 (task-465; prior title kept: "RED (planted): a missing dark twin, a sub-44 chip, a checked card without border-primary, SELECT enabled
  // with nothing checked, an undeclared derived name, a Card, a keyless child"): the card and SELECT proofs go with their blocks; three new ones come in.
  it('RED (planted): a missing dark twin, a sub-44 row, an undeclared derived name, a Card, a keyless child, a radio row, a Select button, an Alert outside line', () => {
    const chains = vendorDarkChains();
    const t = searchProps(situations.suggest as SearchSituation);
    const col = (t.children[0] as PropsNode).children[0] as PropsNode;
    const input = byTestID(t, 'parcel-search-input') as PropsNode;
    input.props.className = String(input.props.className).replace('dark:bg-transparent', '');
    const row = byTestID(t, 'parcel-candidate-100102') as PropsNode;
    row.props.className = String(row.props.className).replace('min-h-[48px]', 'min-h-[48px] sm:min-h-8');
    const other = byTestID(t, 'parcel-candidate-100104') as PropsNode;
    other.props.role = 'radio';
    col.children.push({ component: 'Card', props: {}, children: [{ derived: 'other' }] });
    col.children.push({ component: 'Button', props: { key: 'select', testID: 'parcel-search-select', className: 'min-h-[44px]' }, children: [] });
    col.children.push({ component: 'Alert', props: { key: 'outside', testID: 'parcel-search-outside-toronto' }, children: [] });
    const p = layoutProblems(t, chains);
    expect(p).toEqual(expect.arrayContaining([
      'input: no dark:bg- twin',
      // Dated 2026-11-20 (task-354): the message names the whole list since 8a5387194 (2026-11-19, SUITE.FIX-2: touch_targets.mobile.Button lists 44 and 48 px).
      '100102: Button min-h tokens ["min-h-[48px]","sm:min-h-8"] (need exactly one of min-h-[44px]|min-h-[48px])',
      '100104: a radio card (task-465: rows are taps, RR-0487)',
      'select: a Select button (task-465: RR-0487)',
      'outside: the outside-Toronto line is an Alert (task-465: a drop-down line)',
      'Card: Card is not in mapping.mobile.SEARCH',
      'Card: a child node without a key',
      'derived name other is not declared',
    ]));
  });
});

describe('named cases (plan v3 §7; must-survive rows 7-17)', () => {
  const at = (k: string): PropsNode => searchProps(situations[k] as SearchSituation);
  const ids = (t: PropsNode): string[] => nodes(t).map((n) => n.props.testID).filter((x): x is string => typeof x === 'string');
  // Dated 2026-11-24 (task-450 L3, FOLD-PLAN.md:44; prior title kept: "renders BOTH the 429 notice ("0s") and the error block with Retry (MF35-DF1,
  // pinned, not fixed)"): MF35-DF1 is closed; a retry-after of 0 shows one message, as the 7-second case does.
  it('RateLimitError(0) renders the 429 notice ("0s") only, no error block and no Retry (MF35-DF1 closed, task-450)', () => {
    const t = at('rate_limited_zero');
    expect(ids(t)).toContain('parcel-search-ratelimit');
    expect(ids(t)).not.toEqual(expect.arrayContaining(['parcel-search-error']));
    expect(ids(t)).not.toEqual(expect.arrayContaining(['parcel-search-retry']));
    expect(refs(t, 'contract')).toContain('contract_parcels_lookup.errors.429.retryAfterSeconds');
  });
  // Dated 2026-11-25 (task-465; prior title kept: "the spinner shows over still-listed candidates; the block order is notices, list, refine, miss, prompt"):
  // the lines sit in the drop-down under the box: the miss and the outside line, then the rows, the one hint line, the help link; the notices follow the box.
  it('the spinner shows over still-listed rows; the drop-down order is the lines, the rows, the hint or refine line, the help link', () => {
    const t = at('fetching_with_candidates');
    expect(ids(t)).toEqual(expect.arrayContaining(['parcel-search-spinner', 'parcel-candidate-100100']));
    expect(ids(t).filter((x) => /drop|candidate|refine|hint|empty|report/.test(x))).toEqual(['parcel-search-drop', 'parcel-candidate-100100', 'parcel-candidate-100102', 'parcel-candidate-100104', 'parcel-search-refine', 'parcel-search-report']);
    expect(ids(at('ambiguous')).filter((x) => /drop|candidate|refine|hint|empty|report/.test(x))).toEqual(['parcel-search-drop', 'parcel-candidate-100181', 'parcel-candidate-100182', 'parcel-candidate-100183', 'parcel-search-hint', 'parcel-search-report']);
    const order = ids(at('rate_limited_zero')).filter((x) => /ratelimit|error|retry|candidate|refine|empty/.test(x));
    expect(order).toEqual(['parcel-search-ratelimit']); // task-450 L3: one message for a retry-after of 0
  });
  // Dated 2026-11-25 (task-465, RR-0495; prior title kept: "the prompt shows for a short query and not for an idle 3+ query; outside Toronto shows no spinner and no prompt").
  it('a short Enter shows the miss line; an idle typed query shows no line; outside Toronto after Enter shows its drop-down line and no spinner', () => {
    expect(ids(at('short_query_enter'))).toContain('parcel-search-empty');
    expect(ids(at('blank_idle')).filter((x) => /prompt|empty|refine|error|ratelimit|entitlement|outside|candidate|drop/.test(x))).toEqual([]);
    expect(ids(at('outside_toronto')).filter((x) => /prompt|spinner/.test(x))).toEqual([]);
    expect(ids(at('outside_toronto'))).toEqual(expect.arrayContaining(['parcel-search-drop', 'parcel-search-outside-toronto']));
    expect(nodes(at('outside_toronto')).some((n) => n.component === 'Alert')).toBe(false);
  });
  // Dated 2026-12-01 (task-480 commit 6, item 5; RR-0575 "clock icon yes", MD:2681 the accepted mock .recent/.rrow; prior title kept: "no recent searches: no
  // chip row; three: three chips with the legacy testIDs and labels; the chips hide once anything is typed (task-465 O7)"): the pills become a titled list.
  it('no recent searches: no list and no title; three: the title, then three clock rows newest first with the legacy testIDs, a hairline above every row but the first; hidden once anything is typed', () => {
    expect(nodes(at('blank_idle')).some((n) => n.props.key === 'chips' || n.props.key === 'recent-title')).toBe(false);
    const t = at('static');
    expect(ids(t).filter((x) => x.startsWith('parcel-search-suggestion-') || x === 'parcel-search-recent-title')).toEqual(['parcel-search-recent-title', 'parcel-search-suggestion-Queen & Spadina', 'parcel-search-suggestion-26 Hurlingham Cres', 'parcel-search-suggestion-Bathurst St']);
    expect((byTestID(t, 'parcel-search-recent-title') as PropsNode).children).toEqual([{ content: 'search.recent.title' }]);
    expect(SEARCH_SLICE.content['search.recent.title']).toBe('Recent searches');
    const rows = (situations.static as SearchSituation).recent.map((q) => byTestID(t, `parcel-search-suggestion-${q}`) as PropsNode);
    expect(rows.map((r) => tokens(r).includes('border-t'))).toEqual([false, true, true]);
    expect(rows.map((r) => (r.children[0] as PropsNode).props.icon)).toEqual(['Clock', 'Clock', 'Clock']);
    expect(rows.map((r) => r.props.onPress)).toEqual([0, 1, 2].map((i) => ({ action: 'set_input', value: { derived: `recent.${i}` } })));
    expect(nodes(at('empty')).some((n) => n.props.key === 'chips' || n.props.key === 'recent-title')).toBe(false);
  });
  // task-480 commit 6 (dated 2026-12-01; items 1 to 7, the phone walk PHONE-WALK-FINDINGS-20261126.md:4 and the accepted mock screens 1 and 2, RR-0517 MD:2681, the mock .wm/.bar/.go/.count/.drop/.rowi/.msg/.legal; RR-0651 item 1 report-soft).
  it('task-480 items 1 to 7: the placeholder colour, one 44 px slot at the right (the glass at rest, the spinner while fetching), the header at rest and open, the sizes', () => {
    for (const k of [...Object.values(goldens).map((g) => g.situation as string), ...NAMED_CASES]) {
      const s = situations[k] as SearchSituation;
      const t = at(k);
      const bar = nodes(t).find((n) => n.props.key === 'bar') as PropsNode;
      const kids = bar.children as PropsNode[];
      expect([k, kids.map((c) => c.props.key)]).toEqual([k, ['input', 'go']]);
      const go = kids[1] as PropsNode;
      expect([k, tokens(go).includes('h-[44px]') && tokens(go).includes('w-[44px]'), go.children.length]).toEqual([k, true, 1]);
      const inGo = go.children[0] as PropsNode;
      expect([k, inGo.component, inGo.component === 'Icon' ? inGo.props.icon : inGo.props.testID]).toEqual(s.isFetching ? [k, 'ActivityIndicator', 'parcel-search-spinner'] : [k, 'Icon', 'Search']);
      expect([k, (byTestID(t, 'parcel-search-input') as PropsNode).props.placeholderTextColor]).toEqual([k, '#655f55']);
      const header = nodes(t).find((n) => n.props.key === 'header') as PropsNode;
      // task-523 C1 (dated 2026-12-07; RR-0896 (3)(c); mock search.html:38 .wm gap 2px; prior pin gap-[6px] at rest and open, task-480 commit 6).
      expect([k, tokens(header).filter((x) => /^(pt|pb|gap)-/.test(x))]).toEqual([k, s.showCount ? ['gap-[2px]', 'pt-[96px]', 'pb-[36px]'] : ['gap-[2px]', 'pt-[44px]', 'pb-[24px]']]);
      // task-523 C1 (the LinkingContext render error, RR-0890 (3)(b)): exactly one shadow token on the box in every situation, the mock's closed sh-1
      // (search.html:41) and the open sh-2 (:42); prior pin: shadow-report-card open only, no shadow closed.
      expect([k, tokens(byTestID(t, 'parcel-search-box') as PropsNode).filter((x) => x.startsWith('shadow-'))]).toEqual([k, s.showCount ? ['shadow-report-small'] : ['shadow-report-card']]);
    }
    const st = at('reports_left');
    const wm = nodes(st).find((n) => n.props.key === 'wordmark') as PropsNode;
    expect(tokens(wm)).toEqual(expect.arrayContaining(['text-[40px]', 'leading-[44px]', 'font-extrabold', 'tracking-[-0.035em]']));
    expect(tokens(nodes(st).find((n) => n.props.key === 'tagline') as PropsNode)).toEqual(expect.arrayContaining(['text-[9px]', 'leading-[12px]', 'font-semibold', 'tracking-[0.18em]', 'text-report-soft']));
    expect(tokens(nodes(st).find((n) => n.props.key === 'column') as PropsNode)).toContain('px-[20px]');
    expect(tokens(nodes(st).find((n) => n.props.key === 'bar') as PropsNode)).toContain('pl-[20px]');
    // task-523 C1 (RR-0896 (3)(b): "within a bubble ... More visible than this is an estimate line"; mock search.html:48 .count); prior pin mt-[28px] 11/15 report-soft.
    expect(tokens(byTestID(st, 'parcel-search-reports-left') as PropsNode)).toEqual(['self-center', 'rounded-full', 'border', 'border-report-button-border', 'bg-report-card', 'px-[14px]', 'py-[6px]', 'text-[12px]', 'leading-[16px]', 'font-semibold', 'text-report-muted']);
    expect(tokens(nodes(at('static')).find((n) => n.props.key === 'recent') as PropsNode)).toContain('mt-[40px]');
    expect(tokens(byTestID(at('static'), 'parcel-search-recent-title') as PropsNode)).toEqual(expect.arrayContaining(['text-[11px]', 'leading-[15px]', 'font-semibold', 'uppercase', 'tracking-[0.1em]', 'text-report-soft']));
    const sug = at('suggest');
    expect(tokens(byTestID(sug, 'parcel-search-drop') as PropsNode)).toEqual(expect.arrayContaining(['pt-[10px]', 'pb-[6px]']));
    expect(tokens(byTestID(sug, 'parcel-candidate-100102') as PropsNode)).toEqual(expect.arrayContaining(['py-[16px]', 'px-[20px]']));
    expect(tokens(nodes(at('miss')).find((n) => n.props.key === 'miss') as PropsNode)).toEqual(expect.arrayContaining(['px-[20px]', 'pt-[14px]', 'pb-[12px]']));
    // task-523 C1 (mock search.html:49 .count + .legal { margin-top:10px; padding-top:0 }); prior pin pt-[16px].
    expect(tokens(byTestID(st, 'parcel-search-legal') as PropsNode)).toEqual(expect.arrayContaining(['mt-[10px]', 'pt-0', 'pb-[12px]', 'text-[11px]', 'leading-[15px]', 'text-report-soft']));
    expect(tokens(byTestID(st, 'parcel-search-legal') as PropsNode)).not.toContain('pt-[16px]');
  });
  // task-523 C1 (dated 2026-12-07; RR-0890 (3)(b), the phone walk "Couldn't find a LinkingContext context"): NativeWind upgrades a component whose
  // first render lacked a variable, container, pressable or animation token, and in development its upgrade warning reads the LinkingContext getter,
  // which throws. The guard is static over the props trees, so it covers a production build too.
  it('task-523: no variable, container, pressable or animation token first appears after the first render, on any key; the input keeps its place', () => {
    const KIND = (x: string): string | null => {
      const bare = x.replace(/^(dark:|sm:|md:|lg:)+/, '');
      if (/^(active|hover|focus|focus-visible|disabled|pressed):/.test(bare)) return 'pressable';
      if (/^(group|peer|@container)/.test(bare)) return 'container';
      if (/^(animate-|transition|duration-|ease-|delay-)/.test(bare)) return 'animation';
      if (/^(shadow|ring|translate-|-translate-|rotate-|-rotate-|scale-|skew-|space-|divide-|backdrop-|blur|brightness-|contrast-|grayscale|invert|saturate-|sepia|drop-shadow|gradient-|from-|via-|to-)/.test(bare)) return 'variables';
      return null;
    };
    const keyPath = (t: PropsNode, want: (n: PropsNode) => boolean): string[] | null => {
      const go = (n: PropsNode, trail: string[]): string[] | null => {
        const here = [...trail, String(n.props.key ?? n.component)];
        if (want(n)) return here;
        for (const c of n.children.filter(isNode)) { const r = go(c, here); if (r) return r; }
        return null;
      };
      return go(t, []);
    };
    const all = [...Object.values(goldens).map((g) => g.situation as string), ...NAMED_CASES];
    const kinds = new Map<string, Map<string, string>>();
    for (const k of all) {
      for (const n of nodes(at(k))) {
        // task-523 round-1 fix (out-code-review-p1#4, dated 2026-12-08): a node with neither testID nor key has no identity across situations, so it is
        // skipped; it fell into one bucket per component and compared unrelated nodes. Prior: String(n.props.testID ?? n.props.key ?? n.component).
        if (n.props.testID === undefined && n.props.key === undefined) continue;
        const key = String(n.props.testID ?? n.props.key);
        const got = [...new Set(tokens(n).map(KIND).filter((x): x is string => x !== null))].sort().join(',');
        const m = kinds.get(key) ?? new Map<string, string>();
        m.set(k, got);
        kinds.set(key, m);
      }
    }
    const differ = [...kinds.entries()].filter(([, m]) => new Set(m.values()).size > 1).map(([key, m]) => `${key}: ${JSON.stringify(Object.fromEntries(m))}`);
    expect(differ).toEqual([]);
    const inputAt = all.map((k) => keyPath(at(k), (n) => n.props.testID === 'parcel-search-input')?.join('/'));
    expect(new Set(inputAt)).toEqual(new Set(['SafeAreaView/scroll/column/box/bar/input']));
  });
  // task-523 C1 (RR-0896 (3)(b); mock search.html:149-150, :175-176): the pill sits after the scroll, directly before the estimate line, also with the
  // drop-down open; drawn whenever the read answered with all three fields, and not when any one is absent (in-memory situations built here).
  it('task-523: the reports-left pill is the screen child before the legal line, open or closed; any one field absent draws none', () => {
    const base = situations.reports_left as SearchSituation;
    const kidsOf = (s: SearchSituation): string[] => (searchProps(s).children as PropsNode[]).map((c) => String(c.props.testID ?? c.props.key));
    expect(kidsOf(base)).toEqual(['scroll', 'parcel-search-reports-left', 'parcel-search-legal']);
    expect(kidsOf({ ...base, showCount: false })).toEqual(['scroll', 'parcel-search-reports-left', 'parcel-search-legal']);
    expect(nodes(searchProps({ ...base, showCount: false })).filter((n) => n.props.testID === 'parcel-search-reports-left')).toHaveLength(1);
    for (const drop of ['reportsLeft', 'reportsLimit', 'resetsOnDisplay'] as const) {
      const e = { ...(base.entitlement as Record<string, unknown>) };
      delete e[drop];
      const s = { ...base, entitlement: e } as unknown as SearchSituation;
      expect([drop, kidsOf(s)]).toEqual([drop, ['scroll', 'parcel-search-legal']]);
    }
  });
  it('the field shows the raw input at once while everything else reads the debounced query (row 22); Enter fires submit (task-465)', () => {
    const input = byTestID(at('typing_ahead'), 'parcel-search-input') as PropsNode;
    expect(input.props.value).toEqual({ derived: 'input' });
    expect(input.props.onSubmitEditing).toEqual({ action: 'submit' });
  });
  it('the map kinds and unique carry their route as navigate and render no radio card (row 28)', () => {
    for (const k of ['navigating_intersection', 'navigating_multi_parcel', 'navigating_unlinked', 'redirect']) {
      const t = at(k);
      expect([k, t.props.navigate]).toEqual([k, (situations[k] as SearchSituation).route]);
      expect(nodes(t).some((n) => n.props.role === 'radio')).toBe(false);
    }
    expect(at('typing_unique').props.navigate).toBeUndefined();
    expect(ids(at('typing_unique'))).toContain('parcel-candidate-100026');
  });
  // Dated 2026-11-25 (task-465; prior title kept: "a candidate tap selects (no route); SELECT pushes the selected lot by the legacy route string").
  it('a row tap pushes its lot by the legacy route string; no Select; the typing list keeps the cap and the refine line; the first delete draws no rows', () => {
    const t = at('ambiguous');
    // task-480 commit 4 (item 11): the row's route carries the tapped address (addr); prior pin '/(app)/parcel-tool/100181'.
    expect((byTestID(t, 'parcel-candidate-100181') as PropsNode).props.onPress).toEqual({ action: 'push', route: '/(app)/parcel-tool/100181?addr=18%20Preston%20Pl' });
    expect(byTestID(t, 'parcel-search-select')).toBeUndefined();
    const s = at('suggest');
    expect(ids(s).filter((x) => x.startsWith('parcel-candidate-'))).toHaveLength(SEARCH_CANDIDATE_LIMIT);
    expect(ids(s)).toContain('parcel-search-refine');
    expect(ids(at('deleting')).filter((x) => /candidate|drop/.test(x))).toEqual([]);
  });
});

describe('one home for the config values (row 24, RG-14)', () => {
  it('OUTPUT fold LOW: the binding re-exports the debounce and the minimum length from the slice (the descriptor is their one home)', () => {
    const src = fs.readFileSync(path.join(MOBILE, 'src/components/surfaces/SearchBinding.tsx'), 'utf8');
    expect(/export const SEARCH_DEBOUNCE_MS = sliceNumber\(SEARCH_SLICE, 'debounce_ms'\)/.test(src)).toBe(true);
    expect(/export const SEARCH_MIN_QUERY_LEN = sliceNumber\(SEARCH_SLICE, 'min_query_len'\)/.test(src)).toBe(true);
  });
  it('the slice config equals the constants, and the content strings that state them carry the same numbers', () => {
    expect(SEARCH_SLICE.config).toEqual({ debounce_ms: SEARCH_DEBOUNCE_MS, min_query_len: SEARCH_MIN_QUERY_LEN, entitlement_stale_ms: 0, lookup_retry_max: 3, lookup_stale_ms: 60000, candidate_cap: 10, recent_max: 3 }); // FIX.TUNE (task-378): the phone tunables are declared beside them; task-454: the cap and the recent count
    // Dated 2026-11-24 (task-450 L5 and Q8.2; prior text kept: the strings held "at least ${SEARCH_MIN_QUERY_LEN} characters" and "More than
    // ${SEARCH_CANDIDATE_LIMIT} lots"): the minimum length is a {min} template filled from the setting, and the refine line names no count.
    // Dated 2026-11-25 (task-465, RR-0495; prior line kept as text: search.prompt held "at least {min} characters"): the prompt key is dropped.
    expect(SEARCH_SLICE.content).not.toHaveProperty('search.prompt');
    expect(SEARCH_SLICE.content['search.input.hint']).toContain('at least {min} characters');
    expect(SEARCH_SLICE.content['list.refine']).toBe('Add a house number to narrow it down.');
  });
});

describe('shape lock (rows 19-20; RG-11, RG-17)', () => {
  const files = ['app/(app)/parcel-tool/index.tsx', 'src/components/surfaces/SearchBinding.tsx', 'src/components/surfaces/SurfaceRenderer.tsx'];
  it('the screen and the binding modules hold no analytics or logging call and no lead-gen import', () => {
    for (const f of files) {
      const t = fs.readFileSync(path.join(MOBILE, f), 'utf8');
      expect([f, /\btrack\(|console\./.test(t), /useFilterStore|@\/lib\/onboarding|useLeadFeed|useFlightBoard/.test(t)]).toEqual([f, false, false]);
    }
  });
  it('the screen imports only react, expo-router, the binding modules, @/lib, @/hooks and @/store', () => {
    const t = fs.readFileSync(path.join(MOBILE, files[0]!), 'utf8');
    const specs = [...t.matchAll(/from '([^']+)'/g)].map((m) => m[1]!);
    expect(specs.filter((s) => !/^(react|expo-router|@\/components\/surfaces\/(SurfaceRenderer|SearchBinding)|@\/lib\/|@\/hooks\/|@\/store\/)/.test(s))).toEqual([]);
  });
});

// MF-58 · the legal line (operator ruling 2026-11-10, report panel item 16 "yes critical - we should also have a legal not on the landing and
// search page"; wording ruling 2026-11-10 item 5 "all three accepted": "Search: under the address input, before results. Never only in a modal
// or collapsible. Lawyer check before launch." (the lawyer check is owed before launch, recorded on the queue row; it does not block the build)).
// Dated 2026-11-11 (MF-62 follow-up; operator D-1 a, verbatim "3 y", on the Landing v9 R2 short disclaimer, verbatim "2. add not legal advice as
// well"): the short line supersedes wording ruling 2026-11-10 item 5 here and on the report page; the lawyer check (MF-72) now covers the short line.
// Dated 2026-12-01 (task-480 commit 5; RR-0577, operator, verbatim: "Question 2 - The mock draws - approved." (MORNING-DECISIONS.md:2982); RR-0651 item 3,
// :3327, the search page only): the search page's line is the accepted mock's shorter line. It departs from the D-1 a line ("Not legal advice. Confirm with
// a lot survey and the City." is dropped here; the 2026-11-11 words "add not legal advice as well" quoted above are superseded for the search pages only)
// and from the MF-72 lawyer check of the short line, which now owes a recheck of this line (recorded on the queue row). Prior pin: the D-1 a line.
const LEGAL_TEXT = 'This is an estimate, not 100% accurate.';

describe('MF-58 the legal line on the search page (ruling 2026-11-10 items 16 and 5)', () => {
  const column = (t: PropsNode): PropsNode => (t.children[0] as PropsNode).children[0] as PropsNode;
  const keys = (t: PropsNode): unknown[] => column(t).children.map((c) => (isNode(c) ? c.props.key : null));
  const screenKeys = (t: PropsNode): unknown[] => t.children.map((c) => (isNode(c) ? c.props.key : null));
  it('the content key search.legal holds the ruled text verbatim', () => {
    expect(SEARCH_SLICE.content['search.legal']).toBe(LEGAL_TEXT);
  });
  // Dated 2026-11-20 (task-389; operator, verbatim: "1 a 2 b 3 a 4 a 5 c 6 accept" (C3 b); timing: orchestrator recommendation item 5 ("Do the legal-line move (389) now as a small code change", MORNING-DECISIONS.md:1421), approved by the operator with "approved [the five items pasted] - remember the app is not beign used - we are in development" (:1422); v8 search.html:267-269): the legal line is the LAST
  // block of the column, after the chips, notices, address list and the tail; it replaces the 2026-11-10 placement under the input. The reports-left line stays right after the input.
  // Dated 2026-12-01 (task-480 commit 6, item 6; walk item 6, PHONE-WALK-FINDINGS-20261126.md, MD:2681 the accepted mock .legal "margin:auto 0 12px"; prior
  // title kept: "in every golden and every named case the line is the last column child, drawn once"): the line is pinned above the navigation bar, the last
  // child of the screen after the scroll, so it shows in every state, the open drop-down included (still never in a modal or collapsible, ruling 2026-11-10).
  it('in every golden and every named case the line is the last child of the screen, outside the scroll, drawn once', () => {
    for (const k of [...Object.values(goldens).map((g) => g.situation as string), ...NAMED_CASES]) {
      const t = searchProps(situations[k] as SearchSituation);
      const ks = keys(t);
      const sk = screenKeys(t);
      expect([k, nodes(t).filter((n) => n.props.key === 'legal').length, ks.includes('legal')]).toEqual([k, 1, false]);
      // task-523 C1 (dated 2026-12-07; RR-0896 (3)(b)): the reports-left pill is a screen child between the scroll and the legal line, so the line stays
      // the last child; prior pins kept as text: screen children ['scroll', 'legal'] in every case and the line in the column right after the box.
      expect([k, sk]).toEqual([k, k === 'reports_left' ? ['scroll', 'reports-left', 'legal'] : ['scroll', 'legal']]); // only reports_left carries an entitlement
      expect([k, ks.includes('reports-left')]).toEqual([k, false]);
      const legal = t.children.find((c) => isNode(c) && c.props.key === 'legal') as PropsNode;
      expect([k, legal.component, legal.props.testID, legal.children]).toEqual([k, 'Text', 'parcel-search-legal', [{ content: 'search.legal' }]]);
    }
  });
});

// MF-62 follow-up · the search placeholder (operator 2026-11-11, small pages v7.1 item 9, verbatim: "inside the search box - should be enter lot
// address"; and 14:54 "app search placeholder is lot address?"). Supersedes "Search Toronto address..." (ruling 2026-11-09 item 1). Content only:
// the MF-35 search binding reads the key; the generated slice carries it.
// Dated note 2026-11-19 (RR-0313, MORNING-DECISIONS.md:1216, operator verbatim: "c. can't we put in the search box. Enter a Toronto address"; task-356):
// the placeholder now reads "Enter a Toronto address", replacing the 2026-11-11 wording (note above, kept). The outside-Toronto notice stays (RR-0314, "yes.").
// Dated 2026-12-01 (task-480 commit 6, item 1; the phone walk of 2026-11-26, PHONE-WALK-FINDINGS-20261126.md:4 verbatim "(5) The Text in the Search box
// should read "Search Toronto Addresses""; the accepted mock screen 1, RR-0517 MD:2681 "Okay the search screen looks great"; RR-0651 item 1 the colour report-soft): RR-0313 ("Enter a Toronto address", note above, kept) is replaced by the walk's wording. Prior pin: 'Enter a Toronto address'.
describe('the search placeholder (task-480 item 1; replaces RR-0313; was small pages v7.1 item 9)', () => {
  it('the content key search.input.placeholder holds the ruled text verbatim', () => {
    expect(SEARCH_SLICE.content['search.input.placeholder']).toBe('Search Toronto Addresses');
  });
});
