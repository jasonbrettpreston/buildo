// SPEC LINK: docs/specs/01-pipeline/124_step_standard_policy.md §5 R-HM (drafted as R-RS; operator CHAT-4, 2026-10-20:
//            "A product report surface has one field declaration; every field names exactly one source; a generator
//            --check gates names, types, presentation and pending states; its outputs are generated, never hand-edited" —
//            docs/reports/decisions/2026-10-20-chat-batch-a.json, `2026-10-20-chat-batch-a#CHAT-4`),
//            docs/specs/02-web-admin/128_surface_standard_policy.md R-21 (one descriptor set, three renderers: the
//            prototype, the API and the app read ONE declaration), R-27 (one home; every table derived from it is
//            generated), R-17 + R-34 (a SLOT declares a FAIL, blocking disclosure); docs/specs/01-pipeline/
//            78_optimal_lot_configuration.md P5.12 (closed disclosure codes, parsed like maxbld-trace-lib.mjs
//            disclosureCodes) and §6.6 (display rules); docs/specs/03-mobile/100_mobile_parcel_cost_tool.md §3.2
//            (the consumer whitelist); docs/specs/02-web-admin/126_maxbld_surface_standard.md 11a.1 and docs/specs/02-web-admin/128_surface_standard_policy.md Rule 20
//            (the closed binding set, scripts/surfaces/_schema/binding-sources.json; MF-10); docs/specs/02-web-admin/126_maxbld_surface_standard.md
//            5.0 (one source, everything else emitted from it) and scripts/surfaces/_schema/report-page.json (task-345, MF-120: the Report
//            gaps by section table is printed from the page table; RR-0866, RR-0868).
//
// MaxBLD LOT REPORT v2 SCHEMA GENERATOR. Input: scripts/surfaces/_schema/report-v2.decl.json (sections → fields, each
// with exactly one source `<kind>:<member>`, kind in the closed set of binding-sources.json: catalogue · content ·
// user_input · ad_slot · external_embed · parcels), report-presentation.json and report-v2.rulings.json. It checks the declared field names against
// their sources so the Stitch prototype, the API and the app cannot drift, and renders:
//   docs/reference/maxbld-report-v2-schema.md      the human schema page
//   docs/reference/maxbld-report-v2.schema.json    JSON Schema 2020-12 for `scenarios` + `offers` (+ P5.12 templates)
//   docs/reference/maxbld-report-v2.types.ts       TypeScript types for `scenarios` + `offers`
//   docs/reference/maxbld-report-v2.sample.json    sample payloads with real P5.12 disclosure text
//
//   node scripts/analysis/report-schema.mjs --write   render the outputs (gates are reported, never block a write)
//   node scripts/analysis/report-schema.mjs --check   exit 1 on output drift or any gate FAIL; 2 = usage / structural
//
// Gates (REVIEW §6.2): RS-0 declaration shape · RS-1 closed binding set + members · RS-2 parcels paths on the
// consumer whitelist · RS-3 parcels columns · RS-4 content both ways · RS-5 no pending source ·
// RS-6 disclosure codes ⊆ P5.12 · RS-7 §6.6 + decided lot-form rules hold in the samples · RS-8 sponsored slots ·
// RS-9 every catalogue row declared or listed not_in_report · RS-11 every decided ruling's pinned registry values hold ·
// RS-13 the standard element set (MF-148: FAIL for an accepted option with an empty cell, WARN for a ready one) · RS-14 the mock manifest (MF-149:
// FAIL for a binding of the 12 standard elements with no manifest row of its kind or naming a mock_only row, a pin that differs from the key extract
// of the signed field table, or a manifest shape breach) · RS-15 the comparison evidence of
// every accepted option (MF-148: missing, stub, stale, red or conflicting evidence FAILs) · RS-16 the category gate (MF-145: FAIL for an option section
// without exactly one category of the categories list or a roof_forms of 1 or more that matches its roof form flags, or a categories entry with no id,
// page text, known unlock flag or option section) · RS-17 the rail gate (MF-165: FAIL for a rail target that names no option section of its category,
// a roof form outside the section roof_forms, a category outside categories, or a ready option section that is not the target of exactly one state
// or chip). Deterministic; no DB, no network, executes no repo code.
//   node scripts/analysis/report-schema.mjs --dry-report   (MF-148) one line per option: ready and accepted, the RS-13 empty cells, the waiting
//                                                           values and the RS-15 state; writes nothing

import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { migrationColumns } from './bylaw/maxbld-trace-lib.mjs';

const require = createRequire(import.meta.url);
export const DECL_PATH = 'scripts/surfaces/_schema/report-v2.decl.json';
export const DECL_SCHEMA_PATH = 'scripts/surfaces/_schema/report-v2.decl.schema.json';
export const GENERATOR = 'scripts/analysis/report-schema.mjs';
export const PAGE_PATH = 'scripts/surfaces/_schema/report-page.json';
// task-188 (MB-120; Spec 78:1198, :1202): the one list of catalogue rows typed text although they carry a unit; seed-report-v2.mjs reads it too
export const TEXT_ROWS_PATH = 'scripts/surfaces/_schema/report-v2-seed/text-rows.json';
export class ReportSchemaError extends Error {}

const cmp = (a, b) => (a < b ? -1 : a > b ? 1 : 0);
const uniqSorted = (xs) => [...new Set(xs)].sort(cmp);
const readText = (root, rel) => fs.readFileSync(path.join(root, rel), 'utf8').replace(/\r\n/g, '\n');
const readJson = (root, rel) => JSON.parse(readText(root, rel));
const META_KEYS = new Set(['$comment', 'version']);
const HIDDEN_STATES_FALLBACK = ['not_permitted', 'not_applicable', 'not_buildable'];

// ------------------------------------------------------------------ inputs

// MF-20: the ad contract is the file the `ad_slot` source names in binding-sources.json (null until it lands).
const readAdContract = (root, bindingSources) => {
  const file = bindingSources.sources?.ad_slot?.file;
  return file ? readJson(root, file) : null;
};
// MF-19: the user input contract (binding-sources.json user_input.file); a user_input member must be one of its members.
const readInputContract = (root, bindingSources) => {
  const file = bindingSources.sources?.user_input?.file;
  return file ? readJson(root, file) : null;
};

// task-500 (MF-110): the coa_neighbours contract (binding-sources.json coa_neighbours.file); a coa_neighbours member must be one of its members.
const readNeighboursContract = (root, bindingSources) => {
  const file = bindingSources.sources?.coa_neighbours?.file;
  return file ? readJson(root, file) : null;
};

// task-520 (MF-125, FE-68): the bylaw_results contract (binding-sources.json bylaw_results.file); a bylaw_results member must be one of its targets (or the
// list member), and each target must be a pair of the view the contract names for it (viewDefs below).
const readBylawResultsContract = (root, bindingSources) => {
  const file = bindingSources.sources?.bylaw_results?.file;
  return file ? readJson(root, file) : null;
};

/** Split a SQL list at its top-level commas (outside parentheses and quoted strings). */
const splitSqlList = (text) => {
  const out = [];
  let depth = 0, quote = false, start = 0;
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    if (ch === "'") quote = !quote;
    else if (!quote && ch === '(') depth += 1;
    else if (!quote && ch === ')') depth -= 1;
    else if (!quote && depth === 0 && ch === ',') { out.push(text.slice(start, i)); start = i + 1; }
  }
  out.push(text.slice(start));
  return out.map((x) => x.trim()).filter(Boolean);
};

/**
 * task-520 (MF-125, FE-68): every view a migration creates (CREATE OR REPLACE VIEW), from the NEWEST migration that creates it (migrations sorted by
 * name; migrations/329 for the two by-law results views today). Per view: the column names of its select list (the AS alias, else the last name of a
 * dotted column), the (structure, target) pairs of its VALUES list as "<structure>.<target>", and the "<structure>.<target>.<option>" triples of a
 * VALUES row that names an option. migrationColumns (maxbld-trace-lib.mjs) reads tables only and is unchanged. Pure text reading; no SQL is run.
 */
export function viewDefs(root) {
  const dir = path.join(root, 'migrations');
  const out = {};
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.sql')).sort(cmp)) {
    const sql = fs.readFileSync(path.join(dir, f), 'utf8').replace(/\r\n/g, '\n').replace(/--[^\n]*/g, '');
    const re = /CREATE\s+OR\s+REPLACE\s+VIEW\s+([\w.]+)\s+AS\s+SELECT\s+([\s\S]*?)\n\s*FROM\s+([\s\S]*?);/gi;
    let m;
    while ((m = re.exec(sql))) {
      const name = m[1].replace(/^public\./, '');
      const columns = splitSqlList(m[2]).map((c) => {
        const as = /\bAS\s+([a-z_][a-z0-9_]*)\s*$/i.exec(c);
        if (as) return as[1].toLowerCase();
        const bare = /([a-z_][a-z0-9_]*)\s*$/i.exec(c);
        return bare ? bare[1].toLowerCase() : c;
      });
      const pairs = [];
      const options = [];
      for (const t of m[3].matchAll(/\(\d+, '([a-z_]+)', '([a-z0-9_]+)'(?:, (?:'([a-z_]+)'|NULL), (?:\d+|NULL))?\)/g)) {
        pairs.push(`${t[1]}.${t[2]}`);
        if (t[3]) options.push(`${t[1]}.${t[2]}.${t[3]}`);
      }
      out[name] = { migration: f, columns, pairs: uniqSorted(pairs), options: uniqSorted(options) };
    }
  }
  return out;
}

// task-345 (MF-120): the page table, read and parsed under one named error (a raw SyntaxError would not name the file).
export function readPage(root) {
  try { return readJson(root, PAGE_PATH); } catch (err) { throw new ReportSchemaError(`${PAGE_PATH}: cannot read or parse (${err.message})`); }
}

/** Every input as plain JSON (structured-clonable), so tests mutate a copy and re-evaluate. */
export function loadInputs(root) {
  const decl = readJson(root, DECL_PATH);
  const consumerSrc = readText(root, decl.inputs.consumer_lookup);
  const block = /CONSUMER_HEADLINE_COLS\s*=\s*\[([\s\S]*?)\]/.exec(consumerSrc);
  if (!block) throw new ReportSchemaError(`CONSUMER_HEADLINE_COLS not found in ${decl.inputs.consumer_lookup}`);
  const desc = readJson(root, decl.inputs.consumer_descriptor);
  const mig = migrationColumns(root);
  const cols = mig.get('parcels');
  const fmtSrc = readText(root, 'mobile/src/lib/parcelCostFormat.ts');
  return {
    decl,
    declSchema: readJson(root, DECL_SCHEMA_PATH),
    presentation: readJson(root, decl.inputs.presentation),
    rulings: readJson(root, decl.inputs.rulings),
    bindingSources: readJson(root, decl.inputs.binding_sources),
    adContract: readAdContract(root, readJson(root, decl.inputs.binding_sources)),
    inputContract: readInputContract(root, readJson(root, decl.inputs.binding_sources)),
    neighboursContract: readNeighboursContract(root, readJson(root, decl.inputs.binding_sources)),
    // task-520 (MF-125, FE-68): the bylaw_results contract and the views it reads (the newest migration that creates each view).
    bylawResultsContract: readBylawResultsContract(root, readJson(root, decl.inputs.binding_sources)),
    view_defs: viewDefs(root),
    catalogue: readJson(root, decl.inputs.catalogue),
    text_rows: readJson(root, TEXT_ROWS_PATH),
    spec78: readText(root, decl.inputs.spec78),
    consumer: {
      whitelist: (desc.inputs && desc.inputs.field_whitelist) || [],
      headline_cols: [...block[1].matchAll(/'([a-z0-9_]+)'/g)].map((m) => m[1]),
    },
    parcels_columns: cols ? [...cols.keys()].sort(cmp) : [],
    // task-484 (MF-106, FE-64): the migration columns of every other table a migration_column source names (`table`; parcels stays parcels_columns).
    table_columns: Object.fromEntries(Object.values(readJson(root, decl.inputs.binding_sources).sources ?? {}).filter((s) => s.resolver === 'migration_column' && s.table && s.table !== 'parcels').map((s) => [s.table, mig.get(s.table) ? [...mig.get(s.table).keys()].sort(cmp) : []])),
    formatter_exports: [...fmtSrc.matchAll(/^export function (\w+)/gm)].map((m) => m[1]),
    page: readPage(root),
    // MF-148 (task-560 plan 3.3): the headers of the ADOPT.COMPARE subset tables RS-15 reads (rows dropped); an absent lanes folder is no evidence.
    evidence: readEvidence(root),
    // MF-149 (task-561 plan 5.2): the mock manifest and the key extract of the signed field table, both in _schema; a sentinel, never a throw.
    manifest: readManifest(root),
    keyExtract: readKeyExtract(root),
  };
}

// ------------------------------------------------------------------ the standard element set (MF-148, task-560)

/** The 12 RR-1260 element names, in the field-table order (plan 3.1). */
export const STANDARD_ELEMENTS = Object.freeze(['concepts', 'title', 'bylaw_specs', 'size', 'cost', 'above', 'side', 'variances', 'bigger', 'ad', 'lot_size', 'lot_details']);
/** The value parts a dry report lists apart, so a cell with no empty mark is not read as proof that real data fills it (plan 3.2). */
const WAITING_ROLES = Object.freeze(['size.value', 'cost.value', 'bigger.answer', 'nbr.answer']);
/**
 * drawnSha, inlined from scripts/analysis/report-compare.mjs (plan 3.3: importing it would break the mcfront-proof gate copy, whose COPY list does not
 * hold report-compare.mjs); a parity test in src/tests/report-schema.logic.test.ts holds both equal.
 */
export const DEFAULT_SHA_EXCLUDES = Object.freeze(['ready', 'accepted', 'standard']);
export const drawnSha = (pageTableText, shaExcludes = DEFAULT_SHA_EXCLUDES) => {
  const j = JSON.parse(pageTableText);
  for (const k of shaExcludes) delete j[k];
  return crypto.createHash('sha256').update(JSON.stringify(j)).digest('hex');
};

const EVIDENCE_RE = /^compare-(o\d+)-subset-.+?(?:-r(\d+))?\.json$/;
/**
 * The ADOPT.COMPARE subset tables under docs/reports/lanes/<date>/<lane>/ (the standard.evidence glob): { file, option, suffix, header } each, rows
 * dropped. An absent folder is [] (the mcfront-proof gate copy has none). An unparsable table is the named ReportSchemaError.
 */
export function readEvidence(root) {
  const base = path.join(root, 'docs/reports/lanes');
  if (!fs.existsSync(base)) return [];
  const out = [];
  for (const date of fs.readdirSync(base).sort(cmp)) {
    const d = path.join(base, date);
    if (!fs.statSync(d).isDirectory()) continue;
    for (const lane of fs.readdirSync(d).sort(cmp)) {
      const l = path.join(d, lane);
      if (!fs.statSync(l).isDirectory()) continue;
      for (const name of fs.readdirSync(l).sort(cmp)) {
        const m = EVIDENCE_RE.exec(name);
        if (!m) continue;
        const rel = path.posix.join('docs/reports/lanes', date, lane, name);
        let table;
        try { table = JSON.parse(fs.readFileSync(path.join(l, name), 'utf8')); } catch (err) { throw new ReportSchemaError(`${rel}: cannot read or parse the evidence table (${err.message})`); }
        out.push({ file: rel, option: m[1], suffix: m[2] ? Number(m[2]) : 1, header: table?.header ?? {} });
      }
    }
  }
  return out;
}

const roleMatches = (role, prefix) => typeof role === 'string' && (role === prefix || role.startsWith(`${prefix}.`));
/**
 * The standard cells of every option section (plan 3.2), in table order: { id, empty: [element names], waiting: [value roles] }. A role cell is
 * filled when a part with a matching role prefix has no why (a label counts); a page cell when its section exists; the ad cell when an ad section
 * with option equal to the id binds position 1 (positions[0]).
 */
export function standardCells(page, positions) {
  const elements = page?.standard?.elements ?? {};
  const sections = page?.sections ?? [];
  const ids = new Set(sections.map((s) => s.id));
  return sections.filter((s) => s.kind === 'option').map((s) => {
    const empty = [];
    for (const name of STANDARD_ELEMENTS) {
      const e = elements[name];
      if (!e) { empty.push(name); continue; }
      if (Array.isArray(e.roles)) { if (!(s.parts ?? []).some((p) => p.why === undefined && e.roles.some((r) => roleMatches(p.role, r)))) empty.push(name); }
      else if (typeof e.section === 'string') { if (!ids.has(e.section)) empty.push(name); }
      else if (Array.isArray(e.positions)) { if (!sections.some((a) => a.kind === 'ad' && a.option === s.id && a.field === positions?.[0])) empty.push(name); }
      else empty.push(name);
    }
    const waiting = uniqSorted((s.parts ?? []).filter((p) => p.pending !== undefined && WAITING_ROLES.includes(p.role)).map((p) => p.role));
    return { id: s.id, empty, waiting };
  });
}

// ------------------------------------------------------------------ the mock manifest (MF-149, task-561)

export const MANIFEST_PATH = 'scripts/surfaces/_schema/report-mock-manifest.json';
export const KEY_EXTRACT_PATH = 'scripts/surfaces/_schema/field-table-v34.keys.json';
const MANIFEST_TOP = Object.freeze(['$comment', 'version', 'mock', 'field_table', 'table_groups', 'legacy_max', 'rows']);
const MANIFEST_ROW_FIELDS = Object.freeze(['element', 'key', 'kind', 'status', 'source', 'owner']);
const MANIFEST_STATUSES = Object.freeze(['table', 'legacy', 'mock_only']);
const MANIFEST_KINDS = Object.freeze(['content', 'field', 'position']);
/** The cards that own legacy and mock_only rows (GROUNDER-PLAN-3 D7 items 1 and 3): the adoption cards task-564 to task-568. */
const MANIFEST_OWNERS = Object.freeze(['task-564', 'task-565', 'task-566', 'task-567', 'task-568']);

/** The manifest as parsed JSON, or the sentinel { absent: true } or { unparsable: true } (plan 5.2; D9 item 18). Never throws. */
export function readManifest(root) {
  const abs = path.join(root, MANIFEST_PATH);
  if (!fs.existsSync(abs)) return { absent: true };
  try { return JSON.parse(fs.readFileSync(abs, 'utf8')); } catch { return { unparsable: true }; }
}

/** The key extract as { data, sha256 } (the sha of its raw bytes), or the sentinel { absent: true } or { unparsable: true }. Never throws. */
export function readKeyExtract(root) {
  const abs = path.join(root, KEY_EXTRACT_PATH);
  if (!fs.existsSync(abs)) return { absent: true };
  try {
    const raw = fs.readFileSync(abs);
    return { data: JSON.parse(raw.toString('utf8')), sha256: crypto.createHash('sha256').update(raw).digest('hex') };
  } catch { return { unparsable: true }; }
}

/**
 * Every binding of the 12 standard elements (plan 5.2): { element, kind, key, section }. A role element is read over the option sections only,
 * through roleMatches, as standardCells does; a page-section element from its section's parts; the ad element from the ad sections' field
 * (kind position for one of its positions, else field). Content and field of a part are read, and its region (a page-text key the part names,
 * read as a content binding: output review round 1 review#6); the part attribute key is the response key, not a page-text key.
 */
export function elementBindings(page, elements) {
  const out = [];
  const sections = page?.sections ?? [];
  for (const name of STANDARD_ELEMENTS) {
    const e = elements?.[name];
    if (!e) continue;
    const take = (s, p) => {
      if (typeof p.content === 'string') out.push({ element: name, kind: 'content', key: p.content, section: s.id });
      if (typeof p.region === 'string') out.push({ element: name, kind: 'content', key: p.region, section: s.id });
      if (typeof p.field === 'string') out.push({ element: name, kind: 'field', key: p.field, section: s.id });
    };
    if (Array.isArray(e.roles)) { for (const s of sections) if (s.kind === 'option') for (const p of s.parts ?? []) if (e.roles.some((r) => roleMatches(p.role, r))) take(s, p); }
    else if (typeof e.section === 'string') { for (const s of sections) if (s.id === e.section) for (const p of s.parts ?? []) take(s, p); }
    else if (Array.isArray(e.positions)) { for (const s of sections) if (s.kind === 'ad' && typeof s.field === 'string') out.push({ element: name, kind: e.positions.includes(s.field) ? 'position' : 'field', key: s.field, section: s.id }); }
  }
  return out;
}

/** The RS-14 failing lines (plan 5.2; GROUNDER-PLAN-3 D1, D3, D7, D9 items 14 and 18): empty when the manifest holds. Pure. */
export function manifestProblems(manifest, keyExtract, page) {
  const bad = [];
  if (!keyExtract || keyExtract.absent) bad.push(`extract missing (${KEY_EXTRACT_PATH})`);
  else if (keyExtract.unparsable) bad.push(`extract unparsable (${KEY_EXTRACT_PATH})`);
  if (!manifest || manifest.absent) { bad.push(`manifest missing (${MANIFEST_PATH})`); return bad; }
  if (manifest.unparsable) { bad.push(`manifest unparsable (${MANIFEST_PATH})`); return bad; }
  const top = Object.keys(manifest);
  const missing = MANIFEST_TOP.filter((k) => !top.includes(k)); const extra = top.filter((k) => !MANIFEST_TOP.includes(k));
  if (missing.length || extra.length) bad.push(`manifest top keys must be exactly ${MANIFEST_TOP.join(', ')} (${[missing.length ? `missing ${missing.join(', ')}` : '', extra.length ? `extra ${extra.join(', ')}` : ''].filter(Boolean).join('; ')})`);
  if (!Array.isArray(manifest.rows)) { bad.push('manifest rows must be a list'); return bad; }
  if (keyExtract?.data) {
    const recorded = keyExtract.data.table?.sha256;
    if (manifest.field_table?.sha256 !== recorded) bad.push(`manifest field_table.sha256 ${manifest.field_table?.sha256} differs from the extract's recorded table sha256 ${recorded}`);
    if (keyExtract.sha256 !== manifest.field_table?.extract_sha256) bad.push(`extract sha256 ${keyExtract.sha256} differs from the manifest pin field_table.extract_sha256 ${manifest.field_table?.extract_sha256}`);
  }
  // Closure against the key extract (output review round 1 review#1 and review#2; GROUNDER-PLAN-3 D3): a table row (content or field) needs an
  // extract entry of its kind and key under a group that table_groups maps to its element; a legacy row may not name a key the extract prints under
  // its element or lists as mock-only, so adopting a printed or mock-only key goes only by the flip to table.
  const entries = Array.isArray(keyExtract?.data?.entries) ? keyExtract.data.entries : null;
  const mockOnlyKeys = new Set(Array.isArray(keyExtract?.data?.mock_only) ? keyExtract.data.mock_only.map((m) => m?.key) : []);
  const tableGroups = manifest.table_groups && typeof manifest.table_groups === 'object' ? manifest.table_groups : {};
  const mapsTo = (group, element) => Array.isArray(tableGroups[group]?.elements) && tableGroups[group].elements.includes(element);
  const rows = new Map();
  let legacy = 0;
  for (const r of manifest.rows) {
    const id = `${r?.element}/${r?.key}`;
    if (!r || typeof r !== 'object' || JSON.stringify(Object.keys(r).sort(cmp)) !== JSON.stringify([...MANIFEST_ROW_FIELDS].sort(cmp))) bad.push(`manifest row ${id} must have exactly the fields ${MANIFEST_ROW_FIELDS.join(', ')}`);
    if (!r || typeof r !== 'object') continue;
    if (!STANDARD_ELEMENTS.includes(r.element)) bad.push(`manifest row ${id} element ${r.element} is not a standard element`);
    if (!MANIFEST_STATUSES.includes(r.status)) bad.push(`manifest row ${id} status ${r.status} is not one of ${MANIFEST_STATUSES.join(', ')}`);
    if (!MANIFEST_KINDS.includes(r.kind)) bad.push(`manifest row ${id} kind ${r.kind} is not one of ${MANIFEST_KINDS.join(', ')}`);
    if (rows.has(`${r.element}|${r.key}`)) bad.push(`manifest row ${id} is listed twice`);
    rows.set(`${r.element}|${r.key}`, r);
    if (r.status === 'table' && r.owner !== null) bad.push(`table row ${id} has owner ${r.owner}; a table row's owner is null`);
    if ((r.status === 'legacy' || r.status === 'mock_only') && !MANIFEST_OWNERS.includes(r.owner)) bad.push(`${r.status} row ${id} owner ${r.owner} is not one of task-564 to task-568`);
    if (r.status === 'legacy') legacy += 1;
    if (entries && r.status === 'table' && (r.kind === 'content' || r.kind === 'field') && !entries.some((e) => e?.kind === r.kind && e?.key === r.key && mapsTo(e?.group, r.element))) bad.push(`table row ${id} has no extract entry of kind ${r.kind} under a group mapped to ${r.element}`);
    if (entries && r.status === 'legacy' && (mockOnlyKeys.has(r.key) || entries.some((e) => e?.key === r.key && mapsTo(e?.group, r.element)))) bad.push(`legacy row ${id} names a key the extract prints under ${r.element} or lists as mock-only`);
  }
  if (!Number.isInteger(manifest.legacy_max)) bad.push('manifest legacy_max must be an integer');
  else if (legacy > manifest.legacy_max) bad.push(`legacy rows ${legacy} exceed legacy_max ${manifest.legacy_max}`);
  const bindings = elementBindings(page, page?.standard?.elements);
  const kinds = new Map();
  const used = new Set();
  for (const b of bindings) {
    const k = `${b.element}|${b.key}`;
    if (!kinds.has(k)) kinds.set(k, new Set());
    kinds.get(k).add(b.kind);
    const r = rows.get(k);
    if (!r || r.kind !== b.kind) { bad.push(`${b.section}: ${b.element} ${b.kind} binding ${b.key} has no manifest row (${MANIFEST_PATH})`); continue; }
    used.add(k);
    if (r.status === 'mock_only') bad.push(`${b.section}: ${b.element} binding ${b.key} names a mock_only row`);
  }
  for (const [k, set] of kinds) if (set.has('content') && set.has('field')) { const [el, key] = [k.slice(0, k.indexOf('|')), k.slice(k.indexOf('|') + 1)]; bad.push(`${el}: ${key} is bound as both content and field`); }
  for (const [k, r] of rows) if (r.status === 'legacy' && !used.has(k)) bad.push(`legacy row ${r.element}/${r.key} is bound by no page part`);
  return bad;
}

// ------------------------------------------------------------------ the category gate (MF-145, task-557)

/**
 * The RS-16 failing lines (PLAN-557-v2 section 2.7; RR-1247, RR-1312, RR-1326): empty when the categories list and every option section's category and
 * roof_forms hold. Pure: reads only the page table and presentation.page. A roof option's roof_forms must equal its roof_<fit>_<id> flags other than
 * roof_none_<id> when it has any (o3 and o4 read 2); an option with no roof flag keeps its declared count (o8's 2 is pinned by its test, task-284 checks it).
 */
const ROOF_FLAG_RE = /^roof_([a-z]+)_(o\d+)$/;
export function categoryProblems(page, pageTexts) {
  const bad = [];
  const texts = pageTexts ?? {};
  const flags = Array.isArray(page?.flags) ? page.flags : [];
  const sections = Array.isArray(page?.sections) ? page.sections : [];
  const cats = page?.categories;
  const ids = [];
  if (!Array.isArray(cats)) bad.push('categories must be a list of { id, text, unlock_flag? } entries');
  else cats.forEach((c, i) => {
    if (typeof c?.id !== 'string' || c.id === '') { bad.push(`categories entry ${i}: id must be a non-empty string`); return; }
    if (ids.includes(c.id)) bad.push(`categories holds ${c.id} twice`);
    ids.push(c.id);
    if (typeof c.text !== 'string' || typeof texts[c.text] !== 'string' || texts[c.text] === '') bad.push(`categories ${c.id}: text ${String(c.text)} has no page text`);
    if (c.unlock_flag !== undefined && !flags.includes(c.unlock_flag)) bad.push(`categories ${c.id}: unlock_flag ${String(c.unlock_flag)} is not a flag of the page table`);
    if (!sections.some((s) => s?.kind === 'option' && s.category === c.id)) bad.push(`categories ${c.id}: no option section has it`);
  });
  for (const s of sections) {
    if (s?.kind !== 'option') {
      if (s && (Object.hasOwn(s, 'category') || Object.hasOwn(s, 'roof_forms'))) bad.push(`${String(s.id)}: a ${String(s.kind)} section carries category or roof_forms`);
      continue;
    }
    if (typeof s.category !== 'string' || !ids.includes(s.category)) bad.push(`${String(s.id)}: category must be exactly one id of the categories list (got ${JSON.stringify(s.category)})`);
    if (!Number.isInteger(s.roof_forms) || s.roof_forms < 1) { bad.push(`${String(s.id)}: roof_forms must be a whole number of 1 or more (got ${JSON.stringify(s.roof_forms)})`); continue; }
    const forms = flags.filter((f) => { const m = ROOF_FLAG_RE.exec(String(f)); return m !== null && m[2] === s.id && m[1] !== 'none'; }).length;
    if (forms > 0 && forms !== s.roof_forms) bad.push(`${String(s.id)}: roof_forms ${s.roof_forms} differs from its ${forms} roof form flags`);
  }
  return bad;
}

// ------------------------------------------------------------------ the rail gate (MF-165, task-578)

/**
 * The RS-17 failing lines (task-578 P1; RR-1350, RR-1382; the mock's chipOpen, railModel and REN_GROUPS, M:6260 and M:6763-6783): empty when the rail
 * list holds. Pure: reads only the page table. A target names an existing option section of its row's category (a press, of its own category), with a
 * roof form only when the section has two, then one of the scene_facts forms (a press may name none: it opens the stored form, card #9 as amended); a lane_option is checked the same way. The converse: every option
 * section in ready is the target of exactly one rail state or one-of chip, once per roof form when it has two.
 */
export function railProblems(page) {
  const bad = [];
  const rail = page?.rail;
  const sections = Array.isArray(page?.sections) ? page.sections : [];
  const cats = Array.isArray(page?.categories) ? page.categories.map((c) => c?.id) : [];
  const forms = [...new Set(Object.values(page?.scene_facts?.forms ?? {}))];
  const ready = Array.isArray(page?.ready) ? page.ready : [];
  if (!rail || typeof rail !== 'object' || !Array.isArray(rail.open) || !Array.isArray(rail.rows)) return ['rail must be an object with an open list and a rows list'];
  const option = (id) => sections.find((s) => s?.kind === 'option' && s.id === id);
  const target = (where, cat, t, stored = false) => {
    if (!t || typeof t !== 'object') { bad.push(`${where}: the target must be an object`); return; }
    for (const id of [t.option, ...(t.lane_option === undefined ? [] : [t.lane_option])]) {
      const s = option(id);
      if (!s) { bad.push(`${where}: ${String(id)} is not an option section`); continue; }
      if (s.category !== cat) bad.push(`${where}: ${id} is not an option section of ${cat}`);
      if (s.roof_forms === 2 && !(stored && t.roof === undefined) && !forms.includes(t.roof)) bad.push(`${where}: ${id} has two roof forms, so the target names one of ${forms.join(', ')}`);
      if (s.roof_forms !== 2 && t.roof !== undefined) bad.push(`${where}: ${id} has one roof form, so the target names none`);
    }
    if (t.lock !== undefined && (typeof t.lock !== 'string' || t.lock === '')) bad.push(`${where}: lock must be a content key`);
  };
  const atKey = (t) => (t?.roof === undefined ? String(t?.option) : `${String(t.option)}/${String(t.roof)}`);
  for (const o of rail.open) {
    if (!cats.includes(o?.category)) { bad.push(`rail open ${String(o?.category)}: not a category of the categories list`); continue; }
    target(`rail open ${o.category}`, o.category, o.to, true);
    if (o.question !== undefined && !sections.some((s) => s?.id === o.question)) bad.push(`rail open ${o.category}: question ${String(o.question)} is not a section`);
  }
  for (const c of cats) { const n = rail.open.filter((o) => o?.category === c).length; if (n !== 1) bad.push(`rail open: exactly one press per category (${c} has ${n})`); }
  const hits = new Map();
  const hit = (t) => hits.set(atKey(t), (hits.get(atKey(t)) ?? 0) + 1);
  for (const r of rail.rows) {
    if (!cats.includes(r?.category)) { bad.push(`rail row ${String(r?.category)}: not a category of the categories list`); continue; }
    if (r.kind === 'toggle' && Array.isArray(r.chips) && Array.isArray(r.states)) {
      const keys = r.chips.map((c) => c?.key);
      for (const c of r.chips) if (typeof c?.key !== 'string' || typeof c.text !== 'string') bad.push(`rail row ${r.category}: a chip needs a key and a content key`);
      for (const s of r.states) {
        const where = `rail ${r.category} state ${atKey(s?.at)}`;
        target(where, r.category, s?.at);
        hit(s?.at);
        for (const k of Array.isArray(s?.on) ? s.on : [null]) if (!keys.includes(k)) bad.push(`${where}: on names ${String(k)}, not a chip of the row`);
        const to = s?.to && typeof s.to === 'object' ? s.to : {};
        if (JSON.stringify(Object.keys(to).sort()) !== JSON.stringify([...keys].sort())) { bad.push(`${where}: to must name exactly the chips ${keys.join(', ')}`); continue; }
        for (const k of keys) target(`${where} ${k}`, r.category, to[k]);
      }
    } else if (r.kind === 'one' && Array.isArray(r.groups)) {
      for (const g of r.groups) for (const c of Array.isArray(g?.chips) ? g.chips : []) {
        target(`rail ${r.category} chip ${String(c?.option)}`, r.category, c);
        hit(c);
        if (typeof c?.text !== 'string') bad.push(`rail ${r.category} chip ${String(c?.option)}: a chip needs a content key`);
      }
    } else bad.push(`rail row ${r.category}: kind toggle with chips and states, or kind one with groups`);
  }
  for (const s of sections) {
    if (s?.kind !== 'option' || !ready.includes(s.id)) continue;
    for (const key of s.roof_forms === 2 ? forms.map((f) => `${s.id}/${f}`) : [s.id]) {
      const n = hits.get(key) ?? 0;
      if (n !== 1) bad.push(`${key}: the target of ${n} rail states or chips, not exactly one`);
    }
  }
  return bad;
}

/** The RS-15 state of one option (plan 3.3): missing, stub, stale, red, conflict or green, from the newest table (startedAt, then the higher -rN). */
export function evidenceState(option, evidence, page) {
  const mine = (evidence ?? []).filter((e) => e.option === option);
  if (mine.length === 0) return { state: 'missing', file: null };
  const newest = Math.max(...mine.map((e) => Number(e.header.startedAt ?? -Infinity)));
  const top = mine.filter((e) => Number(e.header.startedAt ?? -Infinity) === newest).sort((a, b) => b.suffix - a.suffix);
  if (new Set(top.map((e) => String(e.header.verdict))).size > 1) return { state: 'conflict', file: top.map((e) => e.file).join(', ') };
  const e = top[0];
  if (e.header.stub === true || e.header.verdict === undefined) return { state: 'stub', file: e.file };
  const sha = drawnSha(JSON.stringify(page));
  if (e.header.drawnSha !== sha || JSON.stringify(e.header.shaExcludes ?? null) !== JSON.stringify([...DEFAULT_SHA_EXCLUDES])) return { state: 'stale', file: e.file };
  if (e.header.verdict !== 'green: open 0') return { state: 'red', file: e.file };
  return { state: 'green', file: e.file };
}

/** The dry report (plan 3.3): one line per option section, all of them, in table order. Pure. */
export function dryReport(inputs) {
  const page = inputs.page;
  const positions = inputs.adContract?.caller_resolved_slots ?? [];
  const ready = new Set(page.ready ?? []); const accepted = new Set(page.accepted ?? []);
  const yn = (b) => (b ? 'yes' : 'no');
  return standardCells(page, positions).map((c) => `${c.id} · ready ${yn(ready.has(c.id))} · accepted ${yn(accepted.has(c.id))} · RS-13 empty: ${c.empty.length ? c.empty.join(', ') : 'none'} · waiting values: ${c.waiting.length ? c.waiting.join(', ') : 'none'} · RS-15 ${evidenceState(c.id, inputs.evidence, page).state}`);
}

/** Spec 78 P5.12 → Map<code, {code, template, slots, importance, mandatory, source}>. */
export function disclosureTemplates(specText) {
  const start = specText.indexOf('### P5.12 Disclosures');
  const end = specText.indexOf('### P5.13', start);
  const out = new Map();
  if (start < 0 || end < 0) return out;
  for (const line of specText.slice(start, end).split('\n')) {
    const m = /^\| `([a-z0-9_]+)` \| "([^"]*)"([^|]*)\| (.*) \|$/.exec(line);
    if (!m) continue;
    const [, code, template, trailer, source] = m;
    const slots = uniqSorted([...template.matchAll(/\{([^}]+)\}/g)].map((x) => x[1]));
    const imp = /(\w+) importance/.exec(trailer);
    out.set(code, { code, template, slots, importance: imp ? imp[1] : 'normal', mandatory: /\bmandatory\b/.test(trailer), source: source.trim() });
  }
  return out;
}

const parseSource = (s) => {
  const m = /^([a-z_]+):(.+)$/.exec(s || '');
  return m ? { kind: m[1], ref: m[2] } : null;
};
const allFields = (decl) => decl.sections.flatMap((s) => s.fields.map((f) => ({ ...f, section: s.id })));
const leafOf = (p) => p.split('.').pop().replace(/\[\]$/, '');
const getPath = (obj, dotted) => dotted.split('.').reduce((o, k) => (o && typeof o === 'object' && k in o ? o[k] : undefined), obj);

// ------------------------------------------------------------------ gates

/** task-520 (MF-125, FE-68): every way the bylaw_results contract disagrees with the views it reads (empty = it holds). Pure. */
export function bylawContractProblems(contract, views, page) {
  const out = [];
  const roofs = uniqSorted(((page?.sections) ?? []).filter((s) => s.kind === 'option' && typeof s.scenario === 'string' && s.scenario.includes('/')).map((s) => s.scenario.split('/')[1]));
  for (const [kind, view] of Object.entries(contract.views ?? {})) {
    const def = views[view];
    if (!def) { out.push(`bylaw_results: the ${kind} view ${view} is created by no migration`); continue; }
    for (const c of contract.columns?.[kind] ?? []) if (!def.columns.includes(c)) out.push(`bylaw_results: column ${c} is not a column of ${view} (${def.migration})`);
  }
  for (const [member, t] of Object.entries(contract.targets ?? {})) {
    const view = contract.views?.[t?.view];
    const def = view ? views[view] : undefined;
    if (!def) { out.push(`bylaw_results: target ${member} names the view ${t?.view}, which the contract does not hold`); continue; }
    if (!def.pairs.includes(member)) out.push(`bylaw_results: target ${member} is not a (structure, target) pair of ${view} (${def.migration})`);
    if (t.view === 'option') for (const r of roofs) if (!def.options.includes(`${member}.${r}`)) out.push(`bylaw_results: target ${member} has no ${r} row in ${view}`);
  }
  return out;
}

export function evaluate(inputs) {
  const { decl, presentation, rulings, spec78, consumer } = inputs;
  const fields = allFields(decl);
  const bs = inputs.bindingSources.sources;
  const catRows = new Map(inputs.catalogue.rows.map((r) => [r.id, r]));
  const templates = disclosureTemplates(spec78);
  const rulingById = new Map(rulings.rulings.map((r) => [r.ref, r]));
  const gates = [];
  const gate = (id, question, failing, warnings = []) => gates.push({ id, question, state: failing.length ? 'FAIL' : warnings.length ? 'WARN' : 'PASS', failing: uniqSorted(failing), warnings: uniqSorted(warnings) });
  const refs = (f) => [['source', f.source], ['target', f.target], ['origin', f.origin], ['via', f.via]].filter(([, s]) => s).map(([role, s]) => ({ role, s, p: parseSource(s) }));
  const whitelisted = (q) => consumer.whitelist.some((w) => q === w || q.startsWith(`${w}.`));

  // RS-0 shape
  const bad0 = [];
  try {
    const Ajv2020 = require('ajv/dist/2020.js').default || require('ajv/dist/2020.js');
    const ajv = new Ajv2020({ allErrors: true, strict: false });
    const ok = ajv.validate(inputs.declSchema, decl);
    if (!ok) for (const e of ajv.errors) bad0.push(`schema ${e.instancePath || '/'} ${e.message}`);
  } catch (err) { bad0.push(`schema validator: ${err.message}`); }
  const seenPath = new Map();
  for (const f of fields) {
    if (seenPath.has(f.path)) bad0.push(`duplicate path ${f.path} (${seenPath.get(f.path)}, ${f.section})`);
    seenPath.set(f.path, f.section);
    if (f.name !== leafOf(f.path)) bad0.push(`${f.path}: name "${f.name}" is not the path leaf`);
    if (f.target && !(parseSource(f.source) || {}).reason) bad0.push(`${f.path}: a target is only allowed on a pending row`);
  }
  const seenCode = new Set();
  for (const c of decl.cards) { if (seenCode.has(c.code)) bad0.push(`duplicate card ${c.code}`); seenCode.add(c.code); }
  gate('RS-0', 'the declaration has the declared shape (schema, unique paths, name = path leaf, target only on pending rows)', bad0);

  // RS-1 the closed binding set (Spec 126 11a.1, Spec 128 Rule 20, Spec 135 FE-18): kind in binding-sources.json, member resolves
  const bad1 = [];
  const UNIT = { m2: 'm²', m: 'm' };
  const textRows = new Set(inputs.text_rows ?? []);
  const pcols = new Set(inputs.parcels_columns);
  const member = (where, role, kind, ref) => {
    const src = bs[kind];
    if (!src) { bad1.push(`${where}: ${role} ${kind}:${ref} — ${kind} is not in the closed set (${Object.keys(bs).join(' | ')})`); return null; }
    if (src.file === null) { bad1.push(`${where}: ${role} ${kind}:${ref} — the ${kind} contract has not landed, so no member resolves`); return null; }
    // MF-37 (FE-32): the `contract` kind binds SURFACE goldens to a CONTRACT projection; a REPORT field may not use it until a ruling widens it.
    if (src.resolver === 'contract_projection') { bad1.push(`${where}: ${role} ${kind}:${ref} — the contract binding kind is not ruled for REPORT fields (FE-32 binds SURFACE goldens)`); return null; }
    if (src.resolver === 'contract_id' && kind === 'ad_slot' && !(inputs.adContract?.slots ?? []).includes(ref)) bad1.push(`${where}: ${role} ${kind}:${ref} is not a slot id in the ad contract`);
    if (src.resolver === 'contract_id' && kind === 'user_input' && !(inputs.inputContract?.members ?? []).includes(ref)) bad1.push(`${where}: ${role} ${kind}:${ref} is not a member of the input contract`);
    if (src.resolver === 'contract_id' && kind === 'coa_neighbours' && !(inputs.neighboursContract?.members ?? []).includes(ref)) bad1.push(`${where}: ${role} ${kind}:${ref} is not a member of the coa_neighbours contract`);
    // task-520 (MF-125, FE-68): a bylaw_results member is a target of the contract ("<structure>.<target>") or its list member.
    if (src.resolver === 'contract_id' && kind === 'bylaw_results' && !(ref in (inputs.bylawResultsContract?.targets ?? {})) && ref !== inputs.bylawResultsContract?.list_member) bad1.push(`${where}: ${role} ${kind}:${ref} is not a target of the bylaw_results contract`);
    if (src.resolver === 'registry_key' && getPath(presentation, ref) === undefined) bad1.push(`${where}: ${role} ${kind}:${ref} is not in the content registry`);
    if (src.resolver === 'migration_column' && !src.table && !pcols.has(ref)) bad1.push(`${where}: ${role} ${kind}:${ref} is not a parcels migration column`);
    // task-484 (MF-106, FE-64): a migration_column source with its own `table` resolves against that table's migration columns.
    if (src.resolver === 'migration_column' && src.table && !(inputs.table_columns?.[src.table] ?? []).includes(ref)) bad1.push(`${where}: ${role} ${kind}:${ref} is not a ${src.table} migration column`);
    if (src.resolver === 'catalogue_row') { const row = catRows.get(ref); if (!row) bad1.push(`${where}: ${role} ${kind}:${ref} is not a catalogue row`); return row || null; }
    return null;
  };
  for (const f of fields) {
    if (!f.source) { bad1.push(`${f.path}: no source (a field with no source in the closed set is refused)`); continue; }
    const p = parseSource(f.source);
    if (!p) { bad1.push(`${f.path}: source "${f.source}" is not <kind>:<member>`); continue; }
    const row = member(f.path, 'source', p.kind, p.ref);
    if (f.via) { const v = parseSource(f.via); if (!v || v.kind !== 'content') bad1.push(`${f.path}: via ${f.via} is not a content member`); else member(f.path, 'via', v.kind, v.ref); }
    if (row) {
      if (f.name !== p.ref) bad1.push(`${f.path}: payload key "${f.name}" is not the catalogue row id "${p.ref}"`);
      if (row.unit && f.type !== 'number' && !textRows.has(p.ref)) bad1.push(`${f.path}: type ${f.type} ≠ number (row ${p.ref} has unit ${row.unit})`);
      if ((UNIT[row.unit] || null) !== (f.unit || null)) bad1.push(`${f.path}: unit ${f.unit || '∅'} ≠ row ${p.ref} unit ${row.unit || '∅'}`);
    }
  }
  for (const c of decl.cards) {
    const p = parseSource(c.source);
    if (!p) { bad1.push(`card ${c.code}: no source`); continue; }
    if (p.kind !== 'catalogue') bad1.push(`card ${c.code}: source ${c.source} must be a catalogue row`);
    member(`card ${c.code}`, 'source', p.kind, p.ref);
  }
  // task-520 (MF-125, FE-68): the bylaw_results contract against its views, both ways: each target is a pair of the view the contract names for it (an
  // option-view target is a pair with every roof form a page option section names), and each column the contract reads is a column of its view.
  if (bs.bylaw_results && inputs.bylawResultsContract) bad1.push(...bylawContractProblems(inputs.bylawResultsContract, inputs.view_defs ?? {}, inputs.page));
  gate('RS-1', 'every source is <kind>:<member> with kind in the closed binding set (binding-sources.json) and a member that resolves (catalogue row id with its unit, content key, parcels column)', bad1);

  // RS-2 parcels paths on the consumer whitelist
  const bad2 = [];
  for (const f of fields) {
    const p = parseSource(f.source);
    if (!p || p.kind !== 'parcels') continue;
    if (!whitelisted(f.path.replace(/\[\]/g, ''))) bad2.push(`${f.path}: not in the S-001 field_whitelist`);
    const a = /^parcel\.areas\.([a-z0-9_]+)$/.exec(f.path);
    if (a && !consumer.headline_cols.includes(a[1])) bad2.push(`${f.path}: ${a[1]} is not in CONSUMER_HEADLINE_COLS`);
    if (a && p.ref !== a[1]) bad2.push(`${f.path}: source parcels:${p.ref} is not the column ${a[1]} the consumer reads`);
  }
  gate('RS-2', 'every parcels-bound path is in the S-001 whitelist (and CONSUMER_HEADLINE_COLS for parcel.areas.*)', bad2);

  // RS-3 parcels columns
  const bad3 = [];
  for (const f of fields) for (const r of refs(f)) {
    if (!r.p || r.p.kind !== 'parcels') continue;
    if (!pcols.has(r.p.ref)) bad3.push(`${f.path}: parcels.${r.p.ref} is not a migration column`);
  }
  gate('RS-3', 'every parcels: column exists in the migrations (Spec 126 11a.1 dated note 2026-11-06, FE-27)', bad3);

  // RS-4 presentation both ways
  const bad4 = [];
  const used = new Set(['display_label']); // cards resolve their titles through display_label
  for (const f of fields) for (const r of refs(f)) {
    if (!r.p || r.p.kind !== 'content') continue;
    used.add(r.p.ref.split('.')[0]);
    if (getPath(presentation, r.p.ref) === undefined) bad4.push(`${f.path}: content:${r.p.ref} is not in the registry`);
  }
  for (const k of Object.keys(presentation)) if (!META_KEYS.has(k) && !used.has(k)) bad4.push(`registry key ${k}: referenced by no field`);
  const byCode = (presentation.display_label && presentation.display_label.by_code) || {};
  for (const c of decl.cards) if (!(c.code in byCode)) bad4.push(`card ${c.code}: no display_label.by_code entry`);
  for (const k of Object.keys(byCode)) if (!decl.cards.some((c) => c.code === k)) bad4.push(`display_label.by_code.${k}: no such card`);
  for (const [k, v] of Object.entries(presentation.formats || {})) for (const fn of [v.formatter, v.alt_formatter]) if (fn && !inputs.formatter_exports.includes(fn)) bad4.push(`formats.${k}: ${fn} is not exported by parcelCostFormat.ts`);
  gate('RS-4', 'every content: key resolves in the registry, and every registry key is referenced', bad4);

  // RS-5 no pending source (D-3 b: a field with no source in the closed set is refused, never pended)
  const bad5 = [];
  for (const f of fields) if (/^pending:/.test(f.source || '')) bad5.push(`${f.path}: pending source ${f.source} — a field with no source in the closed set is left out until its row lands`);
  for (const c of decl.cards) if (/^pending:/.test(c.source || '')) bad5.push(`card ${c.code}: pending source ${c.source}`);
  for (const d of decl.proposed_disclosures) {
    const r = rulingById.get(d.ruling);
    if (!r) bad5.push(`proposed disclosure ${d.code}: ${d.ruling} is not in the rulings register`);
    else if (r.status !== 'open') bad5.push(`proposed disclosure ${d.code}: ${d.ruling} is ${r.status}`);
  }
  gate('RS-5', 'no field or card carries a pending source: every field binds to the closed set or is left out', bad5);

  // RS-6 disclosure codes
  const bad6 = [];
  const warn6 = [];
  const proposed = new Map(decl.proposed_disclosures.map((d) => [d.code, d]));
  for (const d of decl.proposed_disclosures) if (templates.has(d.code)) bad6.push(`proposed disclosure ${d.code} is already a P5.12 code — drop the proposal`);
  const checkCode = (where, code) => {
    if (templates.has(code)) return;
    if (proposed.has(code)) warn6.push(`${where}: ${code} proposed (${proposed.get(code).ruling})`);
    else bad6.push(`${where}: ${code} is not a Spec 78 P5.12 code`);
  };
  for (const c of decl.cards) for (const code of c.disclosures || []) checkCode(`card ${c.code}`, code);
  for (const f of fields) for (const code of f.disclosures || []) checkCode(f.path, code);
  for (const s of decl.samples) {
    for (const code of s.values['scenarios.lot_disclosures'] || []) checkCode(`sample ${s.id} lot`, code);
    for (const c of [...s.cards, ...s.renovations]) {
      for (const code of c.disclosures) checkCode(`sample ${s.id} ${c.code}`, code);
      for (const [code, params] of Object.entries(c.params || {})) {
        if (!c.disclosures.includes(code)) bad6.push(`sample ${s.id} ${c.code}: params for ${code}, which the card does not carry`);
        const t = templates.get(code);
        if (t) for (const k of Object.keys(params)) if (!t.slots.includes(k)) bad6.push(`sample ${s.id} ${c.code}: ${code} has no slot {${k}}`);
      }
    }
  }
  gate('RS-6', 'every disclosure code used is in the Spec 78 P5.12 closed set', bad6, warn6);

  // RS-7 display rules in the samples
  const bad7 = [];
  const st = presentation.states || {};
  if (st.null_value !== '—') bad7.push('states.null_value must be "—" (null never renders as 0 / "no")');
  const hidden = st.hidden || HIDDEN_STATES_FALLBACK;
  const declared = new Set(fields.map((f) => f.path));
  const cardByCode = new Map(decl.cards.map((c) => [c.code, c]));
  const rules = presentation.lot_form_rules || {};
  for (const s of decl.samples) {
    const v = s.values;
    for (const k of Object.keys(v)) if (!declared.has(k)) bad7.push(`sample ${s.id}: value key ${k} is not a declared path`);
    for (const [arr, kind, base] of [[s.cards, 'new_build', 'scenarios.cards[]'], [s.renovations, 'renovation', 'scenarios.renovations[]']]) {
      for (const c of arr) {
        const card = cardByCode.get(c.code);
        if (!card) { bad7.push(`sample ${s.id}: card ${c.code} is not declared`); continue; }
        if (card.kind !== kind) bad7.push(`sample ${s.id}: card ${c.code} is ${card.kind}, listed under ${kind}`);
        for (const k of Object.keys(c.values)) if (!declared.has(`${base}.${k}`)) bad7.push(`sample ${s.id} ${c.code}: value key ${k} is not a declared path under ${base}`);
        const status = c.values.scenario_status || '';
        if (hidden.some((h) => status === h || status.startsWith(`${h}:`))) bad7.push(`sample ${s.id} ${c.code}: ${status} is a hidden state but the card is rendered (§6.6 rule 1)`);
      }
    }
    if (declared.has('scenarios.headline.scenario') && v['scenarios.headline.scenario'] == null && !v['scenarios.headline.closed_reason']) bad7.push(`sample ${s.id}: neither a headline nor a closed reason (§6.6 rule 5)`);
    const permitted = s.cards.filter((c) => c.values.scenario_status === 'permitted').length;
    if ((v['scenarios.counts.permitted'] ?? 0) < permitted) bad7.push(`sample ${s.id}: counts.permitted < rendered permitted cards`);
    const eff = v['scenarios.lot_form.lot_form_effective'];
    const rule = eff && rules[eff];
    if (eff && !rule) bad7.push(`sample ${s.id}: no lot_form_rules entry for ${eff}`);
    if (rule) {
      const kinds = new Set(rule.show_card_kinds || []);
      if (!kinds.has('new_build') && s.cards.length) bad7.push(`sample ${s.id}: ${eff} lot shows new-build cards (${s.cards.map((c) => c.code).join(', ')}) — lot_form_rules.${eff} (Q-1)`);
      if (rule.headline === null && v['scenarios.headline.scenario'] != null) bad7.push(`sample ${s.id}: ${eff} lot has a headline — lot_form_rules.${eff} (Q-1)`);
      if (rule.suite_add_on === false && s.cards.some((c) => (c.values['suite.suite_type'] || 'none') !== 'none')) bad7.push(`sample ${s.id}: ${eff} lot shows a suite add-on (Q-3)`);
      if (rule.existing_estimates === 'hidden') {
        for (const [k, val] of Object.entries(v)) if (k.startsWith('scenarios.existing.') && !k.includes('.owner_input.') && val != null) bad7.push(`sample ${s.id}: ${eff} lot shows estimate ${k} (Q-2)`);
        for (const c of s.renovations) for (const [k, val] of Object.entries(c.values)) {
          const f = fields.find((x) => x.path === `scenarios.renovations[].${k}`);
          if (f && f.type === 'number' && val != null) bad7.push(`sample ${s.id} ${c.code}: ${eff} lot shows renovation number ${k} before owner input (Q-2)`);
        }
      }
    }
    for (const c of [...s.cards, ...s.renovations]) for (const code of c.disclosures) {
      const t = templates.get(code);
      if (!t) continue;
      const missing = t.slots.filter((k) => !((c.params || {})[code] || {})[k]);
      if (missing.length) bad7.push(`sample ${s.id} ${c.code}: ${code} leaves slot(s) ${missing.map((k) => `{${k}}`).join(' ')} unfilled`);
    }
    for (const code of v['scenarios.lot_disclosures'] || []) {
      const t = templates.get(code);
      if (t && t.slots.length) bad7.push(`sample ${s.id}: lot disclosure ${code} has slots, and lot disclosures carry no params`);
    }
  }
  gate('RS-7', 'the samples obey §6.6 (no hidden-state card, headline or closed reason, null = "—") and the decided lot-form rules (Q-1/Q-2/Q-3); every disclosure slot is filled', bad7);

  // RS-8 sponsored slots
  const bad8 = [];
  const ap = presentation.ad_placements || {};
  if (!presentation.sponsored_label) bad8.push('sponsored_label is empty (Spec 128 R-17)');
  if (ap.container !== 'offers' || ap.top_level !== true) bad8.push('ad_placements must render into the top-level offers[] list (Spec 100 §2.1: never inside parcel.*)');
  const keys = new Set();
  for (const p of ap.placements || []) {
    if (keys.has(p.key)) bad8.push(`placement ${p.key}: duplicate`);
    keys.add(p.key);
    const d = p.disclosure;
    if (!d) { bad8.push(`placement ${p.key}: no disclosure (R-17 FAIL)`); continue; }
    if (!d.label || d.label !== presentation.sponsored_label) bad8.push(`placement ${p.key}: disclosure label must be "${presentation.sponsored_label}"`);
    if (!d.check_id) bad8.push(`placement ${p.key}: disclosure has no check_id`);
    if (d.severity !== 'FAIL') bad8.push(`placement ${p.key}: disclosure severity must be FAIL (R-17)`);
    if (d.blocking !== true) bad8.push(`placement ${p.key}: disclosure must be blocking (R-34 (ii))`);
    if (!(Number.isInteger(p.max_slots) && p.max_slots >= 1)) bad8.push(`placement ${p.key}: max_slots`);
  }
  for (const f of fields) if (/offer/i.test(f.path) && !f.path.startsWith('offers[]')) bad8.push(`${f.path}: offer data outside the top-level offers[]`);
  for (const s of decl.samples) for (const o of s.offers) {
    if (!keys.has(o.placement_key)) bad8.push(`sample ${s.id}: offer ${o.offer_id} placement ${o.placement_key} is not declared`);
    if (o.disclosure_label !== presentation.sponsored_label) bad8.push(`sample ${s.id}: offer ${o.offer_id} has no "${presentation.sponsored_label}" label`);
  }
  gate('RS-8', 'every sponsored placement declares a FAIL, blocking "Sponsored" disclosure; offers stay top-level', bad8);

  // RS-9 catalogue totality: every catalogue row is declared in the report or listed not_in_report with a reason
  const bad9 = [];
  const refd = new Set();
  for (const f of fields) for (const r of refs(f)) if (r.p && r.p.kind === 'catalogue') refd.add(r.p.ref);
  const nir = new Map();
  for (const n of decl.not_in_report) {
    if (nir.has(n.field)) bad9.push(`not_in_report ${n.field}: duplicate`);
    nir.set(n.field, n.reason);
    if (!catRows.has(n.field)) bad9.push(`not_in_report ${n.field}: not a catalogue row`);
    if (refd.has(n.field)) bad9.push(`not_in_report ${n.field}: also declared in the report`);
    if (!n.reason || /UNREVIEWED/.test(n.reason)) bad9.push(`not_in_report ${n.field}: no reason`);
  }
  for (const id of catRows.keys()) if (!refd.has(id) && !nir.has(id)) bad9.push(`catalogue row ${id}: neither declared nor listed not_in_report`);
  gate('RS-9', 'every catalogue row is declared in the report or listed not_in_report with a reason', bad9);

  // RS-11 decided rulings pin their checkable consequence in the registry (Q-1/Q-2/Q-3 lot-form rules)
  const bad11 = [];
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  for (const r of rulings.rulings) {
    if (!r.pins) continue;
    if (r.status !== 'decided') { bad11.push(`${r.ref}: pins on a ruling that is ${r.status}`); continue; }
    for (const [p, want] of Object.entries(r.pins)) {
      const got = getPath(presentation, p);
      if (!same(got, want)) bad11.push(`${r.ref}: presentation ${p} = ${JSON.stringify(got)}, the ruling pins ${JSON.stringify(want)}`);
    }
  }
  for (const ref of ['Q-1', 'Q-2', 'Q-3']) { const r = rulingById.get(ref); if (r && r.status === 'decided' && !r.pins) bad11.push(`${ref}: decided but pins nothing`); }
  gate('RS-11', 'every decided ruling that pins registry values (Q-1/Q-2/Q-3 semi_half rules) still holds them', bad11);

  // RS-13 the standard element set (MF-148, task-560 plan 3.2; RR-1260, RR-1262): the shape of standard, ready and accepted, then every empty cell of
  // an accepted option FAILs and every empty cell of a ready, not accepted option warns. Deterministic from the page table and the ad contract.
  const page = inputs.page ?? {};
  const bad13 = []; const warn13 = [];
  const optionIds = (page.sections ?? []).filter((s) => s.kind === 'option').map((s) => s.id);
  const listShape = (name) => {
    const list = page[name];
    if (!Array.isArray(list)) { bad13.push(`${name} must be a list of option section ids`); return []; }
    const seen = new Set();
    for (const id of list) { if (seen.has(id)) bad13.push(`${name} holds ${id} twice`); seen.add(id); }
    return list;
  };
  const readyList = listShape('ready'); const acceptedList = listShape('accepted');
  for (const id of readyList) if (!optionIds.includes(id)) bad13.push(`ready ${id} is not an option section`);
  for (const id of acceptedList) if (!readyList.includes(id)) bad13.push(`accepted ${id} is not in ready`);
  const elements = page.standard?.elements;
  const names = elements && typeof elements === 'object' ? Object.keys(elements) : [];
  const missing = STANDARD_ELEMENTS.filter((n) => !names.includes(n)); const extra = names.filter((n) => !STANDARD_ELEMENTS.includes(n));
  if (missing.length || extra.length) bad13.push(`standard.elements must name exactly the 12 elements (${[missing.length ? `missing ${missing.join(', ')}` : '', extra.length ? `extra ${extra.join(', ')}` : ''].filter(Boolean).join('; ')})`);
  const slots = inputs.adContract?.caller_resolved_slots ?? [];
  const positions = elements?.ad?.positions;
  if (!Array.isArray(positions) || JSON.stringify(positions) !== JSON.stringify(slots)) bad13.push(`standard.elements.ad.positions must equal the ad contract caller_resolved_slots (${JSON.stringify(slots)})`);
  if (typeof page.standard?.evidence !== 'string' || !page.standard.evidence.includes('<option>')) bad13.push('standard.evidence must be a glob naming <option>');
  for (const c of standardCells(page, slots)) {
    if (acceptedList.includes(c.id)) for (const e of c.empty) bad13.push(`${c.id}: empty cell ${e}`);
    else if (readyList.includes(c.id)) for (const e of c.empty) warn13.push(`${c.id}: empty cell ${e}`);
  }
  gate('RS-13', 'every accepted option fills every standard element cell (FAIL); a ready option with an empty cell is listed (WARN); ready, accepted and standard have their shape', bad13, warn13);

  // RS-14 the mock manifest (MF-149, task-561 plan 5.2; RR-1276, RR-1303 with the table sha as a Reading; GROUNDER-PLAN-3 D1 to D9): every binding
  // of the 12 standard elements has a manifest row of the same kind that is not mock_only; the manifest pins the key extract of the signed field table
  // and has its closed shape. It reads only scripts/surfaces/_schema, so its row is the same in every tree; failing only, no warnings.
  gate('RS-14', 'every binding of the 12 standard elements has a manifest row of its kind that is not mock_only; the manifest pins the key extract of the signed field table and has its closed shape (report-mock-manifest.json)', manifestProblems(inputs.manifest, inputs.keyExtract, page));

  // RS-15 the comparison evidence (MF-148, task-560 plan 3.3): every accepted option has a newest ADOPT.COMPARE subset table at the current drawn sha
  // with the verdict "green: open 0". Failing only, no warnings, so the rendered page does not depend on which evidence files exist.
  const bad15 = [];
  for (const id of acceptedList) {
    const s = evidenceState(id, inputs.evidence, page);
    if (s.state !== 'green') bad15.push(`${id}: evidence ${s.state}${s.file ? ` (${s.file})` : ''}`);
  }
  gate('RS-15', 'every accepted option has green comparison evidence at the current drawn sha (newest subset table, verdict green: open 0)', bad15);

  // RS-16 the category gate (MF-145, task-557 PLAN-557-v2 section 2.7; RR-1247, RR-1312, RR-1326): the categories list and the category and roof_forms of
  // every option section, from the page table and presentation.page only; failing only, no warnings.
  gate('RS-16', 'every option section has exactly one category of the categories list and a roof_forms of 1 or more (equal to its roof form flags when it has any); every category has an id, a page text, a known unlock flag and an option section', categoryProblems(page, presentation?.page));

  // RS-17 the rail gate (MF-165, task-578 P1; RR-1350, RR-1382): the rail list's presses, toggle states and one-of chips name existing option sections of
  // their category with a roof form only where the section has two; every ready option section is the target of exactly one state or chip; failing only.
  gate('RS-17', 'every rail target names an option section of its category (a roof form only where it has two, one of the scene_facts forms); one press per category; every ready option section is the target of exactly one rail state or chip', railProblems(page));

  return { gates, templates };
}

// ------------------------------------------------------------------ payload tree (shared by sample, JSON Schema, TS)

function buildTree(fields) {
  const root = { kind: 'object', children: new Map() };
  for (const f of fields) {
    if (f.path.startsWith('ui.') || f.path.includes('<')) continue;
    const segs = f.path.split('.');
    let node = root;
    segs.forEach((seg, i) => {
      const last = i === segs.length - 1;
      const arr = seg.endsWith('[]');
      const key = seg.replace(/\[\]$/, '');
      if (last) { node.children.set(key, { kind: 'leaf', field: f }); return; }
      if (!node.children.has(key)) node.children.set(key, arr ? { kind: 'array', item: { kind: 'object', children: new Map() } } : { kind: 'object', children: new Map() });
      const n = node.children.get(key);
      node = n.kind === 'array' ? n.item : n;
    });
  }
  return root;
}

const LEAF_JSON = {
  integer: { type: 'integer' }, number: { type: 'number' }, text: { type: 'string' }, boolean: { type: 'boolean' },
  'text[]': { type: 'array', items: { type: 'string' } }, jsonb: {}, 'object[]': { type: 'array', items: { type: 'object' } },
  timestamp: { type: 'string', format: 'date-time' }, url: { type: 'string', format: 'uri' }, month: { type: 'string', pattern: '^[0-9]{4}-[0-9]{2}$' },
  geojson: { type: 'object' },
};
const isCodeList = (f) => /(^|\.)(disclosures|lot_disclosures)$/.test(f.path);
const isCode = (f) => /disclosure_texts\[\]\.code$/.test(f.path);
const enumOf = (f) => f.enum;

function leafSchema(f) {
  const annot = { description: f.label, 'x-source': f.source, 'x-status': f.status, 'x-render': f.render, ...(f.unit ? { 'x-unit': f.unit } : {}) };
  if (isCodeList(f)) return { ...annot, type: ['array', 'null'], items: { $ref: '#/$defs/disclosure_code' } };
  if (isCode(f)) return { ...annot, $ref: '#/$defs/disclosure_code' };
  const base = structuredClone(LEAF_JSON[f.type] || {});
  const en = enumOf(f);
  if (en) return { ...annot, enum: [...en, null] };
  if (base.type) base.type = [base.type, 'null'];
  return { ...annot, ...base };
}

function nodeSchema(node) {
  if (node.kind === 'leaf') return leafSchema(node.field);
  if (node.kind === 'array') return { type: 'array', items: nodeSchema(node.item) };
  const keys = [...node.children.keys()].sort(cmp);
  return { type: 'object', additionalProperties: false, required: keys, properties: Object.fromEntries(keys.map((k) => [k, nodeSchema(node.children.get(k))])) };
}

const TS_LEAF = { integer: 'number', number: 'number', text: 'string', boolean: 'boolean', 'text[]': 'string[]', jsonb: 'unknown', 'object[]': 'Array<Record<string, unknown>>', timestamp: 'string', url: 'string', month: 'string', geojson: 'Record<string, unknown>' };
function nodeTs(node, ind) {
  if (node.kind === 'leaf') {
    const f = node.field;
    if (isCodeList(f)) return 'DisclosureCode[] | null';
    if (isCode(f)) return 'DisclosureCode';
    const en = enumOf(f);
    if (en) return `${en.map((e) => JSON.stringify(e)).join(' | ')} | null`;
    const t = TS_LEAF[f.type];
    return t === 'unknown' ? 'unknown' : `${t} | null`;
  }
  if (node.kind === 'array') return `Array<${nodeTs(node.item, ind)}>`;
  const pad = '  '.repeat(ind + 1);
  const keys = [...node.children.keys()].sort(cmp);
  const lines = keys.map((k) => {
    const c = node.children.get(k);
    const doc = c.kind === 'leaf' ? `${pad}/** ${c.field.label.replace(/\*\//g, '* /')} — ${c.field.source}${c.field.unit ? ` (${c.field.unit})` : ''} */\n` : '';
    return `${doc}${pad}${k}: ${nodeTs(c, ind + 1)};`;
  });
  return `{\n${lines.join('\n')}\n${'  '.repeat(ind)}}`;
}

// ------------------------------------------------------------------ sample payload

function fillTemplate(t, params) {
  return t.template.replace(/\{([^}]+)\}/g, (m, k) => (params && params[k] != null ? params[k] : m));
}
const discText = (templates, code, params) => {
  const t = templates.get(code);
  return { code, text: t ? fillTemplate(t, params) : null, importance: t ? t.importance : null, mandatory: t ? t.mandatory : null };
};

function statusText(map, status) {
  if (!status) return null;
  let best = null;
  for (const k of Object.keys(map)) if ((status === k || status.startsWith(`${k}:`)) && (!best || k.length > best.length)) best = k;
  return best ? map[best] : null;
}

function cardItem(node, base, card, ctx) {
  const { inputs, templates } = ctx;
  const decl = inputs.decl;
  const pres = inputs.presentation;
  const dc = decl.cards.find((c) => c.code === card.code);
  const v = card.values;
  const derived = {
    scenario: dc.scenario,
    disclosures: card.disclosures,
    disclosure_params: card.params && Object.keys(card.params).length ? card.params : null,
    display_label: (pres.display_label.by_code[card.code] || '').replace('{dwelling_units}', v.dwelling_units ?? '{dwelling_units}'),
    trust_label: v.row_trust_level ? pres.trust_label[v.row_trust_level] ?? null : null,
    status_text: statusText(pres.status_text, v.scenario_status),
  };
  const lotForm = ctx.values['scenarios.lot_form.lot_form_effective'] || 'detached';
  const fill = (n, rel) => {
    const out = {};
    for (const [k, c] of [...n.children.entries()].sort((a, b) => cmp(a[0], b[0]))) {
      const r = rel ? `${rel}.${k}` : k;
      if (c.kind === 'leaf') {
        if (r === 'field_trust') {
          out[k] = null; // no catalogue row carries a trust tier yet
        } else out[k] = r in v ? v[r] : r in derived ? derived[r] : null;
      } else if (c.kind === 'array') {
        if (k === 'disclosure_texts') out[k] = card.disclosures.map((code) => discText(templates, code, (card.params || {})[code]));
        else if (k === 'illustrations') {
          const key = dc.kind === 'renovation' ? `${card.code}|any|none|${lotForm}` : `${card.code}|${v.roof_form_headline}|${v['suite.suite_type'] || 'none'}|${lotForm}`;
          out[k] = (pres.illustrations.assets || []).filter((x) => x.key === key).map((a) => ({ alt: a.alt, asset_id: a.asset_id, caption: a.caption, kind: 'illustration' }));
        } else out[k] = [];
      } else out[k] = fill(c, r);
    }
    return out;
  };
  return fill(node, '');
}

function samplePayload(tree, s, ctx) {
  const walk = (node, prefix) => {
    const out = {};
    for (const [k, c] of [...node.children.entries()].sort((a, b) => cmp(a[0], b[0]))) {
      const p = prefix ? `${prefix}.${k}` : k;
      if (c.kind === 'leaf') out[k] = p in s.values ? s.values[p] : null;
      else if (c.kind === 'array') {
        if (p === 'scenarios.cards') out[k] = s.cards.map((card) => cardItem(c.item, p, card, ctx));
        else if (p === 'scenarios.renovations') out[k] = s.renovations.map((card) => cardItem(c.item, p, card, ctx));
        else if (p === 'offers') out[k] = s.offers.map((o) => Object.fromEntries([...c.item.children.keys()].sort(cmp).map((x) => [x, o[x] ?? null])));
        else if (p === 'scenarios.lot_disclosure_texts') out[k] = (s.values['scenarios.lot_disclosures'] || []).map((code) => discText(ctx.templates, code, null));
        else out[k] = [];
      } else out[k] = walk(c, p);
    }
    return out;
  };
  return walk(tree, '');
}

// ------------------------------------------------------------------ gaps (task-345)

// A task tag: the card that owns a gap (task-N, or a list) or NO TASK, optionally followed by one bracket (RR-0866, RR-0868).
const TAG_RE = /^(task-\d+(, task-\d+)*|NO TASK)( \(.+\))?$/;
const NOT_A_GAP = 'NO TASK (not a gap:';

/**
 * The Report gaps by section rows of the page table: every waiting part (grouped by section, brief, role, task and why)
 * and every owed entry (one row each), in the section order of the page; the owed section `options` (the picture of every
 * option) sits before the first option section. Checks the shape first and throws a named ReportSchemaError.
 */
export function gapTable(page, presentation) {
  const where = `${PAGE_PATH}`;
  if (!page || !Array.isArray(page.sections) || !Array.isArray(page.owed)) throw new ReportSchemaError(`${where}: sections and owed must be lists`);
  const order = [];
  for (const s of page.sections) {
    if (!s || typeof s.id !== 'string' || !Array.isArray(s.parts)) throw new ReportSchemaError(`${where}: a section has no id or no parts`);
    if (s.kind === 'option' && !order.includes('options')) order.push('options');
    order.push(s.id);
  }
  const text = (key) => (presentation?.page ?? {})[key];
  const groups = new Map();
  for (const s of page.sections) {
    for (const p of s.parts) {
      if (p.pending === undefined) continue;
      const at = `${where} ${s.id} ${p.brief ?? '?'} ${p.role ?? '?'}`;
      if (typeof p.brief !== 'string' || typeof p.role !== 'string') throw new ReportSchemaError(`${at}: a waiting part needs a brief and a role`);
      if (typeof p.task !== 'string' || !TAG_RE.test(p.task)) throw new ReportSchemaError(`${at}: a waiting part has no task (or a malformed one)`);
      const labels = s.parts.filter((q) => q !== p && q.brief === p.brief && q.content !== undefined);
      const label = labels.find((q) => q.role === p.role.replace(/value$/, 'label')) ?? labels[0];
      const element = (label && text(label.content)) || `${p.brief} ${p.role}`;
      const k = JSON.stringify([s.id, p.brief, p.role, p.task, p.why ?? '']);
      if (!groups.has(k)) groups.set(k, { section: s.id, element, why: p.why ?? '', task: p.task });
    }
  }
  const rows = [...groups.values()];
  for (const o of page.owed) {
    const at = `${where} owed ${o?.brief ?? '?'}`;
    for (const key of ['brief', 'section', 'why', 'task']) if (typeof o?.[key] !== 'string' || o[key].length === 0) throw new ReportSchemaError(`${at}: an owed entry needs a brief, section, why and task (no ${key})`);
    if (!TAG_RE.test(o.task)) throw new ReportSchemaError(`${at}: a malformed task ${JSON.stringify(o.task)}`);
    if (!order.includes(o.section)) throw new ReportSchemaError(`${at}: section ${o.section} is not a section of the page`);
    rows.push({ section: o.section, element: o.why.split(':')[0], why: o.why, task: o.task });
  }
  const pos = new Map(order.map((id, i) => [id, i]));
  const sorted = rows.map((r, i) => ({ r, i })).sort((a, b) => pos.get(a.r.section) - pos.get(b.r.section) || a.i - b.i).map((x) => x.r);
  const notGap = sorted.filter((r) => r.task.startsWith(NOT_A_GAP)).length;
  const retire = sorted.filter((r) => r.task.includes('(retire:')).length;
  const gaps = sorted.filter((r) => !r.task.startsWith(NOT_A_GAP) && !r.task.includes('(retire:'));
  const withTask = gaps.filter((r) => r.task.startsWith('task-')).length;
  return { rows: sorted, counts: { rows: sorted.length, gaps: gaps.length, withTask, noTask: gaps.length - withTask, retire, notGap } };
}

// ------------------------------------------------------------------ render

const srcFamily = (s) => { const p = parseSource(s); return p ? p.kind : '?'; };
const md = (x) => String(x ?? '').replace(/\|/g, '\\|').replace(/\n+/g, ' ');

export function render(inputs, ev) {
  const { decl, presentation, rulings } = inputs;
  const fields = allFields(decl);
  const tree = buildTree(fields);
  const templates = ev.templates;
  const codesSorted = [...templates.keys()].sort(cmp);
  const T = (k) => tree.children.get(k);

  // JSON Schema (scenarios + offers)
  const schema = {
    $schema: 'https://json-schema.org/draft/2020-12/schema',
    $id: 'maxbld-report-v2.schema.json',
    title: 'MaxBLD lot report v2 — scenarios + offers',
    $comment: `GENERATED by ${GENERATOR} --write from ${DECL_PATH}. Do not edit. Every property carries x-source (its one source), x-status.`,
    type: 'object',
    additionalProperties: false,
    required: ['offers', 'scenarios'],
    properties: { offers: nodeSchema(T('offers')), scenarios: nodeSchema(T('scenarios')) },
    $defs: { disclosure_code: { enum: codesSorted, description: 'Spec 78 P5.12 closed disclosure codes' } },
    'x-disclosure-templates': Object.fromEntries(codesSorted.map((c) => { const t = templates.get(c); return [c, { template: t.template, slots: t.slots, importance: t.importance, mandatory: t.mandatory }]; })),
  };

  // TS
  const ts = [
    `// GENERATED by ${GENERATOR} --write from ${DECL_PATH}. Do not edit; regenerate.`,
    '// Types of the MaxBLD lot report v2 `scenarios` block and the top-level `offers` list (Spec 128 R-21: one declaration,',
    '// three renderers). Every property names its one source in the closed binding set.',
    '',
    `export type DisclosureCode =\n${codesSorted.map((c) => `  | ${JSON.stringify(c)}`).join('\n')};`,
    '',
    `export type ReportV2Scenarios = ${nodeTs(T('scenarios'), 0)};`,
    '',
    `export type ReportV2Offer = ${nodeTs(T('offers').item, 0)};`,
    '',
    'export interface ReportV2Payload {',
    '  scenarios: ReportV2Scenarios;',
    '  offers: ReportV2Offer[];',
    '}',
    '',
  ].join('\n');

  // sample
  const ctx = { inputs, templates };
  const sample = {
    $comment: `GENERATED by ${GENERATOR} --write from ${DECL_PATH} samples + the Spec 78 P5.12 templates. Illustrative values (see each basis); the disclosure text is the real template text.`,
    samples: decl.samples.map((s) => ({ id: s.id, title: s.title, basis: s.basis, payload: samplePayload(tree, s, { ...ctx, values: s.values }) })),
  };

  // markdown
  const gap = gapTable(inputs.page, presentation);
  const L = [];
  const counts = {};
  for (const f of fields) counts[srcFamily(f.source)] = (counts[srcFamily(f.source)] || 0) + 1;
  L.push('# MaxBLD lot report v2 — schema (generated — do not edit)');
  L.push('');
  L.push(`> GENERATED by \`${GENERATOR}\` from \`${DECL_PATH}\`, \`${decl.inputs.presentation}\`, \`${decl.inputs.rulings}\`, \`${decl.inputs.binding_sources}\` and Spec 78 P5.12. Do not edit. Regenerate with \`node ${GENERATOR} --write\`; \`--check\` fails on drift or a gate FAIL. Machine forms: \`${decl.outputs.json_schema}\`, \`${decl.outputs.types}\`, \`${decl.outputs.sample}\`.`);
  L.push('');
  L.push('Rule: R-HM (Spec 124 §5; drafted as R-RS; operator CHAT-4, 2026-10-20, `2026-10-20-chat-batch-a#CHAT-4`, docs/reports/decisions/2026-10-20-chat-batch-a.json) — one field declaration per report surface, one source per field, checked by this generator; outputs generated, never hand-edited.');
  L.push('');
  L.push('Every field has exactly one source `<kind>:<member>` in the closed binding set (`scripts/surfaces/_schema/binding-sources.json`): `catalogue:` (a catalogue row id), `content:` (report-presentation.json), `parcels:` (a column of the parcels table on the S-001 / Spec 100 §3.2 whitelist), `user_input:`, `ad_slot:` and `external_embed:` (each needs a contract file that has not landed). A field whose row or column does not exist is left out until it lands (Spec 126 11a.1).');
  L.push('');
  L.push(`## Totals`);
  L.push('');
  L.push(`${fields.length} fields in ${decl.sections.length} sections; ${decl.cards.length} scenario cards; ${decl.not_in_report.length} catalogue rows not in the report.`);
  L.push('');
  L.push('| Source | Fields |');
  L.push('|---|---|');
  for (const k of Object.keys(counts).sort(cmp)) L.push(`| \`${k}\` | ${counts[k]} |`);
  L.push('');
  L.push('## Gates');
  L.push('');
  L.push('| Gate | State | Question | Failing | Waiting |');
  L.push('|---|---|---|---|---|');
  for (const g of ev.gates) L.push(`| ${g.id} | ${g.state} | ${md(g.question)} | ${g.failing.length ? md(g.failing.join('; ')) : '—'} | ${g.warnings.length} |`);
  L.push('');
  L.push('## Report gaps by section');
  L.push('');
  L.push(`> From \`${PAGE_PATH}\` (Spec 126 5.0: one source, everything else emitted from it; task-345, RR-0866, RR-0868). Every waiting part and every owed entry of the page table, in the order of the page, with the task that owns it or NO TASK. A card that closes a gap removes its tag or owed entry in the same commit. Task ids only, never their status.`);
  L.push('');
  const c = gap.counts;
  L.push(`${c.gaps} gaps, ${c.withTask} with a task, ${c.noTask} NO TASK, ${c.retire} task-132 retirements and ${c.notGap} not a gap, over ${c.rows} rows.`);
  L.push('');
  L.push('| Section | Element | Waiting on | Task |');
  L.push('|---|---|---|---|');
  for (const r of gap.rows) L.push(`| ${r.section} | ${md(r.element)} | ${md(r.why)} | ${md(r.task)} |`);
  L.push('');
  L.push('## Operator rulings');
  L.push('');
  L.push('| Ruling | Topic | Status | Decision |');
  L.push('|---|---|---|---|');
  for (const r of rulings.rulings) {
    L.push(`| ${r.ref} | ${md(r.key)} | ${r.status} | ${md(r.decision ? `${r.decision.decided}: ${r.decision.text}` : '—')} |`);
  }
  L.push('');
  L.push('## Scenario cards');
  L.push('');
  L.push('| Code | Scenario | Kind | Title | Status | Source | Note |');
  L.push('|---|---|---|---|---|---|---|');
  for (const c of decl.cards) L.push(`| ${c.code} | \`${c.scenario}\` | ${c.kind} | ${md(presentation.display_label.by_code[c.code])} | ${c.status} | \`${c.source}\` | ${md(c.note)} |`);
  for (const s of decl.sections) {
    L.push('');
    L.push(`## ${s.title} (\`${s.id}\`)`);
    L.push('');
    L.push('| Label | Path | Type | Unit | Status | Render | Source | Note |');
    L.push('|---|---|---|---|---|---|---|---|');
    for (const f of s.fields) L.push(`| ${md(f.label)} | \`${md(f.path)}\` | ${f.type} | ${f.unit || ''} | ${f.status} | ${f.render} | \`${md(f.source)}\`${f.via ? ` via \`${md(f.via)}\`` : ''} | ${md(f.note)} |`);
  }
  L.push('');
  L.push('## Catalogue rows not in the report');
  L.push('');
  L.push('| Field | Reason |');
  L.push('|---|---|');
  for (const n of decl.not_in_report) L.push(`| \`${n.field}\` | ${md(n.reason)} |`);
  L.push('');
  L.push('## Disclosure templates (Spec 78 P5.12)');
  L.push('');
  L.push('| Code | Importance | Mandatory | Slots | Template |');
  L.push('|---|---|---|---|---|');
  for (const c of codesSorted) { const t = templates.get(c); L.push(`| \`${c}\` | ${t.importance} | ${t.mandatory ? 'yes' : ''} | ${t.slots.map((x) => `{${md(x)}}`).join(' ')} | ${md(t.template)} |`); }
  L.push('');

  const j = (o) => `${JSON.stringify(o, null, 2)}\n`;
  return {
    [decl.outputs.markdown]: `${L.join('\n')}`,
    [decl.outputs.json_schema]: j(schema),
    [decl.outputs.types]: ts,
    [decl.outputs.sample]: j(sample),
  };
}

// ------------------------------------------------------------------ run

export async function run({ root, mode }) {
  const inputs = loadInputs(root);
  const ev = evaluate(inputs);
  const files = render(inputs, ev);
  const drift = [];
  for (const [rel, text] of Object.entries(files)) {
    const abs = path.join(root, rel);
    if (mode === 'write') {
      fs.mkdirSync(path.dirname(abs), { recursive: true });
      fs.writeFileSync(`${abs}.tmp`, text);
      fs.renameSync(`${abs}.tmp`, abs);
    } else if (!fs.existsSync(abs) || fs.readFileSync(abs, 'utf8') !== text) drift.push(rel);
  }
  return { gates: ev.gates, files: Object.keys(files), drift };
}

const isMain = process.argv[1] && pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url;
if (isMain) {
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
  const flags = process.argv.slice(2);
  const unknown = flags.filter((f) => f !== '--write' && f !== '--check' && f !== '--dry-report');
  if (unknown.length || flags.length !== 1) {
    console.error(`usage: node ${GENERATOR} --write | --check | --dry-report${unknown.length ? ` (unknown: ${unknown.join(' ')})` : ''}`);
    process.exitCode = 2;
  } else if (flags[0] === '--dry-report') {
    // MF-148 (task-560 plan 3.3): read-only; prints one line per option and writes nothing.
    try {
      for (const line of dryReport(loadInputs(root))) console.log(line);
    } catch (err) {
      console.error(err instanceof ReportSchemaError ? `refused — ${err.message}` : (err && err.stack) || String(err));
      process.exitCode = 2;
    }
  } else {
    const mode = flags[0] === '--write' ? 'write' : 'check';
    run({ root, mode }).then((r) => {
      const line = r.gates.map((g) => `${g.id} ${g.state}${g.state === 'PASS' ? '' : ` (${g.failing.length || g.warnings.length})`}`).join(' · ');
      const fails = r.gates.filter((g) => g.state === 'FAIL');
      for (const g of fails) console.error(`${g.id} FAIL: ${g.failing.join('\n  ')}`);
      if (mode === 'write') console.log(`report-schema wrote ${r.files.length} files; ${line}`);
      else if (r.drift.length) { console.error(`report-schema DRIFT: ${r.drift.join(', ')} — rerun with --write`); process.exitCode = 1; }
      else console.log(`report-schema current; ${line}`);
      if (mode === 'check' && fails.length) process.exitCode = 1;
    }).catch((err) => {
      console.error(err instanceof ReportSchemaError ? `refused — ${err.message}` : (err && err.stack) || String(err));
      process.exitCode = 2;
    });
  }
}
