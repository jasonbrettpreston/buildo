// SPEC LINK: docs/specs/02-web-admin/135_mcfrontend_decisions_register.md (the register row of the neighbours project cards, FE-67; FE-41 a part with no
//            data gives no part; FE-42 a server structure is checked and dropped whole when invalid; FE-34 the one page contract);
//            docs/specs/02-web-admin/126_maxbld_surface_standard.md item 9 and its dated note of 2026-12-08 (the strip).
//
// MF-122 (task-519 C1; RR-0867 item 2 "Approved new task s", RR-0667 ASK 2 "ensure we an existing component", RR-0794 draft v3). The lock of the
// project cards part: the response key projects, validProjects in the validDrawing form (closed keys, required keys, non-empty string leaves, a decision
// that is a page-text content key; an invalid card is dropped whole), and buildPage's projects part (the strip name, then every card's parts under brief
// B15.n, each value part with field nbr_projects and rule neighbours_cards; no card, no part). Every plant is a copy changed in memory. No DB, no network.
import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { ReportRenderError, assertPage, buildPage, validProjectCard, validProjects } from '../../lib/surfaces/report/core';
import { reportCtx } from '../../lib/surfaces/report/data';

type Json = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any -- JSON under test
const ROOT = process.cwd();
const clone = <T,>(v: T): T => JSON.parse(JSON.stringify(v));
const texts = (): Json => (reportCtx.content as Json).page as Json;
const table = (): Json => reportCtx.page as Json;
const withPage = (page: Json): typeof reportCtx => ({ ...reportCtx, page }) as typeof reportCtx;
const problemsOf = (fn: () => unknown): string[] => {
  try { fn(); } catch (e) { if (e instanceof ReportRenderError) return e.problems; throw e; }
  return [];
};
/** The v21 web golden's response with no projects member and every strip flag set as given. */
const base = (on: boolean): Json => {
  const r = clone(JSON.parse(fs.readFileSync(path.join(ROOT, 'src/tests/fixtures/report-page/v21.web.json'), 'utf8')).response_fixture as Json);
  delete r.projects;
  for (const o of ['o1', 'o2', 'o3', 'o4']) r.flags[`nbr_cards_${o}`] = on;
  return r;
};
const card = (n: number, o: Json = {}): Json => ({ address: `${n} Planted Ave`, decision: 'nbr.decision.approved', date: 'Mar 2026', desc: 'Construct a rear addition.', ...o });
const LINE = { label: 'Height allowed', from: '32.8 ft (10.00 m)', to: '35.8 ft (10.90 m)' };
const strip = (cards: Json[], region = 'Most recent nearby projects, Option 1'): Json => ({ region, cards });
const parts = (tree: Json, id: string): Json[] => ((tree.sections as Json[]).find((s) => s.id === id)?.parts ?? []) as Json[];
const roles = (ps: Json[]): string[] => ps.map((p) => p.role);
const STRIP_ROLES = ['nbr.recent', 'nbr.swipe', 'nbr.scroll', 'nbr.region'];

describe('MF-122 validProjects: the card check (the validDrawing form)', () => {
  it('a full card and a card with only the address and decision are valid', () => {
    expect(validProjectCard(card(1, { area: '3,444 sq ft (320 m²)', lines: [LINE] }), texts())).toBe(true);
    expect(validProjectCard({ address: '1 A St', decision: 'nbr.decision.refused' }, texts())).toBe(true);
  });
  it('RED (planted): an extra key (cost, href), a number leaf, an empty string, an unknown content key, an empty or malformed line each drop the card whole', () => {
    for (const bad of [card(1, { cost: '$1' }), card(1, { href: 'https://x' }), card(1, { date: 2026 }), card(1, { desc: '' }), card(1, { address: '' }), card(1, { decision: 'nbr.decision.maybe' }),
      card(1, { decision: 'Approved' }), card(1, { lines: [] }), card(1, { lines: [{ ...LINE, to: '' }] }), card(1, { lines: [{ ...LINE, cost: '$' }] }), card(1, { lines: 'Height' })]) {
      expect(validProjectCard(bad, texts()), JSON.stringify(bad)).toBe(false);
    }
    const kept = validProjects(strip([card(1), card(2, { cost: '$1' }), card(3)]), texts());
    expect(kept?.cards.map((c) => c.address)).toEqual(['1 Planted Ave', '3 Planted Ave']);
  });
  it('an empty or missing region, an extra key, or every card dropped gives no strip (null)', () => {
    expect(validProjects(strip([card(1)], ''), texts())).toBeNull();
    expect(validProjects({ cards: [card(1)] }, texts())).toBeNull();
    expect(validProjects({ ...strip([card(1)]), extra: 'x' }, texts())).toBeNull();
    expect(validProjects(strip([card(1, { href: 'x' })]), texts())).toBeNull();
    expect(validProjects(strip([]), texts())).toBeNull();
  });
});

describe('MF-122 the projects part in buildPage', () => {
  it('projects is a response key: a response with projects builds; a non-object projects or a non-option key is a defect', () => {
    expect(() => buildPage({ ...base(true), projects: { o1: strip([card(1)]) } }, reportCtx)).not.toThrow();
    expect(problemsOf(() => buildPage({ ...base(true), projects: [] }, reportCtx))).toContain('RR-PAGE response: projects is not an object');
    expect(problemsOf(() => buildPage({ ...base(true), projects: { lot: strip([card(1)]) } }, reportCtx))).toContain('RR-PAGE projects lot: not an option section id');
  });
  it('the table entry is field-only (one binding: field nbr_projects, rule neighbours_cards), with the strip name under its own key region', () => {
    for (const o of ['o1', 'o2', 'o3', 'o4']) {
      const p = (parts(table(), o).find((x) => x.role === 'nbr.projects') ?? {}) as Json;
      expect(p, o).toEqual({ role: 'nbr.projects', brief: 'B15', field: 'nbr_projects', rule: 'neighbours_cards', key: `${o}.nbr.projects`, projects: true, region: 'nbr.region', when: `nbr_cards_${o}` });
    }
  });
  it('a card with two lines builds its parts in order under B15.1, the region first; every card value part carries field nbr_projects and rule neighbours_cards; assertPage passes', () => {
    const tree = buildPage({ ...base(true), projects: { o1: strip([card(1, { lines: [LINE, { label: 'Side yard asked', from: '3.9 ft (1.20 m)', to: '3.0 ft (0.90 m)' }], area: '3,444 sq ft (320 m²)' })]) } }, reportCtx);
    const ps = parts(tree, 'o1').filter((p) => String(p.role).startsWith('nbr.') && !['nbr.q', 'nbr.answer'].includes(p.role));
    expect(roles(ps)).toEqual([...STRIP_ROLES, 'nbr.card.address', 'nbr.card.decision', 'nbr.card.date', 'nbr.card.desc',
      'nbr.card.row.label', 'nbr.card.row.from', 'nbr.card.row.arrow', 'nbr.card.row.arrow_sr', 'nbr.card.row.to',
      'nbr.card.row.label', 'nbr.card.row.from', 'nbr.card.row.arrow', 'nbr.card.row.arrow_sr', 'nbr.card.row.to', 'nbr.card.area_label', 'nbr.card.area']);
    expect(ps.find((p) => p.role === 'nbr.region')).toMatchObject({ brief: 'B15', kind: 'content', content: 'nbr.region', text: 'Most recent nearby projects, Option 1' });
    const cardParts = ps.filter((p) => String(p.role).startsWith('nbr.card.'));
    expect(new Set(cardParts.map((p) => p.brief))).toEqual(new Set(['B15.1']));
    for (const p of cardParts.filter((x) => x.kind === 'value')) expect([p.field, p.rule], p.role).toEqual(['nbr_projects', 'neighbours_cards']);
    expect(cardParts.filter((p) => p.kind === 'content').map((p) => p.text)).toEqual(['Approved', '→', 'to', '→', 'to', 'Floor area on the City permit']);
    expect(cardParts.filter((p) => p.role === 'nbr.card.row.label').map((p) => p.text)).toEqual(['Height allowed', 'Side yard asked']);
    expect(() => assertPage(tree, reportCtx)).not.toThrow();
  });
  it('ten cards build B15.1 to B15.10, in the order sent', () => {
    const tree = buildPage({ ...base(true), projects: { o3: strip(Array.from({ length: 10 }, (_, i) => card(i + 1)), 'Most recent nearby projects, Option 3') } }, reportCtx);
    const addr = parts(tree, 'o3').filter((p) => p.role === 'nbr.card.address');
    expect(addr.map((p) => p.brief)).toEqual(Array.from({ length: 10 }, (_, i) => `B15.${i + 1}`));
    expect(addr.map((p) => p.text)).toEqual(Array.from({ length: 10 }, (_, i) => `${i + 1} Planted Ave`));
    expect(() => assertPage(tree, reportCtx)).not.toThrow();
  });
  it('a card with no date and no description stays, without those parts', () => {
    const tree = buildPage({ ...base(true), projects: { o2: strip([{ address: '9 A St', decision: 'nbr.decision.refused' }]) } }, reportCtx);
    expect(roles(parts(tree, 'o2').filter((p) => String(p.role).startsWith('nbr.card.')))).toEqual(['nbr.card.address', 'nbr.card.decision']);
  });
  it('no projects, an empty list, every card dropped, or an empty region: no strip parts, no Most recent, no Swipe (the flags false or the list absent)', () => {
    const none = (tree: Json, o: string): string[] => roles(parts(tree, o)).filter((r) => STRIP_ROLES.includes(r) || r.startsWith('nbr.card.'));
    expect(none(buildPage(base(false), reportCtx), 'o1')).toEqual([]);
    for (const projects of [undefined, {}, { o1: strip([]) }, { o1: strip([card(1, { cost: '$' })]) }, { o1: strip([card(1)], '') }]) {
      const tree = buildPage({ ...base(false), ...(projects ? { projects } : {}) }, reportCtx);
      expect(none(tree, 'o1'), JSON.stringify(projects)).toEqual([]);
    }
    const flagOnly = buildPage({ ...base(true), projects: { o1: strip([card(1, { href: 'x' })]) } }, reportCtx);
    expect(roles(parts(flagOnly, 'o1')).filter((r) => r.startsWith('nbr.card.') || r === 'nbr.region')).toEqual([]);
  });
  it('RED (planted): a value sent under the projects key, a projects part outside an option section, and a region with no page text are defects', () => {
    const v = base(true);
    v.values['o1.nbr.projects'] = 'x';
    expect(problemsOf(() => buildPage(v, reportCtx)).some((p) => p.startsWith('RR-PAGE o1.nbr.projects: a projects part takes no value'))).toBe(true);
    const t = clone(table());
    const p = ((t.sections as Json[]).find((s) => s.id === 'o1') as Json).parts.find((x: Json) => x.role === 'nbr.projects');
    ((t.sections as Json[]).find((s) => s.id === 'lot') as Json).parts.push({ ...p, role: 'row.label', key: 'lot.nbr.projects' });
    expect(problemsOf(() => buildPage(base(true), withPage(t)))).toContain('RR-PAGE lot.row.label: a projects part is only in an option section');
    expect(problemsOf(() => assertPage(buildPage(base(false), reportCtx), withPage(t)))).toContain('RR-PAGE lot.row.label: a projects part is only in an option section');
    const r = clone(table());
    ((r.sections as Json[]).find((s) => s.id === 'o2') as Json).parts.find((x: Json) => x.role === 'nbr.projects').region = 'no.such.key';
    expect(problemsOf(() => buildPage(base(true), withPage(r)))).toContain('RR-CONTENT o2.nbr.projects: no page text for the region no.such.key');
  });
  // task-519 output review round 1 fold (grounder Sonnet-Rule-OG519, out-code-review-p4#2, MED): the arrow, its screen-reader word and the permit floor-area label are
  // checked like the region, so a page text set missing one never ships the word undefined as card text.
  it('RED (planted): a page text set missing nbr.arrow, nbr.arrow_sr or nbr.permit_area is one RR-CONTENT defect per key, and no card is built', () => {
    const withTexts = (drop: string): typeof reportCtx => ({ ...reportCtx, content: { ...reportCtx.content, page: Object.fromEntries(Object.entries(texts()).filter(([k]) => k !== drop)) } }) as typeof reportCtx;
    const r = { ...base(true), projects: { o1: strip([card(1, { lines: [LINE], area: '3,444 sq ft (320 m²)' })]) } };
    for (const k of ['nbr.arrow', 'nbr.arrow_sr', 'nbr.permit_area']) {
      const ps = problemsOf(() => buildPage(r, withTexts(k)));
      expect(ps, k).toContain(`RR-CONTENT o1.nbr.projects: no page text ${k}`);
      expect(ps.filter((x) => x.startsWith('RR-CONTENT o1.nbr.projects')), k).toHaveLength(1);
    }
  });
  // task-519 output review round 1 fold (grounder Sonnet-Rule-OG519, out-code-review-p4#6, LOW): a projects value other than true on an option part is a defect, not
  // an ordinary value part that shows the dash.
  it('RED (planted): a projects part whose projects is not true (the string yes on the o1 table part) fails assertPage', () => {
    const t = clone(table());
    ((t.sections as Json[]).find((s) => s.id === 'o1') as Json).parts.find((x: Json) => x.role === 'nbr.projects').projects = 'yes';
    expect(problemsOf(() => assertPage(buildPage(base(false), reportCtx), withPage(t)))).toContain('RR-PAGE o1.nbr.projects: a projects part must have projects: true');
    expect(problemsOf(() => assertPage(buildPage(base(false), reportCtx), reportCtx))).toEqual([]);
  });
});
