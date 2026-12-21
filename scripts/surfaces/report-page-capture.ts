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
import { houseResponseOf } from '../../src/lib/report-projection/project';
import logicSeed from '../seeds/logic_variables.json';

type Json = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any -- golden JSON

export const PAGE_GOLDEN_DIR = 'src/tests/fixtures/report-page';
export const PAGE_FP_FILES = [...(FP_FILES as string[]), 'scripts/surfaces/_schema/report-page.json', 'scripts/surfaces/_schema/report-page.schema.json'];

// MF-83 group 2 (FE-42): + one state per closed lot-view state (the data-absent state is v21, which sends no drawings).
// task-525 (MF-135; plan section 6; grounder ruling A on 7(15)): + gallery, a hand-authored response holding the concepts key (o1 three concepts, blueprints on
// two; o2 one), so its four page goldens are written here (the old tree family's states.json is unchanged).
// task-138 (MF-141; PLAN-138-v2 sections 3.3 and 3.6; RR-1228): + renovation, a hand-authored response with the six renovation options shown (the house details
// entered; Addition Back/Up not evaluated), so its four page goldens are written here. The nine states before it hide the six as a real response for a lot
// with no stored renovation row does (their response fixtures list them in hidden, by hand; this capture never writes a fixture).
export const PAGE_STATES = ['v21', 'entry_off', 'entered', 'entered_used', 'lot_view_drawn', 'lot_view_shape', 'lot_view_edges', 'lot_view_unevaluated', 'gallery', 'renovation'] as const;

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
// the sample's own `illustrative` field (landing-only data) fills the sample so it reads as a real report. Session 9 (RR-0604 "The report should be
// the rull report with all options and no coming soo section"; RR-0609 "yes 8 options"): the field holds the eight options in order. Dated line 2026-12-20
// (task-138, MF-141; RR-1227 "The land page sample report is just a reflection of the actual report - the report is the approved gold version"; prior text kept):
// RR-1227 supersedes RR-0609 for the sample report's listed options only (thirteen: o1 to o6, o7 and the five renovation options o9 to o13, then o8; prior
// eight); RR-0609 stands for the eight animated models and the phone loader. o7 and o9 to o13 are own sections (no from), o5, o6 and o8 stay clones. An option
// with `from` is a new section cloned from that built option (its value keys renamed, its scenario set) and every cloned value part must be
// refilled; a part is filled from the option's own key `<role>#<brief>` or `<role>`, else the fills shared by every option (`common`).
// `sections` fills a named section the same way; `drop` leaves sections out (the coming-soon list). The summary items are rebuilt from the
// option sections in order (one item per option, the shape of the first sized item). It throws on a key that names no part, a cloned value left
// unfilled, or any part left pending or empty ("—"). capturePages never calls this: the real report page and its goldens are unchanged.
type Fills = Record<string, string>;
// task-519 (MF-122 C2; RR-0794 draft v3 draws the strip on Options 1 to 4 only, RR-0867 item 3): the strip options are the page table's nbr_cards_<o> flags. A clone whose
// id is not one of them drops the strip roles from its copy (Options 5 to 8 draw no strip); a clone that is one of them (o4, cloned from o1) keeps the copied strip, and
// its card value parts (brief B15 or B15.n), which carry their built text, are exempt from the "cloned value left unfilled" throw.
const STRIP_OPTIONS = ((reportCtx.page as Json).flags as string[]).flatMap((f) => (f.startsWith('nbr_cards_') ? [f.slice('nbr_cards_'.length)] : []));
const STRIP_ROLES = ['nbr.recent', 'nbr.swipe', 'nbr.scroll', 'nbr.region'];
const isStripRole = (role: unknown): boolean => STRIP_ROLES.includes(String(role)) || String(role).startsWith('nbr.card.');
const isCardBrief = (brief: unknown): boolean => /^B15(\.\d+)?$/.test(String(brief));
// task-520 (MF-125 C2): a clone (Options 4 to 8, cloned from o1) drops the By-laws that apply roles from its copy, in the STRIP_ROLES form: the list is on
// Options 1 and 2 only (task-132 places it on Options 3 and 4).
const isBylawRole = (role: unknown): boolean => String(role).startsWith('bylaws.');
// task-525 (MF-135 C2 (i)): a clone drops the gallery and See blueprint roles in the same form; the landing fill sends no concepts, so no gallery is drawn there.
const isGalleryRole = (role: unknown): boolean => /^(gal|bp)\./.test(String(role));
const fillOf = (p: Json, own: Fills, common: Fills, used: Set<string>, tag: string): string | undefined => {
  for (const [src, pre] of [[own, tag], [common, 'common']] as Array<[Fills, string]>) {
    for (const k of [`${String(p.role)}#${String(p.brief)}`, String(p.role)]) {
      if (src[k] !== undefined) { used.add(`${pre}.${k}`); return src[k]; }
    }
  }
  return undefined;
};
const filled = (sec: Json, own: Fills, common: Fills, used: Set<string>, mustValues: boolean): Json => ({
  ...sec,
  parts: (sec.parts as Json[]).map((p) => {
    const text = fillOf(p, own, common, used, String(sec.id));
    if (text !== undefined) return { role: p.role, brief: p.brief, kind: 'content', text };
    if (mustValues && p.kind === 'value' && !isCardBrief(p.brief)) throw new Error(`landing sample: ${String(sec.id)}.${String(p.role)} (${String(p.brief)}) is a cloned value left unfilled`);
    return p;
  }),
});
export const applyIllustrative = (tree: Json, ill: Json): Json => {
  const common = (ill?.common ?? {}) as Fills;
  const named = (ill?.sections ?? {}) as Record<string, Fills>;
  const drop = new Set((ill?.drop ?? []) as string[]);
  const options = (ill?.options ?? []) as Array<{ id: string; from?: string; scenario?: string; parts: Fills }>;
  const used = new Set<string>();
  const src = tree.sections as Json[];
  const byId = new Map(src.map((x) => [String(x.id), x]));
  const lastOpt = [...src].reverse().find((x) => x.kind === 'option');
  const clone = (o: (typeof options)[number]): Json => {
    const t = byId.get(String(o.from));
    if (t?.kind !== 'option') throw new Error(`landing sample: ${o.id} is cloned from ${String(o.from)}, which is not a built option`);
    const parts = (t.parts as Json[]).filter((p) => (STRIP_OPTIONS.includes(o.id) || !isStripRole(p.role)) && !isBylawRole(p.role) && !isGalleryRole(p.role)).map((p) => (typeof p.key === 'string' ? { ...p, key: p.key.replace(`${String(o.from)}.`, `${o.id}.`) } : { ...p }));
    return filled({ ...t, id: o.id, scenario: o.scenario ?? t.scenario, parts }, o.parts, common, used, true);
  };
  const own = (id: string): Fills | undefined => options.find((o) => o.id === id && o.from === undefined)?.parts;
  const out: Json[] = [];
  // task-484 (MF-106): the page table now has all eight option sections (o4 to o8 draw only their frame), so a cloned option whose id is a built
  // section takes that section's place; one whose id is not built still follows the last option. Every landing word and value is kept.
  const cloneOf = (id: string): (typeof options)[number] | undefined => options.find((o) => o.id === id && o.from !== undefined);
  for (const x of src) {
    const id = String(x.id);
    if (drop.has(id)) { used.add(`drop.${id}`); continue; }
    if (x.kind === 'option' && cloneOf(id)) out.push(clone(cloneOf(id)!));
    else if (x.kind === 'option') out.push(filled(x, own(id) ?? {}, common, used, false));
    else if (named[id] !== undefined) out.push(filled(x, named[id], {}, used, false));
    else out.push(x);
    if (x === lastOpt) out.push(...options.filter((o) => o.from !== undefined && !byId.has(o.id)).map(clone));
  }
  // The summary: one item per option section, in order, in the shape of the first sized item (label, title, max, value, unit).
  // task-138 (MF-141; PLAN-138-v2 section 3.6; dated 2026-12-20): the items are grouped by their option id (a renovation item has no label part), and the label
  // ref is skipped for an option whose built section holds no label part; every other missing ref still throws. Prior form: an item began at each item.label.
  // task-521 (MF-126; plan finding F7): the parts after the items (the This lot box and the phone options sheet: list.heading, lot.*, close) are dropped here on
  // purpose: the landing sample draws neither the box nor the sheet, so its view and its option rows are unchanged.
  const opts = out.filter((x) => x.kind === 'option');
  const sections = out.map((x) => {
    if (x.kind !== 'summary') return x;
    const ps = x.parts as Json[];
    const ids = [...new Set(ps.flatMap((p) => (typeof p.option === 'string' ? [p.option] : [])))];
    const items: Json[][] = ids.map((id) => ps.filter((p) => p.option === id));
    const shape = items.find((it) => it.some((p) => p.role === 'item.label') && it.some((p) => p.role === 'item.value' && p.kind === 'ref'));
    if (shape === undefined) throw new Error('landing sample: the summary has no sized item to rebuild from');
    const head = ps.slice(0, ps.findIndex((p) => typeof p.option === 'string'));
    const rebuilt = opts.flatMap((o) => shape.flatMap((p) => {
      if (p.kind !== 'ref') return [{ ...p, option: o.id }];
      const ref = String(p.ref);
      const part = (o.parts as Json[]).find((q) => q.role === ref);
      if (part === undefined && ref === 'label') return [];
      if (part === undefined) throw new Error(`landing sample: ${String(o.id)} has no ${ref} for the summary`);
      return [{ ...p, option: o.id, text: part.text }];
    }));
    return { ...x, parts: [...head, ...rebuilt] };
  });
  const keys = [
    ...Object.keys(common).map((k) => `common.${k}`),
    ...Object.entries(named).flatMap(([id, f]) => Object.keys(f).map((k) => `${id}.${k}`)),
    ...options.flatMap((o) => Object.keys(o.parts).map((k) => `${o.id}.${k}`)),
    ...[...drop].map((id) => `drop.${id}`),
  ];
  const unused = keys.filter((k) => !used.has(k));
  if (unused.length) throw new Error(`landing sample: illustrative keys name no part: ${unused.join(', ')}`);
  const left = sections.flatMap((x) => (x.parts as Json[]).filter((p) => p.kind === 'pending' || p.text === '—').map((p) => `${String(x.id)}.${String(p.role)}`));
  if (left.length) throw new Error(`landing sample: parts left pending: ${left.join(', ')}`);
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
/** task-138 (MF-141): the declared ad slot fields of the page table's ad sections (prior: the prefix ad_ of a value key). */
const AD_FIELDS: string[] = ((reportCtx.page as Json).sections as Json[]).flatMap((x) => (x.kind === 'ad' && typeof x.field === 'string' ? [x.field] : []));
export const MOBILE_PAGE_STATES: Record<string, (r: Json) => Json> = {
  page_v21: (r) => r,
  // task-138 (MF-141, dated 2026-12-20; RR-1228): the v21 response hides the six renovation options (no stored renovation row), and the variant keeps them hidden;
  // prior form: hidden: ['o1'].
  page_option_hidden: (r) => ({ ...r, hidden: [...((r.hidden ?? []) as string[]), 'o1'] }),
  page_not_evaluated: (r) => ({ ...r, not_evaluated: ['o2'] }),
  // task-138 (MF-141, dated 2026-12-20): every declared ad slot field of the table's ad sections is nulled (the slot renovation_section has no ad_ prefix);
  // prior form: the value keys starting ad_.
  page_no_ad: (r) => ({ ...r, values: Object.fromEntries(Object.entries(r.values as Json).map(([k, v]) => [k, AD_FIELDS.includes(k) ? null : v])) }),
  // task-519 (MF-122; dated 2026-12-08): every value null also sends no project cards and the strip flags false (a card is a value too); prior form: the values only.
  page_all_null: (r) => {
    const rest: Json = { ...r };
    delete rest.projects;
    // task-520 (MF-125 C2, dated 2026-12-11): and no By-laws that apply rows (a row is a value too); prior form: projects only.
    delete rest.bylaws;
    const flags = Object.fromEntries(Object.entries(r.flags as Json).map(([k, v]) => [k, k.startsWith('nbr_cards_') ? false : v]));
    return { ...rest, flags, values: Object.fromEntries(Object.keys(r.values as Json).map((k) => [k, null])) };
  },
  // task-525 (MF-135 C4, dated 2026-12-11; plan section 7 (9) and (11), the lane's reading: the phone gallery cases need a captured gallery view): the v21
  // response with the concepts of the gallery page state (o1 with three concepts, blueprints on two; o2 with one), so buildPage builds the gallery parts.
  // task-525 (MF-135 C7, dated 2026-12-11; plan section 8 C7): and the From the side pictures of the gallery page state (o1 both frames, o2 phone only), so
  // buildPage builds the view.picture parts; prior form: the concepts only.
  page_gallery: (r) => {
    const g = (readJson(path.join(process.cwd(), PAGE_GOLDEN_DIR, 'gallery.mobile.json')) as Json).response_fixture as Json;
    // task-525 C7 label commit (dated 2026-12-11): and the values of the label keys the gallery response carries (o<n>.view.*), so the labels are built; prior form: concepts and sides.
    return { ...r, values: { ...(r.values as Json), ...(g.values as Json) }, concepts: g.concepts, sides: g.sides };
  },
  // task-138 (MF-141; PLAN-138-v2 section 3.6; RR-1228): the renovation page state's own response (the six shown, the house details entered), read as
  // page_gallery reads gallery.mobile.json.
  page_renovation: () => (readJson(path.join(process.cwd(), PAGE_GOLDEN_DIR, 'renovation.mobile.json')) as Json).response_fixture as Json,
  // task-556 (MF-144; PLAN-556-v5 section 3.11; RR-1228): the v21 response with the house details form open (the entry switch on, nothing stored): the flag
  // house_details_open and the house value the producer builds (houseResponseOf) from the seed defaults of the storeys maximum and the footprint minimum. The six
  // renovation options stay hidden (the v21 response lists them).
  page_house_details_open: (r) => {
    const seed = logicSeed as unknown as Record<string, { default: number }>;
    return { ...r, flags: { ...(r.flags as Json), house_details_open: true, house_details_entered: false }, house: houseResponseOf({ storeys_max: (seed.house_details_storeys_max as { default: number }).default, footprint_min_sqft: (seed.house_details_footprint_min_sqft as { default: number }).default }) };
  },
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
