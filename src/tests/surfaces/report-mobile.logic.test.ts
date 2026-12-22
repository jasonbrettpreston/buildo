// SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md 11b.2 dated note 2026-11-11 (MF-48: the part ref resolved against MF-57's
//            pageViewOf view, no second resolver; the mobile props goldens), 11a.7 dated note 2026-11-11 (Stage A on synthetic goldens),
//            docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-18, FE-31, FE-32.
//
// MF-48 · the root half of the mobile REPORT props goldens (src/tests/fixtures/report-page/props/<state>.mobile.json). The mobile jest test proves
// props = reportProps(view); this file proves the other half: each committed `view` IS MF-57's core output, pageViewOf(buildPage(response_fixture),
// {target: 'mobile'}), so the phone never rebuilds a page (D-4 a), and the capture writes every golden byte for byte. It also runs the gate's own
// golden-side rule (SV-SBIND propsProblems, scripts/surfaces/screen-checks.mjs) over every props tree, because these goldens sit outside the gate
// root (MF-57 D-D), and checks every component against bindings.json mapping.mobile.REPORT. No DB, no network.
import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { buildPage, pageViewOf } from '../../lib/surfaces/report/core';
import { reportCtx } from '../../lib/surfaces/report/data';
import { buildTree, viewOf } from '../../lib/surfaces/report/core';
import { captureMobileViews, CHECKED_RESPONSE_GOLDEN, MOBILE_CHECKED_STATES, MOBILE_LIFECYCLE_STATES, MOBILE_PAGE_STATES, MOBILE_PROPS_DIR, PAGE_GOLDEN_DIR } from '../../../scripts/surfaces/report-page-capture';
import { propsProblems } from '../../../scripts/surfaces/screen-checks.mjs';

type Json = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any -- JSON under test
const ROOT = process.cwd();
const rj = (rel: string): Json => JSON.parse(fs.readFileSync(path.join(ROOT, rel), 'utf8'));
const B = rj('scripts/surfaces/_schema/bindings.json');
const LIFE = rj('scripts/surfaces/_schema/report-presentation.json').states.lifecycle as Record<string, string>;
// MF-48 Stage B (dated 2026-11-12): + the screen's own content file (Retry, Back), the second input of the generated mobile slice.
const CONTENT = { ...Object.fromEntries(Object.entries(LIFE).map(([k, v]) => [`states.lifecycle.${k}`, v])), ...rj('scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json') };
// task-267 (PLAN-267-v2 section 5; 317 R1): the loading screen states (checking, ready, holding and the two endings with the lines) are goldens too.
const CHECKED_NAMES = Object.keys(MOBILE_CHECKED_STATES);
const names = fs.readdirSync(path.join(ROOT, MOBILE_PROPS_DIR)).filter((f) => f.endsWith('.mobile.json')).sort();
const golden = (f: string): Json => rj(`${MOBILE_PROPS_DIR}/${f}`);
const sbind = (v: unknown, at: string): string[] => propsProblems(v, at, { kinds: B.ref_kinds, nonDisplay: B.non_display_keys, content: CONTENT, used: new Set(), contracts: new Map() });
const walkC = (o: Json): string[] => [o.component, ...((o.children ?? []) as Json[]).filter((c) => c && typeof c === 'object' && 'component' in c).flatMap(walkC)];

describe('MF-48 the mobile props goldens: the root half', () => {
  it('13 goldens, one per declared state (5 page, 3 lifecycle, 5 loading screen); the capture writes each byte for byte (a stale view fails)', () => {
    expect(CHECKED_NAMES).toEqual(['checking', 'ready', 'holding', 'error_lines', 'miss_lines']);
    expect(names).toEqual([...Object.keys(MOBILE_PAGE_STATES), ...MOBILE_LIFECYCLE_STATES, ...CHECKED_NAMES].map((s) => `${s}.mobile.json`).sort());
    const cap = captureMobileViews(ROOT);
    for (const f of names) expect([f, cap.get(`props/${f}`)]).toEqual([f, fs.readFileSync(path.join(ROOT, MOBILE_PROPS_DIR, f), 'utf8')]);
  });
  it('D-4 a: every page view is pageViewOf(buildPage(response_fixture), {target: mobile}) through MF-57 core; the response is synthetic', () => {
    for (const f of names.filter((n) => n.startsWith('page_'))) {
      const g = golden(f);
      expect(g.response_fixture.synthetic).toBe(true);
      expect([f, g.view]).toEqual([f, pageViewOf(buildPage(g.response_fixture, reportCtx), { target: 'mobile' }, reportCtx)]);
    }
  });
  it('task-267: every loading screen golden carries the checked view the core builds from the MF-62 loading response (href null: no Skip), never a hand copy', () => {
    const checked = (viewOf(buildTree(rj(CHECKED_RESPONSE_GOLDEN).response_fixture, reportCtx), { target: 'mobile' }, reportCtx) as Json).checked;
    expect(checked.href).toBeNull();
    for (const s of CHECKED_NAMES) expect([s, golden(`${s}.mobile.json`).checked]).toEqual([s, checked]);
  });
  it('RED (in memory): a view edited by hand no longer equals the core output', () => {
    const g = golden('page_v21.mobile.json');
    g.view.sections[1].parts[0].text = '26 Hurlingham Cres';
    expect(g.view).not.toEqual(pageViewOf(buildPage(g.response_fixture, reportCtx), { target: 'mobile' }, reportCtx));
  });
  it('the page_v21 response is MF-57\'s committed mobile response unchanged (MF-57 goldens untouched)', () => {
    expect(golden('page_v21.mobile.json').response_fixture).toEqual(rj(`${PAGE_GOLDEN_DIR}/v21.mobile.json`).response_fixture);
  });
  it('SV-SBIND (the gate rule, run here because the goldens are outside the gate root): every props tree is refs only', () => {
    for (const f of names) expect([f, sbind(golden(f).props, f)]).toEqual([f, []]);
  });
  it('RED (in memory): SV-SBIND finds a written "2,670 sq ft" and an undeclared ref kind in a props tree', () => {
    const p = golden('page_v21.mobile.json').props;
    p.page.children[0].children[0].children = ['2,670 sq ft', { field: 'area_sqft' }];
    expect(sbind(p, 'g')).toEqual(['raw string at g/page/children/0/children/0/children/0', 'unknown binding kind field at g/page/children/0/children/0/children/1']);
  });
  it('every component of every props tree is in mapping.mobile.REPORT', () => {
    for (const f of names) {
      const p = golden(f).props;
      const trees = 'page' in p ? [p.page, ...(p.sheet ? [p.sheet] : [])] : [p];
      expect([f, trees.flatMap(walkC).filter((c) => !B.mapping.mobile.REPORT.includes(c))]).toEqual([f, []]);
    }
  });
  it('plan v1.1 F12: with options 1 to 4 hidden, buildPage still places the lot-size box and drops nothing else', () => {
    // task-484: o4 has a scenario and can be hidden; o5 to o8 carry none and are always drawn, so the lot-size box follows o5 and the summary stays.
    const r = { ...rj(`${PAGE_GOLDEN_DIR}/v21.mobile.json`).response_fixture, hidden: ['o1', 'o2', 'o3', 'o4'] };
    const ids = (buildPage(r, reportCtx).sections as Json[]).map((s) => s.id);
    // task-132 (MF-119 C3, dated 2026-12-19; plan section 9 point A; RR-1018): the legal line moves before About this lot; prior pin: ..., 'lot', 'legal', 'footer', 'sheet'.
    // task-138 (MF-141 C2, dated 2026-12-20; plan section 5 row 20): the patch replaces the v21 hidden list, so the six renovation options draw (no renovation creative in v21, so no ad_reno); prior
    // list ... 'o6', 'o7', 'o8', ...
    // task-560 (MF-148 C4, dated 2026-12-22; RR-1287, RR-1270 item 4): each drawn option is followed by its own ad section on the shared field; prior pin ['title', 'address', 'summary', 'o5', 'lot_size', 'o6', 'o7', 'o9', 'o10', 'o11', 'o12', 'o13', 'o8', 'legal', 'lot', 'footer', 'sheet'].
    expect(ids).toEqual(['title', 'address', 'summary', 'o5', 'lot_size', 'ad_o5', 'o6', 'ad_o6', 'o7', 'ad_o7', 'o9', 'ad_o9', 'o10', 'ad_o10', 'o11', 'ad_o11', 'o12', 'ad_o12', 'o13', 'ad_o13', 'o8', 'ad_o8', 'legal', 'lot', 'footer', 'sheet']);
  });
});
