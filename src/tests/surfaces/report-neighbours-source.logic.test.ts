// SPEC LINK: docs/specs/02-web-admin/135_mcfrontend_decisions_register.md (the coa_neighbours source row; FE-18, the closed binding set);
//            docs/specs/02-web-admin/126_maxbld_surface_standard.md items 9, 12 and 13 and the dated note of 2026-12-04 (items 14 to 18: the
//            five families, the settings, the refused pattern); scripts/surfaces/_schema/binding-sources.json (coa_neighbours) and
//            scripts/surfaces/_schema/coa-neighbours-contract.json.
//
// MF-110 (task-500 commit 3; RR-0667, operator, verbatim: "ASK 1 approved.", ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3418).
// The lock of the coa_neighbours source: the source names the contract file; RS-1 refuses a coa_neighbours member the contract does not list;
// the contract's families, options, rules, patterns and setting key names agree with the selection code and the seed, and a family, option or
// member that is listed twice, unknown or missing is refused. Every check is proven red on a planted copy of the live files (changed in
// memory) and green on the committed tree. No DB, no network.
import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { NEIGHBOUR_REACH_KEYS, NEIGHBOUR_SETTING_KEYS, selectNeighbours, type NeighbourFamily } from '@/lib/report-projection/neighbours';
import { pageBindings } from '@/lib/report-projection/project';

type Json = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any -- untyped JSON and .mjs module surface
const ROOT = process.cwd();
const GEN = 'scripts/analysis/report-schema.mjs';
const BINDING = 'scripts/surfaces/_schema/binding-sources.json';
const CONTRACT = 'scripts/surfaces/_schema/coa-neighbours-contract.json';
const RS: Json = await import(pathToFileURL(path.join(ROOT, GEN)).href).catch((err: unknown) => ({ importError: String(err) }));
const read = (rel: string): string => fs.readFileSync(path.join(ROOT, rel), 'utf8');
const readJson = (rel: string): Json => JSON.parse(read(rel));

const fresh = (): Json => structuredClone(RS.loadInputs(ROOT));
const rs1 = (inputs: Json): Json => {
  const g = RS.evaluate(inputs).gates.find((x: Json) => x.id === 'RS-1');
  if (!g) throw new Error('no gate RS-1');
  return g;
};
/** A copy of the live inputs with one field bound to coa_neighbours:<member> (no field binds it on the committed tree). */
const withMember = (inputs: Json, member: string): Json => {
  const f = inputs.decl.sections.flatMap((s: Json) => s.fields).find((x: Json) => String(x.source).startsWith('content:'));
  if (!f) throw new Error('no content field to plant on');
  f.source = `coa_neighbours:${member}`;
  delete f.via;
  return inputs;
};

const FAMILY_FIELDS = new Set(['structure_type', 'scope_tags', 'project_type', 'coa_type_class', 'permit_work']);
const dupes = (xs: string[]): string[] => xs.filter((x, i) => xs.indexOf(x) !== i);

/** Every problem of a contract, as text; an empty list is a good contract. An includes check alone would pass a duplicate, so duplicates are named. */
export function contractProblems(c: Json): string[] {
  const out: string[] = [];
  const members: string[] = Array.isArray(c.members) ? c.members : [];
  if (members.length === 0) out.push('no members');
  for (const d of dupes(members)) out.push(`member ${d} listed twice`);
  const fams: Json[] = Array.isArray(c.families) ? c.families : [];
  const ids = fams.map((f) => String(f.id));
  for (const d of dupes(ids)) out.push(`family ${d} listed twice`);
  const want = Object.keys(NEIGHBOUR_REACH_KEYS).sort();
  if (JSON.stringify([...new Set(ids)].sort()) !== JSON.stringify(want)) out.push(`families ${ids.join(',')} are not ${want.join(',')}`);
  for (const f of fams) {
    if (f.reach_key !== NEIGHBOUR_REACH_KEYS[f.id]) out.push(`family ${f.id}: reach_key ${f.reach_key} is not ${NEIGHBOUR_REACH_KEYS[f.id]}`);
    for (const part of ['include', 'includeAny', 'exclude']) {
      for (const cond of (f[part] ?? []) as Json[]) if (!FAMILY_FIELDS.has(cond.field)) out.push(`family ${f.id}: ${part} field ${cond.field} is not a filter field`);
    }
  }
  const opts = Object.entries((c.options ?? {}) as Record<string, string>);
  for (const [o, id] of opts) {
    if (!/^o[1-8]$/.test(o)) out.push(`option ${o} is not o1 to o8`);
    if (!ids.includes(id)) out.push(`option ${o}: family ${id} is not in the contract`);
  }
  for (const id of ids) if (!opts.some(([, v]) => v === id)) out.push(`family ${id} answers no option`);
  const rules = Object.entries((c.rules ?? {}) as Record<string, string>);
  // task-519 (MF-122 C1; dated 2026-12-08): + neighbours_cards, the rule of the project cards, with coa_neighbours only; prior pin: [['neighbours_answer', 'coa_neighbours']].
  if (JSON.stringify(rules) !== JSON.stringify([['neighbours_answer', 'coa_neighbours'], ['neighbours_cards', 'coa_neighbours']])) out.push(`rules ${JSON.stringify(rules)} are not neighbours_answer with coa_neighbours only (and neighbours_cards with coa_neighbours only)`);
  if (JSON.stringify(c.settings) !== JSON.stringify(NEIGHBOUR_SETTING_KEYS)) out.push('settings are not NEIGHBOUR_SETTING_KEYS');
  return out;
}

/** The APPROVED and REFUSED constants of the selection test, read from its source (report-neighbours.logic.test.ts :21 and :23). */
function testPatterns(): { approved: string; refused: string } {
  const src = read('src/tests/report-neighbours.logic.test.ts');
  const a = /^const APPROVED = '([^']+)';$/m.exec(src);
  const r = /^const REFUSED = '([^']+)';$/m.exec(src);
  if (!a?.[1] || !r?.[1]) throw new Error('APPROVED or REFUSED not found');
  return { approved: a[1], refused: r[1].replace(/\\\\/g, '\\') };
}

describe('MF-110 coa_neighbours: the source and its contract (task-500 commit 3)', () => {
  it('binding-sources.json names coa_neighbours: resolver contract_id, the contract file, register id in the source row', () => {
    const src = readJson(BINDING).sources.coa_neighbours;
    expect(src).toMatchObject({ resolver: 'contract_id', file: CONTRACT });
    expect(String(src.register)).toMatch(/^FE-\d+$/);
    expect(fs.existsSync(path.join(ROOT, CONTRACT))).toBe(true);
  });

  it('the live contract has no problem, and loadInputs reads it from the file binding-sources.json names', () => {
    expect(contractProblems(readJson(CONTRACT))).toEqual([]);
    expect(RS.importError).toBeUndefined();
    expect(fresh().neighboursContract).toEqual(readJson(CONTRACT));
  });

  it('RS-1: coa_neighbours:answer passes; a member not in the contract fails', () => {
    expect(rs1(fresh()).failing).toEqual([]);
    expect(rs1(withMember(fresh(), 'answer')).failing).toEqual([]);
    const g = rs1(withMember(fresh(), 'answers'));
    expect(g.state).toBe('FAIL');
    expect(g.failing.join('\n')).toContain('coa_neighbours:answers is not a member of the coa_neighbours contract');
  });

  it('RED: a family or an option not in the contract fails; a family with no option, or an unknown filter field, fails', () => {
    const plant = (f: (c: Json) => void): string[] => { const c = readJson(CONTRACT); f(c); return contractProblems(c); };
    expect(plant((c) => { c.families.push({ id: 'sixplex', include: [], exclude: [], reach_key: 'x' }); })).not.toEqual([]);
    expect(plant((c) => { c.families = c.families.filter((f: Json) => f.id !== 'rear_suite'); })).not.toEqual([]);
    expect(plant((c) => { c.options.o6 = 'sixplex'; })).toContain('option o6: family sixplex is not in the contract');
    expect(plant((c) => { c.options.o9 = 'detached'; })).toContain('option o9 is not o1 to o8');
    expect(plant((c) => { delete c.options.o5; })).toContain('family rear_suite answers no option');
    expect(plant((c) => { c.families[0].include[0].field = 'structure'; })).toContain('family detached: include field structure is not a filter field');
    expect(plant((c) => { c.families[0].reach_key = 'nearby_coa_reach_m_houseplex'; })).not.toEqual([]);
  });

  it('RED: a family or a member listed twice is refused (an includes check alone accepts duplicates)', () => {
    const c1 = readJson(CONTRACT);
    c1.families.push(structuredClone(c1.families[0]));
    expect(contractProblems(c1)).toContain('family detached listed twice');
    const c2 = readJson(CONTRACT);
    c2.members.push('answer');
    expect(contractProblems(c2)).toContain('member answer listed twice');
  });

  it('the rule neighbours_answer is named with coa_neighbours only; another source or a second rule is refused', () => {
    // task-519 (MF-122 C1; dated 2026-12-08): + neighbours_cards; prior pin: { neighbours_answer: 'coa_neighbours' }.
    expect(readJson(CONTRACT).rules).toEqual({ neighbours_answer: 'coa_neighbours', neighbours_cards: 'coa_neighbours' });
    const c = readJson(CONTRACT);
    c.rules.neighbours_answer = 'parcels';
    expect(contractProblems(c).join('\n')).toContain('neighbours_answer with coa_neighbours only');
    const d = readJson(CONTRACT);
    d.rules.data_date = 'coa_neighbours';
    expect(contractProblems(d).join('\n')).toContain('neighbours_answer with coa_neighbours only');
  });

  it('the setting key names equal NEIGHBOUR_SETTING_KEYS and the family ids equal the keys of NEIGHBOUR_REACH_KEYS', () => {
    const c = readJson(CONTRACT);
    expect(c.settings).toEqual(NEIGHBOUR_SETTING_KEYS);
    expect(c.families.map((f: Json) => f.id).sort()).toEqual(Object.keys(NEIGHBOUR_REACH_KEYS).sort());
    const bad = readJson(CONTRACT);
    bad.settings.cardsMax = 'nearby_coa_card_max';
    expect(contractProblems(bad)).toContain('settings are not NEIGHBOUR_SETTING_KEYS');
  });

  it('the patterns equal the APPROVED and REFUSED constants of report-neighbours.logic.test.ts', () => {
    expect(readJson(CONTRACT).patterns).toEqual(testPatterns());
  });

  it('the secondary_suite family text holds the seed text (scripts/seeds/logic_variables.json, nearby_coa_reach_m_secondary_suite)', () => {
    const SEED_TEXT = '2 Unit - Detached (a duplex) or 2 Unit - Semi-detached, or the permit work type Second Suite (New)';
    const seed = readJson('scripts/seeds/logic_variables.json');
    expect(seed.nearby_coa_reach_m_secondary_suite?.description).toContain(SEED_TEXT);
    const fam = readJson(CONTRACT).families.find((f: Json) => f.id === 'secondary_suite');
    expect(fam?.text).toContain(SEED_TEXT);
    expect(fam?.text).toContain('Converted House is not included');
  });

  it('the contract families run through selectNeighbours: a 2 Unit - Semi-detached row and a Second Suite (New) permit row are secondary suites, a Converted House row is in no family', () => {
    const c = readJson(CONTRACT);
    const families: NeighbourFamily[] = c.families.map((f: Json) => ({ id: f.id, include: f.include, includeAny: f.includeAny, exclude: f.exclude, reach_m: 400 }));
    const base = { address: null, description: null, decision: 'Approved', decision_date: '2025-01-01', hearing_date: null, scope_tags: [], project_type: null, coa_type_class: 'residential', zoning_dominant_parcel_id: 2, distance_m: 10, variances: [] };
    const rows = [
      { ...base, application_number: 'A1', structure_type: '2 Unit - Semi-detached', permits: [] },
      { ...base, application_number: 'A2', structure_type: null, permits: [{ permit_num: 'P1', residential_sqm: null, work: 'Second Suite (New)' }] },
      { ...base, application_number: 'A3', structure_type: 'Converted House', permits: [] },
    ];
    const res = selectNeighbours({ rows, families, approved: c.patterns.approved, refused: c.patterns.refused, since: null, cardsMax: 10, subjectId: 1 });
    const suite = res.secondary_suite;
    if (!suite || 'bad' in suite) throw new Error('secondary_suite is bad');
    expect(suite.cards.map((x) => x.application_number).sort()).toEqual(['A1', 'A2']);
    for (const f of families.filter((x) => x.id !== 'secondary_suite')) {
      const r = res[f.id];
      if (!r || 'bad' in r) throw new Error(`${f.id} is bad`);
      expect(r.approved + r.refused, f.id).toBe(0);
    }
  });
});

// task-506 (MF-110 stage 2; moved here from task-500, PLAN-500-v3:122): the projection pairs the neighbours_answer rule with the coa_neighbours source
// only, each only with the other (the data_date form of project.ts pageBindings), and names only a member the contract holds.
describe('MF-110 the projection pairing (task-506 commit 2)', () => {
  const page = (rule: string): Json => ({ sections: [{ id: 'o1', kind: 'option', scenario: 'detached_house/pitched', parts: [{ role: 'nbr.answer', field: 'nbr_answer', rule, key: 'o1.nbr.answer' }] }] });
  const fields = (source: string): Json[] => [{ name: 'nbr_answer', source, path: 'scenarios.cards[].coa.nbr_answer' }];
  it('coa_neighbours:answer with neighbours_answer binds (green)', () => {
    const b = pageBindings(page('neighbours_answer'), fields('coa_neighbours:answer'));
    expect(b.map((x) => [x.key, x.source])).toEqual([['o1.nbr.answer', { kind: 'coa_neighbours', member: 'answer' }]]);
  });
  it('RED (planted): neighbours_answer on another source, coa_neighbours with another rule, and a member the contract does not hold are refused', () => {
    expect(() => pageBindings(page('neighbours_answer'), fields('parcels:lot_size_sqm'))).toThrow(/neighbours_answer rule binds the coa_neighbours source only/);
    expect(() => pageBindings(page('int'), fields('coa_neighbours:answer'))).toThrow(/neighbours_answer rule binds the coa_neighbours source only/);
    expect(() => pageBindings(page('neighbours_answer'), fields('coa_neighbours:cards'))).toThrow(/a coa_neighbours member the contract does not hold: cards/);
  });
  // task-519 (MF-122 C1; dated 2026-12-08): + the four projects keys of Options 1 to 4 (the member projects, rule neighbours_cards); prior pin: the six answer
  // keys only, Object.keys(contract.options).map((o) => o.nbr.answer).
  it('on the committed page table the source binds exactly the six family options, one value part each, and the four strip options their projects part', () => {
    const b = pageBindings().filter((x) => x.source.kind === 'coa_neighbours');
    expect(b.filter((x) => x.rule === 'neighbours_answer').map((x) => x.key)).toEqual(Object.keys(readJson(CONTRACT).options).map((o) => `${o}.nbr.answer`));
    expect(b.filter((x) => x.rule === 'neighbours_cards').map((x) => [x.key, x.source])).toEqual(['o1', 'o2', 'o3', 'o4'].map((o) => [`${o}.nbr.projects`, { kind: 'coa_neighbours', member: 'projects' }]));
    expect(b).toHaveLength(10);
  });
  it('task-519: the members are answer and projects; the rule neighbours_cards pairs with the member projects only, both ways', () => {
    expect(readJson(CONTRACT).members).toEqual(['answer', 'projects']);
    const p = (rule: string, member: string): Json => ({ sections: [{ id: 'o1', kind: 'option', scenario: 'detached_house/pitched', parts: [{ role: 'nbr.projects', field: 'nbr_projects', rule, key: 'o1.nbr.projects', projects: true }] }] });
    const f = (member: string): Json[] => [{ name: 'nbr_projects', source: `coa_neighbours:${member}`, path: 'scenarios.cards[].coa.nbr_projects' }];
    expect(pageBindings(p('neighbours_cards', 'projects'), f('projects')).map((x) => x.source)).toEqual([{ kind: 'coa_neighbours', member: 'projects' }]);
    expect(() => pageBindings(p('neighbours_cards', 'answer'), f('answer'))).toThrow(/neighbours_cards rule binds the member projects only/);
    expect(() => pageBindings(p('neighbours_answer', 'projects'), f('projects'))).toThrow(/neighbours_cards rule binds the member projects only/);
    expect(() => pageBindings(p('neighbours_cards', 'projects'), [{ name: 'nbr_projects', source: 'parcels:lot_size_sqm', path: 'x' }])).toThrow(/neighbours_answer rule binds the coa_neighbours source only/);
  });
  it('task-519: the contract templates name every card text, and every one is a page text (nbr.target.<target> one per target of the target map)', () => {
    const texts = readJson('scripts/surfaces/_schema/report-v2-seed/page-text.json').texts as Record<string, string>;
    const tpl: string[] = readJson(CONTRACT).templates;
    const card = ['nbr.region', 'nbr.decision.approved', 'nbr.decision.refused', 'nbr.swipe_touch', 'nbr.swipe_pointer', 'nbr.var.allowed', 'nbr.var.asked', 'nbr.arrow', 'nbr.arrow_sr', 'nbr.permit_area'];
    expect(tpl).toEqual(expect.arrayContaining([...card, 'nbr.target.<target>']));
    for (const k of card) expect(typeof texts[k] === 'string' && texts[k] !== '', k).toBe(true);
    const targets = (readJson('scripts/lib/coa-notices/target-map.json').entries as Json[]).map((e) => String(e.target));
    for (const t of targets) expect(typeof texts[`nbr.target.${t}`] === 'string' && texts[`nbr.target.${t}`] !== '', t).toBe(true);
  });
});
