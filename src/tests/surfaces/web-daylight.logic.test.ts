// SPEC LINK: docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-61 (every MaxBLD web page draws from ONE class table, and it is
//            Daylight; the page key look is retired), FE-62 N2 (Inter on the MaxBLD web pages, the parcel-tool layout only);
//            docs/specs/02-web-admin/126_maxbld_surface_standard.md §11b.4; docs/specs/00-architecture/117_maxbld_brand.md §3.4 dated note 2026-11-29.
//
// task-474 McWeb card 9 (PLAN-474-v1 T2; RR-0546, operator, verbatim: "All web is done in Daylight.  Every web or app page is in Dayligtht - no
// confusion"; RR-0558: "There are no dark pages - stop creating them - there is only daylight"). The lock of FE-61:
//   (1) no file among the two web bindings and src/app/(maxbld)/parcel-tool/** (the sign-in pages, terms-accept, the plain pages, the search page),
//       and no text of LoginForm's renderMaxbld (sliced by its function boundaries: the Buildo branch of the shared file keeps its own classes),
//       holds a dark class (zinc-, bg-black, text-white, amber-500) or a dark scheme;
//   (2) no web golden of a MaxBLD page holds one either;
//   (3) the static page schema has no `look`, and a page carrying one is refused;
//   (4) every class naming report-* resolves to a key of src/app/globals.css;
//   (5) the parcel-tool layout loads Inter at 400, 600, 700 and 800 (next/font/google) and src/app/layout.tsx (shared with Buildo) does not.
// Each check has its planted case: a text-zinc-300 put back, a page with look, an unknown report-* token.
import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { staticWebTree, type StaticPage } from '@/components/surfaces/web/StaticBinding';
import schema from '../../../scripts/surfaces/_schema/static-page.schema.json';

const ROOT = path.resolve(__dirname, '../../..');
const read = (rel: string): string => fs.readFileSync(path.join(ROOT, rel), 'utf8');
const walk = (rel: string): string[] => fs.readdirSync(path.join(ROOT, rel), { withFileTypes: true }).flatMap((e) => {
  const r = path.posix.join(rel, e.name);
  return e.isDirectory() ? walk(r) : [r];
});

/** The dark forms: a dark class, or a forced dark colour scheme. */
const DARK: Array<[RegExp, string]> = [
  [/zinc-/, 'a zinc class'],
  [/\bbg-black\b/, 'bg-black'],
  [/\btext-white\b/, 'text-white'],
  [/amber-500/, 'amber-500 (the Daylight amber is report-amber)'],
  [/forceColorScheme="dark"|scheme="dark"|scheme:\s*'dark'|color-scheme:\s*dark/, 'a dark colour scheme'],
];
const darkIn = (text: string): string[] => DARK.filter(([re]) => re.test(text)).map(([, why]) => why);

/** The MaxBLD branch of the shared sign-in form: from `function renderMaxbld(` to the next function at the same indent. */
const renderMaxbld = (): string => {
  const t = read('src/components/auth/LoginForm.tsx');
  const start = t.indexOf('  function renderMaxbld(');
  const end = t.indexOf('\n  async function ', start + 1);
  if (start < 0 || end < 0) throw new Error('renderMaxbld not found');
  return t.slice(start, end);
};

const SCANNED = (): string[] => [
  'src/components/surfaces/web/StaticBinding.tsx',
  'src/components/surfaces/web/SearchBinding.tsx',
  ...walk('src/app/(maxbld)/parcel-tool').filter((f) => /\.(tsx?|css)$/.test(f)),
];

describe('FE-61 (1) no dark class or dark scheme in the MaxBLD web code', () => {
  it('the two web bindings and every file under parcel-tool hold none (non-vacuous: the sign-in pages and terms-accept are in the walk)', () => {
    const files = SCANNED();
    expect(files).toContain('src/app/(maxbld)/parcel-tool/terms-accept/TermsAcceptClient.tsx');
    expect(files).toContain('src/app/(maxbld)/parcel-tool/layout.tsx');
    for (const f of files) expect([f, darkIn(read(f))]).toEqual([f, []]);
  });
  it('the MaxBLD branch of LoginForm holds none', () => {
    const t = renderMaxbld();
    expect(t).toContain("t['login.forgot']");
    expect(darkIn(t)).toEqual([]);
  });
  it('RED (planted): a text-zinc-300 put back, bg-black, text-white, amber-500 and a dark scheme are each caught', () => {
    expect(darkIn('<p className="mt-2 text-zinc-300">')).toEqual(['a zinc class']);
    expect(darkIn('bg-black text-white bg-amber-500')).toEqual(['bg-black', 'text-white', 'amber-500 (the Daylight amber is report-amber)']);
    expect(darkIn('<ColorSchemeScript forceColorScheme="dark" />')).toEqual(['a dark colour scheme']);
  });
});

describe('FE-61 (2) no web golden of a MaxBLD page holds a dark class', () => {
  const goldens = (): string[] => walk('src/tests/fixtures/surfaces').filter((f) => /\/(web_[a-z_]+|mobile_parcel_search)\/[a-z_]+\.web\.json$/.test(f));
  it('every web golden of web_* and the web search page is free of them (non-vacuous)', () => {
    const g = goldens();
    expect(g.length).toBeGreaterThanOrEqual(19);
    expect(g).toContain('src/tests/fixtures/surfaces/web_landing/static.web.json');
    expect(g).toContain('src/tests/fixtures/surfaces/mobile_parcel_search/static.web.json');
    for (const f of g) expect([f, darkIn(read(f))]).toEqual([f, []]);
  });
});

describe('FE-61 (3) the page key look is retired', () => {
  it('the schema has no look; no page of the page table carries one', () => {
    expect(Object.keys(schema.$defs.page.properties)).toEqual(['sections']);
    expect(read('scripts/surfaces/_schema/static-page.json')).not.toMatch(/"look"\s*:/);
  });
  it('RED (planted): a page carrying look, of any value, is refused by the binding', () => {
    const sections = [{ kind: 'prose', id: 'p', parts: [{ role: 'title', content: 'x.title' }] }];
    expect(() => staticWebTree({ sections } as StaticPage)).not.toThrow();
    for (const look of ['daylight', 'dark']) expect(() => staticWebTree({ sections, look } as unknown as StaticPage)).toThrow('a page is { sections: [...] }');
  });
});

describe('FE-61 (4) every report-* class resolves to a key of globals.css', () => {
  const css = read('src/app/globals.css');
  const keys = new Set([...css.matchAll(/--(?:color|shadow)-(report-[a-z0-9-]+)\s*:/g)].map((m) => m[1]));
  const used = (text: string): string[] => [...text.matchAll(/(?:^|[\s"'`:])(?:bg|text|border|outline|ring|shadow|accent|fill|stroke|divide|decoration)-(report-[a-z0-9-]+)/g)].map((m) => m[1] as string);
  it('the bindings, the parcel-tool tree and renderMaxbld name only declared report-* keys (non-vacuous)', () => {
    const all = [...SCANNED().map(read), renderMaxbld()].flatMap(used);
    expect(all).toContain('report-page');
    for (const k of all) expect([k, keys.has(k)]).toEqual([k, true]);
  });
  it('RED (planted): an unknown report-* token is caught', () => {
    expect(used('className="bg-report-nope"').map((k) => keys.has(k))).toEqual([false]);
  });
});

describe('FE-62 N2 Inter on the MaxBLD web pages only', () => {
  it('the parcel-tool layout loads Inter at 400, 600, 700 and 800 through next/font/google; the shared root layout does not', () => {
    const web = read('src/app/(maxbld)/parcel-tool/layout.tsx');
    expect(web).toMatch(/import \{ Inter \} from 'next\/font\/google';/);
    expect(web).toMatch(/weight:\s*\['400',\s*'600',\s*'700',\s*'800'\]/);
    expect(read('src/app/layout.tsx')).not.toMatch(/next\/font\/google|\bInter\(/);
  });
});
