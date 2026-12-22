// SPEC LINK: docs/specs/02-web-admin/mcadopt-standard.md (section 1, the mock is the standard; M4, every row names its field-table row or
//            page-text key; M7, field keys and sha pins only, no mock label or sample value) and docs/specs/02-web-admin/135_mcfrontend_decisions_register.md
//            FE-34 (the one page contract); task-561 (MF-149, ADOPT.GEN-2) PLAN-561-v3 section 5.3, ruled by
//            docs/reports/reviews/task-561/GROUNDER-PLAN-3.md D1 to D9.
//
// Logic locks for scripts/surfaces/_schema/report-mock-manifest.json and its key extract field-table-v34.keys.json (both written by the lane
// builder docs/reports/lanes/2026-12-22/mcadoptmanifest/build-manifest.mjs from the signed field table). Each lock M1 to M7 is a pure check that
// is green on the committed files and red on a planted copy. No mock text is quoted here; the keys named are schema data.
import { describe, expect, it } from 'vitest';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { createMockManifestRow, type KeyExtract, type Manifest, type ManifestRow } from './factories';

const ROOT = process.cwd();
const MAN = 'scripts/surfaces/_schema/report-mock-manifest.json';
const EXT = 'scripts/surfaces/_schema/field-table-v34.keys.json';
const STANDARD_ELEMENTS = ['concepts', 'title', 'bylaw_specs', 'size', 'cost', 'above', 'side', 'variances', 'bigger', 'ad', 'lot_size', 'lot_details'];
const ROW_FIELDS = ['element', 'key', 'kind', 'status', 'source', 'owner'];
// Pins (M2): the approved phone report mock v34 (RR-1303) and the signed field table (the RR-1303 Reading value); the extract sha is the built value.
const MOCK_SHA = '156fcf3517666d6508df220551318c90dbbc7712daa0a19fbe8effa6f875d076';
const TABLE_SHA = 'cf2a3c8cb1c3e196459d708123e68cd9451aadb5c3f514acd7925394d9befe3f';
const EXTRACT_SHA = '390dc849971df454c956ab75de96e8f0389c8c7cbb6b7cbf3fdd918924520eeb';
// M4: the legacy count, shrink-only. Prior pin: none (first build, task-561 C1). A change lowers it and names the prior pin here.
const LEGACY_PIN = 212;
const COST_RE = /^parcel_cost_menu\['scenario:<building_type>\/<size field>'\]\.(total|per_sqm|area)$/;
const KEY_RE = /^[a-z0-9_]+(\.[a-z0-9_]+)*$/;
const SOURCE_RE = /^(FIELD-TABLE-v34\.md (option-[a-z0-9]+ · [a-z_]+|mock-only keys · [a-z0-9_]+)|page-text:[a-z0-9_.]+|decl:[a-z0-9_.[\]]+)$/;
const EXCLUDED_GROUPS = ['other'];
const EXCLUDED_KEY = /^v33\.ad\./;

type Json = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any -- parsed JSON
const readJson = (rel: string): Json => JSON.parse(fs.readFileSync(path.join(ROOT, rel), 'utf8'));
const manifest = (): Manifest => readJson(MAN) as Manifest;
const extract = (): KeyExtract => readJson(EXT) as KeyExtract;
const page = readJson('scripts/surfaces/_schema/report-page.json');
const texts = readJson('scripts/surfaces/_schema/report-v2-seed/page-text.json').texts;
const declPaths = new Set<string>(readJson('scripts/surfaces/_schema/report-v2.decl.json').sections.flatMap((s: Json) => s.fields.map((f: Json) => f.path)));
const slots: string[] = readJson('scripts/surfaces/_schema/ad-contract.json').caller_resolved_slots;
const id = (r: ManifestRow): string => `${r.element}/${r.key}`;

/** M1: exactly the six closed fields, known elements, one row per (element, key), sorted by element then key; no option field anywhere. */
function m1(m: Manifest): string[] {
  const out: string[] = [];
  const seen = new Set<string>();
  m.rows.forEach((r, i) => {
    if (JSON.stringify(Object.keys(r)) !== JSON.stringify(ROW_FIELDS)) out.push(`${id(r)}: fields ${Object.keys(r).join(',')}`);
    if (!STANDARD_ELEMENTS.includes(r.element)) out.push(`${id(r)}: unknown element`);
    if (seen.has(id(r))) out.push(`${id(r)}: twice`);
    seen.add(id(r));
    const p = m.rows[i - 1];
    if (p && STANDARD_ELEMENTS.includes(r.element) && (STANDARD_ELEMENTS.indexOf(p.element) > STANDARD_ELEMENTS.indexOf(r.element) || (p.element === r.element && p.key > r.key))) out.push(`${id(r)}: out of order`);
  });
  if (JSON.stringify(m).includes('"option"')) out.push('an option field');
  return out;
}
/** M2: the mock and table pins equal the literals; the extract pin equals the built value and the extract's own bytes. */
function m2(m: Manifest, x: KeyExtract, extractBytes: Buffer): string[] {
  const out: string[] = [];
  if (m.mock.version !== 'v34' || m.mock.sha256 !== MOCK_SHA) out.push('mock pin');
  if (m.field_table.sha256 !== TABLE_SHA || x.table.sha256 !== TABLE_SHA) out.push('table pin');
  if (m.field_table.extract !== EXT) out.push('extract path');
  if (m.field_table.extract_sha256 !== EXTRACT_SHA || crypto.createHash('sha256').update(extractBytes).digest('hex') !== EXTRACT_SHA) out.push('extract pin');
  return out;
}
const groupsOf = (m: Manifest, element: string): string[] => Object.entries(m.table_groups).filter(([, g]) => g.elements.includes(element)).map(([t]) => t);
/** M3: table rows close over the extract, the extract's in-scope entries all have a row, every mock_only key is in the extract's mock-only list. */
function m3(m: Manifest, x: KeyExtract): string[] {
  const out: string[] = [];
  const mo = new Set(x.mock_only.map((e) => e.key));
  for (const r of m.rows.filter((q) => q.status === 'table' && q.kind !== 'position')) {
    const en = x.entries.find((e) => e.kind === r.kind && e.key === r.key && groupsOf(m, r.element).includes(e.group));
    if (!en) out.push(`${id(r)}: table row with no extract entry under its element`);
    else if (r.source !== `FIELD-TABLE-v34.md ${en.row} · ${en.group}`) out.push(`${id(r)}: source does not name the entry's row`);
  }
  for (const e of x.entries) {
    const tg = m.table_groups[e.group];
    if (EXCLUDED_GROUPS.includes(e.group) || EXCLUDED_KEY.test(e.key) || !tg) continue;
    const els = tg.elements;
    if (!m.rows.some((r) => r.key === e.key && els.includes(r.element))) out.push(`${e.group}/${e.key}: extract entry with no row`);
  }
  for (const r of m.rows.filter((q) => q.status === 'mock_only')) if (!mo.has(r.key)) out.push(`${id(r)}: mock_only key not in the extract list`);
  return out;
}
/** M4: the legacy count equals the shrink-only pin and legacy_max; each legacy source resolves in page-text.json or the declaration. */
function m4(m: Manifest): string[] {
  const out: string[] = [];
  const legacy = m.rows.filter((r) => r.status === 'legacy');
  if (legacy.length !== LEGACY_PIN || m.legacy_max !== LEGACY_PIN) out.push(`legacy ${legacy.length}, legacy_max ${m.legacy_max}, pin ${LEGACY_PIN}`);
  for (const r of legacy) {
    const ok = r.kind === 'content' ? r.source === `page-text:${r.key}` && r.key in texts : r.source.startsWith('decl:') && declPaths.has(r.source.slice(5));
    if (!ok) out.push(`${id(r)}: source does not resolve`);
  }
  return out;
}
/** M5: the position rows equal the ad contract's caller_resolved_slots, as table rows naming a row the table marks ruled (ad); no v33.ad row. */
function m5(m: Manifest, x: KeyExtract): string[] {
  const out: string[] = [];
  const pos = m.rows.filter((r) => r.kind === 'position');
  if (JSON.stringify(pos.map((r) => r.key)) !== JSON.stringify(slots)) out.push(`positions ${pos.map((r) => r.key).join(',')}`);
  for (const r of pos) if (r.element !== 'ad' || r.status !== 'table' || r.source !== `FIELD-TABLE-v34.md ${x.ad_ruled_rows[0]} · ad`) out.push(`${id(r)}: not a table row on the ruled ad row`);
  if (m.rows.some((r) => EXCLUDED_KEY.test(r.key))) out.push('a v33.ad row');
  return out;
}
/** M6 (standard M7): every string, $comment aside, is a key, a fixed source or a pinned value; spaces only in $comment, source and the cost fields. */
function m6(m: Manifest, x: KeyExtract): string[] {
  const out: string[] = [];
  const walk = (v: unknown, at: string): void => {
    if (typeof v === 'string') {
      if (at.endsWith('.$comment')) return;
      if (at.endsWith('.source')) { if (!SOURCE_RE.test(v)) out.push(`${at}: source outside the fixed pattern`); return; }
      if (v.includes(' ') && !COST_RE.test(v)) out.push(`${at}: a space outside source and the cost fields`);
      if (at.endsWith('.key') && !KEY_RE.test(v) && !COST_RE.test(v)) out.push(`${at}: key outside the grammar`);
      return;
    }
    if (Array.isArray(v)) v.forEach((e, i) => walk(e, `${at}[${i}]`));
    else if (v && typeof v === 'object') for (const [k, e] of Object.entries(v)) walk(e, `${at}.${k}`);
  };
  walk(m, 'manifest');
  walk(x, 'extract');
  return out;
}
/** M7: each table_groups pair is stated in report-page.json standard.$comment, or is one of the three A4 label-data groups. */
function m7(m: Manifest): string[] {
  const out: string[] = [];
  const comment: string = page.standard.$comment;
  const LABEL_DATA: Record<string, string> = { bubble: 'title', chips: 'title', blueprints: 'concepts' };
  for (const [tag, g] of Object.entries(m.table_groups)) {
    if (g.basis === 'a4_label_data') { if (LABEL_DATA[tag] !== g.elements.join()) out.push(`${tag}: not an A4 label-data group`); continue; }
    if (g.basis !== 'standard_comment' || !new RegExp(` to ${g.elements.join(' plus ')}(?![a-z_])`).test(comment)) out.push(`${tag}: not in standard.$comment`);
  }
  return out;
}

describe('the mock manifest and its key extract (MF-149 C1)', () => {
  const bytes = (): Buffer => fs.readFileSync(path.join(ROOT, EXT));
  it('M1 shape: six closed fields, keyed by element and key, sorted, no option field; red on an extra field, an unknown element, a duplicate', () => {
    expect(m1(manifest())).toEqual([]);
    const a = manifest(); (a.rows[0] as Json).option = 'o1';
    expect(m1(a).join('\n')).toMatch(/fields .*option/);
    const b = manifest(); b.rows.push(createMockManifestRow({ element: 'gallery', key: 'zz.z' }));
    expect(m1(b).join('\n')).toContain('gallery/zz.z: unknown element');
    const c = manifest(); c.rows.push({ ...(c.rows.at(-1) as ManifestRow) });
    expect(m1(c).join('\n')).toContain('twice');
  });
  it('M2 pins: the mock sha, the table sha (the RR-1303 Reading) and the built extract sha; red on a planted pin', () => {
    expect(m2(manifest(), extract(), bytes())).toEqual([]);
    const a = manifest(); a.field_table.sha256 = '0'.repeat(64);
    expect(m2(a, extract(), bytes())).toContain('table pin');
    expect(m2(manifest(), extract(), Buffer.from('{}'))).toContain('extract pin');
  });
  it('M3 closure against the extract: table rows name an entry under their element; every in-scope entry has a row; red on an unlisted table row', () => {
    expect(m3(manifest(), extract())).toEqual([]);
    const a = manifest(); a.rows.push(createMockManifestRow({ element: 'concepts', key: 'zz.unlisted', status: 'table', source: 'FIELD-TABLE-v34.md option-1 · concepts', owner: null }));
    expect(m3(a, extract())).toContain('concepts/zz.unlisted: table row with no extract entry under its element');
    const b = manifest(); b.rows = b.rows.filter((r) => !(r.element === 'concepts' && r.key === 'v32.build'));
    expect(m3(b, extract())).toContain('concepts/v32.build: extract entry with no row');
    const c = manifest(); c.rows.push(createMockManifestRow({ element: 'size', key: 'zz.mo', status: 'mock_only', source: 'FIELD-TABLE-v34.md mock-only keys · panel' }));
    expect(m3(c, extract())).toContain('size/zz.mo: mock_only key not in the extract list');
  });
  it('M4 legacy: the count is pinned shrink-only and every source resolves; red on a grown count and an unresolved source', () => {
    expect(m4(manifest())).toEqual([]);
    const a = manifest(); a.rows.push(createMockManifestRow()); a.legacy_max += 1;
    expect(m4(a).join('\n')).toContain(`pin ${LEGACY_PIN}`);
    const b = manifest();
    const f = b.rows.find((r) => r.status === 'legacy' && r.kind === 'field');
    if (f) f.source = 'decl:zz.none';
    expect(m4(b).join('\n')).toContain('source does not resolve');
  });
  it('M5 ad: position rows equal caller_resolved_slots on the ruled ad row; no v33.ad row; red on a missing position and a planted v33.ad row', () => {
    expect(m5(manifest(), extract())).toEqual([]);
    const a = manifest(); a.rows = a.rows.filter((r) => r.key !== 'ad_position_4');
    expect(m5(a, extract()).join('\n')).toContain('positions');
    const b = manifest(); b.rows.push(createMockManifestRow({ element: 'ad', key: 'v33.ad.zz', status: 'mock_only' }));
    expect(m5(b, extract())).toContain('a v33.ad row');
  });
  it('M6 closed grammar (standard M7): keys and pins only; red on a planted space and a source outside the pattern', () => {
    expect(m6(manifest(), extract())).toEqual([]);
    const a = extract(); (a.entries[0] as Json).key = 'zz key';
    expect(m6(manifest(), a).join('\n')).toContain('a space outside source and the cost fields');
    const b = manifest(); (b.rows[0] as Json).source = 'free words';
    expect(m6(b, extract()).join('\n')).toContain('source outside the fixed pattern');
  });
  it('M7 table_groups: each pair is in standard.$comment or an A4 label-data group; red on a planted group', () => {
    expect(m7(manifest())).toEqual([]);
    const a = manifest(); a.table_groups.zz = { elements: ['ad'], basis: 'a4_label_data' };
    expect(m7(a)).toContain('zz: not an A4 label-data group');
    const c = manifest(); c.table_groups.size = { elements: ['lot'], basis: 'standard_comment' };
    expect(m7(c)).toContain('size: not in standard.$comment');
  });
});
