// SPEC LINK: docs/specs/02-web-admin/127_surface_conversion_procedure.md 4.3 (golden = fixture + rendered tree; capture twice),
//            docs/specs/02-web-admin/126_maxbld_surface_standard.md 11a.7 (golden render states), 135 FE-24.
//
// MF-57 · McFrontend queue. The v21 PAGE golden capture, the twin of report-capture.ts for the page tree: every page golden's `rendered_tree` and
// `fingerprint` are rebuilt from its `response_fixture` by buildPage. The fixtures are never changed. Run twice it writes identical bytes.
// The page goldens sit OUTSIDE the gate's golden root (src/tests/fixtures/surfaces) until decision D-D places them (SV-SCREEN accepts only the
// REPORT dir and converted surfaces there); src/tests/surfaces/report-page.logic.test.ts holds the capture and parity proof meanwhile.
// MF-19 (2026-11-11; D-5, D-6): three more page states per target beside v21 (entry_off: the switch off, no box or sheet; entered: the
// after-entry line; entered_used: the line with its recalculated sentence), each from its own authored response_fixture.
//   npx tsx scripts/surfaces/report-page-capture.ts            rewrite the page goldens (MF-76: and the landing sample tree)
//   npx tsx scripts/surfaces/report-page-capture.ts --check    exit 1 if any page golden would change (writes nothing)
// MF-48 (Stage A; Spec 126 11b.2 dated note 2026-11-11, D-4 a): the same run also writes the mobile page VIEWS of the mobile props goldens
// (props/<state>.mobile.json): each view is pageViewOf(buildPage(response), {target: 'mobile'}) through this core, never a second resolver. The
// `props` member is not written here: it is the mobile binding's output (reportProps), asserted equal by mobile/__tests__/reportScreens.golden.test.ts,
// and is carried over unchanged. capturePages above is unchanged.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildPage, buildTree, pageViewOf, viewOf } from '../../src/lib/surfaces/report/core';
import { reportCtx } from '../../src/lib/surfaces/report/data';
import { FP_FILES, TARGETS, readJson, sha16, sha16Text } from './report-checks.mjs';

type Json = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any -- golden JSON

export const PAGE_GOLDEN_DIR = 'src/tests/fixtures/report-page';
export const PAGE_FP_FILES = [...(FP_FILES as string[]), 'scripts/surfaces/_schema/report-page.json', 'scripts/surfaces/_schema/report-page.schema.json'];

// MF-83 group 2 (FE-42): + one state per closed lot-view state (the data-absent state is v21, which sends no drawings).
export const PAGE_STATES = ['v21', 'entry_off', 'entered', 'entered_used', 'lot_view_drawn', 'lot_view_shape', 'lot_view_edges', 'lot_view_unevaluated'] as const;

export const capturePages = (root: string): Map<string, string> => {
  const files: Record<string, string> = {};
  for (const p of PAGE_FP_FILES) files[p] = sha16(path.join(root, p));
  const out = new Map<string, string>();
  for (const state of PAGE_STATES) for (const target of TARGETS as string[]) {
    const name = `${state}.${target}.json`;
    const g = readJson(path.join(root, PAGE_GOLDEN_DIR, name)) as Json;
    const next = {
      harness: g.harness, spec: g.spec, surface: g.surface, state: g.state, target: g.target,
      response_fixture: g.response_fixture,
      rendered_tree: buildPage(g.response_fixture, reportCtx),
      fingerprint: { response_fixture: sha16Text(g.response_fixture), files },
    };
    out.set(name, `${JSON.stringify(next, null, 2)}\n`);
  }
  return out;
};

// MF-76 (dated 2026-11-11; plan ~/Buildo-scratch/mcfrontend/MF-46/plan.md v3 section 3.4 and section 13b, operator D-3 (a) "3 y"): the landing's
// sample report is ONE committed synthetic page tree beside the web_landing descriptor, rebuilt here by the same buildPage as the v21 goldens (never
// hand-edited, FE-02). Its response fixture is the v21 synthetic response; `address` is the made-up address the landing's processing demo names
// (the page contract has no address field yet: the report's own address part stays pending). Before launch it is regenerated from one typical real
// lot with only the address changed (launch gate 4).
export const LANDING_SAMPLE = 'scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json';
// task-474 RR-0602 (operator 2026-11-30, "the sample report should have all fakes number to illustrate what a real one would look like"; RR-0603):
// the sample's own `illustrative` field (landing-only data) fills the parts the page contract leaves pending (each option's label and title, as the
// artifact names them). A key is `<option section id>.<role>`; the part becomes a content-kind part with the illustrative text, and every summary
// ref to it carries the same text. A key that names no built part throws (never a silent no-op). capturePages never calls this: the real report
// page and its goldens are unchanged.
export const applyIllustrative = (tree: Json, ill: Json): Json => {
  const parts = (ill?.parts ?? {}) as Record<string, string>;
  const used = new Set<string>();
  const sections = (tree.sections as Json[]).map((s) => ({
    ...s,
    parts: (s.parts as Json[]).map((p) => {
      const own = `${String(s.id)}.${String(p.role)}`;
      const ref = s.kind === 'summary' && p.kind === 'ref' ? `${String(p.option)}.${String(p.ref)}` : undefined;
      if (s.kind === 'option' && parts[own] !== undefined) { used.add(own); return { role: p.role, brief: p.brief, kind: 'content', text: parts[own] }; }
      if (ref !== undefined && parts[ref] !== undefined) return { ...p, text: parts[ref] };
      return p;
    }),
  }));
  const unused = Object.keys(parts).filter((k) => !used.has(k));
  if (unused.length) throw new Error(`landing sample: illustrative keys name no built option part: ${unused.join(', ')}`);
  return { ...tree, sections };
};

export const captureLandingSample = (root: string): string => {
  const files: Record<string, string> = {};
  for (const p of PAGE_FP_FILES) files[p] = sha16(path.join(root, p));
  const g = readJson(path.join(root, LANDING_SAMPLE)) as Json;
  const next = {
    harness: g.harness, spec: g.spec, surface: g.surface, address: g.address, illustrative: g.illustrative,
    response_fixture: g.response_fixture,
    rendered_tree: applyIllustrative(buildPage(g.response_fixture, reportCtx), g.illustrative),
    fingerprint: { response_fixture: sha16Text(g.response_fixture), files },
  };
  return `${JSON.stringify(next, null, 2)}\n`;
};

// MF-48 · the mobile props goldens: one per page variant (built from the v21 mobile response by buildPage, never by hand) and one per lifecycle state.
export const MOBILE_PROPS_DIR = `${PAGE_GOLDEN_DIR}/props`;
const AD_PREFIX = 'ad_';
export const MOBILE_PAGE_STATES: Record<string, (r: Json) => Json> = {
  page_v21: (r) => r,
  page_option_hidden: (r) => ({ ...r, hidden: ['o1'] }),
  page_not_evaluated: (r) => ({ ...r, not_evaluated: ['o2'] }),
  page_no_ad: (r) => ({ ...r, values: Object.fromEntries(Object.entries(r.values as Json).map(([k, v]) => [k, k.startsWith(AD_PREFIX) ? null : v])) }),
  page_all_null: (r) => ({ ...r, values: Object.fromEntries(Object.keys(r.values as Json).map((k) => [k, null])) }),
};
export const MOBILE_LIFECYCLE_STATES = ['loading', 'miss', 'error'];
// task-267 LOAD.2 + task-317 LOAD.4 (PLAN-267-v2 step 11.5; approved mock MOCK-LOADING-ENDINGS-v3, RR-0491): the loading screen states. Each golden carries the
// checked VIEW the phone is sent (viewOf(buildTree(the synthetic loading response of the MF-62 golden)).checked, through this core, a second source beside
// buildPage), the elapsed time the lines are drawn at and the screen; its `props` member is the binding's output (checkedProps), asserted equal by
// mobile/__tests__/reportScreens.golden.test.ts and carried over unchanged here. error_lines and miss_lines are the endings with the lines as far as they got.
export const CHECKED_RESPONSE_GOLDEN = 'src/tests/fixtures/surfaces/report/loading_checked.mobile.json';
export const MOBILE_CHECKED_STATES: Record<string, { screen: string; elapsed_ms: number }> = {
  checking: { screen: 'checking', elapsed_ms: 12000 },
  ready: { screen: 'ready', elapsed_ms: 23000 },
  holding: { screen: 'holding', elapsed_ms: 23000 },
  error_lines: { screen: 'error', elapsed_ms: 8000 },
  miss_lines: { screen: 'miss', elapsed_ms: 2500 },
};

export const captureMobileViews = (root: string): Map<string, string> => {
  const base = (readJson(path.join(root, PAGE_GOLDEN_DIR, 'v21.mobile.json')) as Json).response_fixture as Json;
  const old = (name: string): Json => { const p = path.join(root, MOBILE_PROPS_DIR, name); return fs.existsSync(p) ? (readJson(p) as Json) : {}; };
  const out = new Map<string, string>();
  const head = { harness: 'MF-48 mobile props golden', spec: 'docs/specs/02-web-admin/126_maxbld_surface_standard.md 11b.2', surface: 'mobile_parcel_detail' };
  for (const [state, make] of Object.entries(MOBILE_PAGE_STATES)) {
    const name = `${state}.mobile.json`;
    const response = make(base);
    const view = pageViewOf(buildPage(response, reportCtx), { target: 'mobile' }, reportCtx);
    out.set(`props/${name}`, `${JSON.stringify({ ...head, state, target: 'mobile', response_fixture: response, view, props: old(name).props ?? null }, null, 2)}\n`);
  }
  for (const state of MOBILE_LIFECYCLE_STATES) {
    const name = `${state}.mobile.json`;
    out.set(`props/${name}`, `${JSON.stringify({ ...head, state, target: 'mobile', lifecycle: state, props: old(name).props ?? null }, null, 2)}\n`);
  }
  const loading = (readJson(path.join(root, CHECKED_RESPONSE_GOLDEN)) as Json).response_fixture as Json;
  const checked = (viewOf(buildTree(loading, reportCtx), { target: 'mobile' }, reportCtx) as Json).checked as Json;
  for (const [state, s] of Object.entries(MOBILE_CHECKED_STATES)) {
    const name = `${state}.mobile.json`;
    out.set(`props/${name}`, `${JSON.stringify({ ...head, state, target: 'mobile', screen: s.screen, elapsed_ms: s.elapsed_ms, checked, props: old(name).props ?? null }, null, 2)}\n`);
  }
  return out;
};

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
  const check = process.argv.includes('--check');
  const all = new Map([...capturePages(root), ...captureMobileViews(root)]); // MF-48: + the mobile views (props/)
  const stale = [...all].filter(([f, t]) => !fs.existsSync(path.join(root, PAGE_GOLDEN_DIR, f)) || fs.readFileSync(path.join(root, PAGE_GOLDEN_DIR, f), 'utf8') !== t).map(([f]) => f);
  const sample = captureLandingSample(root); // MF-76: the landing sample tree, the same run
  if (fs.readFileSync(path.join(root, LANDING_SAMPLE), 'utf8') !== sample) stale.push(LANDING_SAMPLE);
  if (check) {
    for (const f of stale) console.error(`PAGE-GOLDEN ${f}: stale (run without --check)`);
    process.exitCode = stale.length ? 1 : 0;
    if (!stale.length) console.log(`page goldens current (${all.size} and the landing sample)`);
  } else {
    fs.mkdirSync(path.join(root, MOBILE_PROPS_DIR), { recursive: true }); // OUTPUT fold CR LOW-2: --check writes nothing
    for (const [f, t] of all) fs.writeFileSync(path.join(root, PAGE_GOLDEN_DIR, f), t);
    fs.writeFileSync(path.join(root, LANDING_SAMPLE), sample); // MF-76
    console.log(`page goldens written (${all.size}; ${stale.length} changed)`);
  }
}
