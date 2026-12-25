// SPEC LINK: docs/specs/03-mobile/98_mobile_testing_protocol.md section 4 dated note 2026-12-22 (MF-147, task-559: the browser measurement route and the
//            comparison tool); docs/specs/03-mobile/90_mobile_engineering_protocol.md section 5 (no window or document read in the app);
//            docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-15 (every lock is red on a planted defect), FE-36 (navigation is a route);
//            plan PLAN-559-v2 sections 5 (the route block) and 10 (tests first).
//
// MF-147 · task-559 · McAdopt card 1 (ADOPT.COMPARE). The route block reads the dev-only harness route as text with comments stripped and holds five
// locks, each red on a planted file: (1) the host require and every use of the globalThis input sit only inside the positive if (__DEV__) block, and the
// path after it returns the Redirect; (2) no top-level import or require of ReportPageHost or of src/tests/fixtures; (3) no Image import from
// react-native; (4) no navigation call and no window. or document. token; (5) no hook is called.
// C3 (plan 7a, section 10): the tool blocks test the pure parts of scripts/analysis/report-compare.mjs with no browser: the sha refusal and the post-run
// re-hash refusal; the switch map refusing an unknown value; argument refusals with nothing spawned and nothing written; the three pair tiers with
// ambiguous text left unpaired; judge at 2 and 2.5 px, 4% and 4.5%, cut at 1.5 px, overlap, hit at 47.5 and 48; drawnSha; writeRun one suffix per run,
// never over a file; no planted mock text in any table. Pairs and boxes are built by the two typed builders below (no factories entry).
// MF-148 · task-560 C1 (plan PLAN-560-v2 section 3.7): --ruled records a failed group ruled to a card with its row count; a matched row leaves open,
// a key narrows the match, a count drift or an entry matching no row is refused with nothing written, a bad file refuses before any spawn, and with
// no entries the table is byte-identical to the MF-147 form.
// task-565 (MF-153 C6; PLAN-565-v3 section 8): T-H1 to T-H5, the shell rows: width 768 (768 by 1024 before the height l), state long on page_v21 with the
// mock's address on both sides, set shell, the loader query and the groups ruled open to their closing cards (grounder ruling G-C6-ruled-open), the shell
// pairs on viewport boxes and the cut rows accepted at text 200 (mcadopt-standard rule 2). Dated re-pins 2026-12-23 below name their prior values.
import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {
  DEFAULT_LAYOUT, OPTION_IDS, appPageOf, homeRel, lotsSet, STOREYS_MAP, testPagesOf, triplesSet, TOLERANCES, drawnSha, fullSet, judge, layoutProblems, mockQuery, notPairedReason, pair, ruledProblems, run, sha256, shaRefusal, subset,
  STATE_PAGE, tableFor, tableName, viewportOf, writeRun,
  CAMERA_LINE, ELEMENT_MAP, HIT_RULED_OPEN, hostContainerOf, cutWithMockOf, failedMeasuresOf, LOADER_LT, RULED_DIFF, RULED_OPEN, ruledDiffOf, ruledOpenOf, SHELL_GROUPS, SHELL_MOCK, layoutsOf, parseArgs, shellPairs, shellSet,
  ELEMENT_MAP_VERSION, SHELL_PROBES,
} from '../../../scripts/analysis/report-compare.mjs';

const ROOT = process.cwd();
const ROUTE = 'mobile/app/(auth)/report-compare.tsx';

/** Comments out, newlines kept (string contents are left as they are: the route holds no comment marker inside a string). */
const stripComments = (t: string): string => t.replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, ' ')).replace(/(^|[^:])\/\/[^\n]*/g, '$1');

/** The text of the brace block that opens at the first { at or after `from`, and its end index (exclusive); null when no block closes. */
const blockAt = (t: string, from: number): { body: string; end: number } | null => {
  const open = t.indexOf('{', from);
  if (open < 0) return null;
  let depth = 0;
  for (let i = open; i < t.length; i += 1) {
    if (t[i] === '{') depth += 1;
    else if (t[i] === '}') { depth -= 1; if (depth === 0) return { body: t.slice(open + 1, i), end: i + 1 }; }
  }
  return null;
};

/** Every problem of the route text, one named line each; [] when the five locks hold. */
export const routeProblems = (raw: string): string[] => {
  const t = stripComments(raw);
  const out: string[] = [];
  const g = t.search(/declare\s+global\s*\{/);
  const globalBlock = g < 0 ? null : blockAt(t, g);
  const rest = globalBlock === null ? t : t.slice(0, g) + t.slice(globalBlock.end);
  const d = rest.search(/if\s*\(\s*__DEV__\s*\)\s*\{/);
  const dev = d < 0 ? null : blockAt(rest, d);
  if (dev === null) out.push('route: no positive if (__DEV__) block');
  const inside = dev === null ? '' : dev.body;
  const outside = dev === null ? rest : rest.slice(0, d) + rest.slice(dev.end);
  if (!/require\(\s*['"]@\/components\/surfaces\/ReportPageHost['"]\s*\)/.test(inside)) out.push('route: the host require is not inside the __DEV__ block');
  if (/__REPORT_COMPARE__/.test(outside)) out.push('route: the globalThis input is used outside the __DEV__ block');
  if (/require\(\s*['"][^'"]*ReportPageHost['"]\s*\)/.test(outside)) out.push('route: the host is required outside the __DEV__ block');
  const after = dev === null ? '' : rest.slice(dev.end);
  if (!/return\s*\(?\s*<Redirect\s+href=["']\/\(auth\)\/sign-in["']/.test(after)) out.push('route: the path after the __DEV__ block does not return the Redirect to sign-in');
  if (/^\s*import[^;]*(ReportPageHost|src\/tests\/fixtures)/m.test(t)) out.push('route: a top-level import of the host or of the test fixtures');
  if (/src\/tests\/fixtures/.test(t)) out.push('route: a reference to src/tests/fixtures');
  if (/import\s*\{[^}]*\bImage\b[^}]*\}\s*from\s*['"]react-native['"]/.test(t)) out.push('route: Image is imported from react-native');
  if (/\b(useRouter|router\.|navigation\.|navigate\(|\.push\(|\.replace\(|<Link\b)/.test(t)) out.push('route: a navigation call');
  if (/\b(window|document)\./.test(t)) out.push('route: a window. or document. token');
  if (/\buse[A-Z]\w*\s*\(|React\.use\w*\s*\(/.test(t)) out.push('route: a hook is called');
  return out;
};

describe('the harness route (MF-147 C2; plan section 5): five locks on mobile/app/(auth)/report-compare.tsx', () => {
  const real = (): string => fs.readFileSync(path.join(ROOT, ROUTE), 'utf8');
  it('the route file exists and every lock holds', () => {
    expect(fs.existsSync(path.join(ROOT, ROUTE))).toBe(true);
    expect(routeProblems(real())).toEqual([]);
  });
  // task-565 (MF-153 C4, T-H6; plan 2 "the host owns the Units fallback when onUnits is absent, and the harness route stays stateless (lock 5 forbids hooks)"):
  // the route spreads the captured input (so a units value reaches the host) and passes no onUnits, so the host keeps its own choice; the locks still hold.
  it('T-H6 the route passes the input through with no onUnits (the host fallback draws the units); every lock holds', () => {
    const t = stripComments(real());
    expect([/\{\.\.\.f\}/.test(t), /onUnits/.test(t)]).toEqual([true, false]);
    expect(routeProblems(real())).toEqual([]);
    expect(routeProblems(real().replace('{...f}', '{...f} onUnits={useUnits()}'))).toContain('route: a hook is called');
  });
  it('lock 1: red when the input is read outside the __DEV__ block, the guard is not __DEV__, or the else path loses the Redirect', () => {
    const leak = real().replace('export default function', 'const early = globalThis.__REPORT_COMPARE__;\nexport default function');
    expect(routeProblems(leak)).toContain('route: the globalThis input is used outside the __DEV__ block');
    const noRedirect = real().replace(/return <Redirect href="\/\(auth\)\/sign-in" \/>;/, 'return null as unknown as React.ReactElement;');
    expect(routeProblems(noRedirect)).toContain('route: the path after the __DEV__ block does not return the Redirect to sign-in');
    expect(routeProblems(real().replace('if (__DEV__) {', 'if (true) {'))).toContain('route: no positive if (__DEV__) block');
  });
  it('lock 2: red on a top-level import of the host or of the fixtures', () => {
    expect(routeProblems(`import { ReportPageHost } from '@/components/surfaces/ReportPageHost';\n${real()}`)).toContain('route: a top-level import of the host or of the test fixtures');
    expect(routeProblems(`import page from '../../../src/tests/fixtures/report-page/props/page_v21.mobile.json';\n${real()}`)).toContain('route: a reference to src/tests/fixtures');
  });
  it('lock 3: red on an Image import from react-native', () => {
    expect(routeProblems(`import { View, Image } from 'react-native';\n${real()}`)).toContain('route: Image is imported from react-native');
  });
  it('lock 4: red on a navigation call or a window or document token', () => {
    expect(routeProblems(real().replace('const NOOP = (): void => undefined;', 'const NOOP = (): void => { router.replace("/"); };'))).toContain('route: a navigation call');
    expect(routeProblems(real().replace('const NOOP = (): void => undefined;', 'const NOOP = (): void => { window.scrollTo(0, 0); };'))).toContain('route: a window. or document. token');
  });
  it('lock 5: red when a hook is called', () => {
    expect(routeProblems(real().replace('const NOOP = (): void => undefined;', 'const NOOP = (): void => undefined;\nconst useX = (): number => React.useMemo(() => 1, []);'))).toContain('route: a hook is called');
  });
  it('comments are stripped before the locks are read (a header comment naming window. is not a problem)', () => {
    expect(routeProblems(`// window.location and router.push are named in this comment only\n${real()}`)).toEqual([]);
  });
});

// ---- C3: the tool (plan 7a) ----
type Box = { x: number; y: number; w: number; h: number };
/** Builder 1: a box. */
const box = (x: number, y: number, w: number, h: number): Box => ({ x, y, w, h });
/** Builder 2: a pair row with the mock box at the origin and the app box moved by dx and widened by dw (text widths given when a text pair). */
const pairRow = (dx: number, dw = 0, text?: [number, number]): Record<string, unknown> => ({
  kind: 'pair', tier: text ? 'text' : 'map', key: 'k', group: 'title', testID: 'report-o1-title-row',
  mock: box(0, 0, 100, 20), app: box(dx, 0, 100 + dw, 20), ...(text ? { mockTextWidth: text[0], appTextWidth: text[1] } : {}),
});
const MOCK_BYTES = Buffer.from('<html>planted mock words: Detached House Pitched Roof</html>');
const PINNED = sha256(MOCK_BYTES);
const tmp = (): string => fs.mkdtempSync(path.join(os.tmpdir(), 'report-compare-test-'));

describe('the tool: sha, switch map and layouts (MF-147 C3)', () => {
  it('the sha check passes the pinned bytes and refuses any other bytes or a malformed sha', () => {
    expect(shaRefusal(MOCK_BYTES, PINNED, 'the mock')).toBeNull();
    expect(shaRefusal(Buffer.from('changed'), PINNED, 'the mock')).toMatch(/does not match the pinned/);
    expect(shaRefusal(MOCK_BYTES, 'abc', 'the mock')).toMatch(/64 lower-case hex/);
  });
  it('the switch map refuses an unknown value, an unknown switch and a missing switch', () => {
    expect(layoutProblems({ ...DEFAULT_LAYOUT })).toEqual([]);
    expect(layoutProblems({ ...DEFAULT_LAYOUT, text: '150' })).toEqual(['switch text: value 150 is not in the map (100, 130, 160, 200)']);
    expect(layoutProblems({ ...DEFAULT_LAYOUT, zoom: '1' })).toEqual(['unknown switch zoom']);
    const { lane: _lane, ...noLane } = DEFAULT_LAYOUT;
    expect(layoutProblems(noLane)).toEqual(['switch lane missing']);
  });
  it('the viewport follows the mock host (l is 430 by 932; s is 780 at 360) and the query carries only non-default switches', () => {
    expect(viewportOf({ ...DEFAULT_LAYOUT })).toEqual({ width: 390, height: 844 });
    expect(viewportOf({ ...DEFAULT_LAYOUT, width: '360' })).toEqual({ width: 360, height: 780 });
    expect(viewportOf({ ...DEFAULT_LAYOUT, width: '360', height: 'l' })).toEqual({ width: 430, height: 932 });
    expect(viewportOf({ ...DEFAULT_LAYOUT, height: 'm' })).toEqual({ width: 390, height: 667 });
    // re-pin 2026-12-23 (task-565 C6, T-H1): width 768 is 768 by 1024 at every height, l included (prior: the width switch held 390 and 360 only)
    expect(viewportOf({ ...DEFAULT_LAYOUT, width: '768', height: 'l' })).toEqual({ width: 768, height: 1024 });
    expect(mockQuery({ ...DEFAULT_LAYOUT }, 'o1')).toBe('?report&hint=0&ld=0&at=option-1');
    expect(mockQuery({ ...DEFAULT_LAYOUT, text: '130', state: 'part' }, 'o7')).toBe('?report&hint=0&ld=0&at=option-r1&hd=1&tsz=130&stt=part');
  });
  it('the subset is text 100 and 130 over three viewports, normal plus the card states; every full-set layout is valid', () => {
    expect(subset([]).length).toBe(6);
    expect(subset(['part', 'rm']).length).toBe(18);
    for (const l of fullSet()) expect(layoutProblems(l)).toEqual([]);
    // re-pin 2026-12-23 (task-565 C6): the width 768 adds pairs (39 layouts now); the bounds 36 to 60 stand and 768 is in the cover (prior: 390 and 360 only)
    expect(fullSet().some((l) => l.width === '768')).toBe(true);
    expect(fullSet().length).toBeGreaterThanOrEqual(36);
    expect(fullSet().length).toBeLessThanOrEqual(60);
  });
  // T24 (task-574, MF-161, plan A15) re-pin: lot c now pairs; all twelve triples pair; state long and the stubs stay unpaired (prior: lot c not paired)
  it('layouts with no app test page, and the three stub options, are named not paired', () => {
    expect(notPairedReason({ ...DEFAULT_LAYOUT }, 'o1')).toBeNull();
    expect(notPairedReason({ ...DEFAULT_LAYOUT, lot: 'c' }, 'o1')).toBeNull();
    for (const l of triplesSet()) for (const o of ['o1', 'o7']) expect(notPairedReason(l, o)).toBeNull();
    expect(appPageOf({ ...DEFAULT_LAYOUT, storeys: '1', lot: 'c', lane: '1' }, 'o1')).toEqual({ page: 'page_v21', override: { corner: true, lane: true, storeys: 2 } });
    expect(appPageOf({ ...DEFAULT_LAYOUT, storeys: '3', state: 'slow' }, 'o2')).toEqual({ page: 'checking', override: { corner: false, lane: false, storeys: 3 } });
    expect(appPageOf({ ...DEFAULT_LAYOUT, storeys: '1' }, 'o9')).toEqual({ page: 'page_renovation', override: { corner: false, lane: false, storeys: 1 } });
    expect(STOREYS_MAP).toEqual({ 1: 2, 2: 2, 3: 3 });
    // re-pin 2026-12-23 (task-565 C6, T-H2): long pairs on page_v21 (prior: 'not paired: no app test page')
    expect(notPairedReason({ ...DEFAULT_LAYOUT, state: 'long' }, 'o2')).toBeNull();
    for (const o of ['o5', 'o6', 'o8']) expect(notPairedReason({ ...DEFAULT_LAYOUT }, o)).toMatch(/^not paired: stub/);
    expect(OPTION_IDS.length).toBe(13);
  });
});

describe('the tool: pair tiers and judge (MF-147 C3)', () => {
  const mock = { container: box(0, 100, 390, 600), els: [
    { key: 'option.o1.title', el: 'title', text: 'Detached House', box: box(16, 120, 200, 24), drawn: true },
    { key: 'tile.size.label', el: 'bylaw_specs', text: 'Max build size', box: box(16, 200, 150, 18), drawn: true },
    { key: null, el: 'other', text: 'Twice', box: box(16, 300, 50, 18), drawn: true },
    { key: null, el: 'other', text: 'Once', box: box(16, 330, 50, 18), drawn: true },
    { key: 'x.hidden', el: 'cost', text: 'Hidden', box: box(0, 0, 0, 0), drawn: false },
  ] };
  const app = { container: box(16, 500, 358, 700), els: [
    { testID: 'report-o1-title-row', text: '', box: box(16, 510, 330, 30) },
    { testID: 'report-o1-title-row', text: 'Detached House', box: box(32, 518, 200, 24) },
    { testID: 'report-o1-size-tile', text: 'Max build size', box: box(32, 600, 150, 18) },
    { testID: 'report-o1-cost-tile', text: '', box: box(200, 600, 150, 80) },
    { testID: 'report-o1', text: 'Twice', box: box(20, 700, 50, 18) },
    { testID: 'report-o1', text: 'Twice', box: box(20, 730, 50, 18) },
    { testID: 'report-o1', text: 'Once', box: box(20, 760, 50, 18) },
  ] };
  it('tier 1 pairs a mapped group by the element map; tier 2 pairs one-to-one text; a text twice on the app side stays unpaired with its reason', () => {
    const r = pair(mock, app, 'o1');
    expect(r.pairs.filter((p) => p.tier === 'map').map((p) => p.key).sort()).toEqual(['bylaw_specs', 'title']);
    expect(r.pairs.filter((p) => p.tier === 'text').map((p) => p.key).sort()).toEqual(['option.o1.title', 'other#bypass', 'tile.size.label']);
    expect(r.unpaired).toEqual([{ tier: 'text', key: 'other#bypass', group: 'other', reason: 'ambiguous: the text twice on the app side' }]);
    expect(r.counts).toEqual({ byMap: 2, byText: 3, unpaired: 1 });
  });
  it('a mapped group whose app testID is absent is unpaired with the testIDs named; an undrawn mock element is not a row', () => {
    const r = pair(mock, { ...app, els: app.els.filter((e) => e.testID !== 'report-o1-title-row') }, 'o1');
    expect(r.unpaired).toContainEqual({ tier: 'map', key: 'title', group: 'title', reason: 'app testID absent (report-o1-title-row)' });
    expect(JSON.stringify(r)).not.toContain('x.hidden');
  });
  it('the pair output holds keys, testIDs and boxes, never the text', () => {
    const s = JSON.stringify(pair(mock, app, 'o1'));
    for (const t of ['Detached House', 'Max build size', 'Twice', 'Once']) expect(s).not.toContain(t);
  });
  it('judge: edges pass at 2 px and fail at 2.5; text width passes at 4% and fails at 4.5%', () => {
    expect(judge(pairRow(2))).toEqual([]);
    expect(judge(pairRow(2.5))).toEqual(['edge']);
    expect(judge(pairRow(0, 0, [100, 104]))).toEqual([]);
    expect(judge(pairRow(0, 0, [100, 104.5]))).toEqual(['text width']);
  });
  it('judge: a cut counts above 1.5 px; any overlap fails; a hit area passes at 48 and fails at 47.5', () => {
    expect(judge({ kind: 'cut', px: 1.5 })).toEqual([]);
    expect(judge({ kind: 'cut', px: 1.6 })).toEqual(['cut']);
    expect(judge({ kind: 'overlap', px: 3 })).toEqual(['overlap']);
    expect(judge({ kind: 'overlap', px: 0 })).toEqual([]);
    expect(judge({ kind: 'hit', w: 48, h: 60 })).toEqual([]);
    expect(judge({ kind: 'hit', w: 47.5, h: 60 })).toEqual(['hit']);
    expect(judge({ kind: 'snapshot' })).toEqual(['unknown row kind snapshot']);
    expect(TOLERANCES).toEqual({ edgePx: 2, textWidthShare: 0.04, cutPx: 1.5, hitMinPx: 48 });
  });
});

describe('the tool: drawnSha, tables and writeRun (MF-147 C3)', () => {
  const page = JSON.stringify({ sections: [{ id: 'o1' }], layout: { w: 1 } });
  it('drawnSha is unchanged by an excluded-key edit and changed by any other edit', () => {
    const base = drawnSha(page);
    expect(drawnSha(JSON.stringify({ ...JSON.parse(page), accepted: ['o1'], ready: [], standard: { a: 1 } }))).toBe(base);
    expect(drawnSha(JSON.stringify({ ...JSON.parse(page), layout: { w: 2 } }))).not.toBe(base);
    expect(drawnSha(JSON.stringify({ ...JSON.parse(page), accepted: ['o1'] }), [])).not.toBe(base);
  });
  const header = { mockPath: '/scratch/mock.html', mockSha: PINNED, drawnSha: drawnSha(page), card: 'task-559', startedAt: 1, ruled: [] };
  const results = [
    { layout: { ...DEFAULT_LAYOUT }, pairs: [pairRow(1), pairRow(3)], unpaired: [{ tier: 'text', key: 'k2', group: 'other', reason: 'no app text inside the paired container' }], cut: [{ kind: 'cut', testID: 'report-o1-title-row', px: 4 }], overlap: [], hit: [{ kind: 'hit', testID: 'report-o1-size-open', w: 40, h: 40 }] },
    { layout: { ...DEFAULT_LAYOUT, lot: 'c' }, notPaired: 'not paired: no app test page' },
  ];
  it('a table counts the tiers, the failed rows by group, tier and measure, and reads open as failed minus ruled', () => {
    const t = tableFor('o1', 'baseline', results, header);
    expect(t.header.counts.byMap).toBe(2);
    expect(t.header.counts.unpaired).toBe(1);
    expect(t.header.counts.failed).toBe(3);
    expect(t.header.failedBy.measure).toEqual({ edge: 1, cut: 1, hit: 1 });
    expect(t.header.open).toBe(3);
    expect(t.header.verdict).toBe('open 3');
    expect(t.header.notPaired).toEqual(['100/2/c/0/0/390/s: not paired: no app test page']);
    expect(t.header.textMeasured).toEqual(['100']);
    expect(tableName('o1', 'baseline', 'task-559', PINNED)).toBe(`compare-o1-baseline-task-559-${PINNED.slice(0, 8)}`);
  });
  it('no planted mock text reaches a table', () => {
    const s = JSON.stringify(tableFor('o1', 'baseline', results, header));
    expect(s).not.toContain('planted mock words');
    expect(s).not.toContain('Detached House');
  });
  it('writeRun writes every table of a run with one suffix (none, then -r2, -r3) and never over a file', () => {
    const d = tmp();
    try {
      const tables = [{ name: 'compare-o1-baseline-task-559-aaaaaaaa', table: { a: 1 } }, { name: 'compare-o2-baseline-task-559-aaaaaaaa', table: { a: 2 } }];
      expect(writeRun(d, tables).map((p) => path.basename(p))).toEqual(['compare-o1-baseline-task-559-aaaaaaaa.json', 'compare-o2-baseline-task-559-aaaaaaaa.json']);
      expect(writeRun(d, tables).map((p) => path.basename(p))).toEqual(['compare-o1-baseline-task-559-aaaaaaaa-r2.json', 'compare-o2-baseline-task-559-aaaaaaaa-r2.json']);
      fs.writeFileSync(path.join(d, 'compare-o2-baseline-task-559-aaaaaaaa-r3.json'), 'kept');
      expect(writeRun(d, tables).map((p) => path.basename(p))).toEqual(['compare-o1-baseline-task-559-aaaaaaaa-r4.json', 'compare-o2-baseline-task-559-aaaaaaaa-r4.json']);
      expect(fs.readFileSync(path.join(d, 'compare-o2-baseline-task-559-aaaaaaaa-r3.json'), 'utf8')).toBe('kept');
    } finally { fs.rmSync(d, { recursive: true, force: true }); }
  });
});

describe('the tool: run refusals, nothing spawned and nothing written (MF-147 C3, C5 refusals)', () => {
  const setup = (): { d: string; mock: string; out: string } => { const d = tmp(); const mock = path.join(d, 'mock.html'); fs.writeFileSync(mock, MOCK_BYTES); return { d, mock, out: path.join(d, 'out') }; };
  const call = (argv: string[], spawnResult = { status: 0 }, mutate?: () => void): { r: ReturnType<typeof run>; spawned: number; logs: string[] } => {
    let spawned = 0; const logs: string[] = [];
    const r = run(argv, { spawn: () => { spawned += 1; mutate?.(); return spawnResult; }, now: () => 7, root: ROOT, log: (m: string) => logs.push(m) });
    return { r, spawned, logs };
  };
  it('a wrong --sha, a missing mock, an unknown, empty or duplicate --states or --options value, and a bad --set each refuse before any spawn', () => {
    const { d, mock, out } = setup();
    try {
      const base = ['run', '--mock', mock, '--sha', PINNED, '--out', out, '--set', 'baseline'];
      const cases: [string[], RegExp][] = [
        [['run', '--mock', mock, '--sha', '0'.repeat(64), '--out', out, '--set', 'baseline'], /does not match the pinned/],
        [['run', '--mock', path.join(d, 'none.html'), '--sha', PINNED, '--out', out, '--set', 'baseline'], /unreadable/],
        [[...base, '--states', 'slow,dusk'], /value dusk is not in the switch map/],
        [[...base, '--states', 'slow,'], /empty value/],
        [[...base, '--options', 'o1,o1'], /duplicate value/],
        [[...base, '--options', 'o14'], /value o14 is not in the switch map/],
        [['run', '--mock', mock, '--sha', PINNED, '--out', out, '--set', 'most'], /--set most is not one of/],
        [['run', '--mock', mock, '--sha', PINNED, '--out', out], /--set is required/],
        [['measure'], /usage/],
      ];
      for (const [argv, msg] of cases) {
        const { r, spawned } = call(argv);
        expect(r.refusal).toMatch(msg);
        expect(r.code).toBe(1);
        expect(spawned).toBe(0);
        expect(fs.existsSync(out)).toBe(false);
      }
    } finally { fs.rmSync(d, { recursive: true, force: true }); }
  });
  it('a failed measure run and a mock changed during the run each refuse with nothing written', () => {
    const { d, mock, out } = setup();
    try {
      const argv = ['run', '--mock', mock, '--sha', PINNED, '--out', out, '--set', 'baseline', '--options', 'o1'];
      const failed = call(argv, { status: 1 });
      expect(failed.r.refusal).toMatch(/the measure run failed/);
      expect(failed.spawned).toBe(1);
      const changed = call(argv, { status: 0 }, () => fs.writeFileSync(mock, 'edited during the run'));
      expect(changed.r.refusal).toBe('report-compare: the mock changed during the run; nothing written');
      expect(fs.existsSync(out)).toBe(false);
    } finally { fs.rmSync(d, { recursive: true, force: true }); }
  });
  it('a clean run with no measured result writes one table per option, headed by the post-run mock sha, with harness-drew-nothing lines and stubs', () => {
    const { d, mock, out } = setup();
    try {
      const { r } = call(['run', '--mock', mock, '--sha', PINNED, '--out', out, '--set', 'baseline', '--options', 'o1,o5', '--card', 'task-559']);
      expect(r.code).toBe(0);
      expect(r.written.map((p) => path.basename(p))).toEqual([`compare-o1-baseline-task-559-${PINNED.slice(0, 8)}.json`, `compare-o5-baseline-task-559-${PINNED.slice(0, 8)}.json`]);
      const [w0, w1] = r.written as [string, string];
      const o1 = JSON.parse(fs.readFileSync(w0, 'utf8'));
      expect(o1.header.mockSha).toBe(PINNED);
      expect(o1.header.lines).toEqual(['records the gap, no pass claim']);
      expect(homeRel('/home/u/Buildo-scratch/m.html', '/home/u')).toBe('~/Buildo-scratch/m.html');
      expect(homeRel('/tmp/m.html', '/home/u')).toBe('/tmp/m.html');
      expect(o1.header.notPaired).toEqual(['100/2/i/0/0/390/s: not paired: harness drew nothing']);
      const o5 = JSON.parse(fs.readFileSync(w1, 'utf8'));
      expect(o5.header.stub).toBe(true);
      expect(o5.rows).toEqual([]);
      expect(fs.readFileSync(w0, 'utf8')).not.toContain('planted mock words');
    } finally { fs.rmSync(d, { recursive: true, force: true }); }
  });
});

describe('the tool: --ruled, a failed group ruled to a card with its row count (MF-148 C1, task-560 plan 3.7)', () => {
  const page = JSON.stringify({ sections: [{ id: 'o1' }] });
  const header = { mockPath: '/scratch/mock.html', mockSha: PINNED, drawnSha: drawnSha(page), card: 'task-560', startedAt: 1, ruled: [] };
  const two = [{ layout: { ...DEFAULT_LAYOUT }, pairs: [{ ...pairRow(3), key: 'a' }, { ...pairRow(4), key: 'b' }, pairRow(1)], unpaired: [], cut: [{ kind: 'cut', testID: 'report-o1-title-row', px: 4 }], overlap: [], hit: [] }];
  const entry = (over: Record<string, unknown> = {}): Record<string, unknown> => ({ option: 'o1', group: 'title', count: 2, ruling: 'task-566', why: 'drawn by the option card', ...over });
  it('a ruled group takes its failed rows out of open, and header.ruled keeps the entry with its matched count', () => {
    const t = tableFor('o1', 'subset', two, header, TOLERANCES, [entry()]);
    expect(t.header.counts.failed).toBe(3);
    expect(t.header.open).toBe(1);
    expect(t.header.verdict).toBe('open 1');
    expect(t.header.ruled).toEqual([{ ...entry(), matched: 2 }]);
  });
  it('a key narrows the match to one pair; entries of another option are not applied to this table', () => {
    const t = tableFor('o1', 'subset', two, header, TOLERANCES, [entry({ key: 'a', count: 1 }), entry({ option: 'o2', count: 9 })]);
    expect(t.header.open).toBe(2);
    // re-pin 2026-12-24 task-578 P8 (plan P8: remove the HIT_RULED_OPEN report-options-open entry; the options opener is gone, #20). Prior: a report-options-open>c1 hit row read task-566.
    expect(ruledOpenOf({ kind: 'hit', testID: 'report-options-open>c1', group: null }, { ...DEFAULT_LAYOUT }, 'shell')).toBeNull();
    expect(t.header.ruled).toEqual([{ ...entry({ key: 'a', count: 1 }), matched: 1 }]);
  });
  it('open 0 after rulings reads green', () => {
    const one = [{ layout: { ...DEFAULT_LAYOUT }, pairs: [pairRow(3)], unpaired: [], cut: [], overlap: [], hit: [] }];
    expect(tableFor('o1', 'subset', one, header, TOLERANCES, [entry({ count: 1 })]).header.verdict).toBe('green: open 0');
  });
  it('a count drift and an entry that matches no row are refused', () => {
    expect(() => tableFor('o1', 'subset', two, header, TOLERANCES, [entry({ count: 3 })])).toThrow('report-compare: ruled entry o1 title now matches 2 rows, ruled 3; refused');
    expect(() => tableFor('o1', 'subset', two, header, TOLERANCES, [entry({ group: 'ad', count: 1 })])).toThrow('report-compare: ruled entry o1 ad matches no failed row; refused');
  });
  it('with no entries the table is byte-identical to the old form (open is failed minus header.ruled length)', () => {
    expect(JSON.stringify(tableFor('o1', 'subset', two, header, TOLERANCES))).toBe(JSON.stringify(tableFor('o1', 'subset', two, header)));
    expect(tableFor('o1', 'subset', two, { ...header, ruled: [{ old: 1 }] }).header.open).toBe(2);
  });
  it('ruledProblems refuses a bad shape, an unknown option or group, a count under 1 or not whole, a missing ruling or why, and a duplicate', () => {
    expect(ruledProblems({}, ['o1'])).toEqual(['report-compare: --ruled holds no array']);
    expect(ruledProblems([entry()], ['o1'])).toEqual([]);
    expect(ruledProblems([entry({ option: 'o14' })], ['o1'])[0]).toMatch(/option o14 is not an option/);
    expect(ruledProblems([entry({ option: 'o2' })], ['o1'])[0]).toMatch(/option o2 is not in --options/);
    expect(ruledProblems([entry({ group: 'gallery' })], ['o1'])[0]).toMatch(/group gallery is not in the element map/);
    expect(ruledProblems([entry({ count: 0 })], ['o1'])[0]).toMatch(/count must be a whole number of at least 1/);
    expect(ruledProblems([entry({ count: 1.5 })], ['o1'])[0]).toMatch(/count must be a whole number of at least 1/);
    expect(ruledProblems([entry({ why: '' })], ['o1'])[0]).toMatch(/needs a ruling and a why/);
    expect(ruledProblems([entry(), entry()], ['o1'])[0]).toMatch(/duplicate entry o1 title/);
    expect(ruledProblems([entry({ key: 'a' }), entry({ key: 'b' })], ['o1'])).toEqual([]);
  });
  // task-560 C8 (MF-148; output review round 1 review#1, the output grounder's fix ruling): an optional kind on a ruled entry, so the control-reach rows
  // (kind hit, group null) and the text-paired bubble group (a mock group outside the element map, UNMAPPED_GROUPS) can be ruled to their drawing cards.
  const withHit = [{ layout: { ...DEFAULT_LAYOUT }, pairs: [pairRow(3), { ...pairRow(3, 0, [50, 50]), group: 'bubble', key: 'kb' }], unpaired: [], cut: [], overlap: [], hit: [{ kind: 'hit', testID: 'report-o1-cost-open', w: 40, h: 44 }, { kind: 'hit', testID: 'report-o1-how', w: 76, h: 44 }] }];
  it('a hit entry (group null, kind hit) and a bubble entry take their rows out of open; an entry with no kind behaves as before', () => {
    const hit = entry({ group: null, kind: 'hit', count: 2, why: 'a control under 48 px' });
    const bub = entry({ group: 'bubble', count: 1, ruling: 'task-567', why: 'drawn by the concepts window' });
    const t = tableFor('o1', 'subset', withHit, header, TOLERANCES, [entry({ count: 1 }), hit, bub]);
    expect(t.header.counts.failed).toBe(4);
    expect(t.header.open).toBe(0);
    expect(t.header.verdict).toBe('green: open 0');
    expect(t.header.ruled).toEqual([{ ...entry({ count: 1 }), matched: 1 }, { ...hit, matched: 2 }, { ...bub, matched: 1 }]);
    expect(tableFor('o1', 'subset', withHit, header, TOLERANCES, [entry({ count: 1 })]).header.open).toBe(3);
    expect(ruledProblems([hit, bub, entry({ count: 1 })], ['o1'])).toEqual([]);
  });
  it('a hit count drift is refused, with kind in the label; a kind narrows a group entry', () => {
    expect(() => tableFor('o1', 'subset', withHit, header, TOLERANCES, [entry({ group: null, kind: 'hit', count: 3 })])).toThrow('report-compare: ruled entry o1 null hit now matches 2 rows, ruled 3; refused');
    expect(() => tableFor('o1', 'subset', withHit, header, TOLERANCES, [entry({ kind: 'cut', count: 1 })])).toThrow('report-compare: ruled entry o1 title cut matches no failed row; refused');
  });
  it('a null group without a kind of hit, cut or overlap, an unknown kind and an unknown group are refused; kind is part of the duplicate id', () => {
    expect(ruledProblems([entry({ group: null })], ['o1'])[0]).toMatch(/group null is not in the element map/);
    expect(ruledProblems([entry({ group: null, kind: 'pair' })], ['o1'])[0]).toMatch(/group null is not in the element map/);
    expect(ruledProblems([entry({ kind: 'bogus' })], ['o1'])[0]).toMatch(/kind bogus is not one of pair, hit, cut or overlap/);
    expect(ruledProblems([entry({ group: 'gallery', kind: 'pair' })], ['o1'])[0]).toMatch(/group gallery is not in the element map/);
    expect(ruledProblems([entry({ group: null, kind: 'hit' }), entry({ group: null, kind: 'hit' })], ['o1'])[0]).toMatch(/duplicate entry o1 null hit/);
    expect(ruledProblems([entry({ group: null, kind: 'hit' }), entry({ group: null, kind: 'cut' })], ['o1'])).toEqual([]);
  });
  it('a bad or unreadable --ruled file refuses before any spawn; a ruled entry that matches nothing after the run refuses with nothing written', () => {
    const d = tmp();
    try {
      const mock = path.join(d, 'mock.html'); fs.writeFileSync(mock, MOCK_BYTES); const out = path.join(d, 'out');
      const bad = path.join(d, 'bad.json'); fs.writeFileSync(bad, JSON.stringify([entry({ group: 'gallery' })]));
      const good = path.join(d, 'good.json'); fs.writeFileSync(good, JSON.stringify([entry({ count: 1 })]));
      const base = ['run', '--mock', mock, '--sha', PINNED, '--out', out, '--set', 'baseline', '--options', 'o1'];
      for (const [file, msg] of [[bad, /group gallery is not in the element map/], [path.join(d, 'none.json'), /--ruled file .* is unreadable or not JSON/]] as [string, RegExp][]) {
        let spawned = 0;
        const r = run([...base, '--ruled', file], { spawn: () => { spawned += 1; return { status: 0 }; }, now: () => 7, root: ROOT, log: () => undefined });
        expect(r.refusal).toMatch(msg);
        expect(spawned).toBe(0);
      }
      const r = run([...base, '--ruled', good], { spawn: () => ({ status: 0 }), now: () => 7, root: ROOT, log: () => undefined });
      expect(r.refusal).toBe('report-compare: ruled entry o1 title matches no failed row; refused');
      expect(r.code).toBe(1);
      expect(fs.existsSync(out)).toBe(false);
    } finally { fs.rmSync(d, { recursive: true, force: true }); }
  });
});

// task-574 (MF-161, plan A15, A18; T26, T37): the harness override and the two lot sets.
describe('task-574 the lot sets and the harness override', () => {
  it('T26 report-compare.tsx: override is taken out before the spread and read only inside if (__DEV__)', () => {
    const src = stripComments(fs.readFileSync(path.join(ROOT, ROUTE), 'utf8'));
    // re-pin 2026-12-23 (task-565 C6): the take also lifts the shell inputs out before ...f (prior: 'const { override, ...f } =')
    // re-pin 2026-12-24 (task-578 P8): the take lifts option first (prior: /const \{ override,[^}]*\.\.\.f \} =/)
    const dev = src.indexOf('if (__DEV__) {'), redirect = src.indexOf('<Redirect'), take = src.search(/const \{ option: at, override,[^}]*\.\.\.f \} =/), spread = src.indexOf('{...f}');
    expect(dev).toBeGreaterThan(-1);
    expect(take).toBeGreaterThan(dev);
    expect(spread).toBeGreaterThan(take);
    const reads = [...src.matchAll(/\boverride\b/g)].map((m) => m.index ?? -1);
    expect(reads.length).toBeGreaterThan(1);
    for (const i of reads) expect({ i, inDev: i > dev && i < redirect }).toEqual({ i, inDev: true });
  });
  it('T25 testPagesOf hashes six-lots.json; the storeys_map the tool reads equals six-lots.json and the map quoted in the standard', () => {
    const six = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/tests/fixtures/report-lots/six-lots.json'), 'utf8')) as { storeys_map: Record<string, number> };
    expect(STOREYS_MAP).toEqual(six.storeys_map);
    expect(testPagesOf(ROOT)).toContain(path.join(ROOT, 'src/tests/fixtures/report-lots/six-lots.json'));
    const std = fs.readFileSync(path.join(ROOT, 'docs/specs/02-web-admin/mcadopt-standard.md'), 'utf8');
    expect(std).toContain(`The mock's Storeys ${Object.keys(STOREYS_MAP).join(', ')} pair to the app's ${Object.values(STOREYS_MAP).join(', ')} (RR-1344)`);
  });
  it('T37 set lots holds 132 layouts and set triples 12; all twelve pair; the slow state query has no st', () => {
    const lots = lotsSet(), triples = triplesSet();
    expect(lots).toHaveLength(132);
    expect(triples).toHaveLength(12);
    for (const l of [...lots, ...triples]) expect(layoutProblems(l)).toEqual([]);
    expect(new Set(triples.map((l) => `${l.storeys}${l.lot}${l.lane}`)).size).toBe(12);
    expect(lots.filter((l) => l.height === 'l')).toHaveLength(24);
    for (const l of triples) expect(notPairedReason(l, 'o1')).toBeNull();
    expect(mockQuery({ ...DEFAULT_LAYOUT, storeys: '3', state: 'slow' }, 'o1')).not.toContain('st=');
    expect(mockQuery({ ...DEFAULT_LAYOUT, storeys: '3' }, 'o1')).toContain('st=3');
    expect(testPagesOf(ROOT).map((p) => path.relative(ROOT, p))).toContain('src/tests/fixtures/report-lots/six-lots.json');
  });
  // T39-T41 (task-574, MF-161, GROUNDER-HARNESS-8): a host-state page that carries neither a checked view nor a page gets no override, so the harness
  // throw (GROUNDER-HARNESS-5) never fires on a pair the tool sent; such layouts are measured with the captured page only and say so in every row.
  it('T39 appPageOf sends no override for the pages that carry no lot (miss, error) and keeps it for checking and the report pages', () => {
    expect(appPageOf({ ...DEFAULT_LAYOUT, state: 'nf', lot: 'c' }, 'o1')).toStrictEqual({ page: 'miss' });
    expect(appPageOf({ ...DEFAULT_LAYOUT, state: 'off' }, 'o1')).toStrictEqual({ page: 'error' });
    expect(appPageOf({ ...DEFAULT_LAYOUT, state: 'err', lane: '1' }, 'o1')).toStrictEqual({ page: 'error' });
    expect(appPageOf({ ...DEFAULT_LAYOUT, storeys: '3', state: 'slow' }, 'o2')).toEqual({ page: 'checking', override: { corner: false, lane: false, storeys: 3 } });
    const pages = new Set((Object.values(STATE_PAGE) as Array<string | null>).filter((p): p is string => typeof p === 'string' && p !== 'own'));
    for (const p of pages) {
      const tp = JSON.parse(fs.readFileSync(path.join(ROOT, `src/tests/fixtures/report-page/props/${p}.mobile.json`), 'utf8')) as Record<string, unknown>;
      const carries = tp.checked !== undefined || tp.view !== undefined || tp.page !== undefined;
      const state = Object.keys(STATE_PAGE).find((s) => STATE_PAGE[s as keyof typeof STATE_PAGE] === p) as string;
      expect({ p, override: 'override' in appPageOf({ ...DEFAULT_LAYOUT, state }, 'o1') }).toEqual({ p, override: carries });
    }
  });
  it('T40 the measure spec sends the override key only when the tool gave one', () => {
    const src = stripComments(fs.readFileSync(path.join(ROOT, 'tests/e2e/report-compare.measure.ts'), 'utf8'));
    expect(src).toContain('...(override === undefined ? {} : { override })');
    expect(src).not.toMatch(/content: content\(\), override \}/);
  });
  it('T41 a layout measured with no override carries the no-override line on every row of the table', () => {
    const header = { mockPath: '/m.html', mockSha: 'a'.repeat(64), drawnSha: 'b'.repeat(64), card: 'task-574', startedAt: 1, ruled: [] };
    const row = { kind: 'pair', tier: 'map', key: 'title', group: 'title', testID: 'report-o1-title-row', mock: { x: 0, y: 0, w: 10, h: 10 }, app: { x: 0, y: 0, w: 10, h: 10 } };
    const t = tableFor('o1', 'lots', [
      { layout: { ...DEFAULT_LAYOUT, state: 'nf', lot: 'c' }, noOverride: true, pairs: [row], unpaired: [], cut: [], overlap: [], hit: [] },
      { layout: { ...DEFAULT_LAYOUT, lot: 'c' }, pairs: [row], unpaired: [], cut: [], overlap: [], hit: [] },
    ] as never, header as never) as { rows: Array<Record<string, unknown>> };
    expect(t.rows.map((r) => r.override ?? null)).toEqual(['measured, no override applied (page carries none)', null]);
  });
});

// task-565 (MF-153 C6; PLAN-565-v3 section 8): the shell rows of the comparison tool. Each test is red before C6 (no 768, long unpaired, no set shell,
// ld=0 on the loader, no ruled-open field).
describe('task-565 the shell rows (T-H1 to T-H5)', () => {
  const header = { mockPath: '/m.html', mockSha: 'a'.repeat(64), drawnSha: 'b'.repeat(64), card: 'task-565', startedAt: 1, ruled: [] };
  const box = (x: number, y: number, w: number, h: number) => ({ x, y, w, h });
  const failed = (group: string, key: string) => ({ kind: 'pair', tier: 'map', key, group, testID: 'x', mock: box(0, 0, 10, 10), app: box(9, 0, 10, 10) });
  it('T-H1 viewportOf tests width 768 before the height l and gives 768 by 1024; s, t, m and l keep their heights', () => {
    for (const height of ['s', 't', 'm', 'l']) expect(viewportOf({ ...DEFAULT_LAYOUT, width: '768', height })).toEqual({ width: 768, height: 1024 });
    expect([viewportOf({ ...DEFAULT_LAYOUT }), viewportOf({ ...DEFAULT_LAYOUT, height: 't' }), viewportOf({ ...DEFAULT_LAYOUT, height: 'm' }), viewportOf({ ...DEFAULT_LAYOUT, height: 'l' })])
      .toEqual([{ width: 390, height: 844 }, { width: 390, height: 740 }, { width: 390, height: 667 }, { width: 430, height: 932 }]);
    expect(layoutProblems({ ...DEFAULT_LAYOUT, width: '768' })).toEqual([]);
  });
  it('T-H2 STATE_PAGE long is page_v21 and pairs; the measure feeds the mock address to the app, so one address is on both sides', () => {
    expect(STATE_PAGE.long).toBe('page_v21');
    expect(appPageOf({ ...DEFAULT_LAYOUT, state: 'long' }, 'o1')).toEqual({ page: 'page_v21', override: { corner: false, lane: false, storeys: 2 } });
    expect(mockQuery({ ...DEFAULT_LAYOUT, state: 'long' }, 'o1')).toBe('?report&hint=0&ld=0&at=option-1&stt=long');
    const src = stripComments(fs.readFileSync(path.join(ROOT, 'tests/e2e/report-compare.measure.ts'), 'utf8'));
    expect(src).toContain(`document.querySelector('.v4-addr b')?.textContent`);
    expect(src).toContain('address: shell.address');
    expect(src).not.toMatch(/Lake Shore/);
  });
  it('T-H3 set shell: the subset with part and rm, plus 768 by 1024 at four text sizes across six states; run sends the shell flag', () => {
    const s = shellSet();
    // re-pin 2026-12-24 task-565 review#16 (G-R1-FOLD item 7): + 16 phone layouts (text 160 and 200 at 390 and 360, part and rm at 160 and 200, long at
    // every text size, heights t and l). Prior: 42.
    expect(s.length).toBe(58);
    const phone = s.filter((l) => l.width !== '768');
    expect([phone.some((l) => l.text === '200' && l.width === '360'), phone.some((l) => l.state === 'long' && l.text === '200'), phone.some((l) => l.height === 't'), phone.some((l) => l.height === 'l')]).toEqual([true, true, true, true]);
    for (const l of s) expect(layoutProblems(l)).toEqual([]);
    expect(layoutsOf('shell', [])).toEqual(s);
    const tab = s.filter((l) => l.width === '768');
    expect([...new Set(tab.map((l) => l.text))].sort()).toEqual(['100', '130', '160', '200']);
    expect([...new Set(tab.map((l) => l.state))].sort()).toEqual(['0', 'err', 'long', 'nf', 'part', 'rm']);
    expect(parseArgs(['run', '--mock', 'm', '--sha', 'a'.repeat(64), '--out', 'o', '--set', 'shell']).args?.set).toBe('shell');
    expect(SHELL_GROUPS.every((g) => (ELEMENT_MAP as Record<string, unknown>)[g] !== undefined && (SHELL_MOCK as Record<string, unknown>)[g] !== undefined)).toBe(true);
    expect(ELEMENT_MAP.concepts).toEqual(['report-card']);
    const mock = path.join(os.tmpdir(), `rc-th3-${process.pid}.html`); fs.writeFileSync(mock, 'mock');
    let jobs: Array<Record<string, unknown>> = [];
    run(['run', '--mock', mock, '--sha', sha256(Buffer.from('mock')), '--out', path.join(os.tmpdir(), `rc-th3-out-${process.pid}`), '--set', 'shell', '--options', 'o1'],
      { spawn: (env) => { jobs = (JSON.parse(fs.readFileSync(env.REPORT_COMPARE_PLAN as string, 'utf8')) as { jobs: Array<Record<string, unknown>> }).jobs; return { status: 1 }; }, now: () => 7, root: ROOT, log: () => undefined });
    fs.rmSync(mock, { force: true });
    expect([jobs.length, jobs.every((j) => j.shell === true)]).toEqual([58, true]); // re-pin 2026-12-24 review#16. Prior: 42.
  });
  it('T-H3 shell pairs: drawn on both sides a pair on viewport boxes, one side only unpaired with its reason, neither no row; m2 keys the bubble', () => {
    const app = (ids: string[]) => ids.map((id, i) => ({ testID: id, text: '', box: box(0, i * 10, 50, 10) }));
    const r = shellPairs({ rest: { topbar: box(0, 44, 390, 64), gear: box(330, 54, 44, 44), topbubble: null, wordmark: box(16, 500, 60, 16), heart: box(200, 60, 30, 30) }, units: { topbubble: box(10, 120, 200, 80) } },
      { rest: app(['report-bar', 'report-gear-round', 'report-track']), units: app(['report-bubble']) });
    expect(r.pairs.map((p) => p.key)).toEqual(['topbar', 'gear', 'topbar#heart', 'topbubble@units']);
    expect(r.unpaired).toEqual([{ tier: 'shell', key: 'wordmark', group: 'wordmark', reason: 'app testID absent (report-wordmark)' }]);
    expect(r.pairs[0]).toMatchObject({ tier: 'shell', group: 'topbar', testID: 'report-bar', mock: box(0, 44, 390, 64) });
  });
  it('T-H4 the loader: ld=1 at the checking page clock; pairs other than the bar and the gear read ruled open to task-576, and the camera line names it', () => {
    expect(LOADER_LT).toBe(Number((JSON.parse(fs.readFileSync(path.join(ROOT, 'src/tests/fixtures/report-page/props/checking.mobile.json'), 'utf8')) as { elapsed_ms: number }).elapsed_ms));
    expect(mockQuery({ ...DEFAULT_LAYOUT, state: 'slow' }, 'o1')).toBe(`?report&hint=0&ld=1&lt=${LOADER_LT}&at=option-1&stt=slow`);
    const t = tableFor('o1', 'shell', [{ layout: { ...DEFAULT_LAYOUT, state: 'slow' }, pairs: [failed('title', 'title'), failed('topbar', 'topbar'), failed('gear', 'gear')], unpaired: [{ tier: 'map', key: 'loader', group: 'loader', reason: 'app testID absent' }], cut: [], overlap: [], hit: [] }] as never, header as never) as { header: Record<string, unknown>; rows: Array<Record<string, unknown>> };
    expect(t.rows.map((r) => r.ruledOpen ?? null)).toEqual(['task-576', null, null, 'task-576']);
    expect([t.header.open, t.header.ruledOpen]).toEqual([2, { 'task-576': 2 }]);
    expect(t.header.lines).toContain(CAMERA_LINE);
    expect(CAMERA_LINE).toMatch(/task-576/);
  });
  it('T-H5 a ruled group (title) reads ruled open to its card; chips are no longer ruled open (task-578 P8 closes them); the other ruled groups name their cards; shell groups and other stay judged; cut at text 200 is accepted', () => {
    const t = tableFor('o1', 'shell', [{ layout: { ...DEFAULT_LAYOUT }, pairs: [failed('title', 'title'), failed('topbubble', 'topbubble'), failed('other', 'other')], unpaired: [], cut: [], overlap: [], hit: [] },
      { layout: { ...DEFAULT_LAYOUT, text: '200' }, pairs: [], unpaired: [], cut: [{ kind: 'cut', testID: 'x', group: null, px: 9 }], overlap: [], hit: [] }] as never, header as never) as { header: Record<string, unknown>; rows: Array<Record<string, unknown>> };
    // re-pin 2026-12-24 task-578 P8 (plan P8: remove the RULED_OPEN chips entry for task-578). Prior: failed('chips') read ruled open to task-578.
    expect(t.rows.map((r) => r.ruledOpen ?? null)).toEqual(['task-566', null, null, null]);
    expect([t.header.open, t.header.ruledOpen, t.header.acceptedCut]).toEqual([2, { 'task-566': 1 }, 1]);
    expect((RULED_OPEN as Record<string, unknown>).chips).toBeUndefined();
    expect(ruledOpenOf(failed('chips', 'chips') as never, { ...DEFAULT_LAYOUT }, 'shell')).toBeNull();
    expect(RULED_OPEN).toMatchObject({ loader: 'task-576', concepts: 'task-575', title: 'task-566', size: 'task-579', bubble: 'task-567' });
    for (const g of SHELL_GROUPS) expect(RULED_OPEN[g as keyof typeof RULED_OPEN]).toBeUndefined();
    // outside set shell nothing is ruled open or accepted: the other sets keep their MF-147 and MF-148 form
    const sub = tableFor('o1', 'subset', [{ layout: { ...DEFAULT_LAYOUT, state: 'slow' }, pairs: [failed('chips', 'chips')], unpaired: [], cut: [], overlap: [], hit: [] }] as never, header as never) as { header: Record<string, unknown> };
    expect([sub.header.open, sub.header.ruledOpen, sub.header.lines]).toEqual([1, undefined, undefined]);
  });
  // task-565 C7 (grounder ruling G-C7-shell-rows): the ruled differences of the shell rows, the hit rows of other cards' controls, the card pair; set shell only.
  it('T-H5d a host state pairs against the column (the mock app frame): x and width of the bar, y and height of the host; a control label is its text', () => {
    expect(hostContainerOf({ x: 0, y: 44, w: 768, h: 897 }, { x: 24, y: 44, w: 720, h: 64 })).toEqual({ x: 24, y: 44, w: 720, h: 897 });
    expect(hostContainerOf({ x: 0, y: 44, w: 390, h: 717 }, null)).toEqual({ x: 0, y: 44, w: 390, h: 717 });
    expect(hostContainerOf(null, { x: 24, y: 44, w: 720, h: 64 })).toBeNull();
    const src = stripComments(fs.readFileSync(path.join(ROOT, 'tests/e2e/report-compare.measure.ts'), 'utf8'));
    expect(src).toContain('tool.hostContainerOf(app.container');
    expect(src).toContain("e.matches('button, [role=");
  });
  it('T-H5e the state screens: the button label (the mock draws 400 through its font:inherit trap), its growth and the bar address growth are ruled, in set lots too', () => {
    const at = (text: string, state: string) => ({ ...DEFAULT_LAYOUT, text, state });
    // re-pin 2026-12-24 task-565 review#2 (G-R1-FOLD item 2): ruledDiffOf reads the failed measures, so the rows carry boxes (a centred growth with a text
    // width difference). Prior: rows with a key only.
    const r = (key: string, l: Record<string, string>, set: string) => ruledDiffOf({ kind: 'pair', tier: 'text', key, testID: 'x', mock: box(0, 0, 100, 18), app: l.text === '100' ? box(-6, 0, 112, 18) : box(-6, -4, 112, 26), mockTextWidth: 100, appTextWidth: 112 }, l, set)?.ruling ?? null; // text 100: wider only (the weight); 130 up: grown
    expect(r('back_to_search.text', at('100', 'nf'), 'lots')).toContain('RR-1191 (9)');
    expect(r('retry.text', at('200', 'err'), 'shell')).toContain('G-M2-SHELL-REMAINDER item 2');
    expect(r('checked.skip', at('130', 'nf'), 'lots')).toContain('G-C9-NF-REMAINDER item 3');
    expect([r('checked.skip', at('100', 'nf'), 'lots'), r('back_to_search.text', at('100', '0'), 'lots'), r('miss.note', at('130', 'nf'), 'lots'), r('costnote', at('100', '0'), 'lots')]).toEqual([null, null, null, null]);
  });
  it('T-H5f a cut row counts only where the app cuts more than the paired mock element (the mock cuts its state lines too, M:2064-2065)', () => {
    const pairs = [{ kind: 'pair', tier: 'text', testID: 'report-miss>t1', mockCut: 11 }];
    const c = cutWithMockOf({ kind: 'cut', testID: 'report-miss>t1', group: null, px: 11 }, pairs);
    expect([judge(c), judge(cutWithMockOf({ kind: 'cut', testID: 'report-miss>t1', group: null, px: 20 }, pairs)), judge(cutWithMockOf({ kind: 'cut', testID: 'x', group: null, px: 11 }, pairs))]).toEqual([[], ['cut'], ['cut']]);
    const src = stripComments(fs.readFileSync(path.join(ROOT, 'tests/e2e/report-compare.measure.ts'), 'utf8'));
    expect(src).toContain('cut: Math.max(0, e.scrollWidth - e.clientWidth)');
  });
  // output review round 1 review#1, #2, #5, #6, #11, #12 (GROUNDER.md; grounder ruling G-R1-FOLD items 1 to 4 and 8; RR-1373 item 4)
  it('T-R1 the testID-absent entry rules the page groups only: an unpaired bar row on a state screen stays open', () => {
    const nf = { ...DEFAULT_LAYOUT, state: 'nf' };
    const un = (key: string, id: string) => ({ tier: 'shell', key, group: key, reason: `app testID absent (${id})` });
    expect([ruledDiffOf(un('topbar', 'report-bar'), nf, 'shell'), ruledDiffOf(un('topbar#heart', 'report-track'), nf, 'shell')?.ruling ?? null, ruledDiffOf(un('wordmark', 'report-wordmark'), nf, 'shell')?.ruling]).toEqual([null, null, 'plan 5.10 and T-N1; G-C7-shell-rows item 7a']);
  });
  it('T-R2 a ruled entry covers only the measures it names: the bubble growing at its foot is ruled, an x or width difference stays open', () => {
    const at130 = { ...DEFAULT_LAYOUT, text: '130' };
    const bub = (app: ReturnType<typeof box>) => ({ kind: 'pair', tier: 'shell', key: 'topbubble', testID: 'report-bubble', mock: box(0, 0, 100, 50), app });
    expect([ruledDiffOf(bub(box(0, 0, 100, 60)), at130, 'shell') !== null, ruledDiffOf(bub(box(5, 0, 100, 60)), at130, 'shell'), ruledDiffOf(bub(box(0, 0, 110, 60)), at130, 'shell')]).toEqual([true, null, null]);
    expect(failedMeasuresOf({ kind: 'pair', mock: box(0, 0, 100, 18), app: box(-6, 0, 112, 18), mockTextWidth: 100, appTextWidth: 112 })).toEqual(['left', 'right', 'text width']);
    const btn = (app: ReturnType<typeof box>) => ({ kind: 'pair', tier: 'text', key: 'back_to_search.text', testID: 'x', mock: box(0, 0, 100, 18), app, mockTextWidth: 100, appTextWidth: app.w });
    const nf100 = { ...DEFAULT_LAYOUT, state: 'nf' };
    expect([ruledDiffOf(btn(box(-4, 0, 108, 18)), nf100, 'lots') !== null, ruledDiffOf(btn(box(-4, 6, 108, 18)), nf100, 'lots'), ruledDiffOf(btn(box(4, 0, 108, 18)), nf100, 'lots')]).toEqual([true, null, null]);
    const heart = (app: ReturnType<typeof box>) => ({ kind: 'pair', tier: 'shell', key: 'topbar#heart', testID: 'report-track', mock: box(2, 2, 44, 44), app });
    expect([ruledDiffOf(heart(box(0, 0, 48, 48)), { ...DEFAULT_LAYOUT }, 'shell') !== null, ruledDiffOf(heart(box(0, 6, 48, 48)), { ...DEFAULT_LAYOUT }, 'shell')]).toEqual([true, null]);
  });
  it('T-R3 on the loader layouts the bar and gear rows with no group stay judged; other rows with no group stay ruled open to the loader card', () => {
    const slow = { ...DEFAULT_LAYOUT, state: 'slow' };
    const hitOf = (testID: string) => ({ kind: 'hit', testID, group: null });
    expect(['report-back', 'report-back-round', 'report-gear', 'report-track', 'report-o1-cost-open'].map((id) => ruledOpenOf(hitOf(id), slow, 'shell'))).toEqual([null, null, null, null, 'task-576']);
  });
  it('T-R4 a mock scene whose app control cannot be pressed is an unpaired row naming the control, ruled by no entry', () => {
    const sp = shellPairs({ costnote: { costnote: box(0, 0, 10, 10) }, settings: { settings: box(0, 0, 10, 10) } } as never, { costnote: null, settings: null } as never);
    expect(sp.unpaired.map((u: { key: string; reason: string }) => [u.key, u.reason])).toEqual([['costnote', 'app control not pressable (report-cost-info)'], ['settings', 'app control not pressable (report-gear)']]);
    expect(sp.unpaired.map((u: Record<string, unknown>) => ruledDiffOf(u, { ...DEFAULT_LAYOUT }, 'shell'))).toEqual([null, null]);
    const src = stripComments(fs.readFileSync(path.join(ROOT, 'tests/e2e/report-compare.measure.ts'), 'utf8'));
    expect([src.includes('appShell.costnote = null'), src.includes('appShell.settings = null')]).toEqual([true, true]);
  });
  it('T-R5 the text-growth rows cite RR-1373 item 4; the not-found title cut is one narrow row (lots, nf, text 130, width 390)', () => {
    const cut = { kind: 'cut', testID: 'report-title>t0', group: null, px: 12 };
    const nf = (width: string, text = '130') => ({ ...DEFAULT_LAYOUT, state: 'nf', text, width });
    expect([ruledDiffOf(cut, nf('390'), 'lots')?.ruling ?? null, ruledDiffOf(cut, nf('360'), 'lots'), ruledDiffOf(cut, nf('390', '100'), 'lots'), ruledDiffOf({ ...cut, testID: 'report-miss>t1' }, nf('390'), 'lots')]).toEqual([expect.stringContaining('RR-1373 item 4'), null, null, null]);
    expect(RULED_DIFF.filter((d) => /G-C9-NF-REMAINDER item (2|3)/.test(d.ruling)).every((d) => d.ruling.includes('RR-1373 item 4'))).toBe(true);
    // task-565 review#11, #12 fold (coordinator 2026-12-24): RR-1373 is an orchestrator decision, not an operator ruling; every row citing it says so
    expect(RULED_DIFF.filter((d) => d.ruling.includes('RR-1373')).map((d) => [d.ruling.includes('RR-1373 item 4, an orchestrator decision'), d.ruling.includes('task-575')])).toEqual([[true, true], [true, true], [true, true], [true, true], [true, true]]); // re-pin 2026-12-24 G-R1-SHELL58 addendum 2 (the nf and err heart row at 768). Prior: three rows. re-pin 2026-12-24 task-578 P8f (M2-Open-Rows-Grounder F: the page heart row at 768). Prior: four rows.
  });
  // task-565 output review round 1, the 58-layout shell run (grounder ruling G-R1-SHELL58 and its addenda; task-575 #27 at board 1239aea85)
  it('T-R6 the bar heart: at text 100 on a page an off-centre heart is judged (task-578 P8 removed the options button and its ruled-open row); at 360 text 130 to 200 the box differs (ruled); at 768 nf and err the mock text-size mode (ruled, RR-1373 item 4)', () => {
    const heart = (app: ReturnType<typeof box>, mock = box(100, 10, 44, 44)) => ({ kind: 'pair', tier: 'shell', key: 'topbar#heart', group: 'topbar', testID: 'report-track', mock, app });
    const shifted = heart(box(114, 8, 48, 48));
    expect([ruledOpenOf(shifted, { ...DEFAULT_LAYOUT }, 'shell'), ruledOpenOf(shifted, { ...DEFAULT_LAYOUT, state: 'long', width: '768' }, 'shell'), ruledOpenOf(shifted, { ...DEFAULT_LAYOUT, state: 'nf', width: '768' }, 'shell'), ruledOpenOf(heart(box(114, 2, 48, 48)), { ...DEFAULT_LAYOUT }, 'shell')]).toEqual([null, null, null, null]); // re-pin 2026-12-24 task-578 P8 (plan P8: remove the topbar#heart RULED_OPEN_ROW). Prior: ['task-578', 'task-578', null, null].
    const box360 = heart(box(100, 8, 48, 48), box(108, 10, 26, 44));
    expect([ruledDiffOf(box360, { ...DEFAULT_LAYOUT, text: '130', width: '360' }, 'shell')?.ruling ?? null, ruledDiffOf(box360, { ...DEFAULT_LAYOUT, text: '130' }, 'shell')]).toEqual([expect.stringContaining('G-R1-SHELL58'), null]);
    // grounder ruling G-R1-HEART360 (the fix check's merit note): the 360 row holds a centre shift of at most 4 px, the 768 state row at most 160 px
    const at360 = { ...DEFAULT_LAYOUT, text: '130', width: '360' };
    expect([ruledDiffOf(heart(box(102, 8, 48, 48), box(108, 10, 26, 44)), at360, 'shell'), ruledDiffOf(heart(box(94, 8, 48, 48), box(108, 10, 26, 44)), at360, 'shell') !== null, ruledDiffOf(heart(box(92, 8, 48, 48), box(108, 10, 26, 44)), at360, 'shell')]).toEqual([null, true, null]);
    expect(ruledDiffOf(heart(box(200, 8, 48, 48), box(400, 10, 26, 44)), { ...DEFAULT_LAYOUT, text: '130', state: 'nf', width: '768' }, 'shell')).toBeNull();
    // re-pin 2026-12-24 G-R1-HEART360: the state row at 157 px, under the measured 158 (the row holds at most 160). Prior: app x 200 (169 px).
    const nf = heart(box(212, 8, 48, 48), box(380, 10, 26, 44));
    expect([ruledDiffOf(nf, { ...DEFAULT_LAYOUT, text: '130', state: 'nf', width: '768' }, 'shell')?.ruling ?? null, ruledDiffOf(nf, { ...DEFAULT_LAYOUT, text: '100', state: 'nf', width: '768' }, 'shell')]).toEqual([expect.stringContaining('RR-1373 item 4, an orchestrator decision'), null]);
  });
  it('T-R7 at text 200 and width 360 the mock frame scrolls 11 px under its 512-wide cost note: the note, toast and settings rows there are ruled; at 390 they stay judged', () => {
    const row = (key: string, testID: string, mock: ReturnType<typeof box>, app: ReturnType<typeof box>) => ({ kind: 'pair', tier: 'shell', key, group: key, testID, mock, app });
    const at = (width: string) => ({ ...DEFAULT_LAYOUT, text: '200', width });
    const rows = [row('costnote', 'report-cost-note', box(-87, 300, 512, 44), box(97, 324, 166, 28)), row('toast', 'report-toast', box(59, 70, 220, 44), box(70, 70, 220, 44)), row('settings', 'report-settings', box(-11, 443, 360, 337), box(0, 598, 360, 182))];
    expect([rows.map((r) => ruledDiffOf(r, at('360'), 'shell')?.ruling.includes('G-R1-SHELL58') ?? null), rows.map((r) => ruledDiffOf(r, at('390'), 'shell'))]).toEqual([[true, true, true], [null, null, null]]);
  });
  it('T-R8 the card and the wordmark at the l height (430 wide) are ruled open to task-575 (#27); at width 360 too (#26, task-578 P8f)', () => {
    const row = (key: string, testID: string, mock: ReturnType<typeof box>, app: ReturnType<typeof box>) => ({ kind: 'pair', tier: 'shell', key, group: key, testID, mock, app });
    const card = row('card', 'report-card', box(16, 100, 398, 422), box(16, 100, 398, 391));
    const wmk = row('wordmark', 'report-wordmark', box(32, 492, 52, 16), box(32, 461, 52, 16));
    expect([ruledOpenOf(card, { ...DEFAULT_LAYOUT, height: 'l' }, 'shell'), ruledOpenOf(wmk, { ...DEFAULT_LAYOUT, height: 'l' }, 'shell'), ruledOpenOf(card, { ...DEFAULT_LAYOUT, width: '360' }, 'shell')]).toEqual(['task-575', 'task-575', 'task-575']); // re-pin 2026-12-24 task-578 P8f (M2-Open-Rows-Grounder G: the card row at 360 is task-575 #26). Prior: null (counted).
  });
  it('T-R9 the imitated text size scales a letter-spacing in px with the font, as Android does (G-R1-SHELL58 addendum 1)', () => {
    const src = stripComments(fs.readFileSync(path.join(ROOT, 'tests/e2e/report-compare.measure.ts'), 'utf8'));
    expect([src.includes('parseFloat(c.letterSpacing)'), src.includes('e.style.letterSpacing')]).toEqual([true, true]);
  });
  it('T-H5c the bubble at text 130 to 200 is a ruled difference (100 is not); the unit opener is task-579s; the override line leaves the slot alone', () => {
    const at = (text: string) => ({ ...DEFAULT_LAYOUT, text });
    // re-pin 2026-12-24 task-565 review#2: the rows carry boxes (the bubble grows at its foot). Prior: rows with a key only.
    const grows = (key: string) => ({ kind: 'pair', tier: 'shell', key, testID: 'x', mock: box(0, 0, 100, 50), app: box(0, 0, 100, 60) });
    expect(['100', '130', '160', '200'].map((x) => ruledDiffOf(grows('topbubble'), at(x), 'shell')?.ruling ?? null)).toEqual([null, ...Array(3).fill('G-M2-SHELL-REMAINDER item 2 (open question for the operator)')]);
    expect(ruledDiffOf(grows('topbubble@units'), at('130'), 'shell')).not.toBeNull();
    expect(ruledDiffOf(grows('wordmark'), at('130'), 'shell')).toBeNull();
    expect(ruledOpenOf({ kind: 'hit', testID: 'report-o4-unit-open', group: null }, { ...DEFAULT_LAYOUT }, 'shell')).toBe('task-579');
    const route = fs.readFileSync(path.join(ROOT, 'mobile/app/(auth)/report-compare.tsx'), 'utf8');
    expect(route).toContain(`testID="report-compare-override" style={{ position: 'absolute'`);
  });
  it('T-H5b ruled differences (cost note, settings, bar heart, state screens) and other cards hit rows count apart from open; the card pairs', () => {
    const t = tableFor('o1', 'shell', [
      // re-pin 2026-12-24 task-565 review#2: the cost note and the heart rows differ as their rulings say (centred; four sides, left and right). Prior: failed().
      { layout: { ...DEFAULT_LAYOUT }, pairs: [{ ...failed('costnote', 'costnote'), tier: 'shell', app: box(-3, -3, 16, 16) }, { ...failed('topbar', 'topbar#heart'), tier: 'shell', app: box(-3, 0, 16, 10) }, { ...failed('wordmark', 'wordmark'), tier: 'shell' }], unpaired: [], cut: [], overlap: [],
        hit: [{ kind: 'hit', testID: 'report-o1-cost-open', group: null, w: 30, h: 30 }, { kind: 'hit', testID: 'report-cost-info', group: null, w: 44, h: 44 }] },
      { layout: { ...DEFAULT_LAYOUT, state: 'nf' }, pairs: [], unpaired: [{ tier: 'shell', key: 'wordmark', group: 'wordmark', reason: 'app testID absent (report-wordmark)' }, { tier: 'shell', key: 'gear', group: 'gear', reason: 'mock element not drawn' }], cut: [], overlap: [], hit: [] },
    ] as never, header as never) as { header: Record<string, unknown>; rows: Array<Record<string, unknown>> };
    expect(t.rows.map((r) => [r.key ?? r.testID, r.ruledDiff ?? r.ruledOpen ?? null])).toEqual([
      ['costnote', 'RR-1367 item 1; G-C7-shell-rows item 1'], ['topbar#heart', 'plan T-B6; G-C7-shell-rows item 3'], ['wordmark', null],
      ['report-o1-cost-open', 'task-579'], ['report-cost-info', null],
      ['wordmark', 'plan 5.10 and T-N1; G-C7-shell-rows item 7a'], ['gear', 'plan C4 and T-B4; G-C7-shell-rows item 7b (a plan-level deviation)'],
    ]);
    expect(t.header.open).toBe(2);
    expect(ruledDiffOf({ tier: 'shell', key: 'wordmark', reason: 'app testID absent (x)' }, { ...DEFAULT_LAYOUT }, 'shell')).toBeNull();
    expect(ruledDiffOf({ tier: 'shell', key: 'costnote' }, { ...DEFAULT_LAYOUT }, 'lots')).toBeNull();
    expect(ruledOpenOf({ kind: 'hit', testID: 'report-o1-cost-open', group: null }, { ...DEFAULT_LAYOUT }, 'lots')).toBeNull();
    // re-pin 2026-12-23 task-565 C8 (G-M2-SHELL-REMAINDER item 2): six ruled differences (prior: 5)
    // re-pin 2026-12-24 task-565 C10 (G-C9-NF-REMAINDER: three ruled differences). Prior: 6.
    // re-pin 2026-12-24 task-565 review#12 (G-R1-FOLD item 8: the not-found title cut row, RR-1373 item 4). Prior: 9.
    // re-pin 2026-12-24 G-R1-SHELL58 (two heart rows, three text-200 rows at 360). Prior: 10.
    // re-pin 2026-12-24 task-578 P8f (M2-Open-Rows-Grounder A: six soon-chip rows; F: the page heart row at 768). Prior: 15.
    expect([RULED_DIFF.length, HIT_RULED_OPEN.length /* re-pin 2026-12-24 task-578 P8. Prior: 2 */, ELEMENT_MAP.card, SHELL_MOCK.card]).toEqual([22, 1, ['report-card'], { scene: 'rest', state: 'v12.card' }]);
    const src = stripComments(fs.readFileSync(path.join(ROOT, 'tests/e2e/report-compare.measure.ts'), 'utf8'));
    expect(src).toContain("hostState ? document.querySelector('.v4-app')");
  });
});

// task-578 P8 (MF-165; plan P8 and #22 'the map gains cats, rail'; plan lines 'Compare: __v12 state().cats {cat, dup, on, rect, text}' and '__v12 rail {rect,
// scroll, shift, max, fl, fr, chips, words}'): the category chips and the option rail are shell rows, measured on the mock's __v12.state() and paired by testID.
describe('task-578 P8 the cats and rail rows', () => {
  const box = (x: number, y: number, w: number, h: number) => ({ x, y, w, h });
  it('T-N1 the map gains cats (report-cats) and rail (report-rail), both shell groups of the rest scene read from state(): chipsRect and rail.rect', () => {
    expect([ELEMENT_MAP.cats, ELEMENT_MAP.rail]).toEqual([['report-cats'], ['report-rail']]);
    expect(['cats', 'rail'].every((g) => SHELL_GROUPS.includes(g as never))).toBe(true);
    expect([SHELL_MOCK.cats, SHELL_MOCK.rail]).toEqual([{ scene: 'rest', state: 'chipsRect' }, { scene: 'rest', state: 'rail.rect' }]);
    expect(ELEMENT_MAP_VERSION.startsWith('element-map 3 (MF-165')).toBe(true);
    // the probes: each rail chip by its key (the drawn pill, vis) to report-rail-<key>-in; each category chip of the middle copy (not dup) to report-cat-<cat>
    expect(SHELL_PROBES).toEqual({ rail: { list: 'rail.chips', key: 'key', box: 'vis', app: 'report-rail-{k}-in' }, cats: { list: 'cats', key: 'cat', box: 'rect', skip: 'dup', app: 'report-cat-{k}' } });
  });
  it('T-N2 shell pairs: the rail and cats groups pair; each probed chip pairs by key; a chip on one side only is unpaired with its reason', () => {
    const els = (ids: string[]) => ids.map((id, i) => ({ testID: id, text: '', box: box(0, i * 10, 50, 10) }));
    const r = shellPairs({ rest: { cats: box(0, 120, 390, 44), rail: box(0, 600, 390, 40), 'rail#flat': box(20, 604, 80, 32), 'rail#suite': box(110, 604, 80, 32), 'cats#nb': box(10, 124, 100, 36) } } as never,
      { rest: els(['report-cats', 'report-rail', 'report-rail-flat-in', 'report-cat-nb', 'report-rail-rear-in']) } as never);
    expect(r.pairs.map((p) => [p.key, p.group, p.testID])).toEqual([['cats', 'cats', 'report-cats'], ['rail', 'rail', 'report-rail'], ['rail#flat', 'rail', 'report-rail-flat-in'], ['cats#nb', 'cats', 'report-cat-nb']]);
    expect(r.unpaired).toEqual([
      { tier: 'shell', key: 'rail#suite', group: 'rail', reason: 'app testID absent (report-rail-suite-in)' },
      { tier: 'shell', key: 'rail#rear', group: 'rail', reason: 'mock element not drawn' },
    ]);
    // no rail on either side (a page with no rail row, the mock's rail.off): no row
    expect(shellPairs({ rest: { rail: null } } as never, { rest: els([]) } as never).unpaired).toEqual([]);
  });
  it('T-N3 the measure feeds the job option to the harness (the one-option page draws only the shown option) and reads the probes from state()', () => {
    const src = stripComments(fs.readFileSync(path.join(ROOT, 'tests/e2e/report-compare.measure.ts'), 'utf8'));
    expect(src).toContain('PAGE_STATES.has(job.appPage.page) ? job.option : undefined');
    expect(src).toContain('tool.SHELL_PROBES');
    // the rest scene is read before the hit pass, whose scrollIntoView moves the chip strips (Harness-Fidelity-Grounder follow-up); the view carries the
    // server's counts and planted scenes (Harness-Fidelity-Grounder Q1, Q2: lookup-flow.ts:184-185, :194-196) with the mock's roof read at run time
    expect(src.indexOf('const restShell = await ap.evaluate(collectAppShell)')).toBeGreaterThan(-1);
    expect(src.indexOf('const restShell = await ap.evaluate(collectAppShell)')).toBeLessThan(src.indexOf('const hit = await measureHits(ap, app.controls)'));
    expect([src.includes('response_fixture'), src.includes("flat: 'flat_or_shallow_roof'"), src.includes('ROOF_CACHE')]).toEqual([true, true, true]);
    const route = stripComments(fs.readFileSync(path.join(ROOT, 'mobile/app/(auth)/report-compare.tsx'), 'utf8'));
    expect(route).toContain('option: at');
  });
  it('T-N4 the state screens: the mock keeps the chip strip and the rail hidden behind its not-found and error screens (visibility hidden, covered; lane probe), the app draws neither: ruled as the page groups (plan 5.10 and T-N1; G-C7-shell-rows item 7a)', () => {
    const un = (key: string) => ({ tier: 'shell', key, group: key.split('#')[0], reason: `app testID absent (${key})` });
    const keys = ['cats', 'rail', 'cats#nb', 'cats#ren', 'cats#rent', 'rail#flat', 'rail#suite', 'rail#rear', 'rail#six'];
    expect(keys.map((k) => ruledDiffOf(un(k), { ...DEFAULT_LAYOUT, state: 'nf' }, 'shell')?.ruling ?? null)).toEqual(Array(9).fill('plan 5.10 and T-N1; G-C7-shell-rows item 7a'));
    expect(keys.map((k) => ruledDiffOf(un(k), { ...DEFAULT_LAYOUT }, 'shell'))).toEqual(Array(9).fill(null)); // on a page a missing chip stays open
  });
  it('T-N5 at width 360 the rail and its chips sit lower by the picture card above (task-575 #26; Harness-Fidelity-Grounder Q3): top and bottom only, ruled open to task-575; any other measure stays open', () => {
    const row = (key: string, app: ReturnType<typeof box>) => ({ kind: 'pair', tier: 'shell', key, group: 'rail', testID: 'x', mock: box(16, 511, 86, 36), app });
    const at360 = { ...DEFAULT_LAYOUT, width: '360' };
    expect(['rail', 'rail#flat', 'rail#suite', 'rail#rear', 'rail#six'].map((k) => ruledOpenOf(row(k, box(16, 471, 86, 36)), at360, 'shell'))).toEqual(Array(5).fill('task-575'));
    expect([ruledOpenOf(row('rail#flat', box(16, 471, 86, 36)), { ...DEFAULT_LAYOUT }, 'shell'), ruledOpenOf(row('rail#flat', box(26, 471, 86, 36)), at360, 'shell'), ruledOpenOf(row('cats#nb', box(16, 471, 86, 36)), at360, 'shell')]).toEqual([null, null, null]);
  });
  // task-578 P8 (M2-Open-Rows-Grounder; orchestrator routing RR-1401 of 2026-12-24 for the rows owed to task-585 and task-575, RR-1379 L5: no ruling on them)
  it('T-N6 shell pairs mark a rail chip the app draws Coming soon (appSoon) and the chips after it (afterSoon)', () => {
    const els = (rows: Array<[string, number]>) => rows.map(([id, x]) => ({ testID: id, text: '', box: box(x, 565, 80, 36) }));
    const r = shellPairs({ rest: { 'rail#flat': box(16, 565, 86, 36), 'rail#suite': box(110, 565, 141, 36), 'rail#rear': box(260, 565, 117, 36) } } as never,
      { rest: els([['report-rail-flat-in', 16], ['report-rail-suite-in', 110], ['report-rail-suite-soon', 200], ['report-rail-rear-in', 380]]) } as never);
    expect(r.pairs.map((q) => [q.key, (q as { appSoon?: boolean }).appSoon === true, (q as { afterSoon?: boolean }).afterSoon === true])).toEqual([['rail#flat', false, false], ['rail#suite', true, false], ['rail#rear', false, true]]);
  });
  it('T-N7 the soon chips and the chips after them are ruled (RR-1382; RR-1388 item 3; M:934-935), at 360 and the l height with the card offset too; an unflagged chip stays open', () => {
    const row = (key: string, flag: string | null, mock: ReturnType<typeof box>, app: ReturnType<typeof box>) => ({ kind: 'pair', tier: 'shell', key, group: 'rail', testID: 'x', mock, app, ...(flag ? { [flag]: true } : {}) });
    const wide = row('rail#suite', 'appSoon', box(130, 565, 141, 36), box(131, 565, 241, 36));
    const after = row('rail#rear', 'afterSoon', box(280, 565, 135, 36), box(380, 565, 135, 36));
    const plain = row('rail#rear', null, box(280, 565, 135, 36), box(380, 565, 135, 36));
    const ruling = (r: unknown, l: Record<string, string>) => ruledDiffOf(r as never, { ...DEFAULT_LAYOUT, ...l }, 'shell')?.ruling ?? null;
    expect([ruling(wide, {}), ruling(after, {}), ruling(plain, {})].map((x) => (x === null ? null : x.includes('RR-1388 item 3')))).toEqual([true, true, null]);
    const low = row('rail#rear', 'afterSoon', box(280, 511, 135, 36), box(380, 471, 135, 36));
    expect([ruling(low, { width: '360' }) !== null, ruling(low, {}) === null, ruling(row('rail#suite', 'appSoon', box(110, 598, 161, 36), box(80, 567, 262, 36)), { height: 'l' }) !== null]).toEqual([true, true, true]);
  });
  it('T-N8 rows owed to other cards: the rail at the l height and card and wordmark at 360 (task-575 #27, #26); the Renovate rail and the chips on the renovation options (task-585); the bar heart at 360 text 100 and the o3 rail bottom at text 130 (task-575)', () => {
    const pairRow = (key: string, mock: ReturnType<typeof box>, app: ReturnType<typeof box>) => ({ kind: 'pair', tier: 'shell', key, group: key.split('#')[0], testID: 'x', mock, app });
    const un = (key: string) => ({ tier: 'shell', key, group: key.split('#')[0], reason: `app testID absent (${key})` });
    const at = (l: Record<string, string>) => ({ ...DEFAULT_LAYOUT, ...l });
    expect(ruledOpenOf(pairRow('rail', box(0, 592, 430, 48), box(0, 563, 430, 44)), at({ height: 'l' }), 'shell')).toBe('task-575');
    expect([ruledOpenOf(pairRow('card', box(0, 100, 360, 400), box(0, 100, 360, 360)), at({ width: '360' }), 'shell'), ruledOpenOf(pairRow('wordmark', box(16, 500, 60, 16), box(16, 460, 60, 16)), at({ width: '360' }), 'shell')]).toEqual(['task-575', 'task-575']);
    expect(['rail#option-r1', 'rail#option-r6', 'rail', 'cats', 'cats#nb', 'cats#rent'].map((k) => ruledOpenOf(un(k) as never, at({ option: 'o7' }), 'shell'))).toEqual(Array(6).fill('task-585'));
    expect(['rail', 'cats', 'cats#nb'].map((k) => ruledOpenOf(un(k) as never, at({ option: 'o1' }), 'shell'))).toEqual([null, null, null]);
    const heart = (app: ReturnType<typeof box>) => ({ kind: 'pair', tier: 'shell', key: 'topbar#heart', group: 'topbar', testID: 'report-track', mock: box(200, 10, 44, 44), app });
    expect([ruledOpenOf(heart(box(189.2, 8, 48, 48)), at({ width: '360' }), 'shell'), ruledOpenOf(heart(box(189.2, 8, 48, 48)), {...DEFAULT_LAYOUT}, 'shell'), ruledOpenOf(heart(box(170, 8, 48, 48)), at({ width: '360' }), 'shell')]).toEqual(['task-575', null, null]);
    const railLow = pairRow('rail', box(0, 489, 390, 48), box(0, 488, 390, 44));
    expect([ruledOpenOf(railLow, at({ text: '130', option: 'o3' }), 'shell'), ruledOpenOf(railLow, at({ text: '130', option: 'o1' }), 'shell')]).toEqual(['task-575', null]);
  });
  it('T-N9 the bar heart on a page at 768, text 130 to 200, up to 160 px off centre (the mock text-size mode): ruled (RR-1373 item 4, an orchestrator decision; M:1936-1938); the category chips about 1 px wider each stay open (for the operator, RR-1401)', () => {
    const heart = (app: ReturnType<typeof box>) => ({ kind: 'pair', tier: 'shell', key: 'topbar#heart', group: 'topbar', testID: 'report-track', mock: box(400, 10, 44, 44), app });
    // re-pin 2026-12-24 task-578 P8g (M2-Remaining-Rows-Grounder H1: centreMax 160 as the nf and err row; the shell run measured 158.7, 135.4 and 104.3 px). Prior: centreMax 10 (app x 375 judged).
    const page768 = (t: string, st = '0') => ({ ...DEFAULT_LAYOUT, text: t, state: st, width: '768' });
    expect([ruledDiffOf(heart(box(389.2, 8, 48, 48)), page768('130'), 'shell')?.ruling.includes('RR-1373 item 4') ?? null, ruledDiffOf(heart(box(241.3, 8, 48, 48)), page768('130', 'part'), 'shell')?.ruling.includes('RR-1373 item 4') ?? null, ruledDiffOf(heart(box(230, 8, 48, 48)), page768('130'), 'shell'), ruledDiffOf(heart(box(314.8, 8, 48, 48)), page768('100', 'long'), 'shell')]).toEqual([true, true, null, null]);
    const chip = { kind: 'pair', tier: 'shell', key: 'cats#rent', group: 'cats', testID: 'report-cat-rent', mock: box(429.36, 110, 122.42, 44), app: box(431.17, 110, 123.33, 44) };
    expect([ruledOpenOf(chip, { ...DEFAULT_LAYOUT }, 'shell'), ruledDiffOf(chip, { ...DEFAULT_LAYOUT }, 'shell')]).toEqual([null, null]);
  });
});
