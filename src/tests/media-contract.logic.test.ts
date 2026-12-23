// 🔗 SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md §6.5 (dated note 2026-11-09)
//             docs/specs/00-architecture/114_rls_policy_catalog.md §6 (dated notes 2026-11-09)
//             FE-31 (surface conformance: request schemas in MF-42's keyword subset)
//
// T2 (MF-37 plan.v3 §4): the media contract scripts/surfaces/_schema/media-contract.json and its reader
// src/lib/media/contract.ts. Closed kinds and MIME set (no SVG); the object path carries the asset id and
// no user segment; the bucket is private; alt required for both kinds; request_schema and delete_schema use
// only the keyword subset and compile under z.fromJSONSchema; scenario_key enum = row-presentation keys
// (both ways); kind enum = kinds; the five limit keys exist in the seed; the seed max fits the request
// limit; the strict data-URL decode. Each RED plant is an in-memory copy, never a file edit.
// task-485 (MF-130; RR-0874 three kinds of picture, RR-0991 the picture place "option and house type (roof type)"): the blueprint kind,
// the main and concept roles and their rule keys (joined to report-images.json selectors plus frame), the frame and lot-size band enums
// joined to report-images.json, the scenario_key enum joined to the picture place list (picture_keys) both ways, the all-or-none rule set,
// and an alt with braces refused.

import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { z } from 'zod';
import {
  CONTRACT,
  MediaDecodeError,
  decodeDataUrl,
  maxRequestBytes,
  readMediaLimits,
  LIMIT_KEYS,
  MediaLimitsMissingError,
  pathFor,
  requestValidator,
  deleteValidator,
  schemaKeywordViolations,
} from '@/lib/media/contract';

const ROOT = path.resolve(__dirname, '../..');
const readJson = (rel: string) => JSON.parse(fs.readFileSync(path.join(ROOT, rel), 'utf-8')) as Record<string, unknown>;
const IMAGES = readJson('scripts/surfaces/_schema/report-images.json') as Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any -- JSON under test
const REPORT_PAGE = readJson('scripts/surfaces/_schema/report-page.json') as { sections: Array<{ id: string; kind: string }> };
const BUILDING_TYPES = readJson('scripts/seeds/bylaw/building-types.json') as { rows: Array<{ id: string }> };
type PictureKey = { key: string; option: string; house_type: string; form: string | null; words: string; view?: string; side_row?: string; tuner_row?: string; pick?: string | null };
const PICTURE_KEYS = (IMAGES.picture_keys ?? []) as PictureKey[];
const SCENARIO = 'o1/detached_house/pitched';
const SEED = readJson('scripts/seeds/logic_variables.json') as Record<string, { default: number; max?: number }>;
const REQUEST_LIMIT_BYTES = 4_500_000;
const clone = <T,>(v: T): T => JSON.parse(JSON.stringify(v)) as T;
type Props = Record<string, Record<string, unknown>>;
const props = (s: Record<string, unknown>) => s.properties as Props;

const PNG = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 13]);
const JPEG = Buffer.from([0xff, 0xd8, 0xff, 0xe0, 0, 16, 0x4a, 0x46]);
const WEBP = Buffer.concat([Buffer.from('RIFF'), Buffer.from([4, 0, 0, 0]), Buffer.from('WEBPVP8 ')]);
const url = (mime: string, b: Buffer, name = '') => `data:${mime}${name};base64,${b.toString('base64')}`;
const ASSET = '3f2504e0-4f89-41d3-9a0c-0305e82c3301';

/** The contract-level checks T2 asserts, as one function so a planted copy can be run through it. */
function contractFindings(c: typeof CONTRACT): string[] {
  const f: string[] = [];
  const kinds = Object.keys(c.kinds).sort();
  if (JSON.stringify(kinds) !== JSON.stringify(['ad_creative', 'blueprint', 'report_image'])) f.push(`kinds ${kinds}`);
  // task-485: each role's rule keys are selector ids of its list (main: selectors; concept: concept_selectors) or frame.
  const roles = (c as unknown as { roles?: Record<string, { rule_keys: string[]; optional_keys?: string[] }> }).roles ?? {};
  if (JSON.stringify(Object.keys(roles).sort()) !== JSON.stringify(['concept', 'main'])) f.push(`roles ${Object.keys(roles)}`);
  const ids = (list: Array<{ id: string }>) => list.map((s) => s.id);
  const allowed: Record<string, string[]> = { main: [...ids(IMAGES.selectors), 'frame'], concept: ids(IMAGES.concept_selectors) };
  for (const [role, r] of Object.entries(roles)) {
    for (const k of r.rule_keys ?? []) if (!(allowed[role] ?? []).includes(k)) f.push(`rule key ${role}.${k} not a selector`);
    for (const k of r.optional_keys ?? []) if (!(r.rule_keys ?? []).includes(k)) f.push(`optional key ${role}.${k} not a rule key`);
  }
  const p = props(c.request_schema);
  if (JSON.stringify(p.frame?.enum) !== JSON.stringify(IMAGES.frames?.ids)) f.push('frame enum != report-images frames');
  if (JSON.stringify(p.lot_size_band?.enum) !== JSON.stringify(IMAGES.bands.lot_size.ids)) f.push('lot_size_band enum != report-images bands');
  const mimes = Object.keys(c.ext_by_mime).sort();
  if (JSON.stringify(mimes) !== JSON.stringify(['image/jpeg', 'image/png', 'image/webp'])) f.push(`mimes ${mimes}`);
  if (mimes.some((m) => m.includes('svg'))) f.push('svg');
  if (!c.path_template.includes('{asset_id}') || /uid|user/.test(c.path_template)) f.push('path_template');
  if (c.bucket.public !== false) f.push('bucket public');
  for (const [k, v] of Object.entries(c.kinds)) if (v.alt_required !== true) f.push(`alt not required for ${k}`);
  for (const [name, s] of [['request', c.request_schema], ['delete', c.delete_schema]] as const) {
    f.push(...schemaKeywordViolations(s).map((v) => `${name} ${v}`));
    try {
      z.fromJSONSchema(s as Parameters<typeof z.fromJSONSchema>[0]);
    } catch (e) {
      f.push(`${name} does not compile: ${String(e)}`);
    }
  }
  const kindEnum = (props(c.request_schema).kind!.enum as string[]).slice().sort();
  if (JSON.stringify(kindEnum) !== JSON.stringify(kinds)) f.push('kind enum != kinds');
  return f;
}

describe('media contract — closed sets and privacy', () => {
  it('the committed contract has no findings', () => {
    expect(contractFindings(CONTRACT)).toEqual([]);
  });

  it('bucket id is surface-media and the path template is {kind}/{asset_id}.{ext}', () => {
    expect(CONTRACT.bucket).toEqual({ id: 'surface-media', public: false });
    expect(CONTRACT.path_template).toBe('{kind}/{asset_id}.{ext}');
    expect(pathFor('report_image', ASSET, 'image/jpeg')).toBe(`report_image/${ASSET}.jpg`);
    expect(() => pathFor('report_image', 'not-a-uuid', 'image/png')).toThrow();
    expect(() => pathFor('report_image', ASSET, 'image/svg+xml')).toThrow();
  });

  it('report_image requires scenario_key and position; ad_creative requires nothing; blueprint requires its concept and place', () => {
    expect(CONTRACT.kinds.report_image!.requires).toEqual(['scenario_key', 'position']);
    expect(CONTRACT.kinds.ad_creative!.requires).toEqual([]);
    expect(CONTRACT.kinds.blueprint).toEqual({ requires: ['concept_asset_id', 'position'], alt_required: true });
  });

  it('task-485 roles: main is chosen by corner, storeys and frame; a concept by corner, storeys and an optional lot-size band', () => {
    const roles = (CONTRACT as unknown as { roles: Record<string, unknown> }).roles;
    expect(roles).toEqual({
      main: { rule_keys: ['corner', 'storeys', 'frame'] },
      concept: { rule_keys: ['corner', 'storeys', 'lot_size_band'], optional_keys: ['lot_size_band'] },
    });
  });

  it('RED plants: public bucket, svg MIME, a uid path segment, a third kind, alt optional', () => {
    const plants: Array<[string, (c: typeof CONTRACT) => void]> = [
      ['bucket public', (c) => { c.bucket.public = true; }],
      ['svg', (c) => { c.ext_by_mime['image/svg+xml'] = 'svg'; }],
      ['path_template', (c) => { c.path_template = '{uid}/{kind}/{asset_id}.{ext}'; }],
      ['kinds', (c) => { c.kinds.banner = { requires: [], alt_required: true }; }],
      ['alt not required', (c) => { c.kinds.ad_creative!.alt_required = false; }],
      ['not a selector', (c) => { (c as unknown as { roles: Record<string, { rule_keys: string[] }> }).roles.main!.rule_keys.push('style'); }],
      ['frame enum', (c) => { props(c.request_schema).frame!.enum = ['phone']; }],
      ['lot_size_band enum', (c) => { props(c.request_schema).lot_size_band!.enum = ['small']; }],
    ];
    for (const [needle, plant] of plants) {
      const c = clone(CONTRACT);
      plant(c);
      expect(contractFindings(c).join('|'), needle).toContain(needle);
    }
  });
});

describe('media contract — request_schema and delete_schema', () => {
  it('RED: a `format: data-url` keyword is refused by the subset check', () => {
    const c = clone(CONTRACT);
    props(c.request_schema).file!.format = 'data-url';
    expect(contractFindings(c)).toContain('request #/properties/file: format');
  });

  it('RED: an if/then conditional is refused (subset check and z.fromJSONSchema both)', () => {
    const c = clone(CONTRACT);
    c.request_schema.if = { properties: { kind: { const: 'report_image' } } };
    c.request_schema.then = { required: ['scenario_key'] };
    const f = contractFindings(c).join('|');
    expect(f).toContain('request #: if');
    expect(f).toContain('request does not compile');
  });

  it('RED: additionalProperties true is refused', () => {
    const c = clone(CONTRACT);
    c.delete_schema.additionalProperties = true;
    expect(contractFindings(c).join('|')).toContain('delete #: additionalProperties must be false');
  });

  it('request properties and required are exactly the contract', () => {
    expect(Object.keys(props(CONTRACT.request_schema)).sort()).toEqual(
      ['alt', 'concept_asset_id', 'corner', 'file', 'frame', 'kind', 'lot_size_band', 'position', 'role', 'scenario_key', 'storeys'],
    );
    expect(CONTRACT.request_schema.required).toEqual(['kind', 'alt', 'file']);
    expect(CONTRACT.delete_schema.required).toEqual(['asset_id', 'confirm']);
  });

  it('scenario_key enum equals the picture keys of report-images.json, both ways', () => {
    const enumKeys = (props(CONTRACT.request_schema).scenario_key!.enum as string[]).slice().sort();
    const pictureKeys = PICTURE_KEYS.map((p) => p.key).sort();
    expect(pictureKeys.length).toBeGreaterThan(0);
    expect(enumKeys.filter((k) => !pictureKeys.includes(k))).toEqual([]);
    expect(pictureKeys.filter((k) => !enumKeys.includes(k))).toEqual([]);
  });

  // task-126 (C7, dated 2026-12-22; K3): + the /side twins of the five kept places (the twin of o7's addition leads with its own o7); prior five entries.
  const KEPT_O7: Record<string, string> = {
    'o7/renovation_addition/back_and_up': 'o9', 'o7/renovation_expand': 'o10', 'o7/renovation_interior': 'o11', 'o7/renovation_basement_underpinned': 'o12', 'o7/renovation_basement_finish': 'o13',
    'o7/renovation_addition/back_and_up/side': 'o9', 'o7/renovation_expand/side': 'o10', 'o7/renovation_interior/side': 'o11', 'o7/renovation_basement_underpinned/side': 'o12', 'o7/renovation_basement_finish/side': 'o13',
  };
  const placeProblems = (p: (typeof PICTURE_KEYS)[number]): string[] => {
    const kept = p.key in KEPT_O7;
    const lead = kept ? 'o7' : p.option;
    const out: string[] = [];
    if (kept && p.option !== KEPT_O7[p.key]) out.push('option');
    if (p.key !== [lead, p.house_type, p.form, p.view].filter((x) => x !== null && x !== undefined).join('/')) out.push('key');
    if (!p.words.startsWith(`Option ${lead.slice(1)} · `)) out.push('words');
    return out;
  };
  it('the picture place list joins both ways: option ids, house types and forms (RR-0991)', () => {
    const optionIds = REPORT_PAGE.sections.filter((s) => s.kind === 'option').map((s) => s.id);
    const types = BUILDING_TYPES.rows.map((r) => r.id);
    // o6's house type has no building-types id yet (Option 6 held, RR-0060, MB-107; owner task-135): only this one key passes without it.
    const PENDING_TYPE = new Set(['o6/detached_house_laneway_suite/suite_2', 'o6/detached_house_laneway_suite/suite_1']);
    const FORMS = ['pitched', 'flat_or_shallow_roof', 'suite_2', 'suite_1', 'back', 'back_and_up'];
    for (const p of PICTURE_KEYS) {
      expect(optionIds, p.key).toContain(p.option);
      if (!PENDING_TYPE.has(p.key)) expect(types, p.key).toContain(p.house_type);
      if (p.form !== null) expect(FORMS, p.key).toContain(p.form);
      // task-525 (MF-135 C7, dated 2026-12-11; plan C7 (b)): a From the side key is the main key's parts plus its view (o1/detached_house/pitched/side).
      // task-138 (MF-141, dated 2026-12-20; plan 3.5, acceptance 1; RR-0991, RR-1049, RR-1225; ruling Sonnet-Route-138-C4): five places keep their stored o7/ key and "Option 7 · " words while their option is o9 to o13 (no stored picture, help text or enum is renamed); every other key still equals its own option.
      expect(placeProblems(p), p.key).toEqual([]);
    }
    expect([...new Set(PICTURE_KEYS.map((p) => p.option))].sort()).toEqual(optionIds.slice().sort());
    expect(PICTURE_KEYS.filter((p) => !p.key.startsWith(`${p.option}/`)).map((p) => p.key).sort()).toEqual(Object.keys(KEPT_O7).sort());
    expect(PICTURE_KEYS.filter((p) => p.house_type === 'detached_house_laneway_suite').map((p) => p.key).sort()).toEqual([...PENDING_TYPE].sort());
    // Options 3 and 8 share detached_houseplex; the option id leads every key, so they never share one (RR-0924, RR-0983).
    expect(new Set(PICTURE_KEYS.map((p) => p.key)).size).toBe(PICTURE_KEYS.length);
  });
  it('RED (planted): a key that leads with another option is refused unless it is one of the five kept o7 places with its own option', () => {
    const kept = PICTURE_KEYS.find((p) => p.key === 'o7/renovation_expand')!;
    expect(placeProblems(kept)).toEqual([]);
    expect(placeProblems({ ...kept, option: 'o9' })).toContain('option');
    expect(placeProblems({ ...PICTURE_KEYS[0]!, option: 'o9' })).toContain('key');
    expect(placeProblems({ ...PICTURE_KEYS[0]!, words: 'Option 9 · Planted' })).toContain('words');
  });

  // task-525 (MF-135 C7, dated 2026-12-11; plan C7 (b); grounder Sonnet-C7-G525 ruling B): the From the side keys. Old-red: no key had a view before C7.
  // task-126 (C7, dated 2026-12-22; K2): + the six renovation mains (the o7/ keys); prior title "one per main key of Options 1 to 5", prior side_row list ending '5b'.
  it('the From the side keys: one per main key of Options 1 to 5 and of the six renovation places, view side, the main pick, a side_row of the tuner side and no tuner_row', () => {
    const side = PICTURE_KEYS.filter((p) => p.view === 'side');
    const mains = PICTURE_KEYS.filter((p) => p.view === undefined && (['o1', 'o2', 'o3', 'o4', 'o5'].includes(p.option) || p.key.startsWith('o7/')));
    expect(side.map((p) => p.key)).toEqual(mains.map((p) => `${p.key}/side`));
    expect(side.map((p) => p.side_row)).toEqual(['1', '2', '3', '3', '4', '4', '5', '5b', '7', 'r5', 'r4', 'r3', 'r2', 'r1']);
    expect(side.map((p) => p.pick)).toEqual(mains.map((p) => p.pick));
    expect(side.filter((p) => p.tuner_row !== undefined)).toEqual([]);
    expect(side.every((p, i) => p.words === `${mains[i]!.words} · From the side`)).toBe(true);
    expect(PICTURE_KEYS.filter((p) => p.view !== undefined && p.view !== 'side')).toEqual([]);
  });

  it('task-485 rule sets: none named parses; a partial set is refused naming the missing keys; a band-less concept parses', () => {
    const file = url('image/png', PNG);
    const main = { kind: 'report_image', alt: 'a', file, scenario_key: SCENARIO, position: 0 };
    expect(requestValidator.safeParse(main).success).toBe(true);
    expect(requestValidator.safeParse({ ...main, role: 'main', corner: true, storeys: 3, frame: 'phone' }).success).toBe(true);
    const partial = requestValidator.safeParse({ ...main, corner: true, frame: 'desktop' });
    expect(partial.success).toBe(false);
    expect(JSON.stringify(partial.error?.issues)).toContain('storeys');
    expect(requestValidator.safeParse({ ...main, role: 'concept', corner: false, storeys: 2 }).success).toBe(true);
    expect(requestValidator.safeParse({ ...main, role: 'concept', corner: false, storeys: 2, lot_size_band: '1000_2000' }).success).toBe(true);
    expect(requestValidator.safeParse({ ...main, role: 'concept', corner: false, storeys: 2, frame: 'phone' }).success).toBe(false);
    expect(requestValidator.safeParse({ ...main, lot_size_band: '1000_2000', corner: true, storeys: 2, frame: 'phone' }).success).toBe(false);
  });

  // task-126 (C2, plan section 5 S1; dated 2026-12-22): storeys is the contract enum [2, 3, 4], the storey sets the report selects from (report-images.json
  // storey_sets); 1, 5 and 9 are refused for a main key, a side key and a concept key. Prior: the range 1 to 9.
  it('S1 storeys outside 2, 3, 4 is refused for a main, a side and a concept key; 2, 3 and 4 pass', () => {
    const file = url('image/png', PNG);
    const side = PICTURE_KEYS.find((p) => p.view === 'side')!.key; // the side keys exist (the side key test above pins them)
    const bodies = [
      (n: number) => ({ kind: 'report_image', alt: 'a', file, scenario_key: SCENARIO, position: 0, role: 'main', corner: true, storeys: n, frame: 'phone' }),
      (n: number) => ({ kind: 'report_image', alt: 'a', file, scenario_key: side, position: 0, role: 'main', corner: false, storeys: n, frame: 'desktop' }),
      (n: number) => ({ kind: 'report_image', alt: 'a', file, scenario_key: SCENARIO, position: 1, role: 'concept', corner: false, storeys: n }),
    ];
    for (const body of bodies) {
      for (const n of [1, 5, 9]) {
        const r = requestValidator.safeParse(body(n));
        expect(r.success, String(n)).toBe(false);
        expect(JSON.stringify(r.error?.issues), String(n)).toContain('storeys');
      }
      for (const n of [2, 3, 4]) expect(requestValidator.safeParse(body(n)).success, String(n)).toBe(true);
    }
    // the enum is the storey sets; minimum and maximum stay at its ends so the admin form keeps its bound errors.maximum sentence (Use a smaller number.)
    expect(props(CONTRACT.request_schema).storeys).toEqual({ type: 'integer', enum: IMAGES.storey_sets, minimum: IMAGES.storey_sets[0], maximum: IMAGES.storey_sets.at(-1) });
  });

  it('task-485 blueprints and ads: their own fields only, named when refused; an alt with braces is refused', () => {
    const file = url('image/png', PNG);
    const bp = { kind: 'blueprint', alt: 'Plan', file, concept_asset_id: ASSET, position: 1 };
    expect(requestValidator.safeParse(bp).success).toBe(true);
    expect(requestValidator.safeParse({ ...bp, concept_asset_id: 'not-a-uuid' }).success).toBe(false);
    for (const [field, extra] of [['scenario_key', { scenario_key: SCENARIO }], ['storeys', { storeys: 3 }], ['role', { role: 'concept' }]] as const) {
      const r = requestValidator.safeParse({ ...bp, ...extra });
      expect(r.success, field).toBe(false);
      expect(JSON.stringify(r.error?.issues), field).toContain(field);
    }
    for (const [field, extra] of [['corner', { corner: true }], ['frame', { frame: 'phone' }], ['concept_asset_id', { concept_asset_id: ASSET }]] as const) {
      const r = requestValidator.safeParse({ kind: 'ad_creative', alt: 'a', file, ...extra });
      expect(r.success, field).toBe(false);
      expect(JSON.stringify(r.error?.issues), field).toContain(field);
    }
    expect(requestValidator.safeParse({ kind: 'ad_creative', alt: 'Hero {name}', file }).success).toBe(false);
    expect(requestValidator.safeParse({ ...bp, position: undefined }).success).toBe(false);
  });

  it('the validator applies the kind requires and the schema bounds', () => {
    const file = url('image/png', PNG);
    expect(requestValidator.safeParse({ kind: 'ad_creative', alt: 'a', file }).success).toBe(true);
    expect(requestValidator.safeParse({ kind: 'report_image', alt: 'a', file }).success).toBe(false);
    const sk = SCENARIO;
    expect(requestValidator.safeParse({ kind: 'report_image', alt: 'a', file, scenario_key: sk, position: 0 }).success).toBe(true);
    for (const bad of [
      { kind: 'ad_creative', alt: '', file },
      { kind: 'ad_creative', alt: 'a', file, extra: 1 },
      { kind: 'ad_creative', alt: 'a', file: 'data:image/svg+xml;base64,AA==' },
      { kind: 'report_image', alt: 'a', file, scenario_key: sk, position: -1 },
      { kind: 'report_image', alt: 'a', file, scenario_key: sk, position: 1.5 },
      { kind: 'report_image', alt: 'a', file, scenario_key: 'nope', position: 0 },
    ]) {
      expect(requestValidator.safeParse(bad).success, JSON.stringify(bad)).toBe(false);
    }
    expect(deleteValidator.safeParse({ asset_id: ASSET, confirm: 'x' }).success).toBe(true);
    expect(deleteValidator.safeParse({ asset_id: ASSET, confirm: '' }).success).toBe(false);
    expect(deleteValidator.safeParse({ asset_id: ASSET }).success).toBe(false);
  });
});

describe('media contract — limits', () => {
  it('the five limit keys exist in the logic_variables seed', () => {
    expect(Object.keys(CONTRACT.limits).sort()).toEqual(
      ['list_cache_seconds', 'list_page_max', 'max_bytes', 'signed_url_ttl_seconds', 'storage_timeout_ms'],
    );
    for (const key of Object.values(CONTRACT.limits)) expect(SEED[key], key).toBeDefined();
  });

  it('the seed max upload, base64-encoded plus 64 KiB, stays under the 4.5 MB request limit', () => {
    const max = SEED[CONTRACT.limits.max_bytes]!.max!;
    expect(maxRequestBytes({ max_bytes: max })).toBeLessThan(REQUEST_LIMIT_BYTES);
    expect(SEED[CONTRACT.limits.max_bytes]!.default).toBeLessThanOrEqual(max);
  });

  it('RED: a 5,000,000 max does not fit', () => {
    expect(maxRequestBytes({ max_bytes: 5_000_000 })).toBeGreaterThanOrEqual(REQUEST_LIMIT_BYTES);
  });
  // Security OUTPUT seat F1 (2026-11-09): the live values are refused outside the seed's [min, max], fail closed.
  const fakeDb = (over: Record<string, number>) => ({
    query: async () => ({ rows: Object.values(LIMIT_KEYS).map((k) => ({ variable_key: k, variable_value: over[k] ?? SEED[k]!.default })) }),
  }) as unknown as Parameters<typeof readMediaLimits>[0];
  it('readMediaLimits returns the seed defaults when the rows hold them; LIMIT_KEYS equals the contract limits', async () => {
    expect(LIMIT_KEYS).toEqual(CONTRACT.limits);
    expect((await readMediaLimits(fakeDb({}))).max_bytes).toBe(SEED[LIMIT_KEYS.max_bytes]!.default);
  });
  it('RED: a 3,000,001-byte cap and a one-day signed-URL TTL are refused (fail closed)', async () => {
    await expect(readMediaLimits(fakeDb({ [LIMIT_KEYS.max_bytes]: 3_000_001 }))).rejects.toBeInstanceOf(MediaLimitsMissingError);
    await expect(readMediaLimits(fakeDb({ [LIMIT_KEYS.signed_url_ttl_seconds]: 86_400 }))).rejects.toThrow('media_signed_url_ttl_seconds');
  });
});

describe('decodeDataUrl — strict', () => {
  it('accepts png, jpeg and webp, plain and with RJSF ;name=', () => {
    expect(decodeDataUrl(url('image/png', PNG))).toMatchObject({ mime: 'image/png', ext: 'png' });
    expect(decodeDataUrl(url('image/jpeg', JPEG, ';name=photo%201.jpg'))).toMatchObject({ mime: 'image/jpeg', ext: 'jpg' });
    expect(decodeDataUrl(url('image/webp', WEBP)).bytes.equals(WEBP)).toBe(true);
  });

  const rejects: Array<[string, string, string]> = [
    ['missing ;base64,', `data:image/png,${PNG.toString('base64')}`, 'shape'],
    ['odd ;name= (a quote/semicolon smuggle)', `data:image/png;name=a";x=1;base64,${PNG.toString('base64')}`, 'shape'],
    ['invalid base64 chars', 'data:image/png;base64,iVBO$$==', 'shape'],
    ['bad base64 length', 'data:image/png;base64,iVBORw0', 'base64'],
    ['non-canonical base64 padding bits', 'data:image/png;base64,iVBORw1=', 'base64'],
    ['empty payload', 'data:image/png;base64,', 'empty'],
    ['svg MIME', url('image/svg+xml', PNG), 'mime'],
    ['MIME says png, bytes are jpeg', url('image/png', JPEG), 'magic'],
    ['MIME says webp, RIFF but not WEBP', url('image/webp', Buffer.concat([Buffer.from('RIFF'), Buffer.alloc(4), Buffer.from('WAVE')])), 'magic'],
    ['not a data URL', 'https://example.test/a.png', 'shape'],
  ];
  for (const [label, input, reason] of rejects) {
    it(`rejects: ${label}`, () => {
      let caught: unknown;
      try {
        decodeDataUrl(input);
      } catch (e) {
        caught = e;
      }
      expect(caught).toBeInstanceOf(MediaDecodeError);
      expect((caught as MediaDecodeError).reason).toBe(reason);
    });
  }
});

// task-485 (MF-130) departure rulings 1 and 2 (2026-12-10, grounder Sonnet-Depart-G485; AC #10 "offers each picture place from the closed list, in words";
// card: the confirm step says a concept delete removes its blueprints). The picture place is a text field (MF-37 form), so its help lists every place
// key with its words, built from picture_keys in list order; the delete confirm help covers both kinds. The admin goldens carry content keys, not words.
const UPLOAD_TEXT = readJson('scripts/surfaces/parcel_admin/F08/surfaces/admin_media_upload.content.json') as Record<string, string>;
const DELETE_TEXT = readJson('scripts/surfaces/parcel_admin/F08/surfaces/admin_media_delete.content.json') as Record<string, string>;
/** The picture place help as built from the list: one lead sentence, then every place "key (words)", in list order. */
const placeHelpOf = (keys: PictureKey[]): string => `For a main picture or a 3D concept, type one picture place key. The places: ${keys.map((k) => `${k.key} (${k.words})`).join('; ')}.`;
const placeHelpProblems = (help: string, keys: PictureKey[]): string[] =>
  keys.filter((k) => !help.includes(`${k.key} (${k.words})`)).map((k) => `picture place ${k.key} is not in the help`).concat(help === placeHelpOf(keys) ? [] : ['the help is not the one built from picture_keys']);
describe('task-485 the admin help words (departure rulings 1 and 2)', () => {
  it('the picture place help lists every picture place key with its words, built from picture_keys in list order', () => {
    // task-525 (MF-135 C7, dated 2026-12-11; grounder Sonnet-Admin-G525 ruling B 1): + the eight From the side keys, so the help lists them last; prior pin 18.
    // task-126 (C7, dated 2026-12-22; K5): + the six renovation side twins; prior pin 26.
    expect(PICTURE_KEYS.length).toBe(32);
    expect(placeHelpProblems(UPLOAD_TEXT['admin_media_upload.help.scenario_key'] as string, PICTURE_KEYS)).toEqual([]);
  });
  it('RED (planted): a picture_keys entry missing from the help, or a list entry the help does not carry, is caught', () => {
    const help = UPLOAD_TEXT['admin_media_upload.help.scenario_key'] as string;
    const dropped = help.replace(`; ${PICTURE_KEYS[3]!.key} (${PICTURE_KEYS[3]!.words})`, '');
    expect(placeHelpProblems(dropped, PICTURE_KEYS)).toContain(`picture place ${PICTURE_KEYS[3]!.key} is not in the help`);
    const more = [...PICTURE_KEYS, { key: 'o9/planted/form', option: 'o9', house_type: 'planted', form: 'form', words: 'Option 9 · Planted' }];
    expect(placeHelpProblems(help, more)).toContain('picture place o9/planted/form is not in the help');
  });
  it('the delete confirm help says a concept delete also deletes its linked blueprints, for both kinds', () => {
    expect(DELETE_TEXT['admin_media_delete.help.confirm']).toBe('This deletes the picture and its file. Deleting a concept also deletes its linked blueprints. It cannot be undone.');
  });
});
