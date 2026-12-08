/** @jest-environment node */
// SPEC LINK: docs/specs/03-mobile/98_mobile_testing_protocol.md (pure logic of a mobile module is a jest-node test under mobile/__tests__, lines 76-77),
//            docs/specs/03-mobile/100_mobile_parcel_cost_tool.md (line 164), docs/specs/02-web-admin/126_maxbld_surface_standard.md §0a principle 1 and §11b.2,
//            docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-05, FE-18, FE-31.
//
// PAGE.TABLE (task-390, Increment 1·B) · moved from src/tests/surfaces/page-table.logic.test.ts (task conflict (a), grounder 2026-11-20): red and green for these cases come from Mobile CI,
// not the commit hook. The phone rows-to-props-tree builder (mobile/src/components/surfaces/PageTableBinding.tsx, import-free, read by
// relative path as the other pure mobile helpers are). Cases, on a small planted screen with a plain style table:
//   B1 a section shows only under its one positive flag; an unknown flag name throws (fail closed, never a blank page);
//   B2 a section whose platforms omit mobile is not drawn; no platforms means both;
//   B3 a button with a target value is disabled, idle-labelled and has no action while the value is null; it carries the value once set;
//   B4 busy adds the busy class and the busy accessibility state; choices check only the selected answer; the bar draws before the scroll;
//   B6 an unknown button target, choices select or screen target throws by name; the choices payload key is a row field;
//   B5 a part inside a notice shows under its own flag; the redirect value joins the root only when set.
import { pageProps, type PageScreen, type PageStyles } from '@/components/surfaces/PageTableBinding';
import fs from 'node:fs';
import path from 'node:path';
import { accountProps, type AccountSituation } from '@/components/surfaces/AccountBinding';
import { wallProps, type WallSituation } from '@/components/surfaces/WallBinding';
import { semiQuestionProps } from '@/components/surfaces/SemiQuestionBinding';
import { buildSemiQuestionSituation } from '@/lib/semiQuestion';
import { ApiError, RateLimitError } from '@/lib/errors';

const S: PageStyles = {
  screen: 's', scroll: 'sc', column: 'col', bottomPadding: 7, maxWidth: 9, bar: 'bar', back: 'back', backIconSize: 3, iconColor: '#000',
  status: 'status', heading: 'head',
  notice: { error: { box: 'eb', icon: 'ei', text: 'et' }, neutral: { box: 'nb', icon: 'ni', text: 'nt' } },
  card: { idle: 'c', checked: 'cc', row: 'cr', dotIdle: 'd', dotChecked: 'dc', text: 'ct' },
  button: { default: { className: 'b', busyClassName: 'b busy', text: 'bt' }, outline: { className: 'o', busyClassName: 'o busy', text: 'ot' } },
};
const SCREEN: PageScreen = {
  prefix: 'p', contract: 'c1', binding: 'mobile/src/components/surfaces/X.tsx', platforms: ['mobile'],
  sections: [
    { kind: 'bar', id: 'header', parts: [{ role: 'back', icon: 'ChevronLeft', content: 'back.label', action: 'back' }] },
    { kind: 'status', id: 'loading', when: 'loading', content: 'state.loading' },
    { kind: 'text', id: 'question', when: 'ask', role: 'header', content: 'question.title' },
    { kind: 'text', id: 'webonly', platforms: ['web'], role: 'header', content: 'web.only' },
    { kind: 'text', id: 'both', platforms: ['web', 'mobile'], role: 'header', content: 'both.title' },
    { kind: 'choices', id: 'answer', when: 'ask', list: 'answers', select: 'selected', content: 'answer', action: 'select', arg: 'parcelId' },
    { kind: 'button', id: 'continue', when: 'ask', variant: 'default', label: 'select.label', content: 'select.go', idle: 'select.none', action: 'push', target: 'route', busy: 'busy' },
    { kind: 'notice', id: 'error', when: 'unexpected', tone: 'error', icon: 'AlertTriangle', parts: [
      { role: 'text', content: 'state.error', when: 'plain' },
      { role: 'text', content: 'state.drift', when: 'drift' },
      { role: 'button', id: 'retry', variant: 'outline', label: 'retry.label', content: 'retry.text', action: 'retry', when: 'plain' },
    ] },
  ],
};
const FLAGS = { loading: false, ask: false, unexpected: false, plain: false, drift: false, busy: false };
const VALUES = { answers: [] as string[], selected: null as string | null, route: null as string | null, navigate: null as string | null };
type N = { component: string; props: Record<string, unknown>; children: unknown[] };
const column = (t: unknown): N[] => (((t as N).children[1] as N).children[0] as N).children as N[];
const keys = (t: unknown): unknown[] => column(t).map((n) => n.props.key);

describe('B1 a section shows only under its one positive flag', () => {
  it('flags off: only the sections with no when; flag on: that section, in row order', () => {
    expect(keys(pageProps(SCREEN, FLAGS, VALUES, S))).toEqual(['both']);
    expect(keys(pageProps(SCREEN, { ...FLAGS, loading: true }, VALUES, S))).toEqual(['loading-text', 'both']);
  });
  it('RED: a when naming no flag throws', () => {
    expect(() => pageProps({ ...SCREEN, sections: [{ kind: 'status', id: 'x', when: 'nope', content: 'a.b' }] }, FLAGS, VALUES, S)).toThrow(/nope/);
  });
});

describe('B2 platforms', () => {
  it('a web-only section is not drawn on the phone; no platforms and web+mobile are drawn', () => {
    expect(keys(pageProps(SCREEN, FLAGS, VALUES, S))).not.toContain('webonly');
    expect(keys(pageProps(SCREEN, FLAGS, VALUES, S))).toContain('both');
    expect(keys(pageProps(SCREEN, { ...FLAGS, loading: true }, VALUES, S))).toContain('loading-text');
  });
});

describe('B3 and B4 buttons, busy, choices, bar', () => {
  const ask = { ...FLAGS, ask: true };
  const vals = { ...VALUES, answers: ['yes', 'no'], selected: 'no', route: '/r' };
  const cont = (t: unknown): N => column(t).find((n) => n.props.key === 'continue')!;
  it('a null target: disabled, idle label, no action', () => {
    const c = cont(pageProps(SCREEN, ask, { ...vals, route: null }, S));
    expect([c.props.disabled, c.props.onPress, c.props.accessibilityState]).toEqual([true, null, { disabled: true }]);
    expect(c.children).toEqual([{ component: 'Text', props: { key: 'continue-text', className: 'bt' }, children: [{ content: 'select.none' }] }]);
  });
  it('a set target: enabled, the value in the action; busy adds the class and the state', () => {
    const idle = cont(pageProps(SCREEN, ask, vals, S));
    expect([idle.props.disabled, idle.props.onPress, idle.props.className, idle.props.accessibilityState]).toEqual([false, { action: 'push', route: '/r' }, 'b', { disabled: false }]);
    const busy = cont(pageProps(SCREEN, { ...ask, busy: true }, vals, S));
    expect([busy.props.className, busy.props.accessibilityState]).toEqual(['b busy', { disabled: false, busy: true }]);
  });
  it('choices: one card per answer, only the selected one checked, a derived ref per index; the bar is before the scroll', () => {
    const t = pageProps(SCREEN, ask, vals, S) as N;
    const cards = column(t).filter((n) => String(n.props.key).startsWith('answer-'));
    expect(cards.map((n) => [n.props.key, (n.props.accessibilityState as { checked: boolean }).checked, n.props.onPress])).toEqual([
      ['answer-yes', false, { action: 'select', parcelId: { derived: 'answer.0' } }],
      ['answer-no', true, { action: 'select', parcelId: { derived: 'answer.1' } }],
    ]);
    expect((t.children[0] as N).props.key).toBe('header');
    expect((t.children[1] as N).props.key).toBe('scroll');
  });
});

describe('B6 names the builder is given that no value supplies', () => {
  it('RED: an unknown button target, an unknown choices select and a screen not drawn on the phone each throw by name', () => {
    const ask = { ...FLAGS, ask: true };
    expect(() => pageProps(SCREEN, ask, { answers: [], navigate: null } as never, S)).toThrow(/selected/);
    expect(() => pageProps(SCREEN, ask, { answers: [], selected: null, navigate: null } as never, S)).toThrow(/route/);
    expect(() => pageProps({ ...SCREEN, platforms: ['web'] }, FLAGS, VALUES, S)).toThrow(/mobile/);
  });
  it('a null value is the legal disabled state, not an unknown name', () => {
    expect(() => pageProps(SCREEN, { ...FLAGS, ask: true }, { ...VALUES, answers: [] }, S)).not.toThrow();
  });
  it('the choices payload key is the row field arg', () => {
    const c = column(pageProps({ ...SCREEN, sections: [{ kind: 'bar', id: 'header', parts: [] as never }, { kind: 'choices', id: 'answer', list: 'answers', select: 'selected', content: 'answer', action: 'select', arg: 'lotId' }] }, FLAGS, { ...VALUES, answers: ['yes'] }, S))[0]!;
    expect(c.props.onPress).toEqual({ action: 'select', lotId: { derived: 'answer.0' } });
  });
});

describe('B5 notice parts and the redirect value', () => {
  it('a part shows under its own flag', () => {
    const n = column(pageProps(SCREEN, { ...FLAGS, unexpected: true, drift: true }, VALUES, S)).find((x) => x.props.key === 'error')!;
    expect(n.children.map((c) => (c as N).props.key)).toEqual(['error-text']);
    const m = column(pageProps(SCREEN, { ...FLAGS, unexpected: true, plain: true }, VALUES, S)).find((x) => x.props.key === 'error')!;
    expect(m.children.map((c) => (c as N).props.key)).toEqual(['error-text', 'retry']);
  });
  it('navigate joins the root props only when set', () => {
    expect('navigate' in (pageProps(SCREEN, FLAGS, VALUES, S) as N).props).toBe(false);
    expect('navigate' in (pageProps(SCREEN, FLAGS, { ...VALUES, navigate: '' }, S) as N).props).toBe(false); // the old binding's truthy test
    expect((pageProps(SCREEN, FLAGS, { ...VALUES, navigate: '/x' }, S) as N).props.navigate).toBe('/x');
  });
});

// task-271 (PLAN-271-v2 M8, T5; RR-0525 "3 yes", MORNING-DECISIONS.md:2718): a button row's optional page field joins onPress once, in the button builder,
// so the plain button and the in-notice button both carry it.
describe('task-271 the page field of a button row (open_page)', () => {
  // this screen has no bar, so the scroll is the first child
  const column = (t: unknown): N[] => ((((t as N).children as N[]).find((c) => c.component === 'ScrollView')!.children[0]) as N).children as N[];
  const PAGE_SCREEN: PageScreen = {
    prefix: 'a', contract: 'c1', binding: 'mobile/src/components/surfaces/X.tsx', platforms: ['mobile'],
    sections: [
      { kind: 'button', id: 'terms', variant: 'outline', label: 'terms.label', content: 'terms.text', action: 'open_page', page: 'terms' },
      { kind: 'notice', id: 'n', tone: 'neutral', icon: 'Info', parts: [
        { role: 'button', id: 'privacy', variant: 'outline', label: 'privacy.label', content: 'privacy.text', action: 'open_page', page: 'privacy' },
      ] },
      { kind: 'button', id: 'out', variant: 'outline', label: 'out.label', content: 'out.text', action: 'sign_out' },
    ],
  };
  it('the plain button and the in-notice button draw onPress {action, page}; a row with no page has no page key', () => {
    const col = column(pageProps(PAGE_SCREEN, {}, {}, S));
    expect(col[0]!.props.onPress).toEqual({ action: 'open_page', page: 'terms' });
    expect(((col[1]!.children[0]) as N).props.onPress).toEqual({ action: 'open_page', page: 'privacy' });
    expect(col[2]!.props.onPress).toEqual({ action: 'sign_out' });
  });
  it('a target button with a page keeps both', () => {
    const scr: PageScreen = { ...PAGE_SCREEN, sections: [{ kind: 'button', id: 'h', variant: 'outline', label: 'h.label', content: 'h.text', action: 'open_page', page: 'help', target: 'route' }] };
    expect(column(pageProps(scr, {}, { route: 'x' }, S))[0]!.props.onPress).toEqual({ action: 'open_page', page: 'help', route: 'x' });
  });
});

// task-480 commit 2 (item 9; PLAN-v2 "New bar part role title"): a bar part with role title names a value; the builder draws one Text after Back with
// that value as a derived ref (the value itself is never written into the tree, FE-18), only when the value is a non-empty string.
describe('B7 the bar title part', () => {
  const TITLED: PageScreen = {
    prefix: 't', contract: 'c1', binding: 'mobile/src/components/surfaces/X.tsx', platforms: ['mobile'],
    sections: [{ kind: 'bar', id: 'header', parts: [{ role: 'back', icon: 'ChevronLeft', content: 'back.label', action: 'back' }, { role: 'title', value: 'address' }] }],
  };
  const ST: PageStyles = { ...S, barTitle: 'bt' };
  it('a set value: Back, then the title Text with the derived ref, the bar class and a heading role', () => {
    const bar = pageProps(TITLED, {}, { address: '5 Elm St' }, ST).children[0] as N;
    const [back, title] = bar.children as N[];
    expect(back!.props.testID).toBe('t-back');
    expect(title!.component).toBe('Text');
    expect(title!.props).toMatchObject({ key: 'title', testID: 't-title', className: 'bt', numberOfLines: 1, role: 'heading' });
    expect(title!.children).toEqual([{ derived: 'address' }]);
  });
  it('a null or empty value: no title node, Back alone', () => {
    for (const v of [null, '']) {
      const bar = pageProps(TITLED, {}, { address: v }, ST).children[0] as N;
      expect((bar.children as N[]).map((n) => n.props.testID)).toEqual(['t-back']);
    }
  });
  it('RED: a title value no value supplies throws by name; a style table with no barTitle throws', () => {
    expect(() => pageProps(TITLED, {}, {}, ST)).toThrow('page table: the value address is not supplied');
    expect(() => pageProps(TITLED, {}, { address: 'x' }, S)).toThrow('page table: a bar title needs the barTitle class');
  });
  it('RED: a style table with no barTitle throws even while the value is null or empty (round 1 p3#1)', () => {
    for (const v of [null, '']) expect(() => pageProps(TITLED, {}, { address: v }, S)).toThrow('page table: a bar title needs the barTitle class');
  });
});

// task-512 C1 (PLAN-512-v4 C1; RR-0785 items 1-2, MORNING-DECISIONS.md:4117): three optional style fields. headings (a class per text row id, the rest fall
// back to heading), accentTail (the class of the two-tone tail, passed to that row's Text as the data prop accentTail; SurfaceRenderer.tsx draws it) and
// centre (the scroll content grows and centres). Absent, every tree is the tree built before the fields existed, byte for byte.

describe('B8 task-512: headings, accentTail and centre', () => {
  const rjf = (p: string): Record<string, unknown> => JSON.parse(fs.readFileSync(path.join(__dirname, p), 'utf8'));
  type Fx = { goldens: Record<string, { situation: string }>; inputs: Record<string, unknown> };
  const same = (fx: string, gold: string, build: (s: never) => unknown): void => {
    const f = rjf(fx) as Fx;
    const g = (rjf(gold).goldens ?? {}) as Record<string, { situation: string; props: unknown }>;
    expect(Object.keys(g).length).toBeGreaterThan(0);
    for (const [name, golden] of Object.entries(g)) {
      expect([name, JSON.stringify(build(f.inputs[golden.situation] as never))]).toEqual([name, JSON.stringify(golden.props)]);
    }
  };
  it('(a) absent fields: the account, wall and semi-question trees equal their committed goldens byte for byte (key order included)', () => {
    same('fixtures/account.situations.json', 'fixtures/surfaces/mobile_parcel_account.goldens.json', (s) => accountProps(s as AccountSituation));
    same('fixtures/wall.situations.json', 'fixtures/surfaces/mobile_parcel_wall.goldens.json', (s) => wallProps(s as WallSituation));
    // The semi inputs are built as semiQuestionScreens.golden.test.ts and scripts/surfaces/semi-question-golden-capture.ts build them.
    type SemiIn = { parcelId: string; data?: never; error?: string; isFetching?: boolean; selected?: never; submitting?: boolean };
    const errorOf = (kind: string | undefined): unknown =>
      kind === 'rate_limited' ? new RateLimitError(30) : kind === 'entitlement' ? new ApiError(403, 'forbidden') : kind === 'unexpected' || kind === 'schema_drift' ? new Error('boom') : null;
    same('fixtures/semiQuestion.situations.json', 'fixtures/surfaces/mobile_parcel_semi_question.goldens.json', (i: SemiIn) => semiQuestionProps(buildSemiQuestionSituation({
      parcelId: i.parcelId, data: i.data, error: errorOf(i.error), isFetching: i.isFetching ?? false, schemaDrift: i.error === 'schema_drift', selected: i.selected ?? null, submitting: i.submitting ?? false,
    })));
  });
  it('(a) absent fields: the planted screen carries no accentTail prop and the plain scroll style', () => {
    const t = pageProps(SCREEN, { ...FLAGS, ask: true }, { ...VALUES, answers: [] }, S);
    expect(JSON.stringify(t)).not.toContain('accentTail');
    expect(((t as N).children[1] as N).props.contentContainerStyle).toEqual({ paddingBottom: 7, alignItems: 'center' });
  });
  it('(b) a text row takes headings[id] and falls back to heading; key, testID and role are unchanged', () => {
    const plain = column(pageProps(SCREEN, { ...FLAGS, ask: true }, VALUES, S));
    const named = column(pageProps(SCREEN, { ...FLAGS, ask: true }, VALUES, { ...S, headings: { question: 'hq' } }));
    const pick = (ns: N[], k: string) => ns.find((n) => n.props.key === k)!;
    expect(pick(named, 'question').props.className).toBe('hq');
    expect(pick(named, 'both').props.className).toBe('head');
    for (const k of ['question', 'both']) {
      const [a, b] = [pick(plain, k), pick(named, k)];
      expect([b.props.key, b.props.testID, b.props.role]).toEqual([a.props.key, a.props.testID, a.props.role]);
      expect(b.children).toEqual(a.children);
    }
  });
  it('(c) accentTail[id] adds the prop accentTail only to that row\'s Text', () => {
    const col = column(pageProps(SCREEN, { ...FLAGS, ask: true }, VALUES, { ...S, accentTail: { both: 'acc' } }));
    expect(col.find((n) => n.props.key === 'both')!.props.accentTail).toBe('acc');
    expect(Object.hasOwn(col.find((n) => n.props.key === 'question')!.props, 'accentTail')).toBe(false);
  });
  // task-523 C2 (dated 2026-12-07; RR-0896 item 2 "Should Exactly match"): safeTop false gives an explicit empty edges record (react-native-safe-area-context
  // 5.11.1 reads a missing edges prop as all four edges additive, SafeAreaView.tsx:26-28, and an empty record as all four off, :38-43); never an omitted prop.
  it('(e) task-523: safeTop false gives edges {}; absent or true keeps the top edge', () => {
    expect((pageProps(SCREEN, FLAGS, VALUES, S) as N).props.edges).toEqual({ top: 'additive' });
    expect((pageProps(SCREEN, FLAGS, VALUES, { ...S, safeTop: true }) as N).props.edges).toEqual({ top: 'additive' });
    const off = pageProps(SCREEN, FLAGS, VALUES, { ...S, safeTop: false }) as N;
    expect(Object.hasOwn(off.props, 'edges')).toBe(true);
    expect(off.props.edges).toEqual({});
  });
  it('(d) centre adds flexGrow 1 and justifyContent center to the scroll content, only when set', () => {
    const t = pageProps(SCREEN, FLAGS, VALUES, { ...S, centre: true });
    expect(((t as N).children[1] as N).props.contentContainerStyle).toEqual({ paddingBottom: 7, alignItems: 'center', flexGrow: 1, justifyContent: 'center' });
  });
});

// task-523 (the Account commit, C3; RR-0914, RR-0918; account.html:180-186 .rows, :82 .sec-h, :129-130 .btn.g/.btn.d, :89-90 .top h1): the rows kind,
// the text and danger looks of a button row, and a bar title from a content key.
describe('B9 task-523: rows, looks and a content bar title', () => {
  const RS = {
    section: 'rs', heading: 'rh', list: 'rl', row: 'rr min-h-[52px]', label: 'rla', value: 'rva', link: 'rk min-h-[44px]', linkText: 'rkt', chevronSize: 18, chevronColor: '#111', note: 'rn',
  };
  const ROWS: PageScreen = {
    prefix: 'p', contract: 'c1', binding: 'mobile/src/components/surfaces/X.tsx', platforms: ['mobile'],
    sections: [
      { kind: 'bar', id: 'top', parts: [{ role: 'title', content: 'page.title' }] },
      { kind: 'rows', id: 'plan', heading: 'plan.h', note: 'plan.note', items: [
        { id: 'used', label: 'used.l', value: { content: 'used.v', vars: { used: 'u', limit: 'l' } } },
        { id: 'count', label: 'count.l', when: 'counted', value: { contract: 'c2.count' } },
        { id: 'email', label: 'email.l', value: { derived: 'email' } },
      ] },
      { kind: 'rows', id: 'links', items: [{ id: 'help', label: 'help.l', action: 'open_page', page: 'help' }] },
      { kind: 'button', id: 'out', variant: 'outline', appearance: 'text', label: 'out.l', content: 'out.c', action: 'sign_out' },
      { kind: 'button', id: 'del', variant: 'outline', appearance: 'danger', label: 'del.l', content: 'del.c', action: 'push', target: 'route' },
    ],
  };
  const ST: PageStyles = { ...S, barTitle: 'bt', rows: RS, appearances: { text: { className: 'lt min-h-[44px]', text: 'ltt' }, danger: { className: 'ld min-h-[44px]', text: 'ldt' } } };
  const t = () => pageProps(ROWS, { counted: true }, { route: '/x' }, ST);
  it('a content bar title: a heading Text with the content ref, numberOfLines 1', () => {
    const bar = (t() as N).children[0] as N;
    expect(bar.children).toEqual([{ component: 'Text', props: { key: 'title', testID: 'p-title', className: 'bt', numberOfLines: 1, role: 'heading' }, children: [{ content: 'page.title' }] }]);
  });
  it('a rows section: heading, the list of label-left value-right rows read as one item, then the note', () => {
    const plan = column(t())[0]!;
    expect([plan.component, plan.props.testID, plan.props.className, (plan.children as N[]).map((c) => c.props.key)]).toEqual(['View', 'p-plan', 'rs', ['plan-heading', 'plan-list', 'plan-note']]);
    const list = (plan.children as N[])[1]!;
    expect([list.props.className, (list.children as N[]).map((r) => r.props.testID)]).toEqual(['rl', ['p-row-used', 'p-row-count', 'p-row-email']]);
    const used = (list.children as N[])[0]!;
    expect(used).toEqual({ component: 'View', props: { key: 'used', testID: 'p-row-used', className: 'rr min-h-[52px]', accessible: true }, children: [
      { component: 'Text', props: { key: 'used-label', className: 'rla' }, children: [{ content: 'used.l' }] },
      { component: 'Text', props: { key: 'used-value', className: 'rva' }, children: [{ text: { content: 'used.v' }, vars: { used: { contract: 'c1.u' }, limit: { contract: 'c1.l' } } }] },
    ] });
    expect(((list.children as N[])[1]!.children[1] as N).children).toEqual([{ contract: 'c2.count' }]);
    expect(((list.children as N[])[2]!.children[1] as N).children).toEqual([{ derived: 'email' }]);
  });
  it('an item under a false flag is left out; a section with no shown item draws no list', () => {
    const off = pageProps(ROWS, { counted: false }, { route: '/x' }, ST);
    expect(((column(off)[0]!.children as N[])[1]!.children as N[]).map((r) => r.props.key)).toEqual(['used', 'email']);
    const empty: PageScreen = { ...ROWS, sections: [{ kind: 'rows', id: 'e', heading: 'h', items: [{ id: 'c', label: 'l', when: 'counted', value: { contract: 'c2.count' } }] }] };
    const bare = (((pageProps(empty, { counted: false }, {}, ST) as N).children[0] as N).children[0] as N).children as N[]; // no bar: the scroll is the first child
    expect((bare[0]!.children as N[]).map((c) => c.props.key)).toEqual(['e-heading']);
  });
  it('a link row: a Button with the label, ChevronRight and onPress {action, page}', () => {
    const help = ((column(t())[1]!.children as N[])[0]!.children as N[])[0]!;
    expect(help).toEqual({ component: 'Button', props: { key: 'help', testID: 'p-help', variant: 'ghost', className: 'rk min-h-[44px]', accessibilityRole: 'button', accessibilityLabel: { content: 'help.l' }, onPress: { action: 'open_page', page: 'help' } }, children: [
      { component: 'Text', props: { key: 'help-text', className: 'rkt' }, children: [{ content: 'help.l' }] },
      { component: 'Icon', props: { key: 'help-icon', icon: 'ChevronRight', size: 18, color: '#111' }, children: [] },
    ] });
  });
  it('the text look draws the link variant, the danger look the ghost variant, each with its own classes', () => {
    const [, , out, del] = column(t());
    expect([out!.props.variant, out!.props.className, (out!.children[0] as N).props.className]).toEqual(['link', 'lt min-h-[44px]', 'ltt']);
    expect([del!.props.variant, del!.props.className, (del!.children[0] as N).props.className, del!.props.onPress]).toEqual(['ghost', 'ld min-h-[44px]', 'ldt', { action: 'push', route: '/x' }]);
  });
  // task-523 round-1 fix (out-code-review-p1#6, dated 2026-12-08): the title names the real key, appearances (FE-61 refuses a look key). Prior title:
  // 'RED: a rows section with no styles.rows throws; a look with no styles.looks throws'.
  it('RED: a rows section with no styles.rows throws; an appearance with no styles.appearances throws', () => {
    expect(() => pageProps(ROWS, { counted: true }, { route: '/x' }, { ...ST, rows: undefined })).toThrow(/rows/);
    expect(() => pageProps({ ...ROWS, sections: ROWS.sections.slice(3) }, {}, { route: '/x' }, { ...ST, appearances: undefined })).toThrow(/appearance/);
  });
});
