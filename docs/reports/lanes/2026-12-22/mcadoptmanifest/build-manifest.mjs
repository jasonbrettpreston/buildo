// SPEC LINK: docs/specs/02-web-admin/mcadopt-standard.md (M4, M7) and docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-34;
//            task-561 (MF-149, ADOPT.GEN-2) plan PLAN-561-v3 section 5.1, ruled by docs/reports/reviews/task-561/GROUNDER-PLAN-3.md D1 to D9.
//
// Throwaway lane builder (exempt under scripts/analysis/rule-lists.json, the lanes folder). It reads the signed field table at its scratch
// path, checks its sha256 first, and writes two files only:
//   scripts/surfaces/_schema/field-table-v34.keys.json    the key extract: keys, fields, row ids, group tags and sha pins, no on-screen text
//   scripts/surfaces/_schema/report-mock-manifest.json    the manifest: one row per (standard element, key), closed fields, no option field
// It reads report-page.json, page-text.json, report-v2.decl.json and ad-contract.json. It reads no mock page file and no labels file.
// It refuses to raise legacy_max or to overwrite an owner already in the committed manifest unless --repin is given (D9 item 19).
//
//   node docs/reports/lanes/2026-12-22/mcadoptmanifest/build-manifest.mjs [--repin] [--table <path>]
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const ROOT = process.cwd();
const argv = process.argv.slice(2);
const REPIN = argv.includes('--repin');
const ti = argv.indexOf('--table');
const TABLE = ti >= 0 ? argv[ti + 1] : path.join(os.homedir(), 'Buildo-scratch/lanes-20261222/mock-phone-report-v34/FIELD-TABLE-v34.md');
const TABLE_NAME = 'FIELD-TABLE-v34.md';
const TABLE_SHA = 'cf2a3c8cb1c3e196459d708123e68cd9451aadb5c3f514acd7925394d9befe3f'; // RR-1303 Reading line (orchestrator's), the signed table
const MOCK = { version: 'v34', file: 'report-phone-v34.html', sha256: '156fcf3517666d6508df220551318c90dbbc7712daa0a19fbe8effa6f875d076' };
const EXTRACT_PATH = 'scripts/surfaces/_schema/field-table-v34.keys.json';
const MANIFEST_PATH = 'scripts/surfaces/_schema/report-mock-manifest.json';
const STANDARD_ELEMENTS = ['concepts', 'title', 'bylaw_specs', 'size', 'cost', 'above', 'side', 'variances', 'bigger', 'ad', 'lot_size', 'lot_details'];
// The table's element names to group tags (the tags the table's own mock-only list uses; lot_size and lot_details named after their element).
const GROUP_OF = {
  '3D concepts': 'concepts', Title: 'title', 'By-law specifications (with See details)': 'bylaw_specs', 'Cost to build (and its sheet)': 'cost',
  'Max build size (and its sheet)': 'size', 'From above / from the side': 'above_side', 'By-law variances': 'variances',
  'Build bigger with projects': 'bigger_projects', 'Ad slot': 'ad', 'Known lot size': 'lot_size', 'Lot details': 'lot_details',
};
// table_groups: the machine form of report-page.json standard.$comment, plus the three label-data groups of A4 2(c).
const TABLE_GROUPS = {
  concepts: { elements: ['concepts'], basis: 'standard_comment' },
  title: { elements: ['title'], basis: 'standard_comment' },
  bylaw_specs: { elements: ['bylaw_specs'], basis: 'standard_comment' },
  cost: { elements: ['cost'], basis: 'standard_comment' },
  size: { elements: ['size'], basis: 'standard_comment' },
  above_side: { elements: ['above', 'side'], basis: 'standard_comment', split: 'bound_element_else_side_if_key_holds_side_else_above' },
  variances: { elements: ['variances'], basis: 'standard_comment' },
  bigger_projects: { elements: ['bigger'], basis: 'standard_comment' },
  ad: { elements: ['ad'], basis: 'standard_comment' },
  lot_size: { elements: ['lot_size'], basis: 'standard_comment' },
  lot_details: { elements: ['lot_details'], basis: 'standard_comment' },
  bubble: { elements: ['title'], basis: 'a4_label_data' },
  chips: { elements: ['title'], basis: 'a4_label_data' },
  blueprints: { elements: ['concepts'], basis: 'a4_label_data' },
};
const EXCLUDED_GROUPS = ['other']; // D2: no element
const EXCLUDED_KEY_RE = /^v33\.ad\./; // RR-1287: no sponsor rows
const OWNER_OF = (element) => (element === 'concepts' ? 'task-567' : 'task-566'); // D7 item 1; GROUNDER-PLAN Part 3

const die = (msg) => { console.error(`build-manifest: REFUSED: ${msg}`); process.exit(1); };
const cmp = (a, b) => (a < b ? -1 : a > b ? 1 : 0);
const sha = (buf) => crypto.createHash('sha256').update(buf).digest('hex');
const readJson = (rel) => JSON.parse(fs.readFileSync(path.join(ROOT, rel), 'utf8'));

// ---- 1. the signed table, sha first
const raw = fs.readFileSync(TABLE);
if (sha(raw) !== TABLE_SHA) die(`${TABLE} sha256 ${sha(raw)} is not the signed ${TABLE_SHA}`);
const lines = raw.toString('utf8').split('\n');

// ---- 2. the option rows
const entries = new Map(); // group|kind|key -> row id
const hidden = {}; // "<row>/<group>/<list>" -> N
const adRuled = [];
let optionRows = 0;
const mainEnd = lines.findIndex((l) => l.startsWith("## ")); // the main table ends at the first section heading
const splitTop = (s) => s.split(', ').map((x) => x.trim()).filter(Boolean);
for (const line of lines.slice(0, mainEnd)) {
  if (!/^\| option-[a-z0-9]+ \|/.test(line)) continue;
  const cells = line.split(' | ');
  cells[0] = cells[0].replace(/^\| /, ''); cells[cells.length - 1] = cells[cells.length - 1].replace(/ \|$/, '');
  if (cells.length !== 6) die(`option row with ${cells.length} cells: ${cells[0]} ${cells[1]}`);
  const [row, elName, , keysCell, appCell, statusCell] = cells;
  const group = GROUP_OF[elName];
  if (!group) die(`unknown table element at ${row}`);
  optionRows += 1;
  const add = (kind, key) => { const k = `${group}|${kind}|${key}`; if (!entries.has(k)) entries.set(k, row); };
  for (const m of keysCell.matchAll(/`([^`]+)`/g)) add('content', m[1]);
  const hk = /\(\+(\d+)\)\s*$/.exec(keysCell); if (hk) hidden[`${row}/${group}/keys`] = Number(hk[1]);
  const fm = /^fields: (.*?)(?:; \d+ app keys?)?$/.exec(appCell);
  if (fm) {
    let list = fm[1];
    const hf = /\s*\(\+(\d+)\)$/.exec(list); if (hf) { hidden[`${row}/${group}/fields`] = Number(hf[1]); list = list.slice(0, hf.index); }
    for (const f of splitTop(list)) add('field', f);
  }
  if (/ruled \(ad\)/.test(statusCell)) adRuled.push(row);
}
// ---- 3. the mock-only list (keys and tags only)
const mockOnly = [];
let inList = false; let listGroup = null;
for (const line of lines) {
  if (line.startsWith('## ')) { inList = line.startsWith('## Mock-only keys'); continue; }
  if (!inList) continue;
  const h = /^### ([a-z0-9_]+) \(\d+\)/.exec(line); if (h) { listGroup = h[1]; continue; }
  const m = /^- `([^`]+)` ".*" \(([a-z_, ]+)\)$/.exec(line);
  if (m) mockOnly.push({ key: m[1], list_group: listGroup, tags: m[2].split(', ') });
}
mockOnly.sort((a, b) => cmp(a.key, b.key));
const mockOnlySet = new Set(mockOnly.map((m) => m.key));

const COST_RE = /^parcel_cost_menu\['scenario:<building_type>\/<size field>'\]\.(total|per_sqm|area)$/;
const KEY_RE = /^[a-z0-9_]+(\.[a-z0-9_]+)*$/;
const entryList = [...entries.entries()].map(([k, row]) => { const [group, kind, key] = k.split('|'); return { group, kind, key, row }; })
  .sort((a, b) => cmp(a.group, b.group) || cmp(a.kind, b.kind) || cmp(a.key, b.key));
for (const e of entryList) if (!KEY_RE.test(e.key) && !(e.kind === 'field' && COST_RE.test(e.key))) die(`entry key outside the closed grammar: ${e.group} ${e.kind}`);
for (const m of mockOnly) if (!KEY_RE.test(m.key)) die('mock-only key outside the closed grammar');
const hiddenSum = Object.values(hidden).reduce((a, b) => a + b, 0);
const extract = {
  $comment: `MF-149 · task-561 (ADOPT.GEN-2; GROUNDER-PLAN-3 D1): the key extract of the signed field table ${TABLE_NAME}, written by the lane builder docs/reports/lanes/2026-12-22/mcadoptmanifest/build-manifest.mjs after it checked the table's sha256. It holds keys, fields, option row ids, group tags, the printed (+N) hidden totals and the sha pins only: no on-screen text, no sample value, no sponsor name. entries: one per (group, kind, key) printed in the option rows, with the first option row that shows it. mock_only: the table's mock-only keys with their list group and tags (group other and the v33.ad keys kept with their tag; the manifest gives them no row). ad_ruled_rows: the option rows the table marks ruled (ad). The table itself stays outside the repo (FE-48, standard section 1).`,
  version: 1,
  table: { name: TABLE_NAME, sha256: TABLE_SHA, bytes: raw.length },
  mock: { version: MOCK.version },
  entries: entryList,
  hidden_totals: Object.fromEntries(Object.entries(hidden).sort((a, b) => cmp(a[0], b[0]))),
  hidden_total_sum: hiddenSum,
  ad_ruled_rows: adRuled,
  mock_only: mockOnly,
};

// ---- 4. the page bindings of the 12 standard elements (as RS-14 elementBindings reads them)
const page = readJson('scripts/surfaces/_schema/report-page.json');
const texts = readJson('scripts/surfaces/_schema/report-v2-seed/page-text.json').texts;
const decl = readJson('scripts/surfaces/_schema/report-v2.decl.json');
const slots = readJson('scripts/surfaces/_schema/ad-contract.json').caller_resolved_slots;
const declPath = new Map();
for (const s of decl.sections) for (const f of s.fields) { const leaf = f.path.split('.').pop().replace(/\[\]$/, ''); declPath.set(leaf, declPath.has(leaf) ? null : f.path); }
const rm = (role, p) => typeof role === 'string' && (role === p || role.startsWith(`${p}.`));
const E = page.standard.elements;
const bindings = [];
const coveredSections = new Set();
for (const name of STANDARD_ELEMENTS) {
  const e = E[name];
  if (Array.isArray(e.roles)) {
    for (const s of page.sections.filter((x) => x.kind === 'option')) for (const p of s.parts ?? []) if (e.roles.some((r) => rm(p.role, r))) {
      if (p.content) bindings.push({ element: name, kind: 'content', key: p.content, section: s.id });
      if (typeof p.region === 'string') bindings.push({ element: name, kind: 'content', key: p.region, section: s.id }); // review#6: region is a content binding
      if (p.field) bindings.push({ element: name, kind: 'field', key: p.field, section: s.id });
    }
  } else if (typeof e.section === 'string') {
    const s = page.sections.find((x) => x.id === e.section); coveredSections.add(e.section);
    for (const p of s?.parts ?? []) {
      if (p.content) bindings.push({ element: name, kind: 'content', key: p.content, section: s.id });
      if (typeof p.region === 'string') bindings.push({ element: name, kind: 'content', key: p.region, section: s.id });
      if (p.field) bindings.push({ element: name, kind: 'field', key: p.field, section: s.id });
    }
  } else if (Array.isArray(e.positions)) {
    for (const s of page.sections.filter((x) => x.kind === 'ad')) { coveredSections.add(s.id); if (s.field) bindings.push({ element: name, kind: e.positions.includes(s.field) ? 'position' : 'field', key: s.field, section: s.id }); }
  }
}
const pairKey = (b) => `${b.element}|${b.kind}|${b.key}`;
const pairs = new Map(); for (const b of bindings) if (!pairs.has(pairKey(b))) pairs.set(pairKey(b), b);
for (const b of pairs.values()) if (mockOnlySet.has(b.key)) die(`a page binding uses the mock-only key ${b.key}`);

// ---- 5. rows
const groupsFor = (element) => Object.entries(TABLE_GROUPS).filter(([, g]) => g.elements.includes(element)).map(([t]) => t);
const entryFor = (element, kind, key) => entryList.find((x) => x.kind === kind && x.key === key && groupsFor(element).includes(x.group));
const rows = new Map();
const put = (r) => { const k = `${r.element}|${r.key}`; if (rows.has(k) && JSON.stringify(rows.get(k)) !== JSON.stringify(r)) die(`two rows for ${k}`); rows.set(k, r); };
let tablePairsContent = 0; let tablePairsField = 0; let tablePairsPosition = 0; let legacyField = 0; let legacyContent = 0;
for (const b of pairs.values()) {
  if (b.kind === 'position') { tablePairsPosition += 1; continue; } // position rows below
  const en = entryFor(b.element, b.kind, b.key);
  if (en) { if (b.kind === 'content') tablePairsContent += 1; else tablePairsField += 1; put({ element: b.element, key: b.key, kind: b.kind, status: 'table', source: `${TABLE_NAME} ${en.row} · ${en.group}`, owner: null }); continue; }
  let source;
  if (b.kind === 'content') { if (!(b.key in texts)) die(`legacy content key not in page-text.json: ${b.key}`); source = `page-text:${b.key}`; legacyContent += 1; }
  else { const dp = declPath.get(b.key); if (!dp) die(`legacy field with no single declaration path: ${b.key}`); source = `decl:${dp}`; legacyField += 1; }
  put({ element: b.element, key: b.key, kind: b.kind, status: 'legacy', source, owner: OWNER_OF(b.element) });
}
// ad positions 1 to 4 (table rows naming the table's Ad slot row ruled (ad))
if (!adRuled.length) die('no ad row ruled (ad) in the table');
for (const s of slots) put({ element: 'ad', key: s, kind: 'position', status: 'table', source: `${TABLE_NAME} ${adRuled[0]} · ad`, owner: null });
// table-only and mock_only rows from the extract
const boundKeys = new Map(); for (const b of pairs.values()) { if (!boundKeys.has(b.key)) boundKeys.set(b.key, new Set()); boundKeys.get(b.key).add(b.element); }
const elementsOfEntry = (group, key) => {
  const g = TABLE_GROUPS[group]; if (!g) return [];
  if (!g.split) return g.elements;
  const bound = [...(boundKeys.get(key) ?? [])].filter((x) => g.elements.includes(x));
  if (bound.length) return bound;
  return [key.includes('side') ? 'side' : 'above'];
};
for (const en of entryList) {
  if (EXCLUDED_GROUPS.includes(en.group) || EXCLUDED_KEY_RE.test(en.key)) continue;
  for (const el of elementsOfEntry(en.group, en.key)) {
    const k = `${el}|${en.key}`;
    if (mockOnlySet.has(en.key)) continue; // handled below with the list
    if (rows.has(k)) continue;
    put({ element: el, key: en.key, kind: en.kind, status: 'table', source: `${TABLE_NAME} ${en.row} · ${en.group}`, owner: null });
  }
}
for (const m of mockOnly) {
  if (EXCLUDED_KEY_RE.test(m.key)) continue;
  const els = new Set();
  for (const t of m.tags) { if (EXCLUDED_GROUPS.includes(t)) continue; for (const el of elementsOfEntry(t, m.key)) els.add(el); }
  for (const en of entryList) if (en.key === m.key && !EXCLUDED_GROUPS.includes(en.group)) for (const el of elementsOfEntry(en.group, m.key)) els.add(el);
  for (const el of els) put({ element: el, key: m.key, kind: 'content', status: 'mock_only', source: `${TABLE_NAME} mock-only keys · ${m.list_group}`, owner: OWNER_OF(el) });
}
const order = (e) => STANDARD_ELEMENTS.indexOf(e);
let rowList = [...rows.values()].sort((a, b) => order(a.element) - order(b.element) || cmp(a.key, b.key));
let legacyMax = rowList.filter((r) => r.status === 'legacy').length;

// ---- 6. the committed manifest guards (D9 item 19)
const manAbs = path.join(ROOT, MANIFEST_PATH);
if (fs.existsSync(manAbs) && !REPIN) {
  const old = JSON.parse(fs.readFileSync(manAbs, 'utf8'));
  if (legacyMax > old.legacy_max) die(`legacy rows ${legacyMax} would raise legacy_max ${old.legacy_max}; give --repin`);
  const oldOwner = new Map(old.rows.map((r) => [`${r.element}|${r.key}|${r.kind}|${r.status}`, r.owner]));
  rowList = rowList.map((r) => { const k = `${r.element}|${r.key}|${r.kind}|${r.status}`; return oldOwner.has(k) ? { ...r, owner: oldOwner.get(k) } : r; });
  legacyMax = old.legacy_max;
}

// ---- 7. write
const fieldPairs = [...pairs.values()].filter((p) => p.kind === 'field').length;
const legacyFieldPairs = rowList.filter((r) => r.status === 'legacy' && r.kind === 'field').length;
// one object per line inside the entries and mock_only lists, so a later re-pin diffs by line
const oneLine = (k, v) => (Array.isArray(v) && v.length && typeof v[0] === "object" ? `__LIST__${k}` : v);
let extractText = `${JSON.stringify(extract, oneLine, 1)}\n`;
for (const k of ["entries", "mock_only"]) extractText = extractText.replace(`"__LIST__${k}"`, `[\n${extract[k].map((x) => `  ${JSON.stringify(x)}`).join(",\n")}\n ]`);
JSON.parse(extractText);
const extractSha = sha(Buffer.from(extractText));
const manifestHead = {
  $comment: `MF-149 · task-561 (ADOPT.GEN-2; RR-1303 "Let's sign off on the mock", the table sha256 being the orchestrator's Reading of that sign-off, an operator confirm owed; RR-1276; RR-1287; RR-1292; ruled by docs/reports/reviews/task-561/GROUNDER-PLAN-3.md D1 to D9 and the A4 scope ruling): the mock manifest, built by docs/reports/lanes/2026-12-22/mcadoptmanifest/build-manifest.mjs from the signed field table through its key extract, keyed by standard element and key, never per option. Each row has exactly element, key, kind (content, field or position), status, source and owner. table: the signed table shows the key or field under a group mapped to that element (table_groups), source names the first option row that shows it, owner null. legacy: bound on the page with no table row under that element, source page-text:<key> or decl:<path>, owner one of task-564 to task-568; legacy_max is a shrink-only ratchet. mock_only: a mock-only key of the table, no text and no sample value, owner one of task-564 to task-568; a binding to it is refused until its adopting card adds the page-text key exactly as the table's key and flips the row to table in the same commit. Printed-key rule: the table prints the first six keys of each list; a key behind (+N) is legacy even where the mock shows it, because only a printed key can name a signed table row. Group other and the v33.ad keys get no rows. AC 4 of the card is not met in part: ${legacyFieldPairs} of the ${fieldPairs} field pairs bound in the 12 standard elements are legacy rows naming a declaration path, not a signed table row, because the signed table prints a field only for the size, above and side, and cost elements and only the first six keys of each list (output review round 1 review#3). A part's content, field and region are read as bindings. Gate RS-14 in scripts/analysis/report-schema.mjs reads this file and the extract.`,
  version: 1,
  mock: MOCK,
  field_table: { name: TABLE_NAME, sha256: TABLE_SHA, extract: EXTRACT_PATH, extract_sha256: extractSha },
  table_groups: TABLE_GROUPS,
  legacy_max: legacyMax,
};
const headText = JSON.stringify(manifestHead, null, 1);
const rowsText = rowList.map((r) => `  ${JSON.stringify(r)}`).join(',\n');
const manifestText = `${headText.slice(0, -2)},\n "rows": [\n${rowsText}\n ]\n}\n`;
JSON.parse(manifestText);
fs.writeFileSync(path.join(ROOT, EXTRACT_PATH), extractText);
fs.writeFileSync(manAbs, manifestText);

// ---- 8. counts
const by = (f) => rowList.reduce((o, r) => { const k = f(r); o[k] = (o[k] ?? 0) + 1; return o; }, {});
const outside = {};
for (const s of page.sections) {
  if (s.kind === 'option' || coveredSections.has(s.id)) continue;
  const n = (s.parts ?? []).filter((p) => p.content || p.field).length;
  if (n) outside[s.id] = n;
}
const optionUnmatched = page.sections.filter((s) => s.kind === 'option').flatMap((s) => (s.parts ?? []).filter((p) => (p.content || p.field) && !STANDARD_ELEMENTS.some((n) => Array.isArray(E[n].roles) && E[n].roles.some((r) => rm(p.role, r))))).length;
const counts = [
  `table sha256 checked: ${TABLE_SHA}`,
  `option rows read: ${optionRows}; extract entries: ${entryList.length}; mock-only keys: ${mockOnly.length}; ad rows ruled (ad): ${adRuled.length}`,
  `extract sha256: ${extractSha} (${Buffer.byteLength(extractText)} B); manifest ${Buffer.byteLength(manifestText)} B`,
  `binding pairs (element, kind, key): ${pairs.size} (content ${[...pairs.values()].filter((b) => b.kind === 'content').length}, field ${[...pairs.values()].filter((b) => b.kind === 'field').length}, position ${tablePairsPosition})`,
  `table pairs by the same-element rule: content ${tablePairsContent}, field ${tablePairsField}, position ${tablePairsPosition}; legacy pairs: content ${legacyContent}, field ${legacyField}`,
  `rows: ${rowList.length}; by status ${JSON.stringify(by((r) => r.status))}; by kind ${JSON.stringify(by((r) => r.kind))}; by status and kind ${JSON.stringify(by((r) => `${r.status}/${r.kind}`))}`,
  `legacy_max: ${legacyMax}`,
  `bindings outside the 12 elements, parts by section: ${JSON.stringify(outside)} (total ${Object.values(outside).reduce((a, b) => a + b, 0)}); option-section parts matching no element: ${optionUnmatched}`,
  `sum of the printed (+N) hidden totals: ${hiddenSum} over ${Object.keys(hidden).length} lists`,
];
console.log(counts.join('\n'));
