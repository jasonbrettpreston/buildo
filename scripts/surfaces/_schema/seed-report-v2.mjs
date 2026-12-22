// SPEC LINK: docs/specs/01-pipeline/124_step_standard_policy.md §5 R-HM (drafted as R-RS; operator CHAT-4, 2026-10-20 —
//            "A product report surface has one field declaration; every field names exactly one source; a generator
//            --check gates names, types, presentation and pending states; its outputs are generated, never hand-edited";
//            docs/reports/decisions/2026-10-20-chat-batch-a.json, `2026-10-20-chat-batch-a#CHAT-4`), docs/specs/02-web-admin/128_surface_standard_policy.md R-21 (one descriptor set, three renderers).
//
// SEED of the MaxBLD lot report v2 declaration. Transfers, mechanically and reproducibly from the repo:
//   report-v2-seed/schema-v2-proposal.json            the reviewed field list (report-schema review, 2026-10-20)
//   report-v2-seed/entries.json                       the Report Schema Rulings page questions (Q-1..Q-11)
//   report-v2-seed/answers/report_decisions/*.json    the page's decision export
//   report-v2-seed/decisions-chat.json                decisions given in chat after the export (flagged overlay)
//   docs/reports/decisions/2026-10-20-chat-batch-b.json   CHAT-11, the Q-7 scope confirmation (decision log, R-HK)
// into report-v2.decl.json, report-presentation.json and report-v2.rulings.json (beside this file). The review is
// encoded below as rules, so nothing is hand-copied into the JSON; edit the rules or the inputs, then --write.
//
// MF-13 follow-up (operator "approve generator fix", 2026-11-09; DL-21 a / Q2 a, C-2, C-4, D-1 b): a catalogue row's building_type is a LIST (a string is a one-item list): one scenario per (building type,
// design option), one switch id per listed type, off beats on per type, a row is a field when ON for at least one listed type (one field per row; the card scopes the type).
// MF-13 (Spec 126 11a.1 dated note 2026-11-09, Spec 135 FE-30): every effective-ON catalogue row (its switch row ON and its building type ON) is a
// report field, generated into report-v2-seed/catalogue-fields.json and taken into the declaration. Authored inputs: report-v2-seed/row-presentation.json
// (one ordered headline list per scenario; a row not listed is detail) and report-v2-seed/row-labels.json (label per row id, content).
//
//   node scripts/surfaces/_schema/seed-report-v2.mjs --write   regenerate the four files (refuses on a finding, writes nothing)
//   node scripts/surfaces/_schema/seed-report-v2.mjs --check   exit 1 on a finding or a differing committed file; 2 = usage
// A finding is one stderr line `GEN-<CODE> <subject>` (Spec 135 FE-24 dated note 2026-11-09): ROW-NO-FIELD, FIELD-NO-ROW, HAND-EDIT, STALE, ROW-NO-SWITCH,
// UNIT-UNKNOWN, LIST-NO-ROW, LIST-NO-SCENARIO, LIST-DUP, LIST-OFF, ROW-NO-LABEL. stdout lists `labels owed: <row id>` for detail rows with no label.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..', '..', '..');
const SEED_DIR = path.join(HERE, 'report-v2-seed');
const flags = process.argv.slice(2);
if (flags.length !== 1 || !['--write', '--check'].includes(flags[0])) {
  console.error('usage: node scripts/surfaces/_schema/seed-report-v2.mjs --write | --check');
  process.exitCode = 2;
} else main(flags[0].slice(2));

function main(mode) {
const proposalPath = path.join(SEED_DIR, 'schema-v2-proposal.json');
const entriesPath = path.join(SEED_DIR, 'entries.json');
const catPath = path.join(ROOT, 'scripts/seeds/bylaw/layer3-catalogue.json');
const swPath = path.join(ROOT, 'scripts/seeds/bylaw/switchboard.json');
const bindPath = path.join(HERE, 'binding-sources.json');
const adPath = path.join(HERE, 'ad-contract.json'); // MF-20: the ad contract, the home of the ad_slot source
const presInPath = path.join(SEED_DIR, 'row-presentation.json');
const labelsPath = path.join(SEED_DIR, 'row-labels.json');
const textRowsPath = path.join(SEED_DIR, 'text-rows.json'); // task-188: the one list of catalogue rows typed text, also read by report-schema.mjs RS-1
const declPath = path.join(HERE, 'report-v2.decl.json');
const CATFIELDS = 'report-v2-seed/catalogue-fields.json';
const outFiles = {};
const proposalText = fs.readFileSync(proposalPath, 'utf8');
const entriesText = fs.readFileSync(entriesPath, 'utf8');
const P = JSON.parse(proposalText);
const E = JSON.parse(entriesText);
const catText = fs.readFileSync(catPath, 'utf8');
const CAT = new Map(JSON.parse(catText).rows.map((r) => [r.id, r]));
const sha = (t) => crypto.createHash('sha256').update(t).digest('hex').slice(0, 16);

// ---- MF-13: the catalogue-to-report fields (every effective-ON row is a field) and the findings that stop a run
const swText = fs.readFileSync(swPath, 'utf8');
const presInText = fs.readFileSync(presInPath, 'utf8');
const labelsText = fs.readFileSync(labelsPath, 'utf8');
const SW = new Map(JSON.parse(swText).rows.map((r) => [r.id, r.state]));
const LISTS = JSON.parse(presInText);
const LABELS = JSON.parse(labelsText);
const adText = fs.readFileSync(adPath, 'utf8');
const AD = JSON.parse(adText);
const rel = (abs) => path.relative(ROOT, abs).split(path.sep).join('/');
// DL-21 a / Q2 a: a row's building_type is a list of building-type ids; a string is a one-item list
const typesOf = (r) => (Array.isArray(r.building_type) && r.building_type.length ? r.building_type : [r.building_type]); // an empty list falls to GEN-ROW-NO-SWITCH, never a silent drop
const scenariosOf = (r) => typesOf(r).map((t) => (r.design_option ? `${t}/${Object.values(r.design_option).join('/')}` : t)); // one scenario per (building type, design option)
const typeOfScenario = (scenario) => scenario.split('/')[0]; // building-type ids carry no slash
// C-2: a row with no design option belongs to every scenario of its building type; a row with one belongs to its own scenario only
const inScenario = (r, scenario) => (r.design_option ? scenariosOf(r).includes(scenario) : typesOf(r).some((t) => scenario === t || scenario.startsWith(`${t}/`)));
const UNIT_TYPE = new Map([['m2', ['number', 'm²']], ['m', ['number', 'm']], ['storeys', ['number']], ['units', ['number']], ['ratio', ['number']]]);
// task-188 (MB-120; Spec 78:1198, :1202, :1205): the CoA word rows store their word in the reason, so they are typed text, not by their unit
const textRowsText = fs.readFileSync(textRowsPath, 'utf8');
const TEXT_ROWS = new Set(JSON.parse(textRowsText));
const typeOfRow = (r) => (r.form === 'status' || TEXT_ROWS.has(r.id) ? ['text'] : UNIT_TYPE.get(r.unit) || null);
const findings = [];
const flag = (line) => { if (!findings.includes(line)) findings.push(line); };
// MF-13 follow-up 1: a switch state other than exactly 'on' or 'off' is a finding, never read as OFF
for (const [id, st] of SW) if (st !== 'on' && st !== 'off') flag(`GEN-ROW-BAD-STATE ${id} ${st}`);
// off beats on per type: a row is effective-ON for a type when its formula switch and that type's switch are both ON; it is a field when ON for at least one listed type
const typeOn = (r, t) => SW.get(r.switch || `formula:${r.id}`) === 'on' && SW.get(`building_type:${t}`) === 'on';
const STATE = new Map(); // row id -> on | off | noswitch
for (const r of CAT.values()) {
  const ids = [r.switch || `formula:${r.id}`, ...typesOf(r).map((t) => `building_type:${t}`)];
  const missing = ids.filter((id) => !SW.has(id));
  for (const id of missing) flag(`GEN-ROW-NO-SWITCH ${id}`);
  STATE.set(r.id, missing.length ? 'noswitch' : typesOf(r).some((t) => typeOn(r, t)) ? 'on' : 'off');
}
const ON_ROWS = [...CAT.values()].filter((r) => STATE.get(r.id) === 'on');
for (const r of ON_ROWS) if (!typeOfRow(r)) flag(`GEN-UNIT-UNKNOWN ${r.id} ${r.unit}`);
const SCENARIOS = new Set([...CAT.values()].flatMap(scenariosOf));
const hasLabel = (id) => typeof LABELS[id] === 'string' && LABELS[id] !== '';
const headline = new Set();
for (const [scenario, list] of Object.entries(LISTS)) {
  if (!Array.isArray(list)) throw new Error(`row-presentation.json: ${scenario} is not a list`);
  if (!SCENARIOS.has(scenario)) { flag(`GEN-LIST-NO-SCENARIO ${scenario}`); continue; }
  const seen = new Set();
  for (const id of list) {
    if (seen.has(id)) { flag(`GEN-LIST-DUP ${scenario} ${id}`); continue; }
    seen.add(id);
    const row = CAT.get(id);
    if (!row || !inScenario(row, scenario)) { flag(`GEN-LIST-NO-ROW ${scenario} ${id}`); continue; }
    if (STATE.get(id) !== 'noswitch' && !typeOn(row, typeOfScenario(scenario))) flag(`GEN-LIST-OFF ${scenario} ${id}`);
    headline.add(id);
    if (!hasLabel(id)) flag(`GEN-ROW-NO-LABEL ${id}`);
  }
}
const committedDecl = fs.existsSync(declPath) ? JSON.parse(fs.readFileSync(declPath, 'utf8')) : null;
const committedRows = new Set(((committedDecl || {}).sections || []).flatMap((sec) => sec.fields).filter((fl) => String(fl.source).startsWith('catalogue:')).map((fl) => fl.source.slice(10)));
for (const id of committedRows) if (!CAT.has(id)) flag(`GEN-FIELD-NO-ROW ${id}`);
if (mode === 'check') for (const r of ON_ROWS) if (!committedRows.has(r.id)) flag(`GEN-ROW-NO-FIELD ${r.id}`);
if (findings.length) { for (const l of findings) console.error(l); process.exitCode = 1; return; }
// task-132 (MF-119 C1b; RR-0697 "8. a 10 a", item 10 (a): B9.8 to B9.10 held out of the report): the three houseplex unit-count rows stay stored and
// are sent as payload only (the dated exception to fe.30 recorded in the Spec 126 note); every other catalogue row renders. Prior form: every row 'rendered'.
const CATALOGUE_PAYLOAD_ONLY = new Set(['units_flat', 'units_pitched_a', 'units_pitched_b']);
const catalogueFields = ON_ROWS.map((r) => { const [type, unit] = typeOfRow(r); return { path: `scenarios.cards[].${r.id}`, name: r.id, label: hasLabel(r.id) ? LABELS[r.id] : r.id, type, ...(unit ? { unit } : {}), status: 'planned', source: `catalogue:${r.id}`, render: CATALOGUE_PAYLOAD_ONLY.has(r.id) ? 'payload_only' : 'rendered' }; });
const owed = ON_ROWS.filter((r) => !headline.has(r.id) && !hasLabel(r.id)).map((r) => `labels owed: ${r.id}`);

// ---- type normalisation of proposal unit strings
const T = {
  text: ['text'], m: ['number', 'm'], 'm²': ['number', 'm²'], boolean: ['boolean'], integer: ['integer'], deg: ['number', 'deg'],
  GeoJSON: ['geojson'], 'text[]': ['text[]'], $: ['number', '$'], '$/m²': ['number', '$/m²'], url: ['url'], 'YYYY-MM': ['month'],
  number: ['number'], 'object[]': ['object[]'], jsonb: ['jsonb'], timestamp: ['timestamp'], integers: ['integer'], state: ['boolean'],
};
// Spec 126 11a.1 / D-3 b: a field binds to a catalogue row only when the row exists. A report name ending _sqm matches the row
// id ending _m2 (the catalogue names areas in m2); the payload key becomes the row id. No row: the field is left out until it lands.
const rowOf = (name) => name.replace(/_sqm$/, '_m2');
const rowSrc = (name) => (CAT.has(rowOf(name)) ? `catalogue:${rowOf(name)}` : `unbound:${name}`);
const rowType = (name) => {
  const u = (CAT.get(rowOf(name)) || {}).unit;
  if (TEXT_ROWS.has(rowOf(name))) return ['text'];
  return u === 'm2' ? ['number', 'm²'] : u === 'm' ? ['number', 'm'] : CAT.has(rowOf(name)) ? ['number'] : ['text'];
};

const BASE = {
  identity: '', headline: '', lot: '', card: 'scenarios.cards[].', suite: 'scenarios.cards[].suite.', coa: 'scenarios.cards[].coa.',
  disclosures: 'scenarios.cards[].', existing: 'scenarios.existing.', reno: 'scenarios.renovations[].', street_view: 'parcel.',
  images: 'scenarios.cards[].', market: '', cost: '', ads: '', states: 'ui.',
};
const pend = {
  q: (id) => `pending:operator_ruling:${id}`,
  lq: (f) => `pending:row_owed:${f}`,
  owed: (s) => `pending:spec_owed:${s}`,
};
const PAYLOAD_ONLY = new Set(['gfa_flat_sqm', 'gfa_pitched_sqm', 'storeys_flat', 'storeys_pitched', 'coa_factor', 'main_depth_chosen_m', 'field_trust']);
const ADMIN = new Set(['trust_checks']);

const out = [];
const log = [];
const seen = new Set();
const add = (sec, row, e) => {
  const p = e.path;
  if (seen.has(p)) { log.push(`dedupe: ${sec} ${p} (already declared)`); return; }
  seen.add(p);
  const name = e.name || p.split('.').pop().replace(/\[\]$/, '');
  const [type, unit] = e.type || [];
  const leafName = name;
  const entry = { path: p, name: leafName, label: e.label || row[0], type, ...(unit ? { unit } : {}), status: e.status || row[3], source: e.source };
  if (e.target) entry.target = e.target;
  if (e.enum) entry.enum = e.enum;
  const render = e.render || (ADMIN.has(leafName) ? 'admin' : PAYLOAD_ONLY.has(leafName) ? 'payload_only' : 'rendered');
  entry.render = render;
  const note = e.note !== undefined ? e.note : row[4];
  if (note) entry.note = note;
  if (e.disclosures) entry.disclosures = e.disclosures;
  out.find((s) => s.id === sec).fields.push(entry);
};
// default mapping of one proposal row → one field
const auto = (sec, row, over = {}) => {
  let field = over.name || row[1];
  let source = over.source;
  let type = over.type;
  if (!source) { source = rowSrc(field); if (source.startsWith('catalogue:')) { field = rowOf(field); type = type || rowType(field); } }
  const p = over.path || `${BASE[sec]}${field}`;
  if (!type) type = T[row[2]] || ['text'];
  add(sec, row, { ...over, ...(over.name ? { name: field } : {}), path: p, type, source });
};
const lin = (sec, row, names, labels, extra = {}) => names.forEach((n, i) => auto(sec, row, { name: n, label: labels ? labels[i] : undefined, note: i === 0 ? row[4] : '', ...extra }));

const H = {
  // identity
  'identity|match.address': (s, r) => auto(s, r, { path: 'match.address', source: 'consumer:match.address' }),
  'identity|parcel.parcelId': (s, r) => auto(s, r, { path: 'parcel.parcelId', source: 'consumer:parcel.parcelId' }),
  'identity|parcel.lot.zone_label': (s, r) => auto(s, r, { path: r[1], source: pend.q('Q-7'), target: 'parcels:zoning_zn_string' }),
  'identity|parcel.lot.zone_class_label': (s, r) => auto(s, r, { path: r[1], source: pend.q('Q-7'), target: 'presentation:zone_class_label' }),
  'identity|parcel.lot.exception_number': (s, r) => auto(s, r, { path: r[1], source: pend.q('Q-7'), target: 'parcels:exception_number' }),
  'identity|parcel.lot.frontage_m': (s, r) => auto(s, r, { path: r[1], source: pend.q('Q-7'), target: 'parcels:frontage_m' }),
  'identity|parcel.lot.depth_m': (s, r) => auto(s, r, { path: r[1], source: pend.q('Q-7'), target: 'parcels:depth_m' }),
  'identity|parcel.lot.is_irregular': (s, r) => auto(s, r, { path: r[1], source: pend.q('Q-7'), target: 'parcels:is_irregular' }),
  'identity|parcel.lot.is_corner_lot · is_through_lot': (s, r) => {
    auto(s, r, { path: 'parcel.lot.is_corner_lot', label: 'Corner lot', source: pend.q('Q-7'), target: 'parcels:is_corner_lot' });
    auto(s, r, { path: 'parcel.lot.is_through_lot', label: 'Through lot', source: pend.q('Q-7'), target: 'parcels:is_through_lot', note: '' });
  },
  'identity|parcel.lot.abuts_laneway': (s, r) => auto(s, r, { path: r[1], source: pend.q('Q-7'), target: 'parcels:abuts_laneway' }),
  'identity|parcel.lot.centroid_lat · centroid_lng': (s, r) => {
    auto(s, r, { path: 'parcel.lot.centroid_lat', label: 'Map pin latitude', source: pend.q('Q-7'), target: 'parcels:centroid_lat' });
    auto(s, r, { path: 'parcel.lot.centroid_lng', label: 'Map pin longitude', source: pend.q('Q-7'), target: 'parcels:centroid_lng', note: '' });
  },
  'identity|parcel.lot.outline_geojson': (s, r) => auto(s, r, { path: r[1], source: pend.q('Q-7'), target: 'parcels:geom' }),
  'identity|parcel.lot.overlays[]': (s, r) => auto(s, r, { path: 'parcel.lot.overlays', name: 'overlays', source: pend.q('Q-7'), note: `${r[4]}. Assembled from several parcels columns (in_sixplex_area, zoning_holding, zoning_overlays, heritage/ravine joins), so no single target.` }),
  'identity|parcel.lot.semi_half': (s, r) => {
    log.push('identity semi_half → scenarios.lot_form.* (operator Q-1/Q-2, 2026-10-20)');
    auto(s, r, { path: 'scenarios.lot_form.lot_form_detected', label: 'Lot form detected', type: ['text'], enum: ['semi_half', 'detached'], status: 'new', source: 'consumer:lotForm.detected', note: 'Q-1/Q-2 (decided 2026-10-20): semi_half per Spec 78 O-4 and the doubt rule (view parcel_lot_form, migration 320; derived on read; fidelity differs, ML-4), else detached. Source filled 2026-11-13 (SEMI-B, operator "semi all y"). Drives the semi-lot display rule (presentation lot_form_rules).' });
    auto(s, r, { path: 'scenarios.lot_form.lot_form_basis', label: 'How the lot form was detected', type: ['text'], status: 'new', source: 'consumer:lotForm.basis', note: 'Q-2: the detection basis (o4_two_parcel_abut, doubt_multi_parcel_abut or o4_not_met; the view parcel_lot_form, migration 320), shown with the correction link. Source filled 2026-11-13 (SEMI-B). owner_corrected is set by the app when the owner answers.' });
    auto(s, r, { path: 'scenarios.lot_form.lot_form_user_override', label: "The owner's answer: this is a semi, or it's detached", type: ['text'], enum: ['semi_half', 'detached'], status: 'new', source: pend.owed('APP-RENO'), note: 'Q-2: user input, written by the one-question page before the report (operator "semi ask a", 2026-11-13: yes → semi_half, no → detached; not sure writes nothing) and by the post-report correction link (detached). O-12: the pipeline never reads it; applied in the app through the shared pure function (P5.7). detached → the lot switches to the full report (all new-build cards).' });
    auto(s, r, { path: 'scenarios.lot_form.lot_form_effective', label: 'Lot form used for this report', type: ['text'], enum: ['semi_half', 'detached'], status: 'new', source: pend.owed('APP-RENO'), note: 'Q-2: lot_form_user_override ?? lot_form_detected, computed in the app (P5.7 shared pure function), never stored by the pipeline (O-12)' });
  },
  'identity|parcel.lot.neighbourhood_name': (s, r) => auto(s, r, { path: r[1], source: pend.q('Q-7'), note: `${r[4]} (a join, not a parcels column)` }),
  // headline
  'headline|scenarios.headline.scenario': (s, r) => auto(s, r, { path: r[1], name: 'scenario', source: rowSrc('scenario'), type: rowType('scenario'), note: 'the scenario of the is_headline row (the is_headline row); null when nothing permitted' }),
  'headline|scenarios.headline.closed_reason': (s, r) => auto(s, r, { path: r[1], source: pend.owed('N11') }),
  'headline|scenarios.counts {permitted, not_permitted, not_buildable, not_evaluated, collapsed}': (s, r) => ['permitted', 'not_permitted', 'not_buildable', 'not_evaluated', 'collapsed'].forEach((k, i) => auto(s, r, { path: `scenarios.counts.${k}`, label: `Count: ${k.replace('_', ' ')}`, source: pend.owed('N11'), type: ['integer'], render: 'payload_only', note: i ? '' : r[4] })),
  'headline|scenarios.headline.source': (s, r) => auto(s, r, { path: r[1], source: pend.owed('N11'), enum: ['legacy_areas', 'scenarios'] }),
  'headline|scenarios.computed_at': (s, r) => auto(s, r, { path: r[1], name: 'computed_at', source: rowSrc('computed_at'), type: rowType('computed_at') }),
  // lot (legacy)
  'lot|parcel.areas.max_build_stories · max_build_fsi · coa_fsi': (s, r) => [['max_build_stories', "Today's max storeys"], ['max_build_fsi', "Today's max FSI"], ['coa_fsi', "Today's CoA FSI"]].forEach(([n, l], i) => auto(s, r, { path: `parcel.areas.${n}`, label: l, source: `consumer:parcel.areas.${n}`, type: ['number'], note: i ? '' : r[4] })),
  'lot|gate_flags': (s, r) => auto(s, r, { path: 'scenarios.cards[].gate_flags' }),
  // card
  'card|display_label': (s, r) => auto(s, r, { source: 'presentation:display_label' }),
  'card|fsi_status · coverage_status · storeys_status · height_status': (s, r) => lin(s, r, ['fsi_status', 'coverage_status', 'storeys_status', 'height_status'], ['FSI status', 'Coverage status', 'Storeys status', 'Height status']),
  'card|same_as_scenario': (s, r) => auto(s, r, { source: pend.lq('same_as_scenario') }),
  'card|status_text': (s, r) => auto(s, r, { source: 'presentation:status_text' }),
  'card|avg_unit_gfa_sqm': (s, r) => auto(s, r, { source: pend.lq('avg_unit_gfa_sqm') }),
  'card|main_gfa_with_suite_sqm · main_gfa_without_suite_sqm': (s, r) => lin(s, r, ['main_gfa_with_suite_sqm', 'main_gfa_without_suite_sqm'], ['Main GFA with suite', 'Main GFA without suite']),
  'card|gain_vs_detached_footprint_sqm · gain_vs_detached_storeys': (s, r) => lin(s, r, ['gain_vs_detached_footprint_sqm', 'gain_vs_detached_storeys'], ['Gain vs detached (footprint)', 'Gain vs detached (storeys)']),
  'card|host_interior_sqm · suite_interior_sqm': (s, r) => lin(s, r, ['host_interior_sqm', 'suite_interior_sqm'], ['Host unit interior', 'Suite interior']),
  'card|gfa_flat_sqm · gfa_pitched_sqm · storeys_flat · storeys_pitched': (s, r) => lin(s, r, ['gfa_flat_sqm', 'gfa_pitched_sqm', 'storeys_flat', 'storeys_pitched'], ['GFA (flat roof)', 'GFA (pitched roof)', 'Storeys (flat roof)', 'Storeys (pitched roof)']),
  'card|main_wall_limit_m · main_wall_pair · main_wall_status': (s, r) => lin(s, r, ['main_wall_limit_m', 'main_wall_pair', 'main_wall_status'], ['Main-wall height limit', 'Main walls it applies to', 'Main-wall status']),
  'card|main_depth_cap_m · main_length_cap_m': (s, r) => lin(s, r, ['main_depth_cap_m', 'main_length_cap_m'], ['Depth cap', 'Length cap']),
  'card|field_citations {field: [clause]}': (s, r) => auto(s, r, { name: 'field_citations', path: 'scenarios.cards[].field_citations', source: pend.lq('field_citations') }),
  'card|field_status {field: computed|unregulated|unlimited|not_applicable}': (s, r) => auto(s, r, { name: 'field_status', path: 'scenarios.cards[].field_status', source: pend.lq('field_status') }),
  'card|field_trust {field: tier}': (s, r) => auto(s, r, { name: 'field_trust', path: 'scenarios.cards[].field_trust', source: 'presentation:field_trust' }),
  'card|trust_label': (s, r) => auto(s, r, { source: 'presentation:trust_label' }),
  'card|requires_attached_half_removed': () => log.push('card requires_attached_half_removed DROPPED: Q-1 (decided 2026-10-20) hides every new-build card on a semi_half lot, so no flag or attached_half_removal disclosure is needed'),
  'card|cost_estimate {total, per_sqm, area_priced_sqm, basis}': (s, r) => [['total', 'Cost of this scenario', ['number', '$']], ['per_sqm', 'Cost per m²', ['number', '$/m²']], ['area_priced_sqm', 'Area priced', ['number', 'm²']], ['basis', 'Cost basis', ['text']]].forEach(([n, l, t], i) => auto(s, r, { path: `scenarios.cards[].cost_estimate.${n}`, label: l, type: t, source: pend.q('Q-11'), note: i ? '' : r[4] })),
  'card|illustrations[] {asset_id, kind, caption, alt}': () => log.push('card illustrations[] object row → declared member by member in the images section'),
  // coa
  'coa|suite_coa_gfa_sqm': (s, r) => auto(s, r, { source: pend.lq('suite_coa_gfa_sqm'), note: 'Q-4 (decided 2026-10-20): KEEP the rear-suite CoA (amends Spec 131 LC-49 / P5.10a); shown as not_evaluated:coa_factor_unfitted:suite until a suite cohort is calibrated (S78 §6.4 rule 2: never borrowed). Owed by the by-law catalogue (Spec 78 P5.10a).' }),
  'coa|suite_coa_increment_sqm': (s, r) => auto(s, r, { source: pend.lq('suite_coa_increment_sqm'), note: 'Q-4 (decided 2026-10-20): KEEP the rear-suite CoA (amends Spec 131 LC-49 / P5.10a); shown as not_evaluated:coa_factor_unfitted:suite until a suite cohort is calibrated (S78 §6.4 rule 2: never borrowed). Owed by the by-law catalogue (Spec 78 P5.10a).' }),
  'coa|suite_coa_status': (s, r) => auto(s, r, { source: pend.lq('suite_coa_status'), note: 'Q-4 (decided 2026-10-20): KEEP the rear-suite CoA (amends Spec 131 LC-49 / P5.10a); shown as not_evaluated:coa_factor_unfitted:suite until a suite cohort is calibrated (S78 §6.4 rule 2: never borrowed). Owed by the by-law catalogue (Spec 78 P5.10a).' }),
  // disclosures
  'disclosures|disclosure_texts[] {code, text, importance, mandatory}': (s, r) => [['code', 'Disclosure code', ['text']], ['text', 'Disclosure text', ['text']], ['importance', 'Importance', ['text']], ['mandatory', 'Mandatory', ['boolean']]].forEach(([n, l, t], i) => auto(s, r, { path: `scenarios.cards[].disclosure_texts[].${n}`, label: l, type: t, source: 'presentation:disclosure_texts', note: i ? '' : r[4] })),
  'disclosures|disclosure_params {code: {X, A, Hw, …}}': (s, r) => auto(s, r, { name: 'disclosure_params', path: 'scenarios.cards[].disclosure_params', source: pend.lq('disclosure_params') }),
  'disclosures|scenarios.lot_disclosures[]': (s, r) => auto(s, r, { name: 'lot_disclosures', path: 'scenarios.lot_disclosures', source: pend.owed('N11') }),
  // lot-level texts: the codes above, rendered once (same registry as the per-card texts)
  'disclosures|__lot_texts': (s, r) => ['code', 'text', 'importance', 'mandatory'].forEach((n) => auto(s, r, { path: `scenarios.lot_disclosure_texts[].${n}`, label: `Lot-level disclosure ${n}`, type: n === 'mandatory' ? ['boolean'] : ['text'], status: 'proposed', source: 'presentation:disclosure_texts', note: '' })),
  // existing
  'existing|existing_confidence · existing_low_confidence': (s, r) => lin(s, r, ['existing_confidence', 'existing_low_confidence'], ['Confidence in estimate', 'Low confidence']),
  'existing|owner_input.width_m · depth_m': (s, r) => [['width_m', 'Owner input: width'], ['depth_m', 'Owner input: depth']].forEach(([n, l], i) => auto(s, r, { path: `scenarios.existing.owner_input.${n}`, label: l, type: ['number', 'm'], source: pend.owed('APP-RENO'), note: i ? '' : r[4] })),
  'existing|owner_input.storeys': (s, r) => auto(s, r, { path: 'scenarios.existing.owner_input.storeys', source: pend.owed('APP-RENO') }),
  'existing|owner_input.basement_present · basement_height_m': (s, r) => {
    auto(s, r, { path: 'scenarios.existing.owner_input.basement_present', label: 'Owner input: basement present', type: ['boolean'], source: pend.owed('APP-RENO') });
    auto(s, r, { path: 'scenarios.existing.owner_input.basement_height_m', label: 'Owner input: basement height', type: ['number', 'm'], source: pend.owed('APP-RENO'), note: '' });
  },
  'existing|owner_input.consent_version': (s, r) => auto(s, r, { path: 'scenarios.existing.owner_input.consent_version', source: pend.owed('APP-RENO') }),
  'existing|existing_footprint_shared': () => log.push('existing existing_footprint_shared DROPPED: Q-2 (decided 2026-10-20) shows no estimated existing-house or renovation numbers on a semi_half lot; owner input first'),
  // reno
  'reno|renovation_addition': () => log.push('reno scenario row RA → cards[]'),
  'reno|renovation_envelope_expansion': () => log.push('reno scenario row RE → cards[] (pending Q-6)'),
  'reno|renovation_basement': () => log.push('reno scenario row RB → cards[]'),
  'reno|renovation_basement_finish': (s, r) => {
    log.push('reno scenario row RF → cards[] + field basement_finish_livable_sqm');
    auto(s, r, { name: 'basement_finish_livable_sqm', label: 'Basement finish livable area', type: ['number', 'm²'], status: 'new', source: pend.lq('basement_finish_livable_sqm'), note: 'gap 4 (approved 2026-10-20); needs existing_basement = true and owner basement_height_m' });
  },
  'reno|renovation_interior': () => log.push('reno scenario row RI → cards[]'),
  'reno|renovation_envelope_gfa_sqm · renovation_envelope_footprint_sqm': (s, r) => lin(s, r, ['renovation_envelope_gfa_sqm', 'renovation_envelope_footprint_sqm'], ['Renovation envelope GFA', 'Renovation envelope footprint']),
  'reno|addition_up_gfa_sqm · addition_back_footprint_sqm · addition_back_gfa_sqm': (s, r) => lin(s, r, ['addition_up_gfa_sqm', 'addition_back_footprint_sqm', 'addition_back_gfa_sqm'], ['Addition up (GFA)', 'Addition back (footprint)', 'Addition back (GFA)']),
  'reno|interior_attic_gfa_sqm · interior_units_gain': (s, r) => lin(s, r, ['interior_attic_gfa_sqm', 'interior_units_gain'], ['Attic conversion', 'Unit gain']),
  'reno|cost_estimate': (s, r) => auto(s, r, { path: 'scenarios.renovations[].cost_estimate.total', type: ['number', '$'], source: pend.q('Q-11') }),
  // street view
  'street_view|street_view.status': (s, r) => auto(s, r, { path: 'parcel.street_view.status', source: pend.q('Q-9'), target: 'presentation:street_view', enum: ['available', 'no_imagery', 'disabled', 'quota'] }),
  'street_view|street_view.heading · pitch · fov': (s, r) => [['heading_deg', 'Camera heading'], ['pitch_deg', 'Camera pitch'], ['fov_deg', 'Camera field of view']].forEach(([n, l], i) => auto(s, r, { path: `parcel.street_view.${n}`, label: l, type: ['number', 'deg'], source: pend.q('Q-9'), target: 'presentation:street_view', note: i ? '' : r[4] })),
  // images
  'images|illustrations[].kind': (s, r) => auto(s, r, { path: 'scenarios.cards[].illustrations[].kind', source: pend.q('Q-10'), target: 'presentation:illustrations', enum: ['illustration', 'massing_diagram', 'street_view'] }),
  'images|illustrations[].caption · alt': (s, r) => [['caption', 'Caption'], ['alt', 'Alt text']].forEach(([n, l], i) => auto(s, r, { path: `scenarios.cards[].illustrations[].${n}`, label: l, type: ['text'], source: pend.q('Q-10'), target: 'presentation:illustrations', note: i ? '' : r[4] })),
  // market
  'market|parcel.neighbourhood.comparableBuilds[] {address, permit_fsi, structure_family, work_type, permit_gfa_sqm, coa_decision}': (s, r) => auto(s, r, { path: 'parcel.neighbourhood.comparableBuilds', name: 'comparableBuilds', source: 'consumer:parcel.neighbourhood.comparableBuilds' }),
  'market|parcel.neighbourhood.coaProjects[] {applicationNumber, address, status, decision, decisionDate, hearingDate, description, projectType}': (s, r) => auto(s, r, { path: 'parcel.neighbourhood.coaProjects', name: 'coaProjects', source: 'consumer:parcel.neighbourhood.coaProjects' }),
  'market|comp_count_same_form · comp_fsi_p50_same_form · comparable_builds_same_form[]': (s, r) => [['comp_count_same_form', 'Comparable builds, this build type', ['integer']], ['comp_fsi_p50_same_form', 'Typical FSI p50, this build type', ['number']], ['comparable_builds_same_form', 'Comparable list, this build type', ['object[]']]].forEach(([n, l, t], i) => auto(s, r, { path: `scenarios.cards[].market.${n}`, label: l, type: t, source: pend.q('Q-5'), note: i ? '' : r[4] })),
  'market|comp_fsi_p50_same_form · comparable_builds_same_form[]': () => log.push('market duplicate same-form row → merged into the first'),
  'market|nearby_coa_builds_gfa_sqm': (s, r) => auto(s, r, { path: 'scenarios.cards[].market.nearby_coa_builds_gfa_sqm' }),
  'market|nbhd_coa_approval_rate': (s, r) => auto(s, r, { path: 'scenarios.cards[].market.nbhd_coa_approval_rate' }),
  'market|nbhd_coa_approved · nbhd_coa_refused · nbhd_coa_total': (s, r) => [['nbhd_coa_approved', 'Neighbourhood CoA approved'], ['nbhd_coa_refused', 'Neighbourhood CoA refused'], ['nbhd_coa_total', 'Neighbourhood CoA total']].forEach(([n, l], i) => auto(s, r, { path: `scenarios.cards[].market.${n}`, label: l, type: ['integer'], source: pend.lq(n), note: i ? '' : r[4] })),
  'market|nearby_coa_builds_count': (s, r) => auto(s, r, { path: 'scenarios.cards[].market.nearby_coa_builds_count', source: pend.lq('nearby_coa_builds_count') }),
  'market|new_nearby_coa_ruling': (s, r) => auto(s, r, { path: 'parcel.neighbourhood.new_nearby_coa_ruling', type: ['boolean'], source: pend.owed('S-072-derivation') }),
  // cost
  'cost|…garage.total · solar_max.total · solar_coa.total · kitchen.per_sqm · bath.per_sqm': (s, r) => [['garage.total', 'Garage', '$'], ['solar_max.total', 'Solar (max build)', '$'], ['solar_coa.total', 'Solar (CoA build)', '$'], ['kitchen.per_sqm', 'Kitchen (per m²)', '$/m²'], ['bath.per_sqm', 'Bath (per m²)', '$/m²']].forEach(([n, l, u], i) => auto(s, r, { path: `parcel.costMenu.menu.${n}`, label: l, type: ['number', u], source: 'consumer:parcel.costMenu.menu', note: i ? '' : r[4] })),
  'cost|menu.<line>.fits · absent': (s, r) => auto(s, r, { path: 'parcel.costMenu.menu.<line>.fits', name: 'fits', type: ['boolean'], source: 'consumer:parcel.costMenu.menu' }),
  'cost|menu.<line>.area': (s, r) => auto(s, r, { path: 'parcel.costMenu.menu.<line>.area', name: 'area', source: 'consumer:parcel.costMenu.menu' }),
  'cost|maxBuildBasisLabel(areas)': (s, r) => auto(s, r, { path: 'ui.cost.basis_label', name: 'basis_label', source: 'presentation:cost_basis_label' }),
  // ads
  'ads|offers[].placement_key': (s, r) => auto(s, r, { path: 'offers[].placement_key', source: pend.q('Q-8'), target: 'presentation:ad_placements' }),
  'ads|offers[].disclosure_label': (s, r) => auto(s, r, { path: 'offers[].disclosure_label', source: 'presentation:sponsored_label', note: `${r[4]}; the offers[] list itself rides on Q-7` }),
  'ads|offers[].advertiser_name': (s, r) => auto(s, r, { path: 'offers[].advertiser_name', source: pend.q('Q-7') }),
  'ads|offers[].title · body · image_url · cta_label · cta_url': (s, r) => [['title', 'Offer title', ['text']], ['body', 'Offer body', ['text']], ['image_url', 'Offer image', ['url']], ['cta_label', 'Call to action', ['text']], ['cta_url', 'Call-to-action link', ['url']]].forEach(([n, l, t], i) => auto(s, r, { path: `offers[].${n}`, label: l, type: t, source: pend.q('Q-7'), note: i ? '' : r[4] })),
  'ads|offers[].targeting_context {scenario, building_class, zone_class, has_suite, renovation}': (s, r) => auto(s, r, { path: 'offers[].targeting_context', name: 'targeting_context', type: ['jsonb'], source: pend.q('Q-7'), render: 'payload_only' }),
  'ads|offers[].offer_id': (s, r) => {
    auto(s, r, { path: 'offers[].offer_id', source: pend.q('Q-7'), render: 'payload_only' });
    auto(s, r, { path: 'offers[].slot_index', label: 'Slot index', type: ['integer'], status: 'proposed', source: pend.q('Q-8'), render: 'payload_only', note: 'REVIEW §2.2 payload item; position within the placement' });
  },
  // states
  'states|format.area_unit': (s, r) => auto(s, r, { path: 'ui.format.area_unit', name: 'area_unit', type: ['text'], source: 'presentation:formats.area_unit', enum: ['m²', 'ft²'] }),
  'states|format.{area, length, fsi, currency, percent}': (s, r) => ['area', 'length', 'fsi', 'currency', 'percent'].forEach((n, i) => auto(s, r, { path: `ui.format.${n}`, label: `Formatter: ${n}`, type: ['text'], source: `presentation:formats.${n}`, note: i ? '' : r[4] })),
  'states|not_permitted · not_applicable · not_buildable': (s, r) => auto(s, r, { path: 'ui.states.hidden', name: 'hidden', type: ['text[]'], source: 'presentation:states.hidden' }),
  'states|not_evaluated:<reason> on headline; needs_user_input on renovations': (s, r) => auto(s, r, { path: 'ui.states.shown', name: 'shown', type: ['text[]'], source: 'presentation:states.shown' }),
  'states|"—"': (s, r) => {
    auto(s, r, { path: 'ui.states.null_value', name: 'null_value', type: ['text'], source: 'presentation:states.null_value' });
    auto(s, r, { path: 'ui.states.semi_needs_input', name: 'semi_needs_input', label: 'Semi lot: needs your input', type: ['text'], status: 'new', source: 'presentation:states.semi_needs_input', note: 'Q-1/Q-2/Q-3 (decided 2026-10-20): on a semi_half lot only renovation cards, each asking for the owner input first; no estimate shown' });
    auto(s, r, { path: 'ui.states.semi_correction', name: 'semi_correction', label: "Semi lot: \"it's detached\" correction", type: ['text'], status: 'new', source: 'presentation:states.semi_correction', note: 'Q-2: the correction prompt; sets lot_form_user_override' });
    auto(s, r, { path: 'ui.lot_form_rules', name: 'lot_form_rules', label: 'Lot-form display rules', type: ['jsonb'], status: 'new', source: 'presentation:lot_form_rules', note: 'Q-1/Q-2/Q-3: what a semi_half lot shows' });
  },
};

// section-level defaults for rows without a handler
const sectionDefault = {
  identity: null, headline: null,
  lot: (s, r) => auto(s, r, { path: r[1], source: `consumer:${r[1]}` }),
  card: (s, r) => auto(s, r), suite: (s, r) => auto(s, r), coa: (s, r) => auto(s, r), existing: (s, r) => auto(s, r),
  disclosures: (s, r) => auto(s, r, { path: `scenarios.cards[].${r[1]}` }),
  reno: (s, r) => auto(s, r),
  street_view: (s, r) => auto(s, r, { path: `parcel.${r[1]}`, source: pend.q('Q-9'), target: 'presentation:street_view' }),
  images: (s, r) => auto(s, r, { path: `scenarios.cards[].${r[1]}`, source: pend.q('Q-10'), target: 'presentation:illustrations' }),
  market: (s, r) => auto(s, r, { path: r[1], source: `consumer:${r[1]}` }),
  cost: (s, r) => auto(s, r, { path: r[1], source: 'consumer:parcel.costMenu.menu' }),
  ads: null, states: null,
};

for (const sec of P.sections) {
  out.push({ id: sec.id, title: sec.title, proposal_path: sec.path, fields: [] });
  for (const r of sec.rows) {
    const h = H[`${sec.id}|${r[1]}`] || sectionDefault[sec.id];
    if (!h) throw new Error(`no handler: ${sec.id}|${r[1]}`);
    h(sec.id, r);
    if (sec.id === 'disclosures' && r[1] === 'scenarios.lot_disclosures[]') H['disclosures|__lot_texts'](sec.id, r);
  }
}
// renovation rows need their own scenario / status / total / disclosure fields (keyed per card)
const reno = out.find((s) => s.id === 'reno');
const renoExtra = [
  { path: 'scenarios.renovations[].scenario', label: 'Renovation scenario code', source: rowSrc('scenario'), type: rowType('scenario'), status: 'planned', note: 'P5.1 closed set (RA, RI, RB; RE/RF pending)' },
  { path: 'scenarios.renovations[].total_gfa_sqm', label: 'Total floor area after renovation', source: rowSrc('total_gfa_sqm'), type: rowType('total_gfa_sqm'), status: 'planned' },
  { path: 'scenarios.renovations[].disclosures', label: 'Renovation disclosures', source: rowSrc('disclosures'), type: rowType('disclosures'), status: 'planned' },
  { path: 'scenarios.renovations[].row_trust_level', label: 'Renovation trust level', source: rowSrc('row_trust_level'), type: rowType('row_trust_level'), status: 'planned' },
  ...['code', 'text', 'importance', 'mandatory'].map((n) => ({ path: `scenarios.renovations[].disclosure_texts[].${n}`, label: `Renovation disclosure ${n}`, source: 'presentation:disclosure_texts', type: n === 'mandatory' ? ['boolean'] : ['text'], status: 'proposed' })),
  { path: 'scenarios.renovations[].display_label', label: 'Renovation card title', source: 'presentation:display_label', type: ['text'], status: 'proposed' },
];
for (const e of renoExtra) add('reno', ['', '', '', e.status, ''], { ...e, note: e.note || '' });
log.push(`reno: +${renoExtra.length} per-card fields (scenario, total, disclosures, texts, title) the proposal implies but does not list`);
// MF-57: the v21 report page texts are content read by ONE declared field (RS-4 keeps the registry key); the texts are an authored input
add('states', ['', '', '', 'proposed', ''], { path: 'ui.page_text', label: 'Report page text (v21)', source: 'presentation:page', type: ['text'], status: 'proposed', note: 'MF-57: fixed texts and the two ruled pending texts of the v21 page (report-v2-seed/page-text.json); read by buildPage, never sent in a response' });
log.push('states: +1 field ui.page_text (MF-57, the v21 page texts)');
// MF-19 (operator 2026-11-11 D-1..D-8 "all as recommmended"): the after-entry line (C2) binds the stored user entry through the input contract
// (binding-sources.json user_input, lot-size-entry-contract.json members): its lot area (m², shown as area_sqft_m2_dot) and its entered_at (date_dmy)
add('states', ['', '', '', 'proposed', ''], { path: 'ui.lot_size_entry', label: 'Lot size entered by a user', source: 'user_input:lot_area', type: ['number', 'm²'], status: 'proposed', note: 'MF-19: the active user lot-size entry (parcel_user_inputs, provenance user); the after-entry line shows it, server-formatted' });
add('states', ['', '', '', 'proposed', ''], { path: 'ui.lot_size_entered_at', label: 'Lot size entered on', source: 'user_input:entered_at', type: ['timestamp'], status: 'proposed', note: 'MF-19: the entry stamp (parcel_user_inputs.entered_at); the after-entry line shows it as date_dmy, server-formatted' });
log.push('states: +2 fields ui.lot_size_entry, ui.lot_size_entered_at (MF-19, the after-entry line)');
// images: asset_id
// cards
const RULING_CARD = { RE: pend.q('Q-6'), RF: pend.lq('scenario:RF') };
const cards = P.cards.map((c) => ({
  code: c.code, scenario: c.scenario, kind: c.code.startsWith('R') ? 'renovation' : 'new_build', title: c.title, status: c.status,
  source: RULING_CARD[c.code] || rowSrc('scenario'),
  ...(c.code === 'S' ? { disclosures: ['semi_party_wall'], note: 'Q-1/Q-3 (decided 2026-10-20): S exists only where semi_half holds, and a semi_half lot shows only renovation cards, so this card is never rendered; kept declared while its card row is owed' } : {}),
  ...(c.note && c.code !== 'S' ? { note: c.code === 'D' ? 'Q-1 (decided 2026-10-20): hidden on a semi_half lot (only renovation cards there)' : c.note } : {}),
}));

// ---- decided rulings (2026-10-20 export + chat overlay) applied to the seeded rows
for (const sec of out) for (const f of sec.fields) if (f.path === 'scenarios.cards[].is_headline') f.note = 'largest total_gfa_sqm among permitted AND buildable new-build rows; tie → catalogue order. Shown as the headline only after the shadow passes (R-11); before that, a labelled "largest option" badge. Q-1 (decided): on a semi_half lot there are no new-build cards and so no headline (lot_form_rules.semi_half).';
const AMEND = 'pending:spec100_amendment:Q-7';
// Q-7 as approved names: zone label, lot frontage/depth, map outline, street_view, offers. Any other identity row
// rides on an operator confirmation of the scope (coordinator, verify-13 N2).
const Q7_IN = new Set(['parcel.lot.zone_label', 'parcel.lot.frontage_m', 'parcel.lot.depth_m', 'parcel.lot.outline_geojson']);
const CONFIRM = 'pending:operator_confirm:Q-7-scope';
// The scope confirmation (operator chat 2026-10-20, CHAT-11, "y to all") is read from its committed decision log, never
// copied: an approved CHAT-11 confirms every field its recommendation lists after its last colon ("parcel.lot.zone_class_label,
// exception_number, …"; a bare name is a parcel.lot field), and every listed name must be a declared row (Spec 124 R-HK).
const Q7_LOG_REL = 'docs/reports/decisions/2026-10-20-chat-batch-b.json';
const Q7_LOG_TEXT = fs.readFileSync(path.join(ROOT, Q7_LOG_REL), 'utf8');
const Q7_LOG = JSON.parse(Q7_LOG_TEXT);
const Q7_SCOPE = Q7_LOG.decisions.find((d) => d.id === 'CHAT-11');
if (!Q7_SCOPE) throw new Error(`${Q7_LOG_REL} has no CHAT-11`);
const Q7_CONFIRMED = (Q7_LOG.decision_vocab || {})[Q7_SCOPE.decision] === 'approve' ? new Set(Q7_SCOPE.recommendation.split(':').pop().split(',').map((t) => t.trim().replace(/\.$/, '')).map((t) => (t.startsWith('parcel.lot.') ? t : `parcel.lot.${t}`))) : new Set();
const Q7_CITE = '2026-10-20-chat-batch-b#CHAT-11';
const q7Confirmed = [];
for (const sec of out) for (const f of sec.fields) {
  const was = f.source;
  if (f.path.startsWith('parcel.lot.')) {
    const inScope = Q7_IN.has(f.path);
    const confirmed = !inScope && Q7_CONFIRMED.has(f.path);
    if (confirmed) q7Confirmed.push(f.path);
    f.source = inScope || confirmed ? AMEND : CONFIRM; const o = f.target; delete f.target;
    f.target = `consumer:${f.path}`;
    if (o && o.startsWith('parcels:')) f.origin = o;
    if (f.name === 'zone_class_label') { f.origin = 'parcels:zoning_class'; f.via = 'presentation:zone_class_label'; }
    f.note = (inScope ? `Q-7 (decided): Spec 100 §3.2 whitelist amendment. ${f.note || ''}` : confirmed ? `Q-7 scope (decided 2026-10-20, operator chat, ${Q7_CITE}): Spec 100 §3.2 whitelist amendment. ${f.note || ''}` : `Q-7 scope: not in the approved list (zone label, frontage/depth, map outline, street_view, offers); the operator confirms whether the Spec 100 amendment covers it. ${f.note || ''}`).trim();
  } else if (f.path.startsWith('parcel.street_view.')) {
    f.source = AMEND; f.target = 'consumer:parcel.street_view';
    f.note = `Q-9 (decided): server fetch (panorama lookup, heading toward the lot, signed URL), cache pano_id only, attribution always, usage cap + kill switch, never used as data; re-check Google's current pricing and terms (owed). Q-7: whitelisted key street_view. ${f.note || ''}`.trim();
  } else if (f.path.startsWith('offers[].') && f.name !== 'disclosure_label') {
    f.source = AMEND; f.target = 'consumer:offers';
    f.note = `Q-7 (decided): first-party targeted ads in a separate top-level offers[] list; Q-8 (decided): two slots, detail_footer and renovation_section. ${f.note || ''}`.trim();
  } else if (f.path.startsWith('offers[].disclosure_label')) {
    f.note = 'Q-7/Q-8 (decided): always labelled "Sponsored" (Spec 128 R-17 FAIL)';
  } else if (was === 'pending:operator_ruling:Q-10') {
    f.source = 'presentation:illustrations'; delete f.target;
    f.note = `Q-10 (decided, operator: "Each scenario shown will have a few different photos with it"): a small carousel of several static illustrations per card. ${f.note || ''}`.trim();
  } else if (was === 'pending:operator_ruling:Q-11') {
    f.source = 'pending:spec_owed:spec88';
    f.note = `Q-11 (decided): owned by the Spec 88 cost lane — each card prices its own floor area with the existing rates, after the scenario step exists. ${f.note || ''}`.trim();
  } else if (was === 'pending:operator_ruling:Q-5') {
    f.source = 'consumer:parcel.neighbourhood.comparableBuilds'; f.via = 'presentation:comparable_family_by_scenario';
    f.note = 'Q-5 (decided): a read-time filter of the existing comparable_builds list by structure_family; no new stored field, so LC-51 holds';
  }
  if (was !== f.source) log.push(`ruling: ${f.path} ${was} → ${f.source}${f.target ? ` (target ${f.target})` : ''}`);
  if (f.source.startsWith('pending:operator_ruling:')) throw new Error(`still pending on a ruling: ${f.path} ${f.source}`);
}
for (const p of Q7_CONFIRMED) if (!q7Confirmed.includes(p) && !Q7_IN.has(p)) throw new Error(`${Q7_CITE} names ${p}, which is not a declared parcel.lot row`);
const ui = out.find((x) => x.id === 'states');
ui.fields.push(
  { path: 'ui.street_view', name: 'street_view', label: 'Street View photo block (display rules)', type: 'jsonb', status: 'new', source: 'presentation:street_view', render: 'rendered', note: 'Q-9 (decided): caption, attribution template, placement' },
  { path: 'ui.ad_placements', name: 'ad_placements', label: 'Sponsored placements', type: 'jsonb', status: 'new', source: 'presentation:ad_placements', render: 'rendered', note: 'Q-7/Q-8 (decided): first-party ads, two slots, never inside a card, always "Sponsored"' },
);
for (const c of cards) if (c.code === 'RE') { c.source = 'pending:row_owed:scenario:RE'; c.status = 'new'; c.note = 'Q-6 (decided): keep the house and build out to the full renovation envelope (renovation_envelope_gfa_sqm − existing GFA); a separate card from RA (a targeted addition up or back sized by the owner). In P5.1.'; }
  else if (c.code === 'RA') c.note = 'Q-6 (decided): a targeted addition up or back, sized by the owner';
  else if (c.code === 'RF') c.note = 'gap 4 (approved 2026-10-20): needs existing_basement = true and the owner basement_height_m; in P5.1';

// ---- binding pass (Spec 126 11a.1 and its 2026-11-06 dated note; D-3 b, D-5 b, MF-10): every field and card binds to a source in the closed set
// (scripts/surfaces/_schema/binding-sources.json) or is left out until its row lands. Nothing is pended: a field with no source is refused.
//   content    the label / copy registry (report-presentation.json), source form content:<key>
//   catalogue  an existing catalogue row (see rowSrc)
//   parcels    the parcels column the consumer payload reads (src/lib/parcels/consumer-lookup.ts); RS-1 resolves it in the migrations
//              and RS-2 checks the path is on the S-001 whitelist. A consumer path that is not built from one parcels column is left out.
// the retired name of the old engine field list, as the reviewed proposal's notes still spell it (the notes are rewritten, never carried)
const OLD = ['line', 'age'].join('');
const PARCEL_COL = {
  'parcel.parcelId': 'parcel_id',
  'parcel.neighbourhood.compStats.compCount': 'comp_count',
  'parcel.neighbourhood.compStats.compFsiP50': 'comp_fsi_p50',
  'parcel.neighbourhood.compStats.compDominantBuild': 'comp_dominant_build',
  'parcel.neighbourhood.summary.headline': 'nearby_builds_summary',
  'parcel.neighbourhood.comparableBuilds': 'comparable_builds',
  'parcel.costMenu.menu': 'parcel_cost_menu',
};
const colOf = (ref) => PARCEL_COL[ref] || ((/^parcel\.areas\.([a-z0-9_]+)$/.exec(ref) || [])[1] ?? null);
const bindOf = (f) => {
  if (f.via) return { why: 'a read-time filter, not a column read' };
  const m = /^([a-z_]+):(.+)$/.exec(f.source || '');
  if (!m) return { why: 'no source' };
  if (m[1] === 'catalogue') return { source: f.source };
  if (m[1] === 'presentation') return { source: `content:${m[2]}` };
  if (m[1] === 'user_input') return { source: f.source }; // MF-19: the input contract member; RS-1 resolves it once binding-sources.json names the file
  if (m[1] === 'consumer') { const col = colOf(m[2]); return col ? { source: `parcels:${col}` } : { why: 'no parcels column' }; }
  return { why: `no row yet (${m[1]})` };
};
const leftOut = [];
for (const sec of out) {
  sec.fields = sec.fields.filter((f) => {
    const r = bindOf(f);
    if (!r.source) { leftOut.push(`${f.path}: ${r.why}`); return false; }
    f.source = r.source; delete f.target; delete f.origin; delete f.via;
    if (f.note) f.note = f.note.replace(`PRESENTATION registry (not ${OLD})`, 'content registry').replace(`static from ${OLD} trust_tier (O-17) — emit in the generated schema, not per row`, 'per-field trust (O-17); not generated yet: the catalogue rows carry no trust tier');
    return true;
  });
}
for (let i = cards.length - 1; i >= 0; i -= 1) {
  if (!cards[i].source.startsWith('catalogue:')) { leftOut.push(`card ${cards[i].code}: no catalogue row`); cards.splice(i, 1); }
}
log.push(`binding: ${leftOut.length} fields/cards left out until their row or column lands (D-3 b)`);
// MF-13: every catalogue-bound field comes from the generated catalogue fields (one home); they take the place of the first one in the card section
const cardSec = out.find((x) => x.id === 'card');
const at = cardSec.fields.findIndex((fl) => fl.source.startsWith('catalogue:'));
for (const sec of out) sec.fields = sec.fields.filter((fl) => !fl.source.startsWith('catalogue:'));
cardSec.fields.splice(at < 0 ? cardSec.fields.length : at, 0, ...catalogueFields);
// K2 (operator 2026-11-13, "approved - ... a new yes/no page rule"): the three lot facts the page shows as Yes / No bind the parcels columns the page producer
// reads (src/lib/admin/report-preview-live/stored-page.ts). Heritage and ravine read null for a never-enriched lot (the enrichment-version column), corner reads its own column.
const lotSec = out.find((x) => x.id === 'lot');
for (const [name, label, col] of [['is_heritage_designated', 'Heritage designated', 'is_heritage_designated'], ['is_in_ravine_protection_area', 'In a ravine protection area', 'is_in_ravine_protection_area'], ['is_corner_lot', 'Corner lot', 'is_corner_lot']]) {
  lotSec.fields.push({ path: `parcel.lot.${name}`, name, label, type: 'boolean', status: 'live', source: `parcels:${col}`, render: 'rendered', note: 'K2: Yes / No on the page (rule yes_no); null (never enriched) shows the dash, Spec 78 section 6.6 rule 5' });
}
// MF-106 (task-484 commit 2; RR-0646 "the report should be a schema and match to the existing database fields"; RR-0661 Q7 two decimals): the report
// shell's address parts (header and top bar) and the About this lot frontage, depth and zone bind the bare parcels columns the page producer selects
// (src/lib/report-projection/read-stored.ts PARCEL_SQL). Each path is on the S-001 field_whitelist (RS-2) and each column is in the migrations (RS-3).
const idSec = out.find((x) => x.id === 'identity');
for (const [name, label] of [['address_number', 'Street number'], ['linear_name_full', 'Street name']]) {
  idSec.fields.push({ path: `parcel.address.${name}`, name, label, type: 'text', status: 'live', source: `parcels:${name}`, render: 'rendered', note: 'MF-106: the report address, number and street drawn as two parts; the city is content' });
}
// MF-106 (task-484, the footer date commit; RR-0661 Q2, RR-0664; register row FE-64): the footer's Data as of date binds the lot's by-law results row
// (bylaw_resolution_lots.resolved_at, the date the loading screen shows as By-law results dated), the one source of its kind in binding-sources.json.
idSec.fields.push({ path: 'parcel.bylaw_results.resolved_at', name: 'resolved_at', label: 'Data as of', type: 'text', status: 'live', source: 'bylaw_resolution_lots:resolved_at', render: 'rendered', note: 'MF-106: the report footer Data as of date (RR-0661 Q2), formatted by the producer (rule data_date); no by-law results row sends no value' });
// MF-127 (task-522 commit 1; RR-0867 item 3 Reading, RR-0794: draft v3 B-current.html:1812 draws the size sheet's version line; register row FE-64, its second member by
// dated note): the version line binds the lot's by-law results table_version (the same one row as resolved_at), formatted by the producer (rule version_line).
idSec.fields.push({ path: 'parcel.bylaw_results.bylaw_version', name: 'bylaw_version', label: 'By-law data version', type: 'text', status: 'live', source: 'bylaw_resolution_lots:table_version', render: 'rendered', note: 'MF-127: the Options 1 and 2 size sheet version line (Calculated <date> · by-law data version <first 8 hex>), formatted by the producer (rule version_line) with resolved_at of the same row; no by-law results row sends no value' });
// MF-121 (task-518 commit 1a; RR-0866, RR-0867 item 1; register row FE-66): the About this lot Neighbourhood row binds the lot's stored neighbourhood name
// (neighbourhoods.name of the row whose id is parcels.neighbourhood_id), the one source of its kind in binding-sources.json; outside every polygon it is null.
lotSec.fields.push({ path: 'parcel.neighbourhood.neighbourhood_name', name: 'neighbourhood_name', label: 'Neighbourhood', type: 'text', status: 'live', source: 'neighbourhoods:name', render: 'rendered', note: 'MF-121: About this lot, the neighbourhood name as stored (rule text); a lot outside every neighbourhood polygon sends no value (the dash)' });
// MF-110 (task-506 commit 2; RR-0667 ASK 1, "ASK 1 approved."; register row FE-65): the answer to "Did the neighbours build bigger?" binds the
// coa_neighbours source (binding-sources.json; scripts/surfaces/_schema/coa-neighbours-contract.json member answer). The producer writes the sentence from
// the stored neighbours read (src/lib/report-projection/read-stored.ts readCoaNeighbours) with the page rule neighbours_answer; never stored in the record.
out.find((x) => x.id === 'coa').fields.push({ path: 'scenarios.cards[].coa.nbr_answer', name: 'nbr_answer', label: 'Did the neighbours build bigger', type: 'text', status: 'live', source: 'coa_neighbours:answer', render: 'rendered', note: 'MF-110: the decided Committee of Adjustment applications of the option family within its reach, approved and refused, with the reach in both units (Spec 126 items 13, 17, 18); no answer (settings, centroid or read missing) shows Not yet available' });
// MF-122 (task-519 C1; RR-0867 item 2, RR-0667 ASK 2; the register row of the project cards): the neighbours project strip of Options 1 to 4 binds the
// coa_neighbours member projects with the page rule neighbours_cards. The producer sends the cards under the response key projects, never a value; never stored.
out.find((x) => x.id === 'coa').fields.push({ path: 'scenarios.cards[].coa.nbr_projects', name: 'nbr_projects', label: 'Most recent nearby projects', type: 'text', status: 'live', source: 'coa_neighbours:projects', render: 'rendered', note: 'MF-122: the newest decided Committee of Adjustment applications of the option family within its reach, at most nearby_coa_cards_max (the same rows the answer counts, Spec 126 item 9): address, Approved or Refused, month and year, the City description, one line per stored variance item (allowed or asked by the item decision, both units), the permit floor area when linked; no cost, no link. No card: no strip' });
// MF-125 (task-520 C1; RR-1068, the new source kind approved; register row FE-68): Sides on the Option 1 and 2 From above faces binds the side yard the by-law
// requires for the option class, the bylaw_results target principal.side_setback_m (scripts/surfaces/_schema/bylaw-results-contract.json), with the length rule
// len_ft_m_paren. The producer reads the stored by-law results at page request (src/lib/report-projection/read-stored.ts BYLAW_RESULTS_SQL); never stored.
out.find((x) => x.id === 'card').fields.push({ path: 'scenarios.cards[].bylaws.bylaw_side_setback_m', name: 'bylaw_side_setback_m', label: 'Sides', type: 'number', unit: 'm', status: 'live', source: 'bylaw_results:principal.side_setback_m', render: 'rendered', note: 'MF-125: the side yard the by-law requires (each side), from the lot stored by-law results of the option class; no row, a gated lot or a row with no number shows the dash' });
// MF-125 (task-520 C2; RR-1068; RR-1070 c5 :1821 and :1856): the By-laws that apply list of the Option 1 and 2 size sheets binds the bylaw_results list member with the
// page rule bylaws_list (field-only, the nbr_projects form). The producer sends the rows under the response key bylaws, never a value; never stored.
out.find((x) => x.id === 'card').fields.push({ path: 'scenarios.cards[].bylaws.bylaw_list', name: 'bylaw_list', label: 'By-laws that apply', type: 'text', status: 'live', source: 'bylaw_results:list', render: 'rendered', note: 'MF-125: one row per by-law of the option class (the 26 targets c5 draws, each with its clause and its value in words, written by the server) and the three overlay rows from the lot fields; chips and group counts built by buildPage; no stored by-law row: no list' });
for (const [name, label, type, unit, col] of [['frontage_m', 'Frontage', 'number', 'm', 'frontage_m'], ['depth_m', 'Depth', 'number', 'm', 'depth_m'], ['zone_label', 'Zone', 'text', null, 'zoning_zn_string']]) {
  lotSec.fields.push({ path: `parcel.lot.${name}`, name, label, type, ...(unit ? { unit } : {}), status: 'live', source: `parcels:${col}`, render: 'rendered', note: 'MF-106: About this lot; frontage and depth to two decimals (RR-0661 Q7), the zone string verbatim' });
}
// MF-106 (task-489; RR-0738 "yes to both", RR-0742 item 1 "1 y"; RR-0746 "1 yes 2. reco approved"): task-128's About this lot rows bind their parcels
// columns as read by the page producer (read-stored.ts PARCEL_SQL): through lot, irregular and zoning ambiguous through a CASE on their enrichment column (a column written
// false with no data reads null), the exception number cast to text (plain digits), the others bare. Each path is on the S-001 field_whitelist (RS-2).
for (const [name, label, type, note] of [
  ['is_through_lot', 'Through lot', 'boolean', 'null until the centreline enrichment has run (centreline_dataset_version_when_enriched), the dash'],
  ['is_irregular', 'Irregular lot', 'boolean', 'null when the lot has no measured frontage (frontage_m), the dash'],
  ['in_sixplex_area', 'In the sixplex area', 'boolean', 'null when unclassified, the dash'],
  ['zoning_holding', 'Holding zone', 'text', 'shown as stored; null means none or not known, the dash'],
  ['exception_number', 'Exception number', 'text', 'read as text, shown in plain digits (1234, never 1,234); null means none or not known, the dash'],
  ['zoning_is_ambiguous', 'Zoning is ambiguous', 'boolean', 'null when no base zone matched or zoning has not run (zoning_base_source_id), the dash'],
  ['on_policy_road', 'Abuts a major street', 'boolean', 'a Yes is reliable; a No may come from a stale major-street layer or from road the map does not hold (RR-0746); null until enrich_parcels pass 1, the dash'],
]) {
  lotSec.fields.push({ path: `parcel.lot.${name}`, name, label, type, status: 'live', source: `parcels:${name}`, render: 'rendered', note: `MF-106 (task-489): About this lot (rule ${type === 'boolean' ? 'yes_no' : 'text'}); ${note}` });
}
// MF-20 (Spec 126 11a.10, FE-23): one declared field per ad slot of the ad contract, bound ad_slot:<slot id>. The two Q-8 slots are fields named by their id;
// the per-scenario slot is one field per scenario key (AD.scenario_fields), all bound ad_slot:scenario_card. Generated from the contract, never hand-edited.
const adSec = out.find((x) => x.id === 'ads');
const adField = (name, label, slot, note) => adSec.fields.push({ path: `ui.ad_slots.${name}`, name, label, type: 'text', status: 'new', source: `ad_slot:${slot}`, render: 'rendered', note });
// MF-157 (task-569, dated 2026-12-22; RR-1286 item 5, RR-1287): a caller-resolved position (AD.caller_resolved_slots) gets its own note; the field, its
// ad_slot:<id> source and its label form are the loop's own (task-560 overwrites the source and note in this loop).
const CALLER_RESOLVED = AD.caller_resolved_slots ?? [];
const POSITION_NOTE = 'RR-1286 item 5, RR-1287: a position beneath the option; its sponsor is resolved per signed-in caller on the server; nothing serves it yet';
for (const slot of AD.slots) if (slot !== 'scenario_card') adField(slot, `Sponsored slot (${slot.replace(/_/g, ' ')})`, slot, CALLER_RESOLVED.includes(slot) ? POSITION_NOTE : 'Q-8 (decided): first-party text offer, never inside a card, labelled Sponsored (R-17)');
for (const [scenario, name] of Object.entries(AD.scenario_fields)) adField(name, `Sponsored slot (beside the ${scenario} card)`, 'scenario_card', `Operator 2026-11-09: one sponsored slot BESIDE the ${scenario} card, outside it (R-34), targeted by the scenario key`);
log.push(`catalogue: ${catalogueFields.length} effective-ON rows are fields, ${owed.length} detail rows owe a label`);
// MF-38 (Spec 126 11a.1 and 11a.7 dated notes 2026-11-11; plan D-6 with fold CR-9; O-1 b, single image per option): the four per-asset rows of the
// images section become ONE field, card_image, typed object[] and bound content:illustrations: a list of {scenario, asset_id, alt, caption?}, one
// item per scenario key. A content field typed object[] is the image list (the renderer names no field). Generated, never hand-edited.
const imgSec = out.find((x) => x.id === 'images');
imgSec.title = 'Scenario image (one per option)';
imgSec.fields = [{ path: 'scenarios.cards[].card_image', name: 'card_image', label: 'Illustration', type: 'object[]', status: 'proposed', source: 'content:illustrations', render: 'rendered', note: 'Q-10 (decided) as amended by MF-38 O-1 b (operator 2026-11-11, "0-1 b"): one image per option, no carousel, dots or swipe; each item {scenario, asset_id, alt, caption?} names its scenario key; alt required; caption defaults to illustrations.caption_default; the per-asset kind enum is retired (street_view keeps its own row, Q-9; massing_diagram is not planned); the image bytes come from media_assets (MF-37) through a signed URL, never in the tree' }];
log.push('images: the four per-asset rows -> one card_image field (MF-38)');

// not_in_report: catalogue rows the report does not declare (RS-9)
const declared = new Set();
for (const s of out) for (const f of s.fields) if (f.source.startsWith('catalogue:')) declared.add(f.source.slice(10));
const NIR_REASON = 'switched OFF in the switchboard (the row or its building type): off yields no field (Spec 126 11a.1)';
const not_in_report = [...CAT.keys()].filter((id) => !declared.has(id)).map((id) => ({ field: id, reason: NIR_REASON }));

const ANS_DIR = path.join(path.dirname(entriesPath), 'answers', 'report_decisions');
const ansFiles = fs.readdirSync(ANS_DIR).filter((f) => f.endsWith('.json')).sort();
const ansText = ansFiles.map((f) => fs.readFileSync(path.join(ANS_DIR, f), 'utf8')).join('\n');
const DEC = Object.fromEntries(ansFiles.map((f) => { const a = JSON.parse(fs.readFileSync(path.join(ANS_DIR, f), 'utf8')); return [a.ref, { decision: a.decision, note: a.note || null, recorded_by: a.recorded_by || 'operator (Rulings page)', updated_at: a.updated_at, via: 'page export' }]; }));
const chatText = fs.readFileSync(path.join(SEED_DIR, 'decisions-chat.json'), 'utf8');
const CHAT = JSON.parse(chatText).decisions;
for (const [k, v] of Object.entries(CHAT)) DEC[k] = { ...v, via: 'chat relay (supersedes page export)', page_export: DEC[k] || null };
// The checkable consequence of each decided ruling: presentation-registry values RS-11 pins (report-schema.mjs).
const PINS = {
  'Q-1': { 'lot_form_rules.semi_half.show_card_kinds': ['renovation'], 'lot_form_rules.semi_half.headline': null },
  'Q-2': { 'lot_form_rules.semi_half.existing_estimates': 'hidden', 'lot_form_rules.semi_half.renovation_cards': 'require_owner_input', 'lot_form_rules.semi_half.correction.value': 'detached' },
  'Q-3': { 'lot_form_rules.semi_half.suite_add_on': false },
};
const statusOf = (d) => (!d ? 'open' : d.decision === 'discuss' ? 'open' : 'decided');
const rulings = {
  $comment: 'Operator rulings the v2 report schema waits on. Seeded mechanically from the Report Schema Rulings page export (questions: entries.json; decisions: answers/report_decisions/*.json; chat decisions after the export: a flagged overlay); `status` flips to "decided" only by transferring the operator decision, never by hand-editing a row source. RS-5 FAILs every row still pending on a decided ruling.',
  source: { page: 'Report Schema Rulings (artifact)', questions: { export: 'scripts/surfaces/_schema/report-v2-seed/entries.json', sha256_16: sha(entriesText) }, decisions: { export: 'scripts/surfaces/_schema/report-v2-seed/answers/report_decisions/*.json', files: ansFiles.length, sha256_16: sha(ansText) }, chat_overlay: Object.keys(CHAT), q7_scope: { decision: Q7_CITE, log: Q7_LOG_REL, sha256_16: sha(JSON.stringify(Q7_SCOPE)), confirmed: q7Confirmed }, exported: '2026-10-20', decision_vocabulary: { keep: 'decided: the recommendation stands', drop: 'decided: the recommendation is replaced by the note', discuss: 'open' } },
  rulings: E.map((e) => ({ ref: e.ref, topic: e.step, key: e.key, gap: e.evidence.map((x) => x.quote).join(' '), recommendation: e.note, status: statusOf(DEC[e.ref]), decision: DEC[e.ref] || null, ...(PINS[e.ref] ? { pins: PINS[e.ref] } : {}) })),
};

const LOT = {
  'match.address': '159 Angus Dr', 'parcel.areas.lot_size_sqm': 329, 'parcel.areas.max_buildable_gfa_sqm': 197.5,
  'parcel.lot.zone_label': 'RM (f18.0; a665; u4)', 'parcel.lot.zone_class_label': 'Residential Multiple Dwelling', 'parcel.lot.frontage_m': 9.48,
  'parcel.lot.exception_number': null, 'parcel.lot.abuts_laneway': false,
  'scenarios.lot_form.lot_form_detected': 'semi_half', 'scenarios.lot_form.lot_form_basis': 'O-4: the primary building footprint is shared with 157 Angus Dr, which abuts this lot',
};
const declaredPaths = new Set(out.flatMap((s) => s.fields.map((f) => f.path)));
const SAMPLES = [
  {
    id: 'lot_facts_159_angus',
    title: '159 Angus Dr: the lot facts the report declares',
    basis: 'Lot facts measured read-only (REVIEW §5.3 A, parcels.id 5059565). Only paths with a source in the closed binding set are shown (D-3 b, MF-10 D-6+ a): no card, headline or renovation values until their catalogue rows land.',
    values: Object.fromEntries(Object.entries(LOT).filter(([k]) => declaredPaths.has(k))),
    cards: [],
    renovations: [],
    offers: [],
  },
];
const decl = {
  $schema: './report-v2.decl.schema.json',
  $comment: 'THE single declaration of the MaxBLD lot report v2 (sections → fields, each with exactly one source). Input of scripts/analysis/report-schema.mjs (--check validates gates RS-0..RS-11 and output drift; --write renders docs/reference/maxbld-report-v2-*). GENERATED by scripts/surfaces/_schema/seed-report-v2.mjs --write from report-v2-seed/ (the reviewed proposal + the operator ruling export); change the seed rules or inputs, never this file by hand, and never the generated outputs. SPEC LINK: docs/specs/01-pipeline/124_step_standard_policy.md §5 R-HM (drafted as R-RS; operator CHAT-4, 2026-10-20: one field declaration per report surface, one source per field, a --check generator, generated outputs; docs/reports/decisions/2026-10-20-chat-batch-a.json, 2026-10-20-chat-batch-a#CHAT-4), docs/specs/02-web-admin/128_surface_standard_policy.md R-21 (one descriptor set, three renderers), R-27 (one home, generated tables), R-17 (SLOT disclosure); docs/specs/01-pipeline/78_optimal_lot_configuration.md P5.12 (closed disclosure codes).',
  version: 1,
  provenance: { seed: 'scripts/surfaces/_schema/seed-report-v2.mjs', proposal: { path: 'scripts/surfaces/_schema/report-v2-seed/schema-v2-proposal.json', version: P.version, sha256_16: sha(proposalText) }, review: 'scratchpad/report-review/REVIEW.md §6', seeded: '2026-10-20', inputs_sha256_16: sha([proposalText, entriesText, ansText, chatText, Q7_LOG_TEXT, catText, swText, presInText, labelsText, fs.readFileSync(bindPath, 'utf8'), adText, fs.readFileSync(path.join(SEED_DIR, 'page-text.json'), 'utf8'), fs.readFileSync(path.join(SEED_DIR, 'checked-text.json'), 'utf8'), textRowsText].join('\u0000')) },
  inputs: {
    binding_sources: 'scripts/surfaces/_schema/binding-sources.json',
    catalogue: 'scripts/seeds/bylaw/layer3-catalogue.json',
    spec78: 'docs/specs/01-pipeline/78_optimal_lot_configuration.md',
    consumer_descriptor: 'scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.descriptor.json',
    consumer_lookup: 'src/lib/parcels/consumer-lookup.ts',
    presentation: 'scripts/surfaces/_schema/report-presentation.json',
    rulings: 'scripts/surfaces/_schema/report-v2.rulings.json',
  },
  outputs: {
    markdown: 'docs/reference/maxbld-report-v2-schema.md',
    json_schema: 'docs/reference/maxbld-report-v2.schema.json',
    types: 'docs/reference/maxbld-report-v2.types.ts',
    sample: 'docs/reference/maxbld-report-v2.sample.json',
  },
  spec_owed: {},
  proposed_disclosures: [],
  cards,
  sections: out,
  not_in_report,
  samples: SAMPLES,
};
outFiles['report-v2.decl.json'] = `${JSON.stringify(decl, null, 2)}\n`;
outFiles['report-v2.rulings.json'] = `${JSON.stringify(rulings, null, 2)}\n`;
outFiles[CATFIELDS] = `${JSON.stringify({ $comment: 'GENERATED by scripts/surfaces/_schema/seed-report-v2.mjs --write: one field per effective-ON catalogue row (switch row ON and building type ON), in catalogue order, label from row-labels.json else the row id. Never edit by hand (Spec 135 FE-30).', fields: catalogueFields }, null, 2)}\n`;

// ---------------------------------------------------------------- presentation registry
const titleOf = (c) => c.title.replace(/ \(only where[^)]*\)/, '').replace(/ — 4 units \/ 6 units \(label by eligibility\)/, ' — {dwelling_units} units');
const NB = ['D', '2', 'H'];
const RENO = P.cards.filter((c) => c.code.startsWith('R')).map((c) => c.code);
const assets = [];
const VIEWS = [['street', 'from the street'], ['rear', 'from the rear yard'], ['section', 'cut-away']];
for (const sc of NB) for (const roof of ['flat_setback', 'pitched_attic']) for (const suite of ['none', 'garden', 'laneway']) {
  const key = `${sc}|${roof}|${suite}|detached`;
  for (const [view, vt] of VIEWS) assets.push({ key, view, asset_id: `illus_${sc === '2' ? 'suite2' : sc.toLowerCase()}_${roof}_${suite}_${view}`, file: null, alt: `${titleOf(P.cards.find((c) => c.code === sc))}, ${roof === 'flat_setback' ? 'flat roof with a set-back top storey' : 'pitched roof with an attic'}${suite === 'none' ? '' : `, with a ${suite} suite`}, ${vt}`, caption: 'Illustrative — not this lot' });
}
for (const sc of RENO) for (const form of ['detached', 'semi_half']) {
  for (const [view, vt] of VIEWS) assets.push({ key: `${sc}|any|none|${form}`, view, asset_id: `illus_${sc.toLowerCase()}_${form}_${view}`, file: null, alt: `${titleOf(P.cards.find((c) => c.code === sc))}${form === 'semi_half' ? ' on half of a semi-detached house' : ''}, ${vt}`, caption: 'Illustrative — not this lot' });
}
const pres = {
  $comment: 'Presentation registry of the MaxBLD lot report v2: everything a field with source `content:<key>` reads (labels, plain-words maps, formats, states, illustrations, Street View block, ad placements). Not lot data. Checked both ways by scripts/analysis/report-schema.mjs RS-4 (every key referenced by report-v2.decl.json, every reference resolves). Rulings cited by Q-id from scripts/surfaces/_schema/report-v2.rulings.json.',
  version: 1,
  display_label: {
    note: 'card titles by scenario code; {dwelling_units} filled from the card (H is 4 or 6, gap 1)',
    by_code: Object.fromEntries(cards.map((c) => [c.code, titleOf(c)])),
  },
  zone_class_label: { R: 'Residential', RD: 'Residential Detached', RS: 'Residential Semi-Detached', RT: 'Residential Townhouse', RM: 'Residential Multiple Dwelling' },
  trust_label: { high: 'By-law derived', disclosed: 'By-law derived, see notes', low: 'Estimate', not_evaluated: 'Not evaluated', precedent_estimate: 'Precedent estimate (Committee of Adjustment), not law' },
  status_text: {
    permitted: 'Allowed as of right.',
    not_permitted: 'Not allowed in this zone ({clause}).',
    not_buildable: 'Allowed, but nothing fits on this lot as of right.',
    not_modelled: 'This option is not modelled yet, so no figure is shown.',
    not_applicable: 'Does not apply to this lot.',
    'not_evaluated:exception_not_authored': 'A site-specific exception applies; not yet evaluated.',
    'not_evaluated:no_existing_house': 'There is no existing house on this lot to renovate.',
    'not_evaluated:needs_user_input:existing_storeys': 'Enter the number of storeys of your house to see this result.',
    'not_evaluated:needs_user_input:semi_lot': 'This lot looks like half of a semi-detached house. Enter your house details to see renovation options.',
    'not_evaluated:coa_factor_unfitted': 'Not enough past Committee of Adjustment builds of this form to estimate.',
    'not_evaluated:not_in_engine_population': 'Not yet evaluated', // MB-94 (c), Spec 126 11a.3 dated note 2026-11-12 (R-2 literal)
    'not_evaluated:lot_size_implausible': 'Not yet evaluated', // task-74 (MF-104), ONE-13 a, RR-0612; Spec 126 11a.3 dated note 2026-11-30
    // task-554 (MF-142; PLAN-554-v4 section 3.11): the six Back reason words of renovation_addition (building-types.json renovation.words.reason). A Back that
    // cannot fit (back_below_min_depth) reads No Back fits (RR-1025); the other five read the one waiting phrase (RR-1198 "let's use one phrase for everything").
    'not_evaluated:back_below_min_depth': 'No Back fits',
    'not_evaluated:no_back_room': 'Not yet evaluated',
    'not_evaluated:fit_inputs_missing': 'Not yet evaluated',
    'not_evaluated:existing_depth_beyond_lot': 'Not yet evaluated',
    'not_evaluated:fitted_height_above_max': 'Not yet evaluated',
    'not_evaluated:fitted_main_wall_above_max': 'Not yet evaluated',
    'not_evaluated:coa_factor_unfitted:suite': 'Not enough past Committee of Adjustment rear-suite builds to estimate (Q-4: calibrating).',
  },
  field_trust: { note: 'per-field trust is not generated yet: the catalogue rows carry no trust tier (McBylaws catalogue, row owed); never hand-listed' },
  disclosure_texts: { generated_from: 'spec78.P5.12', note: 'code → {template, slots, importance, mandatory} parsed from Spec 78 P5.12 by the generator; filled server-side from disclosure_params', importance_default: 'normal' },
  formats: {
    area_unit: { default: 'm²', options: ['m²', 'ft²'], note: 'today the screen mixes formatSqm (lot, square metres in) and formatServedSqft (GFA, served square feet in), [parcelId].tsx:128-130' },
    area: { formatter: 'formatSqm', alt_formatter: 'formatServedSqft', alt_formatter_input: 'square feet as served by the API (never square metres; the factor is the pinned setting parcels_sqm_to_sqft)', file: 'mobile/src/lib/parcelCostFormat.ts' },
    length: { formatter: null, pattern: '{v} m', note: 'no formatter yet' },
    fsi: { formatter: 'formatFsi', file: 'mobile/src/lib/parcelCostFormat.ts' },
    currency: { formatter: 'formatCurrency', file: 'mobile/src/lib/parcelCostFormat.ts' },
    percent: { formatter: null, pattern: '{v} %', note: 'no formatter yet' },
  },
  cost_basis_label: { helper: 'maxBuildBasisLabel', file: 'mobile/src/lib/parcelCostFormat.ts', note: 'Spec 100 §2.4 "maximum envelope" fallback' },
  states: {
    hidden: ['not_permitted', 'not_applicable', 'not_buildable'],
    shown: ['permitted', 'not_evaluated'],
    null_value: '—',
    // MF-14 (operator T-1): the visible message of a lifecycle tree, by lifecycle state; Spec 33:130-131 (never a blank canvas)
    lifecycle: { loading: 'Loading the report…', miss: 'No report for this lot yet.', error: 'Could not load this report. Try again.' },
    // MF-62 (FE-35; operator 2026-11-11 "Mf-62 - yes"): the labels of the loading state "What we checked" (report-v2-seed/checked-text.json); numbers never here
    checked: JSON.parse(fs.readFileSync(path.join(SEED_DIR, 'checked-text.json'), 'utf8')).checked,
    // task-384 STD.REPORT-OWN (2026-11-20): the two fixed labels ReportView.tsx draws (the details summary and the confidence and provenance line; placeholders filled from the view), moved out of the component so FE-31 C-2b finds no display text in it
    view: { details: 'Details', meta: 'confidence: {confidence} · provenance: {provenance}' },
    semi_needs_input: 'This lot looks like half of a semi-detached house. Tell us about your house to see what you can add.',
    semi_correction: "This isn't a semi — it's detached",
    note: 'Spec 78 §6.6 rules 1, 5, 8: hidden states are counted, never shown as cards; null renders "—", never 0 or "no"',
  },
  lot_form_rules: {
    rulings: ['Q-1', 'Q-2', 'Q-3'],
    semi_half: {
      show_card_kinds: ['renovation'],
      headline: null,
      headline_closed_reason: 'not_evaluated:needs_user_input:semi_lot',
      suite_add_on: false,
      existing_estimates: 'hidden',
      renovation_cards: 'require_owner_input',
      prompt: 'semi_needs_input',
      correction: { prompt: 'semi_correction', field: 'scenarios.lot_form.lot_form_user_override', value: 'detached', effect: 'lot_form_effective = detached → the full report' },
    },
    detached: { show_card_kinds: ['new_build', 'renovation'], headline: 'the is_headline row', suite_add_on: true, existing_estimates: 'shown' },
    note: 'O-12: the pipeline never reads the override; the app applies it through the P5.7 shared pure function',
  },
  sponsored_label: 'Sponsored',
  comparable_family_by_scenario: {
    ruling: 'Q-5',
    note: 'Q-5 (decided): same-form comparables are a read-time filter of parcel.neighbourhood.comparableBuilds by structure_family (values from scripts/lib/build-norms.js:72-80: detached · townhouse · multiplex; semis group as detached). No new stored field (LC-51 holds).',
    map: { D: 'detached', 2: 'detached', H: 'multiplex', S: 'multiplex' },
  },
  ad_placements: {
    rulings: ['Q-7', 'Q-8'],
    container: 'offers',
    top_level: true,
    first_party: true,
    never_inside_card: true,
    targeting_from: Object.keys(AD.targeting_keys),
    // task-560 (MF-148, dated 2026-12-22; RR-1287): the targeting text rewritten for the four per-caller positions, the prior text kept in the note.
    targeting_excludes: 'user identity and user-entered facts and income (targeting runs server-side on the lot / scenario context only; FE-22); the four ad positions are declared per signed-in caller, and serving a sponsor to a caller is owed to task-216 (nothing is served yet). Dated note 2026-12-22 (task-560, MF-148; RR-1287, operator, verbatim: "when the ad slots are declared in the standard element set, each slot\'s sponsor should come from data per user, not per option."): the sponsor is per user, and targeting still never uses user-entered facts (FE-22, Spec 135 line 44). Prior text: user identity (targeting runs server-side on the lot / scenario context only)',
    note: 'Q-7 (decided; operator: "This will be targeted ads from us"): first-party targeted ads, a separate top-level offers[] list, never inside parcel.* (Spec 100 §2.1). Q-8 (decided): two slots — after the scenario cards (detail_footer) and in the renovation section; never inside a card; always labelled Sponsored. Placement home is the placements table (Spec 128 R-34 (i)); this list is what projects into it. Disclosure: Spec 128 R-17 (FAIL) + R-34 (ii) blocking. MF-20 (operator 2026-11-09, "all approved as recommended"): the response channel is the declared ui.ad_slots.* fields bound to the ad contract (scripts/surfaces/_schema/ad-contract.json); offers[] stays the deferred serving list. A third slot, scenario_card, sits BESIDE each scenario card. Targeting keys are database keys only (zone_class, building_type, design_option); the retired keys scenario, building_class, has_suite and renovation have no database source yet and return when their rows land; income is never a key (pending a human-rights review).',
    placements: [
      { key: 'detail_footer', position: 'after the scenario cards', declared_on: 'scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.descriptor.json offers', max_slots: 1, targeting: ['building_type', 'design_option', 'zone_class'], disclosure: { label: 'Sponsored', check_id: 'parceldetail_offers_disclosure', severity: 'FAIL', blocking: true } },
      { key: 'renovation_section', position: 'in the renovation section', declared_on: null, max_slots: 1, targeting: [], disclosure: { label: 'Sponsored', check_id: 'report_renovation_offers_disclosure', severity: 'FAIL', blocking: true } },
      { key: 'scenario_card', position: 'beside each scenario card', declared_on: null, max_slots: 1, targeting: ['building_type', 'design_option'], disclosure: { label: 'Sponsored', check_id: 'report_scenario_card_offers_disclosure', severity: 'FAIL', blocking: true } },
      // task-560 (MF-148, plan 3.5, dated 2026-12-22; RR-1286 "switch on and off", RR-1292): position 1 (land_surveyor) is on, positions 2 to 4 stay off;
      // targeting_excludes above is rewritten for the four positions. Prior (MF-157, task-569, PLAN-569-v3 section 3.6, dated 2026-12-22; RR-1286 item 5
      // "beneath today's one on each option", each switchable, four kinds named; RR-1287 each slot's sponsor from data per user): the four positions, each on
      // false (turning one on, with its kind, is task-560's edit in this block); targeting_excludes knowingly stale for these four until task-560 rewrote it.
      // position_kinds and the position text are ruled data (RR-1286 item 5, A4), not read from the signed mock. The kinds are read from AD.position_kinds
      // (one home: the ad contract), position N taking kind N.
      ...(AD.position_kinds ?? []).map((kind, i) => ({ key: `ad_position_${i + 1}`, position: `beneath the option, position ${i + 1}`, declared_on: null, max_slots: 1, targeting: [], disclosure: { label: 'Sponsored', check_id: `report_ad_position_${i + 1}_offers_disclosure`, severity: 'FAIL', blocking: true }, on: i === 0, kind })),
    ],
  },
  street_view: {
    ruling: 'Q-9',
    owed: "re-check Google Maps Platform current pricing and terms before a spec cites them (the only analysis is archived Spec 74:164-176)",
    status: ['available', 'no_imagery', 'disabled', 'quota'],
    fields: ['status', 'pano_id', 'heading_deg', 'pitch_deg', 'fov_deg', 'image_url', 'captured_at', 'attribution'],
    attribution_template: 'Photo: Google, {captured_at}',
    caption: 'Street View photo — illustrative only',
    rules: ['fetched server-side: panorama metadata lookup nearest the centroid, heading = bearing pano → lot, signed URL', 'never store image bytes (cache pano_id only)', 'always show attribution and imagery date; never crop the in-image logo', 'never used as a data input (storeys are owner input only, O-13)', 'kill switch + per-user cap (usage_events)'],
    placement: 'renovation section first, identity header',
  },
  page: JSON.parse(fs.readFileSync(path.join(SEED_DIR, 'page-text.json'), 'utf8')).texts,
  illustrations: {
    ruling: 'Q-10',
    key_order: ['scenario', 'roof_form_headline', 'suite_type', 'lot_form'],
    caption_default: 'Illustrative — not this lot',
    per_card: 'all assets with the card key, in view order (a small carousel)',
    views: VIEWS.map(([v]) => v),
    note: 'Q-10 (decided; operator: "Each scenario shown will have a few different photos with it"): several static illustrations per card. No new-build or suite variant on a semi_half lot (Q-1/Q-3 decided): those cards are never shown there; renovation diagrams keep a semi variant. file: null = not drawn yet',
    assets,
  },
};
// registry keys no declared field reads (by source or via) are not emitted (RS-4: every registry key is referenced); they return when their fields land
const usedKeys = new Set(['display_label']);
for (const s of out) for (const f of s.fields) if (f.source.startsWith('content:')) usedKeys.add(f.source.slice(8).split('.')[0]);
for (const k of Object.keys(pres)) if (k !== '$comment' && k !== 'version' && !usedKeys.has(k)) { log.push(`registry key ${k} not emitted: no declared field reads it`); delete pres[k]; }
outFiles['report-presentation.json'] = `${JSON.stringify(pres, null, 2)}\n`;
const drift = [];
for (const [name, text] of Object.entries(outFiles)) {
  const abs = path.join(HERE, name);
  if (mode === 'write') fs.writeFileSync(abs, text);
  else if (!fs.existsSync(abs) || fs.readFileSync(abs, 'utf8') !== text) drift.push(abs);
}
if (mode === 'write') { for (const l of log) console.log(`  ${l}`); console.log(`seed-report-v2 wrote ${Object.keys(outFiles).length} files; presentation: ${Object.keys(pres).length - 2} keys, ${assets.length} illustration assets`); }
else if (drift.length) {
  // inputs unchanged since the committed declaration was written: the file was edited by hand; otherwise an input moved (run --write)
  const cls = (committedDecl || {}).provenance?.inputs_sha256_16 === decl.provenance.inputs_sha256_16 ? 'GEN-HAND-EDIT' : 'GEN-STALE';
  for (const abs of drift) console.error(`${cls} ${rel(abs)}`);
  process.exitCode = 1;
  return;
} else console.log('seed-report-v2 current (decl, presentation, rulings, catalogue fields reproduce from report-v2-seed/)');
for (const l of owed) console.log(l);
}
