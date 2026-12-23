// SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md §11b.3 (web_landing, dated note 2026-11-11 MF-76), §11b.2, §0b items 5, 8 and 11,
//            docs/specs/02-web-admin/128_surface_standard_policy.md §4 (dated note 2026-11-11: a STATIC page may read declared stored values on the
//            server), docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-05, FE-13, FE-34, FE-35, FE-36, FE-37,
//            docs/specs/01-pipeline/88_parcel_cost_model.md §3 (the cost sources), .cursor/MCBYLAWS-QUEUE.md (the increments table).
//
// MF-76 · McFrontend queue · lane E. The landing locks (plan ~/Buildo-scratch/mcfrontend/MF-46/plan.md v3 §4 T1-T15 as folded by §12, §13a, §13b;
// operator D-1 (a), D-2 (a), D-3 (a) "3 y", D-5 (a), D-6 (a), "include all the build scenarios", and the landing v9 rulings). Cases:
//   T1  the contract: the landing pages validate; degraded = static minus the citywide group and the demo; RED: a number as a value, an unknown
//       kind, a typed text, a value on a bare role, an href on a term, a two-parameter query, an off-origin href; the binding throws on an accent
//       before its title, a price without per and tax, a per without a price, a part outside a plan box and a bad read name;
//   T2  the claims lock (MF-62's lock words, ported) over the content and every server value text; no digit outside {value}, the ruled disclaimer
//       exempt as an exact string; RED: "AI-powered", a typed "34", "Processing 1 of 5";
//   T3  one source: the citywide figures are MF-62's templates filled from the stored row (and equal the demo's lines), the rules count is
//       universe.lock.json, the scenario count and list come from one declaration whose rows exist in the increments table, the cost sources are
//       the Spec 88 table's names, the allowances are the settings; a missing row or a zero leaves the whole group out; RED for each;
//   T4  pricing text: a price is always followed by "/ month" and "CAD, plus HST"; RED: "Plus GST", a typed "$29";
//       task-466 McWeb card 7 (dated 2026-11-28; PLAN-466-v1 B4, T10; RR-0541 "use the existing stripe prices"; MF-86 D-3 c): the Basic and Pro boxes show the amounts saved with the Stripe price ids (a server read, never typed),
//       the trial box its length and the "Then Basic" line, Pro its allowance; a missing amount leaves that box without its three price lines.
//   T5  links: every href is a public host-table row with a page behind it, an anchor that exists, or a declared plan key; RED: /contact, a plan
//       not declared;
//   T7  the disclaimer: verbatim in the hero and the footer, from one key; RED: one changed character;
//   T8  the sample tree: rebuilt by the generator it equals the committed file; RED: a hand edit;
//   T9  reduced motion and the reveal: the CSS block of the sample (opacity only, one run, :target and reduce motion at once); RED: infinite,
//       display none;
//   T10 the route: the internal page is a static segment under (static), public, no gate, read per request;
//   T14 a reader that throws: the page still builds (degraded, no allowance parts), one logError per failed read, never a throw;
//   T15 no cookie for a signed-out GET / on maxbld.ca (the real session refresh, no session).
import { afterEach, describe, expect, it, vi } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { NextRequest } from 'next/server';
import Ajv2020Module from 'ajv/dist/2020.js';
import { matchMaxbldRoute } from '@/lib/auth/host-policy';
import * as logger from '@/lib/logger';
import { staticWebTree, type StaticPage } from '@/components/surfaces/web/StaticBinding';
import { citywideLines } from '@/lib/parcels/what-we-checked';
import { REPORT_CHECK_KEYS } from '@/lib/parcels/report-check-pace';
import { alertView, citywideTexts, fileValues, LANDING_OPTION_ROWS, LANDING_READS, landingMetadata, optionsView, readCitywide, readLanding, sampleBigger, sampleNearby, sampleView, scenarioList } from '@/lib/surfaces/maxbld-landing';
import { applyIllustrative, capturePages, captureLandingSample, LANDING_SAMPLE, PAGE_GOLDEN_DIR } from '../../../scripts/surfaces/report-page-capture';
import { buildPage } from '@/lib/surfaces/report/core';
import { reportCtx } from '@/lib/surfaces/report/data';
import { FIXTURE_LIMITS, FIXTURE_ROW, fixtureDb } from './web-landing-fixture';
import { tidyPlans } from '@/lib/surfaces/maxbld-static';

type Json = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any -- JSON documents
const ROOT = process.cwd();
const rj = (p: string): Json => JSON.parse(fs.readFileSync(path.join(ROOT, p), 'utf8'));
const DIR = 'scripts/surfaces/parcel_product/F06/surfaces';
const SCHEMA = rj('scripts/surfaces/_schema/static-page.schema.json');
const TABLE = rj('scripts/surfaces/_schema/static-page.json');
const CONTENT = rj(`${DIR}/web_landing.content.json`) as Record<string, string>;
const SCENARIOS = rj(`${DIR}/web_landing.scenarios.json`);
const SOURCES = rj(`${DIR}/web_landing.cost-sources.json`);
const PRESENTATION = rj('scripts/surfaces/_schema/report-presentation.json');
const UNIVERSE = rj('scripts/seeds/bylaw/universe.lock.json');
const STATIC = TABLE.pages.web_landing.static as StaticPage;
const DEGRADED = TABLE.pages.web_landing.degraded as StaticPage;
// Ruling L-R3 (landing v9 rulings R2, 2026-11-11, "2. add not legal advice as well"), verbatim.
const LEGAL = 'This is an estimate, not 100% accurate. Not legal advice. Confirm with a lot survey and the City.';
const Ajv2020 = ((Ajv2020Module as unknown as { default?: unknown }).default ?? Ajv2020Module) as new (o: Json) => { compile: (s: Json) => ((d: unknown) => boolean) & { errors?: unknown[] } };
const validate = new Ajv2020({ allErrors: true, strict: true }).compile(SCHEMA);
const clone = <T,>(x: T): T => JSON.parse(JSON.stringify(x)) as T;
const parts = (p: StaticPage): Json[] => p.sections.flatMap((s) => s.parts as Json[]);
afterEach(() => { vi.restoreAllMocks(); });

describe('T1 the contract (static page kinds, values as reads)', () => {
  it('the two landing pages validate; degraded is static without the citywide group and the demo', () => {
    expect([validate(TABLE), validate.errors ?? null]).toEqual([true, null]);
    const strip = clone(STATIC);
    for (const s of strip.sections) s.parts = s.parts.filter((p) => p.role !== 'checked' && p.role !== 'demo');
    expect(DEGRADED).toEqual(strip);
    expect(STATIC.sections.map((s) => s.kind)).toEqual(['hero', 'items', 'figures', 'items', 'plans', 'footer']);
  });
  it('every value a part names is a declared read', () => {
    const named = parts(STATIC).filter((p) => p.value !== undefined).map((p) => p.value as string);
    expect([...new Set(named)].sort()).toEqual([...LANDING_READS].sort());
  });
  it('RED: each planted contract defect is refused by the schema', () => {
    const hero = (t: Json): Json => t.pages.web_landing.static.sections[0].parts; // the parts array, untyped JSON
    const plants: Array<[string, (t: Json) => void]> = [
      ['a number as a value', (t) => { hero(t).find((p: Json) => p.value === 'trial_reports').value = 20; }],
      ['a price typed as a number', (t) => { hero(t)[5].content = 9.99; }],
      ['an unknown kind', (t) => { t.pages.web_landing.static.sections[1].kind = 'cards'; }],
      ['a typed text', (t) => { hero(t)[5].text = 'Lot Intelligence'; }],
      ['a value on a bare role', (t) => { hero(t).find((p: Json) => p.role === 'demo').value = 'scenarios'; }],
      ['content on a bare role', (t) => { hero(t).find((p: Json) => p.role === 'demo').content = 'hero.cta'; }],
      ['an href on a term', (t) => { hero(t).find((p: Json) => p.role === 'term').href = '/signup'; }],
      ['a link with two query parameters', (t) => { hero(t)[0].href = '/signup?plan=basic&x=1'; }],
      ['an off-origin href', (t) => { hero(t)[0].href = '//evil.com'; }],
      ['a group off the checked role', (t) => { hero(t)[5].group = 'citywide'; }],
    ];
    for (const [why, f] of plants) { const t = clone(TABLE); f(t); expect([why, validate(t)]).toEqual([why, false]); }
  });
  it('RED: the binding refuses an accent before its title, a price without per and tax, a per without a price, a part outside a box, a bad read', () => {
    const page = (f: (p: Json) => void): (() => unknown) => { const p = clone(STATIC) as unknown as Json; f(p); return () => staticWebTree(p as StaticPage); };
// task-474 (dated 2026-11-29; PLAN-474-v1 Group C): the plans section opens with the offer line (two emphasis and one intro), so each plant moves three parts down.
    const plans = (p: Json): Json[] => p.sections[4].parts;
    expect(page((p) => { const h = p.sections[0].parts; const t = h.findIndex((x: Json) => x.role === 'title'); [h[t], h[t + 1]] = [h[t + 1], h[t]]; })).toThrow('an accent follows the title');
    expect(page((p) => { plans(p).splice(5, 0, { role: 'price', content: 'plans.trial.name', value: 'trial_reports' }); })).toThrow('a price is followed by its per and tax parts');
    expect(page((p) => { plans(p).splice(5, 0, { role: 'per', content: 'plans.trial.name' }); })).toThrow('a per sits between its price and its tax');
    expect(page((p) => { plans(p).splice(4, 0, { role: 'tick', content: 'plans.trial.tick', value: 'trial_reports' }); })).toThrow('a tick outside a box');
    expect(page((p) => { p.sections[0].parts[8].value = 'Trial-Reports'; })).toThrow('is not a declared read name');
    // The good order passes: price, per, tax.
    expect(page((p) => { plans(p).splice(5, 0, { role: 'price', content: 'plans.trial.tick', value: 'trial_reports' }, { role: 'per', content: 'plans.trial.name' }, { role: 'tax', content: 'plans.trial.note' }); })).not.toThrow();
  });
});

// ---- T2 the claims lock (MF-62's lock words, src/tests/surfaces/report-checked.logic.test.ts C2, ported; Competition Act s.74.01) -----------------
const BANNED: Array<[string, RegExp]> = [
  ['satellite or aerial (D-3 a: no imagery held)', /satellite|aerial|orthoimag/i],
  ['updated or latest (cost rates are dated, not updated)', /\bupdated?\b|\blatest\b|\bup[- ]to[- ]date\b/i],
  ['live-progress word (past tense only; the work was done before)', /\b(checking|reviewing|scanning|analy[sz]ing|searching|examining|measuring|loading|real[- ]time|live)\b/i],
  ['chatbot or AI comparison (no prior test, s.74.01(1)(b))', /\bAI\b|\bA\.I\.|artificial intelligence|chat ?bot|chatgpt|\bGPT\b|\bLLM\b|machine learning|more (accurate|trustworthy|reliable) than/i],
  ['endorsement or guarantee (no City endorsement, no guarantee, s.74.01(1)(a))', /certified|official|approved by|endorsed|guarantee|verified|100 ?%|accurate/i],
  ['progress verb (past tense only)', /\b(processing|calculating|verifying|inspecting|computing|crunching)\b/i],
  ['freshness claim (data is dated, not current)', /\bcurrent\b|\brefreshed\b|\bfresh\b|\bnew data\b/i],
  ['imagery or survey claim (none held, D-3 a)', /drone|survey|imagery|street ?view|camera/i],
  ['the old report name (R1: The Building Possibilities Report)', /\bBuild Possibilities\b/i],
  // The landing's own (plan v3 §3.6): no "every scenario", no "high confidence", no coverage claim beyond Toronto lots.
  ['every-scenario or confidence claim', /every scenario|all scenarios|high confidence|any (Toronto )?lot\b/i],
];
export const claimsProblems = (texts: Record<string, string>): string[] => {
  const out: string[] = [];
  for (const [k, t] of Object.entries(texts)) {
    if (t === LEGAL) continue; // the ruled disclaimer, exempt as an exact string only (plan v3 §12 fold 24)
    for (const [why, re] of BANNED) if (re.test(t)) out.push(`${k}: ${why}`);
    if (/\d/.test(t.split('{value}').join(''))) out.push(`${k}: a digit outside {value} (FE-05: numbers are read, never typed)`);
  }
  return out;
};
describe('T2 the claims lock', () => {
  it('the content and every server text of the page (values excluded from the digit rule) are clean', async () => {
    expect(claimsProblems(CONTENT)).toEqual([]);
    const l = await readLanding(fixtureDb('ok'));
    const words = Object.fromEntries(Object.entries(l.values).map(([k, v]) => [k, v.replace(/[\d,]+/g, '{value}')]));
    expect(claimsProblems(words)).toEqual([]);
  });
  it('MF-76 OUTPUT compliance F12: the sample report texts carry no banned claim word (the report keeps its ruled confidence words)', () => {
    const sample = fs.readFileSync(path.join(ROOT, 'scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json'), 'utf8');
    const texts = [...sample.matchAll(/"text": "((?:[^"\\]|\\.)*)"/g)].map((m) => m[1] as string);
    expect(texts.length).toBeGreaterThan(20);
    const banned = /\b(AI|satellite|aerial|every scenario|updated|latest|guarantee|guaranteed|more accurate than|ChatGPT|LLM)\b/i;
    // task-553 (MF-140 C2, dated 2026-12-20; RR-1192 item 3, RR-1195, Spec 126 EI-D7 item 13): the ruled Building bigger note denies a guarantee, so it is exempt as an exact string only,
    // as LEGAL is in claimsProblems; prior check: no exemption (the note was not in the sample). Any other text with the word, or the note with more words, still fails.
    const HOW_NOTE = 'Approval is not guaranteed.';
    const f12 = (ts: string[]): string[] => ts.filter((t) => t !== HOW_NOTE && banned.test(t));
    expect(f12(texts)).toEqual([]);
    expect(banned.test('AI estimate')).toBe(true);
    expect(f12([HOW_NOTE, 'Approval is guaranteed.', `${HOW_NOTE} Approval is guaranteed.`, 'Guaranteed approval.'])).toEqual(['Approval is guaranteed.', `${HOW_NOTE} Approval is guaranteed.`, 'Guaranteed approval.']);
  });
  it('RED: "AI-powered", a typed 34, "Processing 1 of 5", a changed disclaimer losing its exemption', () => {
    expect(claimsProblems({
      a: 'AI-powered lot reports', b: '34 cost sources researched', c: 'Processing 1 of 5', d: LEGAL.replace('City.', 'City'),
    })).toEqual([
      'a: chatbot or AI comparison (no prior test, s.74.01(1)(b))',
      'b: a digit outside {value} (FE-05: numbers are read, never typed)',
      'c: progress verb (past tense only)', 'c: a digit outside {value} (FE-05: numbers are read, never typed)',
      'd: endorsement or guarantee (no City endorsement, no guarantee, s.74.01(1)(a))', 'd: imagery or survey claim (none held, D-3 a)',
      'd: a digit outside {value} (FE-05: numbers are read, never typed)',
    ]);
  });
});

// ---- T3 one source --------------------------------------------------------------------------------------------------------------------------
const INC_TABLE = (): Set<string> => {
  const q = fs.readFileSync(path.join(ROOT, '.cursor/MCBYLAWS-QUEUE.md'), 'utf8').split('\n');
  const at = q.findIndex((l) => l.startsWith('## Increments'));
  const rows = new Set<string>();
  for (let i = at + 1; i < q.length && !q[i]?.startsWith('## '); i++) { const m = /^\| (\w+) \|/.exec(q[i] ?? ''); if (m && m[1] !== '#') rows.add(m[1] as string); }
  return rows;
};
export const scenarioProblems = (doc: Json, rows: Set<string>): string[] => {
  const out: string[] = [];
  for (const s of doc.scenarios as Json[]) {
    const ids = String(s.increment).split('-');
    for (const id of ids) if (!rows.has(id)) out.push(`${s.key}: increment row ${id} is not in the increments table`);
    if (typeof s.label !== 'string' || s.label === '' || /\d/.test(s.label)) out.push(`${s.key}: a label is words`);
  }
  return out;
};
const specSources = (): Array<{ name: string; lines: string[] }> => {
  const t = fs.readFileSync(path.join(ROOT, 'docs/specs/01-pipeline/88_parcel_cost_model.md'), 'utf8').split('\n');
  const i = t.findIndex((l) => l.includes('| Primary sources (2025–26) |'));
  const m = new Map<string, string[]>();
  for (let j = i + 2; t[j]?.startsWith('|'); j++) {
    const cells = (t[j] as string).split('|');
    const line = (cells[1] ?? '').trim();
    for (const n of (cells[5] ?? '').replace(/\([^)]*\)/g, '').split(/[;,]/).map((x) => x.replace(/^\s*\+\s*/, '').trim()).filter((x) => /^[A-Z0-9]/.test(x))) {
      m.set(n, [...(m.get(n) ?? []), line]);
    }
  }
  return [...m].map(([name, lines]) => ({ name, lines }));
};
describe('T3 one source per number', () => {
  it('the citywide figures are MF-62 templates filled from the stored row, equal to the demo lines; the rules count is universe.lock.json', async () => {
    const lines = citywideLines(FIXTURE_ROW, UNIVERSE.rows);
    const texts = citywideTexts(lines);
    const tpl = PRESENTATION.states.checked.lines.citywide as Record<string, string>;
    // task-474 walk fix step 2c (dated 2026-11-30; landing-v11/src.html:268-272, a big number over a small label): each template is split at its one
    // slot on the server into the value (checked.citywide.<k>) and the label (checked.citywide.<k>.label); the two joined are the demo line. Prior pin:
    // one key per line, the filled template, equal to the demo line.
    expect(Object.keys(texts)).toEqual(Object.keys(tpl).flatMap((k) => [`checked.citywide.${k}`, `checked.citywide.${k}.label`]));
    expect(texts['checked.citywide.regulations']).toBe(Number(UNIVERSE.rows).toLocaleString('en-CA'));
    expect(texts['checked.citywide.regulations.label']).toBe(String(tpl.regulations).replace('{value}', '').trim());
    const l = await readLanding(fixtureDb('ok'));
    const demo = (l.report.demo?.checked?.groups[0]?.lines ?? []).map((x) => [x.key, x.text]);
    expect(Object.fromEntries(demo)).toEqual(Object.fromEntries(Object.keys(tpl).map((k) => [k, `${texts[`checked.citywide.${k}`]} ${texts[`checked.citywide.${k}.label`]}`])));
    // The labels are not copied into the landing's content (one home).
    for (const t of Object.values(tpl)) expect(Object.values(CONTENT)).not.toContain(t);
  });
  it('a missing row, a zero value or a partial row leaves the WHOLE group out (and the demo); RED: a partial row never renders 4 lines', async () => {
    for (const mode of ['no_row', 'zero'] as const) {
      vi.spyOn(logger, 'logWarn').mockImplementation(() => undefined);
      const l = await readLanding(fixtureDb(mode));
      expect([mode, l.state, Object.keys(l.values).filter((k) => k.startsWith('checked.')), l.report.demo]).toEqual([mode, 'degraded', [], undefined]);
      expect(parts(l.page).some((p) => p.role === 'checked' || p.role === 'demo')).toBe(false);
    }
    expect(citywideLines({ ...FIXTURE_ROW, coa_total: null }, UNIVERSE.rows)).toEqual([]);
    expect(await readCitywide(fixtureDb('zero'))).toEqual([]);
  });
  it('the scenario count and the hero list come from one declaration; every entry names an existing increments-table row', () => {
    const v = fileValues();
    expect(v.scenarios).toBe(String(SCENARIOS.scenarios.length));
    expect(v.scenario_list).toBe('detached houses, houseplexes, secondary suites, garden and laneway suites, and renovations');
    expect(scenarioList()).toBe(v.scenario_list);
    expect(scenarioProblems(SCENARIOS, INC_TABLE())).toEqual([]);
    expect(SCENARIOS.scenarios.map((s: Json) => s.increment)).toEqual(['1-2', '1-2', '3', '4', '5', '6']);
  });
  it('RED: an entry with increment 9b, a hero label not in the file, a typed count', () => {
    const bad = clone(SCENARIOS); bad.scenarios[2].increment = '9b';
    expect(scenarioProblems(bad, INC_TABLE())).toEqual(['houseplex: increment row 9b is not in the increments table']);
    expect(scenarioList([{ label: 'houseplexes' }, { label: 'mansions' }])).not.toBe(fileValues().scenario_list);
    expect(scenarioList(SCENARIOS.scenarios).split(', ').every((w: string) => SCENARIOS.scenarios.some((s: Json) => w.replace(/^and /, '') === s.label))).toBe(true);
    expect(Object.values(CONTENT).some((t) => /\b6\b/.test(t))).toBe(false);
  });
  it('the cost sources are the named sources of the Spec 88 section 3 table, each with its rate rows', () => {
    expect(SOURCES.sources).toEqual(specSources());
    expect(fileValues().cost_sources).toBe(String(specSources().length));
  });
  it('the allowances are the settings (migration 303 keys), server-formatted', async () => {
    const l = await readLanding(fixtureDb('ok'));
    expect([l.values.trial_reports, l.values.plan_reports]).toEqual([String(FIXTURE_LIMITS.parcel_tool_report_limit_trial), String(FIXTURE_LIMITS.parcel_tool_report_limit_plan)]);
    // task-466 McWeb card 7 (dated 2026-11-28; PLAN-466-v1 B4, T10; RR-0541 "use the existing stripe prices"; MF-86 D-3 c): + the Pro allowance, the trial length and the two amounts.
    expect([l.values.pro_reports, l.values.trial_length, l.values.price_basic, l.values.price_pro]).toEqual([String(FIXTURE_LIMITS.parcel_tool_report_limit_pro), '1 month', '$9.99', '$14.99']);
  });
});

// ---- T4 pricing text ------------------------------------------------------------------------------------------------------------------------
export const pricingProblems = (content: Record<string, string>, page: StaticPage): string[] => {
  const out: string[] = [];
  for (const [k, t] of Object.entries(content)) {
    if (/\$|\bCAD\b|\/ month|\bGST\b|\bHST\b/.test(t) && !/^plans\.|^hero\.after$/.test(k)) out.push(`${k}: price text outside the plans section and the hero post-trial line`);
    if (/\$\s*\d/.test(t)) out.push(`${k}: a typed price`);
    if (/\bGST\b|plus tax/i.test(t)) out.push(`${k}: the tax words are "CAD, plus HST" (L-R4)`);
  }
  for (const s of page.sections) s.parts.forEach((p, i) => {
    if (p.role !== 'price') return;
    if (content[s.parts[i + 1]?.content ?? ''] !== '/ month' || content[s.parts[i + 2]?.content ?? ''] !== 'CAD, plus HST') out.push(`${s.id}: a price without "/ month" and "CAD, plus HST"`);
    if (p.value === undefined) out.push(`${s.id}: a price that is not a server read`);
  });
  return out;
};
describe('T4 pricing text', () => {
  // task-466 McWeb card 7 (dated 2026-11-28; PLAN-466-v1 B4, T10; RR-0541 "use the existing stripe prices"; MF-86 D-3 c): prior case "no price is shown until the MF-47 Stripe reader exists" (the reader is readPlanDisplayPrices now).
  it('Basic and Pro each show a server-read price with "/ month" and "CAD, plus HST"; the trial box its length and the Then Basic line; no amount typed', () => {
    for (const page of [STATIC, DEGRADED]) {
      expect(pricingProblems(CONTENT, page)).toEqual([]);
      const plans = page.sections.find((s) => s.kind === 'plans') as StaticPage['sections'][number];
      expect(plans.parts.filter((p) => p.role === 'price').map((p) => p.value)).toEqual(['price_basic', 'price_pro']);
      // task-474 (dated 2026-11-29; PLAN-474-v1 Group C): + the offer line's trial_length.
      expect(plans.parts.filter((p) => p.value === 'trial_length' || p.value === 'pro_reports').map((p) => p.value)).toEqual(['trial_length', 'trial_length', 'pro_reports']);
      expect(plans.parts.some((p) => p.content === 'plans.trial.then' && p.value === 'price_basic')).toBe(true);
    }
    expect(Object.entries(CONTENT).filter(([, t]) => t !== LEGAL && /\d/.test(t.split('{value}').join(''))).map(([k]) => k)).toEqual([]); // the ruled disclaimer is exempt as an exact string (T2)
  });
  it('a missing amount leaves that box without its price, per and tax (and the trial box without its Then Basic line), never a throw', async () => {
    const l = await readLanding(fixtureDb('ok', { prices: { parcel_tool_price_display_pro: '' } }));
    const plans = l.page.sections.find((s) => s.kind === 'plans') as StaticPage['sections'][number];
    expect(plans.parts.filter((p) => p.role === 'price').map((p) => p.value)).toEqual(['price_basic']);
    expect(plans.parts.filter((p) => p.role === 'per' || p.role === 'tax')).toHaveLength(2);
    expect(plans.parts.filter((p) => p.role === 'name')).toHaveLength(4);
    expect(() => staticWebTree(l.page)).not.toThrow();
    const none = await readLanding(fixtureDb('ok', { prices: { parcel_tool_price_display_basic: '9.9', parcel_tool_price_display_pro: '' } }));
    const p2 = none.page.sections.find((s) => s.kind === 'plans') as StaticPage['sections'][number];
    expect(p2.parts.filter((p) => ['price', 'per', 'tax'].includes(p.role) || p.content === 'plans.trial.then')).toEqual([]);
    expect(tidyPlans(none.page)).toEqual(none.page);
  });
  it('RED (planted): a digit in a price content key is caught', () => {
    const c = { ...CONTENT, 'plans.price': '$9.99' };
    expect(pricingProblems(c, STATIC)).toContain('plans.price: a typed price');
  });
  it('RED: "Plus GST", a typed "$29", a price with no tax line', () => {
    const c = { ...CONTENT, 'plans.basic.price': '{value}', 'plans.basic.per': '/ month', 'plans.basic.tax': 'Plus GST', 'hero.term.card': 'From $29' };
    const p = clone(STATIC);
    (p.sections[4] as Json).parts.splice(9, 0, { role: 'price', content: 'plans.basic.price', value: 'plan_reports' }, { role: 'per', content: 'plans.basic.per' }, { role: 'tax', content: 'plans.basic.tax' });
    expect(pricingProblems(c, p)).toEqual([
      'hero.term.card: price text outside the plans section and the hero post-trial line', 'hero.term.card: a typed price',
      'plans.basic.tax: the tax words are "CAD, plus HST" (L-R4)',
      'pricing: a price without "/ month" and "CAD, plus HST"',
    ]);
  });
});

// ---- T5 links -------------------------------------------------------------------------------------------------------------------------------
const PAGES_ROOT = 'src/app/(maxbld)/parcel-tool';
const pageExists = (internal: string): boolean => {
  const rel = internal.replace(/^\/parcel-tool/, '');
  return [path.join(ROOT, PAGES_ROOT, rel, 'page.tsx'), path.join(ROOT, PAGES_ROOT, '(static)', rel, 'page.tsx')].some((f) => fs.existsSync(f));
};
export const linkProblems = (page: StaticPage): string[] => {
  const out: string[] = [];
  const anchors = new Set([...page.sections.map((s) => s.id), ...(parts(page).some((p) => p.role === 'sample') ? ['sample'] : [])]);
  const plans = new Set(Object.keys(CONTENT).filter((k) => /^plans\.\w+\.name$/.test(k)).map((k) => k.split('.')[1]));
  for (const p of parts(page).filter((x) => x.href !== undefined)) {
    const u = new URL(p.href as string, 'https://maxbld.ca');
    const row = matchMaxbldRoute(u.pathname);
    if (!row || row.routeClass !== 'public' || !row.internal || !pageExists(row.internal)) { out.push(`${p.href}: not a public host-table row with a page`); continue; }
    if (u.pathname === '/' && u.hash && !anchors.has(u.hash.slice(1))) out.push(`${p.href}: no such anchor on the page`);
    if (u.pathname === '/help' && u.hash && u.hash !== '#topic=enterprise') out.push(`${p.href}: not a help topic`);
    for (const [k, v] of u.searchParams) if (k !== 'plan' || u.pathname !== '/signup' || !plans.has(v)) out.push(`${p.href}: ${k}=${v} is not a declared plan key on /signup`);
  }
  return out;
};
describe('T5 every control is a real link', () => {
  it('every href is a public host-table row with a page behind it, an anchor that exists, or a declared plan key', () => {
    expect(linkProblems(STATIC)).toEqual([]);
    expect(linkProblems(DEGRADED)).toEqual([]);
    const hrefs = [...new Set(parts(STATIC).filter((p) => p.href).map((p) => p.href as string))].sort();
    // task-474 walk fix step 2b (dated 2026-11-30): + /#sample, the frame bar's Skip (an anchor that exists: the sample region); prior list without it.
    expect(hrefs).toEqual(['/', '/#how', '/#pricing', '/#sample', '/help', '/help#topic=enterprise', '/login', '/privacy', '/signup', '/signup?plan=basic', '/signup?plan=pro', '/terms']);
  });
  it('RED: /contact, a plan that is not declared, an anchor that does not exist', () => {
    const p = clone(STATIC);
    const links = (p.sections[4] as Json).parts.filter((x: Json) => x.role === 'link');
    links[0].href = '/contact'; links[1].href = '/signup?plan=gold'; (p.sections[0] as Json).parts[1].href = '/#faq';
    expect(linkProblems(p)).toEqual(['/#faq: no such anchor on the page', '/contact: not a public host-table row with a page', '/signup?plan=gold: plan=gold is not a declared plan key on /signup']);
  });
});

describe('T7 the disclaimer, verbatim, from one key', () => {
  it('the hero and the footer show footer.legal, which is the ruled short line', () => {
    expect(CONTENT['footer.legal']).toBe(LEGAL);
    const legal = parts(STATIC).filter((p) => p.role === 'legal');
    expect(legal.map((p) => p.content)).toEqual(['footer.legal', 'footer.legal']);
    expect(Object.entries(CONTENT).filter(([, t]) => /legal advice/i.test(t)).map(([k]) => k)).toEqual(['footer.legal']);
  });
  it('RED: one changed character is not the ruled line', () => {
    expect(LEGAL.replace('City.', 'City!')).not.toBe(CONTENT['footer.legal']);
  });
});

describe('T8 the sample tree is regenerated, never hand-edited', () => {
  it('the generator rebuilds the committed file byte for byte; the made-up address; the caption follows the sample', () => {
    expect(captureLandingSample(ROOT)).toBe(fs.readFileSync(path.join(ROOT, LANDING_SAMPLE), 'utf8'));
    const s = rj(LANDING_SAMPLE);
    expect([s.address, s.response_fixture.synthetic, s.surface]).toEqual(['24 Sample Avenue', true, 'web_landing']);
    const hero = parts(STATIC).map((p) => p.role);
    expect(hero[hero.indexOf('sample') + 1]).toBe('caption');
    expect(CONTENT['sample.caption']).toBe('Sample report. Address and figures are illustrative.');
  });
  it('RED: a hand edit of the committed tree differs from a rebuild', () => {
    const s = rj(LANDING_SAMPLE);
    s.rendered_tree.sections[0].parts[0].text = 'Edited';
    expect(`${JSON.stringify(s, null, 2)}\n`).not.toBe(captureLandingSample(ROOT));
  });
});

// task-474 RR-0602 (operator, 2026-11-30: "the sample report should have all fakes number to illustrate what a real one would look like"; RR-0603
// "exactly - you got it"): the landing sample reads as the artifact shows it (landing-v11/index.html :36-48 the sample data, :636-644 the steps):
// Option 1, 2, 3 with the artifact's names; Max build 1,650 and 4,137 (Option 1 not evaluated, as the artifact draws it); the alert figure 3,122;
// the nearby pill "Approved nearby · 12 Sample Ave". The values live in the sample file's own illustrative field (landing-only, data, no digit in
// content), applied by captureLandingSample after buildPage. The real report page capture (capturePages) is byte-identical to its committed goldens.
describe('task-474 RR-0602 the sample reads as the artifact', () => {
  it('the real report page goldens: capturePages rebuilds every committed golden byte for byte (the illustrative field is landing-only)', () => {
    const pages = capturePages(ROOT);
    expect(pages.size).toBeGreaterThan(0);
    for (const [name, text] of pages) expect(text, name).toBe(fs.readFileSync(path.join(ROOT, PAGE_GOLDEN_DIR, name), 'utf8'));
    const src = fs.readFileSync(path.join(ROOT, 'scripts/surfaces/report-page-capture.ts'), 'utf8');
    const pagesSrc = src.slice(src.indexOf('export const capturePages'), src.indexOf('export const LANDING_SAMPLE'));
    expect(pagesSrc).toContain('buildPage(g.response_fixture, reportCtx)');
    expect(pagesSrc).not.toMatch(/illustrative/i); // the real page capture never reads the landing field
    expect(src.match(/applyIllustrative\(buildPage/g)?.length).toBe(1); // applied once: the landing sample
  });
  // Session 9 (RR-0604 "The report should be the rull report with all options and no coming soo section"; RR-0609 "yes 8 options"; dated
  // 2026-11-30, supersedes the three-option pin): the sample is the full report: eight options in the operator's order, every one sized and filled
  // with illustrative values, the summary heading "8 options", no coming-soon section, and no pending, "not yet" or empty-dash text anywhere.
  // task-138 (MF-141 C2, dated 2026-12-20; RR-1227 supersedes RR-0609 for the sample report's listed options only, thirteen, prior eight; RR-0609 stands for the eight animated models and the phone loader; plan section 5 rows 27, 43 and 44): the sample lists thirteen options, the six renovation options own sections with the mock v25 figures (o9 authored)
  // and no label; prior: EIGHT (o7 'Renovation (Rear Addition)'), the heading '8 options', eight labels, sizes and max lines, the sections o1 to o8; prior titles
  // 'the option rows: all eight options, labels, names and illustrative max build values; Option 2 and 3 keep the artifact values' and 'the full report: the
  // option sections o1 to o8 in order, each titled; no coming-soon section; nothing pending, "not yet" or "—" anywhere'.
  const THIRTEEN = ['Detached House (Pitched Roof)', 'Detached House (Flat Roof)', 'Houseplex (4 Units)', 'House with a Secondary Suite', 'Garden Suite',
    'Laneway Suite', 'Addition Back', 'Addition Back/Up', 'Expand Envelope · Full', 'Full Gut Job', 'Basement Reno · With Underpinning', 'Basement Reno · No Underpinning', 'Houseplex (6 Units)'];
  it('the option rows: all thirteen options, seven labels (none on the six renovation options), names and illustrative max build values; Option 2 and 3 keep the artifact values', () => {
    const summary = sampleView().sections.find((x) => x.kind === 'summary');
    const by = (role: string): string[] => (summary?.parts ?? []).filter((p) => p.role === role).map((p) => p.text);
    expect(by('heading')).toEqual(['13 options']);
    expect(by('item.label')).toEqual(['Option 1', 'Option 2', 'Option 3', 'Option 4', 'Option 5', 'Option 6', 'Option 8']);
    expect(by('item.title')).toEqual(THIRTEEN);
    expect((summary?.parts ?? []).filter((p) => p.kind === 'ref' && p.role === 'item.value').map((p) => p.text))
      .toEqual(['2,480', '1,650', '4,137', '2,950', '1,280', '1,180', '540', '920', '1,180', '1,650', '780', '780', '5,420']);
    expect(by('item.max')).toEqual(Array(13).fill('Max build:'));
  });
  it('the full report: the option sections o1 to o6, o7, o9 to o13 and o8 in order, each titled; no coming-soon section; nothing pending, "not yet" or "—" anywhere', () => {
    const v = sampleView();
    const opts = v.sections.filter((x) => x.kind === 'option');
    expect(opts.map((x) => x.id)).toEqual(['o1', 'o2', 'o3', 'o4', 'o5', 'o6', 'o7', 'o9', 'o10', 'o11', 'o12', 'o13', 'o8']);
    expect(opts.map((x) => x.parts.find((p) => p.role === 'title')?.text)).toEqual(THIRTEEN);
    expect(v.sections.filter((x) => x.kind === 'coming_soon')).toEqual([]);
    const all = v.sections.flatMap((x) => x.parts.map((p) => ({ at: `${x.id}.${p.role}`, kind: p.kind, text: p.text })));
    expect(all.filter((p) => p.kind === 'pending')).toEqual([]);
    expect(all.filter((p) => /not yet|coming soon/i.test(p.text))).toEqual([]);
    expect(all.filter((p) => p.text === '—' || p.text === '')).toEqual([]);
    const row = (id: string, role: string): string | undefined => opts.find((x) => x.id === id)?.parts.find((p) => p.role === role)?.text;
    expect([row('o1', 'size.value'), row('o1', 'size.m2'), row('o8', 'size.value'), row('o8', 'cost.value')]).toEqual(['2,480', '230 m²', '5,420', '$2,710,000']);
  });
  // TA9 (task-554, MF-142; PLAN-554-v4 section 4 sample line, AC10, AC19; RR-0602 "the sample report should have all fakes number to illustrate what a real one would
  // look like"; RR-1227 Reading): the sample fills every Back figure it shows (14 on o7, 35 on the five) and the o7 figures agree with each other: footprint x
  // storeys is the size tile and Addition x Width is the footprint, within rounding; Rear is lot depth 28.40 m - front setback 6.00 m - an existing depth of
  // 12.00 m - Addition 4.32 m = 6.08 m. o7's own Width and Rear are not Option 1's.
  it('TA9: the Back figures of the six are filled and the o7 figures agree with the size tile; planted: a footprint off by a tenth fails', () => {
    const opts = sampleView().sections.filter((x) => x.kind === 'option');
    const vals = (id: string, f: string): string[] => (opts.find((x) => x.id === id)?.parts ?? []).filter((p) => p.role === `${f}.row.value`).map((p) => p.text);
    const m = (t: string): number => Number(/\(([\d.,]+) m²?\)|· ([\d.,]+) m²/.exec(t)?.slice(1).find((x) => x !== undefined)?.replace(/,/g, '') ?? NaN);
    const [add, width, rear, foot] = vals('o7', 'above');
    const [storeys, height, wall] = vals('o7', 'side');
    expect([add, width, rear, foot, storeys, height, wall]).toEqual(['14.2 ft (4.32 m)', '19.1 ft (5.81 m)', '19.9 ft (6.08 m)', '270 sq ft · 25 m²', '2', '18.2 ft (5.54 m)', '17.2 ft (5.24 m)']);
    const sheet = vals('o7', 'size').slice(4);
    expect(sheet).toEqual(['14.2 ft (4.32 m)', '19.1 ft (5.81 m)', '19.9 ft (6.08 m)', '270 sq ft (25 m²)', '2', '18.2 ft (5.54 m)', '17.2 ft (5.24 m)']);
    expect((opts.find((x) => x.id === 'o7')?.parts ?? []).filter((p) => p.role === 'size.row.sub').map((p) => p.text)).toEqual(['(estimated)']);
    const agree = (footSqft: number): boolean => Math.abs(footSqft * Number(storeys) - 540) <= 5 && Math.abs(m(add!) * m(width!) * 10.7639 - footSqft) <= 5;
    expect(agree(270)).toBe(true);
    expect(agree(297)).toBe(false);
    expect(Math.abs(28.4 - 6 - 12 - m(add!) - m(rear!))).toBeLessThan(0.006);
    expect([width === vals('o1', 'above')[2], rear === vals('o1', 'above')[5]]).toEqual([false, false]);
    for (const id of ['o9', 'o10', 'o11', 'o12', 'o13']) expect([id, [...vals(id, 'above'), ...vals(id, 'side')].filter((t) => /\d/.test(t)).length]).toEqual([id, 7]);
  });
  // task-520 (MF-125 round 1, EXTRA 1 of grounder Sonnet-Out-G520R1; plan section 7 test (9), dated 2026-12-11): the sample draws the By-laws that apply list on
  // Options 1 and 2 only (the clones drop it, report-page-capture.ts), each row a text, no dash or empty text.
  it('the By-laws that apply list is on Options 1 and 2 only, every part a text', () => {
    const opts = sampleView().sections.filter((x) => x.kind === 'option');
    expect(opts.filter((x) => x.parts.some((p) => p.role === 'bylaws.heading')).map((x) => x.id)).toEqual(['o1', 'o2']);
    for (const o of opts) for (const p of o.parts.filter((q) => q.role.startsWith('bylaws.'))) expect(p.text === '' || p.text === '\u2014', `${o.id} ${p.role}`).toBe(false);
  });
  // task-525 (MF-135 C2 (i); plan section 7 (13), dated 2026-12-11): the landing draws no concept gallery: its response sends no concepts key, a gal flag sent
  // true with no concepts builds nothing (buildPage's own flag), and a clone (Options 4 to 8) drops the gal and bp roles (report-page-capture.ts isGalleryRole).
  it('no gallery or See blueprint part on the landing; a sent gal flag or a concepts key cannot put one on a clone', () => {
    const gal = (v: { sections: Array<{ id: string; parts: Array<{ role: string }> }> }): string[] => v.sections.flatMap((x) => x.parts.filter((p) => /^(gal|bp)\./.test(p.role)).map((p) => `${x.id}.${p.role}`));
    expect(gal(sampleView())).toEqual([]);
    const s = rj(LANDING_SAMPLE);
    expect(Object.keys(s.response_fixture)).not.toContain('concepts');
    const flagged = { ...s.response_fixture, flags: { ...s.response_fixture.flags, gal_o1: true } };
    expect(gal(buildPage(flagged, reportCtx) as never)).toEqual([]);
    const gallery = rj('src/tests/fixtures/report-page/gallery.web.json').response_fixture.concepts;
    const planted = applyIllustrative(buildPage({ ...s.response_fixture, concepts: { o1: gallery.o1 } }, reportCtx), s.illustrative);
    const clones = (s.illustrative.options as Array<{ id: string; from?: string }>).filter((o) => o.from !== undefined).map((o) => o.id);
    expect(clones.length).toBeGreaterThan(0);
    expect(gal(planted as never).filter((x) => clones.includes(x.split('.')[0] as string))).toEqual([]);
    expect(gal(planted as never).some((x) => x.startsWith('o1.'))).toBe(true);
  });
  it('the alert card: its option is the one the sample names (Option 2, as the artifact), the figure 3,122 and the nearby 12 Sample Ave', () => {
    const row = alertView(sampleView()).sections[0]?.parts.map((p) => p.text);
    expect(row).toEqual(['Option 2', 'Detached House (Flat Roof)']);
    expect([sampleBigger(), sampleNearby()]).toEqual(['3,122', '12 Sample Ave']);
    expect(CONTENT['how.3.nearby']).toBe('Approved nearby · {value}');
    expect(CONTENT['how.3.nearby']).not.toMatch(/\d/);
  });
  it('RED (planted): a key that names no part throws; a part left pending or a cloned value left unfilled is refused', () => {
    const s = rj(LANDING_SAMPLE);
    const ill = s.illustrative;
    const raw = (): ReturnType<typeof buildPage> => buildPage(s.response_fixture, reportCtx); // the page as built, before the illustrative pass
    expect(() => applyIllustrative(raw(), { ...ill, sections: { ...ill.sections, o9: { label: 'Option 9' } } })).toThrow(/o9/);
    const o5 = { ...ill.options[4], parts: Object.fromEntries(Object.entries(ill.options[4].parts as Record<string, string>).filter(([k]) => k !== 'size.value')) };
    expect(() => applyIllustrative(raw(), { ...ill, options: ill.options.map((o: { id: string }) => (o.id === 'o5' ? o5 : o)) })).toThrow(/o5\.size\.value/);
    const noNote = Object.fromEntries(Object.entries(ill.common as Record<string, string>).filter(([k]) => k !== 'cost.panel.note'));
    expect(() => applyIllustrative(raw(), { ...ill, common: noNote })).toThrow(/left pending: .*o1\.cost\.panel\.note/);
    expect(() => applyIllustrative(raw(), ill)).not.toThrow();
    // task-132 (MF-119 C1b, dated 2026-12-18; round 1 regression#2): the stale-fill plant covers the common block too: the removed Basement fill put back
    // throws the unused-key error naming it (report-page-capture.ts, "illustrative keys name no part").
    expect(() => applyIllustrative(raw(), { ...ill, common: { ...ill.common, 'size.row.value#B9.6': 'Yes' } })).toThrow(/illustrative keys name no part: .*common\.size\.row\.value#B9\.6/);
  });
  // task-132 (MF-119 C1a and C1b, dated 2026-12-18; RR-0997, RR-1016, RR-0777 c): Options 1 to 3 carry one cost form (no cost badge or rate); Option 3 draws its
  // From above and From the side figures on the pitched arm, its landing name kept, the unit tile's sub line (incl. basement); Option 8, cloned from Option 3,
  // carries its own six-unit figures.
  it('task-132: Options 1 to 3 draw no cost badge or rate; Options 3 and 8 draw the new faces with their own fills', () => {
    const opts = sampleView().sections.filter((x) => x.kind === 'option');
    const parts = (id: string) => opts.find((x) => x.id === id)?.parts ?? [];
    for (const id of ['o1', 'o2', 'o3']) expect(parts(id).filter((p) => p.role === 'cost.badge' || p.role === 'cost.rate').map((p) => p.role), id).toEqual([]);
    const text = (id: string, role: string): string[] => parts(id).filter((p) => p.role === role).map((p) => p.text);
    expect(text('o3', 'title')).toEqual(['Houseplex (4 Units)']);
    expect(text('o3', 'unit.sub')).toEqual(['(incl. basement)']);
    expect(text('o3', 'above.row.value').slice(0, 2)).toEqual(['1,379 sq ft · 128 m²', '55.8 ft (17.00 m)']);
    expect(text('o8', 'above.row.value').slice(0, 2)).toEqual(['1,355 sq ft · 126 m²', '55.8 ft (17.00 m)']);
    expect(text('o3', 'side.row.value')).toEqual(['3', '3', '32.8 ft (10.00 m)', '24.6 ft (7.50 m)']);
    expect(text('o8', 'side.row.value')).toEqual(['4', '4', '39.4 ft (12.00 m)', '31.2 ft (9.50 m)']);
  });
});

// ---- T9 the reveal and reduced motion -------------------------------------------------------------------------------------------------------
const block = (css: string, start: RegExp): string => {
  const m = start.exec(css);
  if (!m) return '';
  let depth = 0;
  for (let i = css.indexOf('{', m.index); i < css.length; i++) {
    if (css[i] === '{') depth++;
    else if (css[i] === '}' && --depth === 0) return css.slice(m.index, i + 1);
  }
  return '';
};
export const revealProblems = (css: string): string[] => {
  const out: string[] = [];
  const at = css.indexOf('.landing-sample {');
  const all = at < 0 ? '' : css.slice(at);
  const base = block(all, /\.landing-sample\s*\{/);
  if (!/animation:[^;]*report-check-in[^;]*backwards/.test(base) || !/animation-delay:\s*var\(--reveal/.test(base)) out.push('sample: fades in at the server minimum --reveal, fill backwards');
  if (/infinite/.test(all)) out.push('no infinite animation');
  if (/display:\s*none|visibility:\s*hidden/.test(all)) out.push('opacity only (the sample stays in the accessibility tree)');
  // MF-76 OUTPUT compliance F2 (WCAG 2.4.7, 2.4.11): one rule for :target and :focus-within, so a focused sample is never invisible.
  if (!/animation:\s*none/.test(block(all, /\.landing-sample:target,\s*\.landing-sample:focus-within\s*\{/))) out.push('Skip (#sample) and a focus inside show it at once');
  if (!/\.landing-sample\s*\{\s*animation:\s*none/.test(block(all, /@media\s*\(prefers-reduced-motion:\s*reduce\)\s*\{/))) out.push('reduce motion shows it at once');
  return out;
};
describe('T9 the reveal and reduced motion', () => {
  const CSS = fs.readFileSync(path.join(ROOT, 'src/app/globals.css'), 'utf8');
  it('the sample block: opacity only, one run, at once on :target and under reduce motion', () => {
    expect(revealProblems(CSS)).toEqual([]);
  });
  it('RED: an infinite pulse, a display none, no reduce-motion rule', () => {
    expect(revealProblems(CSS.replace('animation: report-check-in 400ms ease-out backwards;\n  animation-delay: var(--reveal', 'animation: report-check-in 400ms ease-out backwards infinite;\n  animation-delay: var(--reveal'))).toEqual(['no infinite animation']);
    expect(revealProblems(CSS.replace('.landing-sample:focus-within {\n  animation: none;', '.landing-sample:focus-within {\n  display: none;'))).toEqual(['opacity only (the sample stays in the accessibility tree)', 'Skip (#sample) and a focus inside show it at once']);
    expect(revealProblems(CSS.replace('.landing-sample:target,\n.landing-sample:focus-within {', '.landing-sample:target {'))).toEqual(['Skip (#sample) and a focus inside show it at once']);
    expect(revealProblems(CSS.replace('@media (prefers-reduced-motion: reduce) {\n  .landing-sample { animation: none; }\n}', ''))).toEqual(['reduce motion shows it at once']);
  });
});

describe('T10 the route', () => {
  const MOUNT = 'src/app/(maxbld)/parcel-tool/(static)/home/page.tsx';
  it('the landing is a static segment under (static) (it wins over [parcelId]), public, no gate, read per request; its metadata is from content', () => {
    const text = fs.readFileSync(path.join(ROOT, MOUNT), 'utf8');
    expect(matchMaxbldRoute('/')).toEqual({ path: '/', match: 'exact', routeClass: 'public', internal: '/parcel-tool/home' });
    expect(pageExists('/parcel-tool/home')).toBe(true);
    const code = text.split('\n').filter((l) => !/^\s*\/\//.test(l)).join('\n'); // code lines only (the header names what the page never calls)
    expect(/require-parcel-tool-page|requireParcelToolPage|next\/headers|cookies\(/.test(code)).toBe(false);
    expect(/require-parcel-tool-page/.test("import { requireParcelToolPage } from '@/lib/auth/require-parcel-tool-page';")).toBe(true); // the scan is live
    expect(text).toMatch(/export const dynamic = 'force-dynamic';/);
    expect(landingMetadata()).toEqual({ title: 'MaxBLD Lot Intelligence', description: `Costed MaxBLD scenarios for the specific lot you enter: ${fileValues().scenario_list}.` });
  });
});

describe('T14b the demo failure branches (OUTPUT code reviewer 1; compliance F3 a)', () => {
  const demoOut = async (db: ReturnType<typeof fixtureDb>): Promise<{ demo: boolean; state: string; warns: number; errors: unknown[] }> => {
    const warn = vi.spyOn(logger, 'logWarn').mockImplementation(() => undefined);
    const err = vi.spyOn(logger, 'logError').mockImplementation(() => undefined);
    const l = await readLanding(db);
    return { demo: l.report.demo !== undefined, state: l.state, warns: warn.mock.calls.length, errors: err.mock.calls.map((c) => (c[2] as Json).read) };
  };
  it('a missing pace setting, a pace that leaves no room, a Skip delay above 0 and a throwing pace read each leave the demo out, page static, logged once', async () => {
    expect(await demoOut(fixtureDb('ok', { pace: { [REPORT_CHECK_KEYS.minMs]: undefined } }))).toEqual({ demo: false, state: 'static', warns: 1, errors: [] });
    vi.restoreAllMocks();
    expect(await demoOut(fixtureDb('ok', { pace: { [REPORT_CHECK_KEYS.minMs]: 1501, [REPORT_CHECK_KEYS.readyHoldMs]: 1500 } }))).toEqual({ demo: false, state: 'static', warns: 1, errors: [] });
    vi.restoreAllMocks();
    expect(await demoOut(fixtureDb('ok', { pace: { [REPORT_CHECK_KEYS.skipAfterMs]: 5000 } }))).toEqual({ demo: false, state: 'static', warns: 1, errors: [] });
    vi.restoreAllMocks();
    expect(await demoOut(fixtureDb('ok', { paceThrows: true }))).toEqual({ demo: false, state: 'static', warns: 0, errors: ['demo'] });
    vi.restoreAllMocks();
    expect(await demoOut(fixtureDb('ok'))).toEqual({ demo: true, state: 'static', warns: 0, errors: [] });
  });
});

describe('T14 a reader that throws', () => {
  it('the page still builds (degraded, no allowance parts), one logError per failed read, never a throw', async () => {
    const err = vi.spyOn(logger, 'logError').mockImplementation(() => undefined);
    const db = fixtureDb('throws');
    const l = await readLanding(db);
    expect(l.state).toBe('degraded');
    // task-474 (dated 2026-11-29; PLAN-474-v1 Group C): + sample_address, a committed-file value like the scenario list (FE-62 N4).
    // task-474 walk fix step 3A (RR-0601; dated 2026-11-30): + sample_bigger, the alert card's sample figure from the committed sample.
    // task-474 RR-0602 (dated 2026-11-30): + sample_nearby, the nearby pill's sample address from the sample's illustrative field. Prior pin: five keys.
    expect(Object.keys(l.values).sort()).toEqual(['cost_sources', 'sample_address', 'sample_bigger', 'sample_nearby', 'scenario_list', 'scenarios']);
    expect(parts(l.page).filter((p) => p.value !== undefined && !['scenario_list', 'scenarios', 'cost_sources', 'sample_address', 'sample_bigger', 'sample_nearby'].includes(p.value))).toEqual([]);
    expect(parts(l.page).filter((p) => p.role === 'per' || p.role === 'tax')).toEqual([]);
    // task-466 McWeb card 7 (dated 2026-11-28; PLAN-466-v1 B4, T10; RR-0541 "use the existing stripe prices"; MF-86 D-3 c): + the trial months and the saved amounts read (each logged once, its parts left out).
    expect(err.mock.calls.map((c) => (c[2] as Json).read).sort()).toEqual(['citywide', 'plan_prices', 'report_limits', 'trial_months']);
    expect(() => staticWebTree(l.page)).not.toThrow();
  });
  it('RED: with the readers healthy the allowance parts and the citywide group are there', async () => {
    const l = await readLanding(fixtureDb('ok'));
    // task-474 (dated 2026-11-29; PLAN-474-v1 Group C): + the offer line's trial_reports (prior: 2).
    expect([l.state, parts(l.page).filter((p) => p.value === 'trial_reports').length, parts(l.page).some((p) => p.role === 'checked')]).toEqual(['static', 3, true]);
  });
});

describe('T15 no cookie for a signed-out GET / on maxbld.ca', () => {
  it('the real middleware (session refresh included, no session) sets no cookie and rewrites to the landing', async () => {
    vi.stubEnv('NEXT_PUBLIC_SUPABASE_URL', 'https://example.invalid');
    vi.stubEnv('NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY', 'sb_publishable_fixture');
    const { middleware } = await import('@/middleware');
    const res = await middleware(new NextRequest('https://maxbld.ca/', { headers: { host: 'maxbld.ca' } }));
    expect(res.headers.get('set-cookie')).toBeNull();
    expect(res.cookies.getAll()).toEqual([]);
    expect(new URL(res.headers.get('x-middleware-rewrite') ?? 'https://x.invalid/').pathname).toBe('/parcel-tool/home');
    vi.unstubAllEnvs();
  });
});

// task-474 (MF-100; RR-0571 "yes to both - let me walk it", MORNING-DECISIONS.md:2949; Spec 126 §5.3 the server projects; FE-05): the three-row cap of the
// landing option rows is the server's: optionsView keeps the first LANDING_OPTION_ROWS items of the summary section (an item starts at each item.label),
// leaves every other section as it is, and readLanding sends it as report.options; the binding draws what it receives (no count in the binding).
describe('task-474: the server sends the landing option rows (report.options)', () => {
  type View = ReturnType<typeof sampleView>;
  const items = (v: View): string[] => v.sections.filter((s) => s.kind === 'summary').flatMap((s) => s.parts).filter((p) => p.role === 'item.label').map((p) => String(p.text));
  it('optionsView keeps at most three items; RED (planted): a summary of more than three items is cut to its first three, other sections untouched', () => {
    expect(LANDING_OPTION_ROWS).toBe(3);
    const v = sampleView();
    expect(v.sections.some((s) => s.kind === 'summary')).toBe(true);
    const more = (s: View['sections'][number]) => s.parts.filter((p) => p.role.startsWith('item.')).map((p) => ({ ...p, text: `${String(p.text)} x` }));
    const five = { ...v, sections: v.sections.map((s) => (s.kind === 'summary' ? { ...s, parts: [...s.parts, ...more(s)] } : s)) } as View;
    expect(items(five).length).toBeGreaterThan(LANDING_OPTION_ROWS);
    const cut = optionsView(five);
    expect(items(cut)).toEqual(items(five).slice(0, LANDING_OPTION_ROWS));
    expect(cut.sections.filter((s) => s.kind !== 'summary')).toEqual(five.sections.filter((s) => s.kind !== 'summary'));
  });
  it('readLanding sends report.options as the trimmed sample view', async () => {
    const l = await readLanding(fixtureDb('ok'));
    expect(l.report.options).toEqual(optionsView(sampleView()));
    expect(items(l.report.options as View).length).toBeLessThanOrEqual(LANDING_OPTION_ROWS);
  });
});

// task-519 (MF-122 C2; RR-0668 "the landing page the numbers just need to match asample report", RR-0667 reply 6 "none of the options should have Not yet or
// Not yet available", RR-0794 draft v3): the landing sample draws the named sample's four project cards on Options 1 to 4 (o4 is cloned from o1 and keeps its
// copied strip), their count equal to the answer's counts (3 approved, 1 refused); a clone beyond o4 (Options 5 to 8) carries no strip role and no "Not yet" text.
describe('task-519 the landing sample project strip', () => {
  const STRIP = /^nbr\.(recent|swipe|scroll|region|card\.)/;
  it('Options 1 to 4: four cards, newest first, 3 Approved and 1 Refused as the answer says; each strip named for its own option', () => {
    const opts = sampleView().sections.filter((x) => x.kind === 'option');
    for (const id of ['o1', 'o2', 'o3', 'o4']) {
      const ps = opts.find((x) => x.id === id)?.parts ?? [];
      expect(ps.filter((p) => p.role === 'nbr.card.address').map((p) => p.text), id).toEqual(['12 Sample Avenue', '18 Sample Avenue', '25 Sample Avenue', '31 Sample Avenue']);
      const decisions = ps.filter((p) => p.role === 'nbr.card.decision').map((p) => p.text);
      expect([decisions.filter((d) => d === 'Approved').length, decisions.filter((d) => d === 'Refused').length], id).toEqual([3, 1]);
      expect(ps.find((p) => p.role === 'nbr.answer')?.text, id).toContain('At least 3 nearby applications');
      expect(ps.find((p) => p.role === 'nbr.answer')?.text, id).toContain('1 were refused');
      expect(ps.find((p) => p.role === 'nbr.region')?.text, id).toBe(`Most recent nearby projects, Option ${id.slice(1)}`);
      expect(ps.filter((p) => /not yet/i.test(p.text)), id).toEqual([]);
    }
  });
  it('a clone beyond o4 has no strip role and no "Not yet" text', () => {
    for (const x of sampleView().sections.filter((y) => y.kind === 'option' && ['o5', 'o6', 'o7', 'o8'].includes(y.id))) {
      expect(x.parts.filter((p) => STRIP.test(p.role)).map((p) => p.role), x.id).toEqual([]);
      expect(x.parts.filter((p) => /not yet/i.test(p.text)), x.id).toEqual([]);
    }
  });
  it('the landing response sends the four strip flags true and the same four cards on o1 to o4', () => {
    const r = rj(LANDING_SAMPLE).response_fixture;
    expect(['o1', 'o2', 'o3', 'o4'].map((o) => r.flags[`nbr_cards_${o}`])).toEqual([true, true, true, true]);
    expect(Object.keys(r.projects)).toEqual(['o1', 'o2', 'o3', 'o4']);
    for (const o of ['o2', 'o3', 'o4']) expect(r.projects[o].cards, o).toEqual(r.projects.o1.cards);
  });
});

// task-553 (MF-140 C2, dated 2026-12-20; plan 4.1 (f); RR-1192 item 3, RR-1195, RR-1198 item 2): the landing sample draws the Building bigger sheet. The common
// bigger.how.steps fill leaves the sample (the fill matches by role, so left in it would overwrite the three steps with one text and nothing throws); every
// sample option reads the title, the three steps in order and the note after How?; only Option 2 (shown; Option 1 is not evaluated) draws the best-fit note.
describe('task-553 the landing sample Building bigger sheet (MF-140)', () => {
  const STEPS = ["You apply to the City's Committee of Adjustment for a minor variance.", 'Neighbours are notified and can comment at a public hearing.', 'The Committee decides. Its decision can be appealed.'];
  const SHEET = [['bigger.how', 'How?'], ['bigger.how.h', 'Building bigger'], ...STEPS.map((t) => ['bigger.how.steps', t]), ['bigger.how.note', 'Approval is not guaranteed.']];
  const BEST_FIT = 'The drawings on the card show the house that best fits this lot, not the most the rules allow.';
  const sheetProblems = (tree: { sections: Json[] }): string[] => tree.sections.filter((x) => x.kind === 'option').flatMap((x) => {
    const got = (x.parts as Json[]).filter((p) => String(p.role).startsWith('bigger.how')).map((p) => [p.role, p.text]);
    return JSON.stringify(got) === JSON.stringify(SHEET) ? [] : [`${String(x.id)}: ${JSON.stringify(got)}`];
  });
  const bestFitOn = (tree: { sections: Json[] }): string[] => tree.sections.filter((x) => (x.parts as Json[]).some((p) => p.text === BEST_FIT)).map((x) => String(x.id));
  it('no common bigger.how.steps fill; all eight options read the sheet in order; the best-fit note on Option 2 only', () => {
    const s = rj(LANDING_SAMPLE);
    expect(Object.keys(s.illustrative.common as Json)).not.toContain('bigger.how.steps');
    // task-138 (MF-141 C2, dated 2026-12-20; RR-1227 supersedes RR-0609 for the sample report's listed options only, thirteen, prior eight; RR-0609 stands for the eight animated models and the phone loader; plan section 5 row 57; RR-1222 item 2): thirteen options; the sheet on o1 to o6 and o8 only, and no bigger part on the six renovation options; prior pins 8 and every option.
    const RENO = ['o7', 'o9', 'o10', 'o11', 'o12', 'o13'];
    expect(s.rendered_tree.sections.filter((x: Json) => x.kind === 'option')).toHaveLength(13);
    expect(sheetProblems({ sections: s.rendered_tree.sections.filter((x: Json) => !RENO.includes(String(x.id))) })).toEqual([]);
    expect(s.rendered_tree.sections.filter((x: Json) => RENO.includes(String(x.id))).flatMap((x: Json) => (x.parts as Json[]).filter((p) => String(p.role).startsWith('bigger.')).map((p) => `${String(x.id)} ${String(p.role)}`))).toEqual([]);
    expect(bestFitOn(s.rendered_tree)).toEqual(['o2']);
  });
  it('RED (planted): the common bigger.how.steps fill put back overwrites the steps and fails', () => {
    const s = rj(LANDING_SAMPLE);
    const ill = s.illustrative;
    const planted = applyIllustrative(buildPage(s.response_fixture, reportCtx), { ...ill, common: { ...ill.common, 'bigger.how.steps': 'Apply to the Committee of Adjustment for a minor variance.' } });
    // task-138 (MF-141 C2, dated 2026-12-20; RR-1227 supersedes RR-0609 for the sample report's listed options only, thirteen, prior eight; RR-0609 stands for the eight animated models and the phone loader; row 57): the seven options that carry the sheet fail (the run's count); prior pin 8. A sheet deleted from o4 alone is one problem.
    expect(sheetProblems({ sections: (planted as unknown as { sections: Json[] }).sections.filter((x) => !['o7', 'o9', 'o10', 'o11', 'o12', 'o13'].includes(String(x.id))) })).toHaveLength(7);
    const cut = JSON.parse(JSON.stringify(s.rendered_tree)) as { sections: Json[] };
    const o4 = cut.sections.find((x) => x.id === 'o4') as Json;
    o4.parts = (o4.parts as Json[]).filter((p) => !String(p.role).startsWith('bigger.how'));
    expect(sheetProblems({ sections: cut.sections.filter((x) => !['o7', 'o9', 'o10', 'o11', 'o12', 'o13'].includes(String(x.id))) })).toEqual([expect.stringMatching(/^o4: /)]);
  });
});

// task-557 (MF-145 C1; PLAN-557-v2 section 12 row 16): the landing sample tree is rebuilt by its writer, and every option section in it, the clones o5, o6
// and o8 included, carries the page table's category for its id (thirteen).
describe('T16 task-557 the landing sample carries the table category on every option section (MF-145)', () => {
  const TABLE_CATS = new Map((rj('scripts/surfaces/_schema/report-page.json').sections as Json[]).filter((x) => x.kind === 'option').map((x) => [String(x.id), x.category]));
  const wrong = (tree: { sections: Json[] }): string[] => tree.sections.filter((x) => x.kind === 'option' && x.category !== TABLE_CATS.get(String(x.id))).map((x) => `${String(x.id)} ${JSON.stringify(x.category)}`);
  it('thirteen option sections, each with its table category', () => {
    const t = rj(LANDING_SAMPLE).rendered_tree as { sections: Json[] };
    expect(t.sections.filter((x) => x.kind === 'option')).toHaveLength(13);
    expect(wrong(t)).toEqual([]);
  });
  it('RED (planted): a wrong category on o8 is caught', () => {
    const t = JSON.parse(JSON.stringify(rj(LANDING_SAMPLE).rendered_tree)) as { sections: Json[] };
    (t.sections.find((x) => x.id === 'o8') as Json).category = 'nb';
    expect(wrong(t)).toEqual(['o8 "nb"']);
  });
});
