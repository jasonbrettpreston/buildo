// SPEC LINK: docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-69 (the concept gallery and See blueprint: the concepts response key, the GAL and
//            BP parts, the gal_<o> flags); FE-67 (the part form), FE-41 (no part, no empty box), FE-05 (no maths: counts are push lengths), fe.54;
//            docs/specs/02-web-admin/126_maxbld_surface_standard.md 5.0, 11a.1 and 11a.7; scripts/surfaces/_schema/report-page.json (task-525 dated note).
// task-525 (MF-135; plan section 7 (1)): the lock of FE-69. Every plant is a mutated copy of the committed gallery fixture or table (both directions).
import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { MAX_BLUEPRINTS, ReportRenderError, assertPage, buildPage, validConcepts } from '../../lib/surfaces/report/core';
import { reportCtx } from '../../lib/surfaces/report/data';
import { PAGE_GOLDEN_DIR, PAGE_STATES } from '../../../scripts/surfaces/report-page-capture';

type Json = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any -- JSON under test
const GOLD = path.join(process.cwd(), PAGE_GOLDEN_DIR);
const golden = (s: string): Json => JSON.parse(fs.readFileSync(path.join(GOLD, `${s}.web.json`), 'utf8'));
const clone = <T,>(v: T): T => JSON.parse(JSON.stringify(v));
const problemsOf = (fn: () => unknown): string[] => {
  try { fn(); } catch (e) { if (e instanceof ReportRenderError) return e.problems; throw e; }
  return [];
};
const gallery = (): Json => golden('gallery').response_fixture;
const section = (tree: Json, id: string): Json => (tree.sections as Json[]).find((s) => s.id === id) ?? { parts: [] };
const galParts = (tree: Json, id: string): Json[] => (section(tree, id).parts as Json[]).filter((p) => /^(gal|bp)\./.test(String(p.role)));
const table = (): Json => reportCtx.page as Json;

describe('FE-69 the concepts response key', () => {
  it('concepts is a page response key: the gallery response builds with no defect; an unknown key is still refused', () => {
    expect(problemsOf(() => buildPage(gallery(), reportCtx))).toEqual([]);
    // task-525 C7 (dated 2026-12-11): sides is now a response key (the From the side pictures), so the planted unknown key is another name; prior plant: sides.
    const r = { ...gallery(), side_labels: {} };
    expect(problemsOf(() => buildPage(r, reportCtx)).some((p) => p.includes('side_labels'))).toBe(true);
  });
  it('a concepts key that is not an option section id, or concepts that is not an object, is a defect', () => {
    expect(problemsOf(() => buildPage({ ...gallery(), concepts: { lot: gallery().concepts.o1 } }, reportCtx))).toContain('RR-PAGE concepts lot: not an option section id');
    expect(problemsOf(() => buildPage({ ...gallery(), concepts: [] }, reportCtx))).toContain('RR-PAGE response: concepts is not an object');
  });
  it('validConcepts drops a concept with no src or with a sixth blueprint and keeps the rest; a fourth concept is kept; none left is null', () => {
    const [a, b, c] = gallery().concepts.o1 as [Json, Json, Json];
    const noSrc = clone(a); delete noSrc.src;
    const six = clone(a); six.blueprints = Array.from({ length: MAX_BLUEPRINTS + 1 }, () => clone(a.blueprints[0]));
    const fourth = clone(b); fourth.asset_id = '5c0a1e52-0b1d-4b8e-9a51-1f0a2b3c4d09';
    expect(MAX_BLUEPRINTS).toBe(5);
    expect(validConcepts([noSrc, b, six, c, fourth])).toEqual([b, c, fourth]);
    expect(validConcepts([noSrc, six])).toBeNull();
    expect(validConcepts({})).toBeNull();
  });
});

describe('FE-69 the gal_<o> flag is buildPage\'s own', () => {
  // task-138 (MF-141 C2, dated 2026-12-20; plan section 5 row 23): the six renovation sections carry the gallery places (RIMG), so gal_o7 and gal_o9 to gal_o13 are declared; none for o6;
  // prior title 'the table declares gal_o1 to gal_o5 and gal_o8, and no gal flag for o6 or o7', prior list gal_o1 to gal_o5 and gal_o8.
  it('the table declares gal_o1 to gal_o5, gal_o7, gal_o9 to gal_o13 and gal_o8, and no gal flag for o6', () => {
    expect((table().flags as string[]).filter((f) => f.startsWith('gal_'))).toEqual(['gal_o1', 'gal_o2', 'gal_o3', 'gal_o4', 'gal_o5', 'gal_o7', 'gal_o9', 'gal_o10', 'gal_o11', 'gal_o12', 'gal_o13', 'gal_o8']);
  });
  it('with no concepts key, a sent gal flag true reads false and no gallery part is built', () => {
    const r = clone(gallery()); delete r.concepts;
    r.flags = { ...r.flags, gal_o1: true };
    expect(galParts(buildPage(r, reportCtx), 'o1')).toEqual([]);
  });
  it('an entry whose every concept is invalid gives no gallery on that option, and the other option keeps its own', () => {
    const r = clone(gallery());
    for (const c of r.concepts.o1 as Json[]) delete c.alt;
    const t = buildPage(r, reportCtx);
    expect(galParts(t, 'o1')).toEqual([]);
    expect(galParts(t, 'o2').length).toBeGreaterThan(0);
  });
});

describe('FE-69 the gallery and See blueprint parts', () => {
  it('o1 (three concepts, blueprints on the first and third) builds the fixed parts, four slides and BP.2 and BP.4, in order', () => {
    const ps = galParts(buildPage(gallery(), reportCtx), 'o1').map((p) => [p.role, p.brief, p.text]);
    expect(ps).toEqual([
      ['gal.region', 'GAL', 'Pictures, Option 1. Use the arrow keys to move.'], ['gal.concepts', 'GAL', 'See concepts'],
      ['gal.prev', 'GAL', 'Previous picture, Option 1'], ['gal.next', 'GAL', 'Next picture, Option 1'], ['gal.dock', 'GAL', 'Back to the massing model, Option 1'],
      ['gal.slide.first', 'GAL.1', '1 of 4: massing model'], ['gal.count', 'GAL.1', '1 / 4'],
      ['gal.slide', 'GAL.2', '2 of 4: design concept, example'], ['gal.caption', 'GAL.2', 'Design concept, example'], ['gal.count', 'GAL.2', '2 / 4'],
      ['gal.slide', 'GAL.3', '3 of 4: design concept, example'], ['gal.caption', 'GAL.3', 'Design concept, example'], ['gal.count', 'GAL.3', '3 / 4'],
      ['gal.slide', 'GAL.4', '4 of 4: design concept, example'], ['gal.caption', 'GAL.4', 'Design concept, example'], ['gal.count', 'GAL.4', '4 / 4'],
      ['bp.button', 'BP.2', 'See blueprint'], ['bp.button', 'BP.4', 'See blueprint'],
      ['bp.back', 'BP', 'Hide details'], // C4 ruling 1 (grounder Sonnet-C4-G525, 2026-12-11): the blueprint sheet's Back words
    ]);
  });
  it('o2 (one concept) counts 2; o3 (no entry) builds none; without the concepts key no option builds a gallery part', () => {
    const t = buildPage(gallery(), reportCtx);
    expect(galParts(t, 'o2').filter((p) => p.role === 'gal.count').map((p) => p.text)).toEqual(['1 / 2', '2 / 2']);
    expect(galParts(t, 'o3')).toEqual([]);
    const r = clone(gallery()); delete r.concepts;
    const none = buildPage(r, reportCtx);
    expect((none.sections as Json[]).flatMap((s) => galParts(none, String(s.id)))).toEqual([]);
  });
  it('See blueprint is built only where the table holds the blueprints part: o5 never, o1 to o4 and o8 do', () => {
    const named = (table().sections as Json[]).filter((s) => (s.parts as Json[]).some((p) => p.blueprints === true && p.brief === 'BP' && p.content === 'bp.button')).map((s) => s.id);
    expect(named).toEqual(['o1', 'o2', 'o3', 'o4', 'o8']);
    const t = clone(table());
    const o1 = (t.sections as Json[]).find((s) => s.id === 'o1') as Json;
    o1.parts = (o1.parts as Json[]).filter((p) => p.blueprints !== true);
    expect(galParts(buildPage(gallery(), { ...reportCtx, page: t }), 'o1').filter((p) => p.role === 'bp.button')).toEqual([]);
  });
  // C4 ruling 1 (grounder Sonnet-C4-G525, 2026-12-11): the blueprint sheet's Back words are their own part on every option that draws See blueprint
  // (o4 and o8 carry no See details text), bound to the existing page text btn.hide_details; o5 has none.
  it('the blueprint sheet Back words bp.back (Hide details) are built on o1 to o4 and o8 when the option has concepts, and on no other option', () => {
    const named = (table().sections as Json[]).filter((s) => (s.parts as Json[]).some((p) => p.role === 'bp.back' && p.brief === 'BP' && p.content === 'btn.hide_details')).map((s) => s.id);
    expect(named).toEqual(['o1', 'o2', 'o3', 'o4', 'o8']);
    const r = clone(gallery());
    r.concepts = { o4: r.concepts.o1, o5: r.concepts.o1, o8: r.concepts.o1 };
    const t = buildPage(r, reportCtx);
    for (const o of ['o4', 'o8']) expect(galParts(t, o).filter((p) => p.role === 'bp.back').map((p) => p.text), o).toEqual(['Hide details']);
    expect(galParts(t, 'o5').filter((p) => p.role.startsWith('bp.'))).toEqual([]);
    expect(galParts(buildPage({ ...gallery(), concepts: { o2: gallery().concepts.o2 } }, reportCtx), 'o1')).toEqual([]);
  });
  // task-138 (MF-141 C2, dated 2026-12-20; plan 3.6, rows 5 and 10; route ruling Sonnet-Route-138-C2): PAGE_STATES gains renovation; prior title '... the page family holds 9 states' and prior pin 9.
  it('the committed gallery page goldens are buildPage(response_fixture) and pass assertPage; the page family holds 10 states', () => {
    expect(PAGE_STATES).toHaveLength(10);
    expect(PAGE_STATES).toContain('gallery');
    const g = golden('gallery');
    expect(buildPage(g.response_fixture, reportCtx)).toEqual(g.rendered_tree);
    expect(problemsOf(() => assertPage(g.rendered_tree, reportCtx))).toEqual([]);
  });
});

describe('FE-69 a gallery or See blueprint part only in an option picture box', () => {
  it('a table gallery part outside an option section is refused', () => {
    const t = clone(table());
    const part = ((t.sections as Json[]).find((s) => s.id === 'o1')!.parts as Json[]).find((p) => p.gallery === true);
    const other = (t.sections as Json[]).find((s) => s.kind !== 'option' && s.kind !== 'ad' && Array.isArray(s.parts)) as Json;
    (other.parts as Json[]).push(clone(part as Json));
    expect(problemsOf(() => assertPage({ page: 'v21', sections: [] }, { ...reportCtx, page: t })).some((p) => p.includes('a gallery part is only in an option section'))).toBe(true);
  });
  it('a See blueprint part under a nearby-project card brief, or a gallery part in a non-option section, is refused', () => {
    const g = golden('gallery');
    const tree = clone(g.rendered_tree);
    ((section(tree, 'o1').parts as Json[]).find((p) => p.role === 'bp.button') as Json).brief = 'B15.1';
    expect(problemsOf(() => assertPage(tree, reportCtx)).some((p) => p.includes('a gallery or See blueprint part is only'))).toBe(true);
    const tree2 = clone(g.rendered_tree);
    const lot = (tree2.sections as Json[]).find((s) => s.kind === 'lot_facts') as Json;
    (lot.parts as Json[]).push(clone((section(tree2, 'o1').parts as Json[]).find((p) => p.role === 'gal.count') as Json));
    expect(problemsOf(() => assertPage(tree2, reportCtx)).some((p) => p.includes('a gallery or See blueprint part is only'))).toBe(true);
    expect(problemsOf(() => assertPage(g.rendered_tree, reportCtx))).toEqual([]);
  });
});

// task-525 C4 (MF-135; plan section 4 C4 (a) and (c); grounder Sonnet-C2-G525 "one lock per register row"): the renderers draw the built parts and keep the
// device state to the slide id. Read as source text (the web island and the page component); the DOM cases are report-page.ui.test.tsx (section 7 (7)).
describe('FE-69 the web renderer draws the gallery from the built parts only', () => {
  const src = (f: string): string => fs.readFileSync(path.join(process.cwd(), 'src/components/report', f), 'utf8');
  it('the four gallery controls are delegated data-toggle values of the one island; See blueprint is a route link, never a toggle', () => {
    const page = src('ReportPage.tsx');
    for (const k of ['gal-prev', 'gal-next', 'gal-dock', 'gal-concepts']) {
      expect(page, k).toContain(`data-toggle="${k}"`);
      expect(src('ReportPageToggles.tsx'), k).toContain(`'${k}'`);
    }
    expect(page).toMatch(/href=\{blueprintRoute\(s, b\)\} data-detail="open"/);
    expect(page).toContain('blueprints-${b.replace(\'GAL.\', \'\')}');
  });
  it('the island moves the track with scrollIntoView behavior auto and reads each slide state from the attributes the server wrote', () => {
    const t = src('ReportPageToggles.tsx');
    expect(t).toContain("behavior: 'auto'");
    expect(t).not.toContain("behavior: 'smooth'");
    for (const a of ['dataset.first', 'dataset.last', 'dataset.count']) expect(t, a).toContain(a);
    expect(t).not.toMatch(/scrollTo\(|offsetLeft|getBoundingClientRect/);
  });
});

// task-525 C4 phone part (MF-135; plan section 4 C4 (b) and (d); launch note 2 WATCH): the phone keeps the slide id only, a failed slide never drops the
// option's main picture, and every picture's source carries its asset id as the cache key (RR-0923 (b), RR-1080 item 1).
describe('FE-69 the phone binding and host keep the slide id and the cache key', () => {
  const src = (f: string): string => fs.readFileSync(path.join(process.cwd(), 'mobile/src', f), 'utf8');
  it('ReportUi holds the slide id (and the blueprint sheet flag), never a brief text; REPORT_UI_CLOSED starts with no slide', () => {
    const b = src('components/surfaces/ReportBinding.tsx');
    expect(b).toContain('slide?: Record<string, string>; blueprint?: Record<string, boolean> };');
    expect(b).toContain('export const REPORT_UI_CLOSED: ReportUi = { panel: {}, how: {}, chip: {}, slide: {} };');
  });
  it('a failed gallery picture is kept apart from the main pictures (its own set by option and slide id), and the sources carry the asset id as cacheKey', () => {
    const h = src('components/surfaces/ReportPageHost.tsx');
    expect(h).toContain("if (slide === undefined) { setBroken(");
    expect(h).toContain('setBrokenSlides(');
    expect(h).toContain('({ uri: p.src, cacheKey: p.asset_id })');
    for (const k of ['images.${o}.source', '${base}.source']) expect(src('components/surfaces/ReportBinding.tsx'), k).toContain(k);
  });
});

// task-525 (MF-135 C7, dated 2026-12-11; plan C7 (b), (d) and (e); section 7 (16); grounder Sonnet-C7-G525 rulings A and B): the From the side picture part.
// The sides response key (validSide, the main picture's form), side_<o> buildPage's own flag, the view.picture part on o1 to o5 under brief VIEW-S, built only
// with a valid signed side picture (no picture, no part: fe.41), and only in an option section under VIEW-S.
// task-525 C7 label commit (dated 2026-12-11): the picture part only (the label parts are view.label and view.word); prior filter: every view.* role.
const sideParts = (tree: Json, id: string): Json[] => (section(tree, id).parts as Json[]).filter((p) => p.role === 'view.picture');
describe('task-525 C7 the From the side picture part', () => {
  // task-554 (MF-142 C2, dated 2026-12-20; plan section 5 pin 7; RR-1225 "it is standard all options are the same" widens task-525's scope, which no operator
  // sentence set): the six renovation sections o7, o9 to o13 also place view.picture with their side flags, and each carries one VIEW-S owed entry tagged
  // task-126 (no renovation side key yet). Prior pin: view.picture on o1 to o5 only, flags side_o1 to side_o5 only, no VIEW-S owed entry; prior title
  // 'the table places view.picture under VIEW-S on o1 to o5, shown when side_<o>, and declares side_o1 to side_o5 only'.
  // task-564 (MF-152 C1, dated 2026-12-23; PLAN-564-v2 section 7): prior pin RENO tagged task-126; decision RR-1336 (the task-544 note owns the six side
  // pictures). The six renovation side keys landed with task-126, so the six VIEW-S owed entries close and the VIEW-S owed list is empty; plant c was one
  // VIEW-S entry missing on o12, now one VIEW-S owed entry added on o12; prior title '... and owes VIEW-S on the six renovation sections to task-126; planted:
  // view.picture on o8, side_o8 declared, one VIEW-S entry missing'.
  const SIDED = ['o1', 'o2', 'o3', 'o4', 'o5', 'o7', 'o9', 'o10', 'o11', 'o12', 'o13'];
  const sideProblems = (t: Json): string[] => {
    const placed = (t.sections as Json[]).flatMap((x) => (x.parts as Json[]).filter((p) => p.role === 'view.picture').map((p) => [x.id, p.brief, p.when, p.side]));
    const flags = (t.flags as string[]).filter((x) => x.startsWith('side_'));
    const owed = (t.owed as Json[]).filter((o) => o.brief === 'VIEW-S').map((o) => `${o.section} ${o.task}`);
    return [
      ...(JSON.stringify(placed) === JSON.stringify(SIDED.map((o) => [o, 'VIEW-S', `side_${o}`, true])) ? [] : ['view.picture places']),
      ...(JSON.stringify(flags) === JSON.stringify(SIDED.map((o) => `side_${o}`)) ? [] : ['side flags']),
      ...(owed.length === 0 ? [] : ['VIEW-S owed']),
    ];
  };
  it('the table places view.picture under VIEW-S on exactly o1 to o5 and o7, o9 to o13, shown when side_<o>, declares exactly those side flags, and owes no VIEW-S entry (task-564 C1); planted: view.picture on o8, side_o8 declared, a VIEW-S owed entry added on o12', () => {
    expect(sideProblems(table())).toEqual([]);
    const a = clone(table());
    ((a.sections as Json[]).find((x) => x.id === 'o8')!.parts as Json[]).push({ role: 'view.picture', brief: 'VIEW-S', content: 'lotview.side.label', side: true, when: 'side_o8' });
    expect(sideProblems(a)).toEqual(['view.picture places']);
    const b = clone(table());
    (b.flags as string[]).push('side_o8');
    expect(sideProblems(b)).toEqual(['side flags']);
    const c = clone(table());
    (c.owed as Json[]).push({ brief: 'VIEW-S', section: 'o12', task: 'task-544', why: 'Planted: a side picture entry' });
    expect(sideProblems(c)).toEqual(['VIEW-S owed']);
  });
  it('the gallery fixture (o1 both frames, o2 phone only) builds view.picture on o1 and o2 and on no other option', () => {
    const tree = buildPage(gallery(), reportCtx);
    expect(['o1', 'o2', 'o3', 'o4', 'o5'].map((o) => sideParts(tree, o).map((p) => [p.role, p.brief, p.kind, p.content]))).toEqual([
      [['view.picture', 'VIEW-S', 'content', 'lotview.side.label']], [['view.picture', 'VIEW-S', 'content', 'lotview.side.label']], [], [], [],
    ]);
    expect(() => assertPage(tree, reportCtx)).not.toThrow();
  });
  it('with no sides key, a sent side flag true reads false and no side part is built; an invalid entry is dropped whole and the other option keeps its own', () => {
    const r = clone(gallery()); delete r.sides; r.flags = { ...(r.flags ?? {}), side_o1: true };
    expect(sideParts(buildPage(r, reportCtx), 'o1')).toEqual([]);
    const bad = clone(gallery()); delete bad.sides.o1.src;
    const t = buildPage(bad, reportCtx);
    expect(sideParts(t, 'o1')).toEqual([]);
    expect(sideParts(t, 'o2')).toHaveLength(1);
    const extra = clone(gallery()); extra.sides.o2.labels = [];
    expect(sideParts(buildPage(extra, reportCtx), 'o2')).toEqual([]);
  });
  it('a sides key that is not an option section id, or sides that is not an object, is a defect', () => {
    expect(problemsOf(() => buildPage({ ...gallery(), sides: { lot: gallery().sides.o1 } }, reportCtx))).toContain('RR-PAGE sides lot: not an option section id');
    expect(problemsOf(() => buildPage({ ...gallery(), sides: [] }, reportCtx))).toContain('RR-PAGE response: sides is not an object');
  });
  it('a From the side part outside an option section, or under another brief, is refused by assertPage', () => {
    const tree = buildPage(gallery(), reportCtx);
    const moved = clone(tree);
    section(moved, 'o1').parts.find((p: Json) => p.role === 'view.picture').brief = 'B17';
    expect(problemsOf(() => assertPage(moved, reportCtx))).toContain('RR-PAGE o1.view.picture: a From the side part is only in an option section, under brief VIEW-S');
    const t2 = clone(table());
    (t2.sections as Json[]).find((x) => x.kind === 'summary')!.parts.push({ role: 'heading', brief: 'A1', content: 'lotview.side.label', side: true });
    expect(problemsOf(() => assertPage(tree, { ...reportCtx, page: t2 } as never)).some((p) => p.includes('a side part is only in an option section'))).toBe(true);
  });
});

// task-525 (MF-135 C7, the label commit, dated 2026-12-11; plan C7 (c); RR-1081 item 3, card Q5; FE-41, FE-18; grounder Sonnet-Labels-G525): the From the side
// labels as page parts. Each label is its value part (the fitted field the side row binds, its own key) and its word part; both are built only when the side
// picture carries that label and the value is sent. Options 1 and 2 only; Option 2 draws no Main wall height (saved off).
const labelParts = (tree: Json, id: string): string[] => (section(tree, id).parts as Json[]).filter((p) => /^view\.(label|word)\./.test(String(p.role))).map((p) => `${p.role}=${p.text}`);
describe('task-525 C7 the From the side label parts', () => {
  // task-132 (MF-119 C1b, dated 2026-12-18; orchestrator decision 2026-12-18 "task-132 Files line, two more exact pins"; plan 2.4 From the side labels): Option 3's
  // nine label parts join: per label a flat value part (when roof_flat_o3), a pitched value part (when roof_pitched_o3) and the word part (when side_o3); Option 4
  // joins at C2. Prior form: 'the table places the label parts on o1 and o2 only, ... shown when side_<o>', exactly the twelve o1 and o2 rows.
  // task-132 (MF-119 C2, dated 2026-12-19): Option 4's nine label parts join in the o3 form (flat when roof_flat_o4, pitched when roof_pitched_o4, the word when
  // side_o4); prior form (C1b): 'the table places the label parts on o1 to o3, ... o3 by its roof arm', exactly the o1 to o3 rows.
  it('the table places the label parts on o1 to o4, each bound to the field its side row binds, under VIEW-S; o1 and o2 shown when side_<o>, o3 and o4 by their roof arm', () => {
    const placed = (table().sections as Json[]).flatMap((x) => (x.parts as Json[]).filter((p) => /^view\.(label|word)\./.test(String(p.role))).map((p) => `${x.id} ${p.role} ${p.field ?? p.content} ${p.brief} ${p.when}`));
    expect(placed).toEqual([
      'o1 view.label.storeys storeys_fit_pitched VIEW-S side_o1', 'o1 view.word.storeys view.storeys VIEW-S side_o1', 'o1 view.label.height height_fit_pitched_m VIEW-S side_o1',
      'o1 view.word.height row.height VIEW-S side_o1', 'o1 view.label.wall main_wall_height_fit_pitched_m VIEW-S side_o1', 'o1 view.word.wall side.walls VIEW-S side_o1',
      'o2 view.label.storeys storeys_fit VIEW-S side_o2', 'o2 view.word.storeys view.storeys VIEW-S side_o2', 'o2 view.label.height height_fit_m VIEW-S side_o2',
      'o2 view.word.height row.height VIEW-S side_o2', 'o2 view.label.wall main_wall_height_fit_m VIEW-S side_o2', 'o2 view.word.wall side.walls VIEW-S side_o2',
      'o3 view.label.storeys storeys_fit VIEW-S roof_flat_o3', 'o3 view.label.storeys storeys_fit_pitched VIEW-S roof_pitched_o3', 'o3 view.word.storeys view.storeys VIEW-S side_o3',
      'o3 view.label.height height_fit_m VIEW-S roof_flat_o3', 'o3 view.label.height height_fit_pitched_m VIEW-S roof_pitched_o3', 'o3 view.word.height row.height VIEW-S side_o3',
      'o3 view.label.wall main_wall_height_fit_m VIEW-S roof_flat_o3', 'o3 view.label.wall main_wall_height_fit_pitched_m VIEW-S roof_pitched_o3', 'o3 view.word.wall side.walls VIEW-S side_o3',
      'o4 view.label.storeys storeys_fit VIEW-S roof_flat_o4', 'o4 view.label.storeys storeys_fit_pitched VIEW-S roof_pitched_o4', 'o4 view.word.storeys view.storeys VIEW-S side_o4',
      'o4 view.label.height height_fit_m VIEW-S roof_flat_o4', 'o4 view.label.height height_fit_pitched_m VIEW-S roof_pitched_o4', 'o4 view.word.height row.height VIEW-S side_o4',
      'o4 view.label.wall main_wall_height_fit_m VIEW-S roof_flat_o4', 'o4 view.label.wall main_wall_height_fit_pitched_m VIEW-S roof_pitched_o4', 'o4 view.word.wall side.walls VIEW-S side_o4',
    ]);
    expect((reportCtx.content as Json).page['view.storeys']).toBe('storeys');
  });
  it('the gallery fixture builds the three labels of o1 and Storeys and Height of o2 (no Main wall height: saved off), the value from the lot data', () => {
    const tree = buildPage(gallery(), reportCtx);
    const v = gallery().values;
    expect(labelParts(tree, 'o1')).toEqual([`view.label.storeys=${v['o1.side.storeys']}`, 'view.word.storeys=storeys', `view.label.height=${v['o1.side.height']}`, 'view.word.height=Height', `view.label.wall=${v['o1.side.walls']}`, 'view.word.wall=Main wall height']);
    expect(labelParts(tree, 'o2')).toEqual([`view.label.storeys=${v['o2.side.storeys']}`, 'view.word.storeys=storeys', `view.label.height=${v['o2.side.height']}`, 'view.word.height=Height']);
    expect(() => assertPage(tree, reportCtx)).not.toThrow();
  });
  it('a label with no value, or one the side picture does not carry, is left out whole (never a dash); with no side picture no label part is built', () => {
    const noValue = clone(gallery()); noValue.values['o1.view.height'] = null;
    expect(labelParts(buildPage(noValue, reportCtx), 'o1').filter((x) => /^view\.(label|word)\.height=/.test(x))).toEqual([]);
    const off = clone(gallery()); delete off.sides.o1.labels.storeys;
    expect(labelParts(buildPage(off, reportCtx), 'o1').filter((x) => /^view\.(label|word)\.storeys=/.test(x))).toEqual([]);
    const none = clone(gallery()); delete none.sides;
    expect([labelParts(buildPage(none, reportCtx), 'o1'), labelParts(buildPage(none, reportCtx), 'o2')]).toEqual([[], []]);
  });
  it('a labels member with an unknown name or anchor drops the side picture whole; a label part outside an option section is refused', () => {
    const bad = clone(gallery()); bad.sides.o1.labels.storeys.anchor = 'top left';
    expect(sideParts(buildPage(bad, reportCtx), 'o1')).toEqual([]);
    const extra = clone(gallery()); extra.sides.o1.labels.roof = { across: '1%', down: '1%', anchor: 'centre' };
    expect(sideParts(buildPage(extra, reportCtx), 'o1')).toEqual([]);
    const t2 = clone(table());
    (t2.sections as Json[]).find((x) => x.kind === 'summary')!.parts.push({ role: 'heading', brief: 'A1', content: 'view.storeys', label: 'storeys' });
    expect(problemsOf(() => buildPage(gallery(), { ...reportCtx, page: t2 } as never)).some((p) => p.includes('a label part is only in an option section'))).toBe(true);
  });
});

// task-138 (MF-141; PLAN-138-v2 section 3.6 core.ts and 4.1 T17): a renovation section has no label part, so its gallery {label} takes its one built title.
describe('task-138 T17: the gallery label falls back to the title only for a section with no label part and one title', () => {
  const withO7 = (): Json => {
    const r = clone(gallery());
    r.concepts = { ...r.concepts, o7: clone(r.concepts.o1) };
    r.hidden = ((r.hidden ?? []) as string[]).filter((h) => h !== 'o7');
    return r;
  };
  const labelled = (t: Json): string[] => (section(t, 'o7').parts as Json[]).filter((p) => ['gal.region', 'gal.prev', 'gal.next', 'gal.dock'].includes(String(p.role))).map((p) => String(p.text));
  it('zero label parts and one title: every gallery label of o7 reads Addition Back; planted: two label parts, and no label and no title, each push RR-PAGE', () => {
    const texts = labelled(buildPage(withO7(), reportCtx));
    expect(texts.length).toBe(4);
    for (const t of texts) expect([t, t.includes('Addition Back'), t.includes('{label}')]).toEqual([t, true, false]);
    const two = clone(table());
    (section(two, 'o7').parts as Json[]).unshift({ role: 'label', brief: 'B1', content: 'option.o1.label' }, { role: 'label', brief: 'B1', content: 'option.o2.label' });
    expect(problemsOf(() => buildPage(withO7(), { ...reportCtx, page: two })).some((p) => /^RR-PAGE o7\.gal\.region: 2 built label parts/.test(p))).toBe(true);
    const none = clone(table());
    section(none, 'o7').parts = (section(none, 'o7').parts as Json[]).filter((p) => p.role !== 'title');
    expect(problemsOf(() => buildPage(withO7(), { ...reportCtx, page: none })).some((p) => /^RR-PAGE o7\.gal\.region: 0 built label parts/.test(p))).toBe(true);
  });
});

// task-574 (MF-161, ADOPT.LOTSET; RR-1348 item 2, fe.69): the per-option scene facts travel in the page with a closed-key check in the validConcepts form:
// a bad entry is dropped whole (that option keeps its saved picture), none left is null.
describe('task-574 validScenes (T34)', () => {
  it('T34 validScenes drops an unknown key, a non-boolean corner or lane, a non-integer storeys, a non-string roof; a dropped entry leaves the saved picture', async () => {
    const core = (await import('../../lib/surfaces/report/core')) as unknown as { validScenes: (x: unknown) => Record<string, unknown> | null };
    const good = { corner: true, lane: false, storeys: 2, roof: 'pitched' };
    expect(core.validScenes({ o1: good, o7: { corner: false, lane: false, storeys: null, roof: null } })).toEqual({ o1: good, o7: { corner: false, lane: false, storeys: null, roof: null } });
    for (const bad of [{ ...good, depth: 3 }, { ...good, corner: 'yes' }, { ...good, lane: null }, { ...good, storeys: 2.5 }, { ...good, storeys: '2' }, { ...good, roof: 7 }, { corner: true, lane: false, storeys: 2 }]) {
      expect(core.validScenes({ o1: good, o2: bad })).toEqual({ o1: good });
    }
    expect(core.validScenes({ o2: { ...good, roof: 7 } })).toBeNull();
    for (const notObj of [null, [], 'x', undefined]) expect(core.validScenes(notObj)).toBeNull();
  });
  // T42 (task-574 review#1, round 1 fix): a storeys count below one is not drawable, so the entry is dropped and the option keeps its saved picture.
  it('T42 validScenes drops a storeys of 0 or below and keeps 1 to 4', async () => {
    const core = (await import('../../lib/surfaces/report/core')) as unknown as { validScenes: (x: unknown) => Record<string, unknown> | null };
    const good = { corner: false, lane: true, storeys: 1, roof: null };
    for (const n of [0, -3, -0]) expect(core.validScenes({ o1: good, o2: { ...good, storeys: n } })).toEqual({ o1: good });
    for (const n of [1, 2, 3, 4]) expect(core.validScenes({ o2: { ...good, storeys: n } })).toEqual({ o2: { ...good, storeys: n } });
  });
});
