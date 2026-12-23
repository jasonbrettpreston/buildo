// SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md 11a.7 (dated note 2026-12-22, task-126) and §6.5 (dated note 2026-11-09)
//
// task-126 (C4; plan section 3d and 3f; RR-1264, RR-1269, RR-1329): scripts/surfaces/media-import.ts, the admin batch import, I1 to I18.
// Tiny images are generated here with the installed sharp (loaded by computed specifier, as the tool and brand-images.ts do); folders come
// from fs.mkdtemp under os.tmpdir, never a scratch folder; the names are in-repo samples. No database: the db, the transaction and storage
// are fakes on one call log. I6 runs the real POST handler on the admin-media.infra fakes and compares its row with the import's.
import { describe, it, expect, vi, beforeEach } from 'vitest';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import type { NextRequest } from 'next/server';

const h = vi.hoisted(() => ({ log: [] as string[], poolQuery: vi.fn(), clientQuery: vi.fn(), upload: vi.fn(), remove: vi.fn() }));
vi.mock('@/lib/db/client', () => ({
  pool: { query: h.poolQuery },
  withTransaction: vi.fn(async (fn: (c: unknown) => Promise<unknown>) => {
    h.log.push('BEGIN');
    try {
      const out = await fn({ query: h.clientQuery });
      h.log.push('COMMIT');
      return out;
    } catch (e) {
      h.log.push('ROLLBACK');
      throw e;
    }
  }),
}));
vi.mock('@/lib/auth/verify-admin', () => ({ verifyAdminAuth: vi.fn(async () => ({ uid: '11111111-2222-4333-8444-555555555555', authMethod: 'session' })) }));
vi.mock('@/lib/admin/admin-audit', () => ({ writeAdminAudit: vi.fn(async (p: { action: string }) => void h.log.push(`audit:${p.action}`)) }));
vi.mock('@/lib/admin/analytics', () => ({ track: vi.fn(async () => undefined) }));
vi.mock('@/lib/logger', () => ({ logError: vi.fn((_t: string, _e: unknown, c?: { stage?: string }) => h.log.push(`logError:${c?.stage}`)), logWarn: vi.fn(), logInfo: vi.fn() }));
vi.mock('@sentry/nextjs', () => ({ addBreadcrumb: vi.fn() }));
vi.mock('@/lib/media/storage', async (orig) => ({
  ...(await orig<typeof import('@/lib/media/storage')>()),
  sessionMediaStorage: vi.fn(async () => ({ upload: h.upload, remove: h.remove, signMany: vi.fn() })),
}));

import { withTransaction } from '@/lib/db/client';
import { writeAdminAudit } from '@/lib/admin/admin-audit';
import { MediaStorageError } from '@/lib/media/storage';
import { POST } from '@/app/api/admin/media/route';
import { buildRule } from '@/lib/media/rule';
import RULES from '../../../scripts/surfaces/media-import-rules.json';
import IMAGES from '../../../scripts/surfaces/_schema/report-images.json';
import { CONTRACT } from '@/lib/media/contract';
import { FIND_STORED_CONCEPT_SQL } from '@/lib/media/write';
import {
  KEYS, SHARP_MISSING, conceptAlt, dryRunText, legacyOptions, listInputs, parseName, planFiles, runCli, runExport, runWrite,
  type CliDeps, type Plan, type Sharp, type WriteDeps,
} from '../../../scripts/surfaces/media-import';

const UID = '11111111-2222-4333-8444-555555555555';
const REPO = process.cwd();
const LIMIT = 2_000_000;
const spec = (n: string): string => n;
const loadSharp = async (): Promise<Sharp> => (await import(spec('sharp'))).default as Sharp;
// eslint-disable-next-line @typescript-eslint/no-explicit-any -- sharp is undeclared (next's optional dependency 0.34.5): no types to import
const sharpAny = async (): Promise<any> => (await import(spec('sharp'))).default;
/** A tiny distinct image (random pixels each call, so no two share a sha256, even after lossy coding). */
async function img(fmt: 'png' | 'jpeg' | 'webp', w = 8, h2 = 6): Promise<Buffer> {
  return (await sharpAny())(crypto.randomBytes(w * h2 * 3), { raw: { width: w, height: h2, channels: 3 } })[fmt]().toBuffer();
}
/** A noisy image, larger than the 8x6 ones above. */
async function noise(n: number): Promise<Buffer> {
  return (await sharpAny())(crypto.randomBytes(n * n * 3), { raw: { width: n, height: n, channels: 3 } }).webp().toBuffer();
}
const tmp = (): string => fs.mkdtempSync(path.join(os.tmpdir(), 'media-import-'));
const C = (lot: string, st: number, band: string, p: number, style: string, ext = '.webp', opt = 'o1__') => `concept__${opt}detached_house-pitched__${lot}__${st}storey__${band}__p${p}-${style}${ext}`;
const inp = (file: string, bytes: Buffer | null) => ({ file, bytes });

type Fake = { calls: string[]; deps: WriteDeps; lines: string[]; records: unknown[]; inserts: unknown[][] };
/** One call log over a fake db (taken main places by scenario_key), a fake transaction and fake storage (fails on the named upload number). */
// task-126 C5: stored = the rows the stored-concept read answers; storedRole = the role the concept check reads; takenBp = a taken blueprint place.
function fake(o: { taken?: string[]; failUpload?: number; skipTaken?: boolean; recordFails?: boolean; stored?: Array<{ asset_id: string; alt: string }>; storedRole?: string; takenBp?: boolean } = {}): Fake {
  const calls: string[] = [];
  const lines: string[] = [];
  const records: unknown[] = [];
  let uploads = 0;
  const inserts: unknown[][] = [];
  const query = vi.fn(async (sql: string, params?: unknown[]) => {
    calls.push(sql.trim().split(/\s+/)[0] === 'SELECT' ? 'read' : `write:${sql.trim().split(/\s+/)[0]}`);
    if (sql === FIND_STORED_CONCEPT_SQL) { calls.push('find'); return { rows: o.stored ?? [] }; }
    if (sql.includes('SELECT role FROM media_assets')) return { rows: [{ role: o.storedRole ?? 'concept' }] };
    if (sql.includes("kind = 'blueprint' AND concept_asset_id")) return { rows: o.takenBp ? [{ x: 1 }] : [] };
    if (sql.startsWith('INSERT')) inserts.push(params ?? []);
    if (sql.includes("kind = 'report_image' AND scenario_key")) return { rows: (o.taken ?? []).includes(String(params?.[0])) && params?.[3] === 'main' ? [{ x: 1 }] : [] }; // taken = a stored main picture at that place
    return { rows: [], rowCount: 1 };
  });
  const deps: WriteDeps = {
    db: { query } as unknown as WriteDeps['db'],
    withTx: async (fn) => {
      calls.push('BEGIN');
      try { const r = await fn({ query } as unknown as WriteDeps['db']); calls.push('COMMIT'); return r; } catch (e) { calls.push('ROLLBACK'); throw e; }
    },
    storage: {
      upload: vi.fn(async (p: string) => { uploads += 1; if (uploads === o.failUpload) throw new MediaStorageError('upload', 500); calls.push(`upload:${p.split('/')[0]}`); }),
      remove: vi.fn(async () => void calls.push('remove')),
      signMany: vi.fn(),
    },
    adminUid: UID, maxBytes: LIMIT, skipTaken: o.skipTaken ?? false, print: (l) => lines.push(l), from: '/x', now: () => '2026-12-22T00:00:00Z',
    writeRecord: (r) => { calls.push('record'); if (o.recordFails) throw new Error('disk full'); records.push(r); },
  };
  return { calls, deps, lines, records, inserts };
}
const writes = (f: Fake) => f.calls.filter((c) => c !== 'read');
/** task-126 fix review#2: the sha256 and bytes the picture tool writes per manifest row. */
const shaHex = (b: Buffer): string => crypto.createHash('sha256').update(b).digest('hex');

beforeEach(() => {
  vi.clearAllMocks();
  h.log.length = 0;
  h.clientQuery.mockImplementation(async (sql: string) => { h.log.push(sql.trim().split(/\s+/)[0] as string); return { rows: [], rowCount: 1 }; }); // a SQL text always has a first word
  h.upload.mockImplementation(async () => void h.log.push('upload'));
  h.poolQuery.mockImplementation(async (sql: string) => sql.includes('logic_variables')
    ? { rows: Object.entries({ media_upload_max_bytes: '2000000', media_signed_url_ttl_seconds: '600', media_list_page_max: '200', media_list_cache_seconds: '60', media_storage_timeout_ms: '15000' }).map(([variable_key, variable_value]) => ({ variable_key, variable_value })) }
    : { rows: [] });
});

describe('task-126 media-import: names', () => {
  it('I1 a current-form concept name parses to option, house, form, corner, storeys, band, position and style', () => {
    const r = parseName(C('corner', 3, '2000_3000', 2, 'modern farmhouse'));
    expect(r.ok && r.name).toEqual({ kind: 'concept', option: 'o1', house: 'detached_house', form: 'pitched', corner: true, storeys: 3, band: '2000_3000', position: 2, style: 'modern farmhouse' });
    expect(r.ok && [r.ext, r.mime, r.notes]).toEqual(['.webp', 'image/webp', []]);
  });

  it('I2b a legacy name gains o1__; a detached_houseplex-pitched stem (o3 and o8) is refused; .jpg.jpeg is normalised', () => {
    const r = parseName(C('interior', 2, '1000_2000', 1, 'modern', '.jpg.jpeg', ''));
    expect(r.ok && r.stem).toBe('concept__o1__detached_house-pitched__interior__2storey__1000_2000__p1-modern');
    expect(r.ok && [r.ext, r.notes]).toEqual(['.jpeg', ['doubled extension normalised', 'o1 added (legacy name)']]);
    const plex = parseName('concept__detached_houseplex-pitched__interior__2storey__1000_2000__p1-modern.jpeg');
    expect(plex.ok ? null : plex.reason).toBe('detached_houseplex-pitched matches 2 options (o3, o8); name the option');
    const bp = parseName('blueprint__detached_house-pitched__interior__2storey__1000_2000__p1-modern__b2.png');
    expect(bp.ok && bp.stem).toBe('blueprint__o1__detached_house-pitched__interior__2storey__1000_2000__p1-modern__b2');
  });

  it('I16 the rename rule data matches picture_keys: one option for detached_house plus pitched', () => {
    expect(legacyOptions('detached_house', 'pitched')).toEqual(['o1']);
    expect(legacyOptions('detached_houseplex', 'pitched')).toEqual(['o3', 'o8']);
    expect(RULES.names.blueprint_places).toEqual({ min: 1, max: IMAGES.max_blueprints });
    expect(Object.keys(RULES.names.lots)).toEqual(['corner', 'interior']);
    for (const mime of Object.values(RULES.names.extensions)) expect(CONTRACT.ext_by_mime[mime], mime).toBeDefined();
    expect(KEYS.length).toBe(IMAGES.picture_keys.length);
  });
});

describe('task-126 media-import: the plan and the dry run', () => {
  it('I3 manifest main and side rows become main rows at position 0 with their rule; a stored main at 0 for the same place is refused as taken', async () => {
    const dir = tmp();
    // task-126 fix review#2 (dated 2026-12-23): the rows carry the sha256 and bytes the picture tool writes; prior rows had file and upload only.
    const pngs = [await img('png'), await img('png')] as const;
    const files = [
      { file: 'o1-main.png', sha256: shaHex(pngs[0]), bytes: pngs[0].length, upload: { kind: 'report_image', role: 'main', scenario_key: 'o1/detached_house/pitched', corner: true, storeys: 3, frame: 'phone', alt: 'Option 1 main' } },
      { file: 'o1-side.png', sha256: shaHex(pngs[1]), bytes: pngs[1].length, upload: { kind: 'report_image', role: 'main', scenario_key: 'o1/detached_house/pitched/side', corner: false, storeys: 2, frame: 'desktop', alt: 'Option 1 side' } },
    ];
    fs.writeFileSync(path.join(dir, 'manifest.json'), JSON.stringify({ files }));
    fs.writeFileSync(path.join(dir, 'o1-main.png'), pngs[0]);
    fs.writeFileSync(path.join(dir, 'o1-side.png'), pngs[1]);
    const plan = planFiles(listInputs(dir), LIMIT);
    expect(plan.refused).toEqual([]);
    expect(plan.rows.map((r) => [r.group, r.body.scenario_key, r.body.position, buildRule(r.body)])).toEqual([
      ['main', 'o1/detached_house/pitched', 0, { corner: true, storeys: 3, frame: 'phone' }],
      ['main', 'o1/detached_house/pitched/side', 0, { corner: false, storeys: 2, frame: 'desktop' }],
    ]);
    const f = fake({ taken: ['o1/detached_house/pitched'] });
    expect(await runWrite(plan, f.deps)).toBe(1);
    expect(f.lines).toContain('REFUSE o1-main.png: the place is taken in the store (a re-run after a stop: --skip-taken)');
    expect(writes(f)).toEqual([]);
  });

  it('I4 each refusal by name with zero writes', async () => {
    const png = await img('png');
    const same = await img('webp');
    const inputs = [
      inp('house.webp', await img('webp')), // (a)
      inp('Pasted 2026-12-19 at 5.02.56 PM.png', await img('png')), // (b)
      inp(`Copy of ${C('interior', 2, '1000_2000', 3, 'traditional')}`, same), // (c) and (d)
      inp(C('interior', 2, '1000_2000', 3, 'traditional'), same),
      inp(C('interior', 3, '2000_3000', 1, 'modern'), await img('webp')), // (e)
      inp(C('interior', 3, '2000_3000', 1, 'farmhouse'), await img('webp')),
      inp(C('corner', 2, '1000_2000', 4, 'modern'), null), // (g)
      inp(C('corner', 2, '2000_3000', 1, 'big'), await noise(64)), // (i) with the limit below
      inp(C('corner', 1, '1000_2000', 1, 'modern'), await img('webp')), // (j) storeys 1
      inp(C('corner', 5, '1000_2000', 1, 'modern'), await img('webp')), // (j) storeys 5
      inp(C('corner', 9, '1000_2000', 1, 'modern'), await img('webp')), // (j) storeys 9
      inp(C('corner', 2, '9000_plus', 1, 'modern'), await img('webp')), // (j) band
      inp('blueprint__o1__detached_house-pitched__interior__2storey__1000_2000__p3-traditional__b6.webp', await img('webp')), // (l)
      inp(C('corner', 3, '1000_2000', 1, 'modern', '.jpeg'), png), // (q)
      // task-126 fix review#3 (dated 2026-12-23): a key outside report-images.json, an unknown house-form, an unknown option and a legacy stem.
      inp('concept__o1__detached_castle-pitched__interior__2storey__1000_2000__p1-modern.webp', await img('webp')),
      inp('concept__o99__detached_house-pitched__interior__2storey__1000_2000__p1-modern.webp', await img('webp')),
      inp('concept__detached_castle-pitched__interior__2storey__1000_2000__p1-modern.webp', await img('webp')),
    ];
    const big = (inputs[7]?.bytes as Buffer).length; // index 7 is the (i) file, set above
    const plan = planFiles(inputs, big - 1);
    const reasons = Object.fromEntries(plan.refused.map((r) => [r.file, r.reason]));
    expect(reasons['house.webp']).toMatch(/^the name does not parse/);
    expect(reasons['Pasted 2026-12-19 at 5.02.56 PM.png']).toBe('the unnamed pasted picture: rename it by hand');
    expect(reasons[`Copy of ${C('interior', 2, '1000_2000', 3, 'traditional')}`]).toBe(`a "Copy of" name is never loaded; same picture as ${C('interior', 2, '1000_2000', 3, 'traditional')}`);
    expect(reasons[C('interior', 3, '2000_3000', 1, 'modern')]).toMatch(/^two pictures at one place/);
    expect(reasons[C('interior', 3, '2000_3000', 1, 'farmhouse')]).toMatch(/^two pictures at one place/);
    expect(reasons[C('corner', 2, '1000_2000', 4, 'modern')]).toBe('the file could not be read');
    expect(reasons[C('corner', 2, '2000_3000', 1, 'big')]).toBe(`${big.toLocaleString('en-US')} bytes is over the limit of ${(big - 1).toLocaleString('en-US')}`);
    for (const s of [1, 5, 9]) expect(reasons[C('corner', s, '1000_2000', 1, 'modern')], `storeys ${s}`).toMatch(/^the upload contract refuses it: storeys/);
    expect(reasons[C('corner', 2, '9000_plus', 1, 'modern')]).toMatch(/^the band 9000_plus is outside report-images.json/);
    expect(reasons['blueprint__o1__detached_house-pitched__interior__2storey__1000_2000__p3-traditional__b6.webp']).toBe('blueprint place 6 is outside 1 to 5');
    expect(reasons[C('corner', 3, '1000_2000', 1, 'modern', '.jpeg')]).toBe('the bytes fail the image check for image/jpeg (magic)');
    expect(reasons['concept__o1__detached_castle-pitched__interior__2storey__1000_2000__p1-modern.webp']).toBe('o1 detached_castle pitched is not a picture place in report-images.json');
    expect(reasons['concept__o99__detached_house-pitched__interior__2storey__1000_2000__p1-modern.webp']).toBe('o99 detached_house pitched is not a picture place in report-images.json');
    expect(reasons['concept__detached_castle-pitched__interior__2storey__1000_2000__p1-modern.webp']).toBe('detached_castle-pitched matches no picture place in report-images.json');
    expect(plan.rows.map((r) => r.file)).toEqual([C('interior', 2, '1000_2000', 3, 'traditional')]);
    const f = fake();
    expect(await runWrite(plan, f.deps)).toBe(1);
    expect(f.calls).toEqual([]);
    // (f) a --from inside the repo; (h) is I10.
    const lines: string[] = [];
    expect(await runCli(['--from', path.join(REPO, 'docs')], { repo: REPO, print: (l: string) => lines.push(l) } as unknown as CliDeps)).toBe(1);
    expect(lines[0]).toMatch(/lies inside the repo; pictures are never files in git$/);
  });

  it('I5 the dry-run text: a LOAD line per file, the concept grid with empty and short cells, the Blueprints and Not checked lines, exit 0 and 1', async () => {
    const inputs = [
      inp(C('interior', 2, '1000_2000', 1, 'modern'), await img('webp')),
      inp(C('interior', 2, '1000_2000', 2, 'farmhouse'), await img('webp')),
      inp(C('interior', 2, '1000_2000', 3, 'traditional'), await img('webp')),
      inp(C('interior', 3, '2000_3000', 1, 'modern'), await img('webp')),
      inp(C('interior', 3, '2000_3000', 2, 'farmhouse'), await img('webp')),
    ];
    const { lines, code } = dryRunText(planFiles(inputs, LIMIT), '/x', LIMIT, inputs.length);
    expect(code).toBe(0);
    expect(lines.filter((l) => l.startsWith('LOAD   '))).toHaveLength(5);
    expect(lines).toContain(`LOAD   ${C('interior', 2, '1000_2000', 1, 'modern')} -> report_image concept o1/detached_house/pitched {corner:false, storeys:2, lot_size_band:1000_2000} position 1, alt "Option 1 · Detached house · Pitched roof · Interior lot · 2 storeys · 1000_2000 · modern", image/webp ${inputs[0]?.bytes?.length} bytes`);
    expect(lines).toContain('Concept grid, Option 1 · Detached house · Pitched roof: cell | pictures');
    expect(lines).toContain('interior, 2 storeys, 1000_2000 | 3');
    expect(lines).toContain('interior, 3 storeys, 2000_3000 | 2  short: the concepts window shows the 2 it has');
    expect(lines).toContain('corner, 3 storeys, 1000_2000 | 0  empty: a lot in this cell shows no concepts window; its main and side pictures are untouched');
    expect(lines).toContain('(every 4-storey cell) | 0  empty: a lot in this cell shows no concepts window; its main and side pictures are untouched');
    expect(lines).toContain('Blueprints: 0. None is needed; a concept with none shows no Build chip (RR-1323).');
    expect(lines).toContain('Not checked in a dry run: places taken in the store, stored concepts and the stored size limit; --write checks them for every file before any write and refuses the whole run.');
    expect(lines.at(-1)).toBe("Result: 5 to load, 0 refused. Run with --write to load (test stack first; dev only on the operator's typed GO, task-544). Exit 0.");
    const bad = dryRunText(planFiles([...inputs, inp('house.webp', await img('webp'))], LIMIT), '/x', LIMIT, 6);
    expect([bad.code, bad.lines.at(-1)]).toEqual([1, 'Result: 5 to load, 1 refused. Fix the refused files and run again. Exit 1.']);
  });
});

describe('task-126 media-import --write', () => {
  it('I6 the real POST handler and the import give the same row, audit row and storage call, field by field (AC #14)', async () => {
    const png = await img('png');
    const plan = planFiles([inp(C('corner', 3, '2000_3000', 2, 'modern', '.png'), png)], LIMIT);
    const row = plan.rows[0];
    expect(row).toBeDefined();
    const body = row?.body as unknown as Record<string, unknown>; // checked defined just above
    const capture = () => {
      const ins = h.clientQuery.mock.calls.find(([s]) => String(s).startsWith('INSERT'))?.[1] as unknown[];
      const audit = vi.mocked(writeAdminAudit).mock.calls[0]?.[0].newValue as Record<string, unknown>;
      const up = h.upload.mock.calls[0] as unknown[];
      return { ins: [ins[1], ins[3], ins[4], ins[5], ins[6], ins[7], ins[8], ins[9], ins[10], ins[11]], audit: { ...audit, path: undefined }, up: [up[1], up[2]] };
    };
    const json = JSON.stringify(body);
    const res = await POST({ method: 'POST', headers: { get: (k: string) => (k === 'content-length' ? String(json.length) : null) }, nextUrl: { pathname: '/api/admin/media', searchParams: new URLSearchParams() }, json: async () => body } as unknown as NextRequest);
    expect(res.status).toBe(200);
    const route = capture();
    vi.clearAllMocks();
    h.clientQuery.mockImplementation(async () => ({ rows: [], rowCount: 1 }));
    h.upload.mockImplementation(async () => undefined);
    const f = fake();
    expect(await runWrite(plan, { ...f.deps, withTx: withTransaction as unknown as WriteDeps['withTx'], storage: { upload: h.upload, remove: h.remove, signMany: vi.fn() } })).toBe(0);
    const imported = capture();
    const expected = ['report_image', 'image/png', png.length, body.alt, 'o1/detached_house/pitched', 2, UID, 'concept', JSON.stringify({ corner: true, storeys: 3, lot_size_band: '2000_3000' }), null];
    expect(imported.ins).toEqual(expected);
    expect(route.ins).toEqual(expected);
    expect(imported.audit).toEqual(route.audit);
    expect(imported.audit).toMatchObject({ kind: 'report_image', role: 'concept', rule: { corner: true, storeys: 3, lot_size_band: '2000_3000' }, concept_asset_id: null, alt: body.alt, mime: 'image/png', bytes: png.length });
    expect((imported.up[0] as Buffer).equals(png)).toBe(true);
    expect(imported.up).toEqual(route.up);
  });

  it('I7 the --write pre-pass refuses the whole run on one bad file: the db and storage record zero calls', async () => {
    const plan = planFiles([inp(C('interior', 2, '1000_2000', 1, 'modern'), await img('webp')), inp('house.webp', await img('webp'))], LIMIT);
    const f = fake();
    expect(await runWrite(plan, f.deps)).toBe(1);
    expect(f.calls).toEqual([]);
    expect(f.lines.at(-1)).toBe('Result: the whole run is refused before any write (1 refused). Exit 1.');
  });

  it('I8 storage fails on file 3 of 5: files 1 and 2 stand, file 3 rolls back, the run stops and prints the re-run line', async () => {
    const inputs = await Promise.all([1, 2, 3, 4, 5].map(async (p) => inp(C('interior', 2, '1000_2000', p, 'modern'), await img('webp'))));
    const f = fake({ failUpload: 3 });
    expect(await runWrite(planFiles(inputs, LIMIT), f.deps)).toBe(1);
    expect(f.calls.filter((c) => c === 'COMMIT')).toHaveLength(2);
    expect(f.calls.filter((c) => c === 'ROLLBACK')).toHaveLength(1);
    expect(f.calls.filter((c) => c === 'BEGIN')).toHaveLength(3);
    expect(f.lines).toContain(`STOP   ${C('interior', 2, '1000_2000', 3, 'modern')}: storage_upload_failed. The 2 rows written stand; the failed file left no row and no object. Re-run with --write --skip-taken.`);
    expect((f.records[0] as { written: unknown[] }).written).toHaveLength(2);
  });

  it('I12 no credential value in the output: a planted key, password, token and connection string are never printed', async () => {
    const from = tmp();
    fs.writeFileSync(path.join(from, C('interior', 2, '1000_2000', 1, 'modern')), await img('webp'));
    const secrets = ['sk-PLANTED-KEY-1', 'pw-PLANTED-2', 'tok-PLANTED-3', 'postgres://u:PLANTED-4@h/db'];
    const lines: string[] = [];
    const f = fake();
    const deps: CliDeps = {
      repo: REPO, env: { DATABASE_URL: secrets[3], NEXT_PUBLIC_SUPABASE_URL: 'https://x.test', NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: secrets[0], SUPABASE_ACCESS_TOKEN: secrets[2] }, print: (l) => lines.push(l),
      loadSharp, readPassword: async () => secrets[1] as string, now: () => '2026-12-22T00:00:00Z',
      signIn: async () => ({ uid: UID, storage: () => f.deps.storage }),
      db: async () => ({ db: f.deps.db, withTx: f.deps.withTx, isAdmin: async () => true, maxBytes: async () => ({ max_bytes: LIMIT, storage_timeout_ms: 1000 }), end: async () => undefined }),
    };
    const errs = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    expect(await runCli(['--from', from, '--write', '--admin-email', 'a@b.test'], deps)).toBe(0);
    const all = [...lines, ...errs.mock.calls.flat().map(String)].join('\n');
    for (const s of secrets) expect(all.includes(s as string), s).toBe(false);
    errs.mockRestore();
  });

  it('I14 a non-admin sign-in is refused before any write: zero rows, zero uploads', async () => {
    const from = tmp();
    fs.writeFileSync(path.join(from, C('interior', 2, '1000_2000', 1, 'modern')), await img('webp'));
    const lines: string[] = [];
    const f = fake();
    const isAdmin = vi.fn(async () => false);
    const code = await runCli(['--from', from, '--write', '--admin-email', 'a@b.test'], {
      repo: REPO, env: { DATABASE_URL: 'x', NEXT_PUBLIC_SUPABASE_URL: 'u', NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: 'k' }, print: (l) => lines.push(l), loadSharp,
      readPassword: async () => 'p', now: () => 't', signIn: async () => ({ uid: UID, storage: () => f.deps.storage }),
      db: async () => ({ db: f.deps.db, withTx: f.deps.withTx, isAdmin, maxBytes: async () => ({ max_bytes: LIMIT, storage_timeout_ms: 1000 }), end: async () => undefined }),
    });
    expect([code, isAdmin.mock.calls[0]]).toEqual([1, [UID]]);
    expect(lines.at(-1)).toBe('media-import: STOP: the signed-in account is not an admin (profiles.is_admin); nothing was written');
    expect(f.calls).toEqual([]);
  });

  it('I15 --skip-taken prints SKIP for a taken place and writes the rest; without it the run is refused', async () => {
    // task-126 fix review#2 (dated 2026-12-23): the manifest row carries the tool's sha256 and bytes; prior row had file and upload only.
    const main = await img('png');
    const plan: Plan = planFiles([inp('o1-main.png', main), inp(C('interior', 2, '1000_2000', 1, 'modern'), await img('webp'))].map((x, i) => i === 0
      ? { ...x, manifest: { file: 'o1-main.png', sha256: shaHex(main), bytes: main.length, upload: { kind: 'report_image' as const, role: 'main' as const, scenario_key: 'o1/detached_house/pitched', corner: true, storeys: 3, frame: 'phone', alt: 'main' } } } : x), LIMIT);
    const skip = fake({ taken: ['o1/detached_house/pitched'], skipTaken: true });
    expect(await runWrite(plan, skip.deps)).toBe(0);
    expect(skip.lines[0]).toBe('SKIP   o1-main.png: the place is taken in the store; nothing is overwritten');
    expect(skip.calls.filter((c) => c === 'COMMIT')).toHaveLength(1);
    const refuse = fake({ taken: ['o1/detached_house/pitched'] });
    expect(await runWrite(plan, refuse.deps)).toBe(1);
    expect(writes(refuse)).toEqual([]);
  });

  it('I17 a run-record write error exits 2 after printing the rows written', async () => {
    const f = fake({ recordFails: true });
    expect(await runWrite(planFiles([inp(C('interior', 2, '1000_2000', 1, 'modern'), await img('webp'))], LIMIT), f.deps)).toBe(2);
    expect(f.lines.at(-1)).toMatch(new RegExp(`^The run record could not be written\\. Rows written: 1: ${C('interior', 2, '1000_2000', 1, 'modern').replace(/\./g, '\\.')} [0-9a-f-]{36}\\. Exit 2\\.$`));
  });

  it('I18 with neither POSTGRES_URL nor DATABASE_URL set, --write refuses before sign-in, naming both; exit 2', async () => {
    const from = tmp();
    const lines: string[] = [];
    const signIn = vi.fn();
    const db = vi.fn();
    const code = await runCli(['--from', from, '--write', '--admin-email', 'a@b.test'], { repo: REPO, env: { POSTGRES_URL: ' ', NEXT_PUBLIC_SUPABASE_URL: 'u', NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: 'k' }, print: (l: string) => lines.push(l), signIn, db } as unknown as CliDeps);
    expect(code).toBe(2);
    expect(lines).toEqual(['media-import: STOP: --write needs POSTGRES_URL or DATABASE_URL (neither is set); nothing was signed in or written']);
    expect([signIn.mock.calls.length, db.mock.calls.length]).toEqual([0, 0]);
  });

  // task-126 fix (dated 2026-12-23; the reviewer's note under UNVERIFIED): the refused sign-in path of --write.
  it('I19 a refused sign-in stops with exit 2 before the admin check: nothing written', async () => {
    const from = tmp();
    fs.writeFileSync(path.join(from, C('interior', 2, '1000_2000', 1, 'modern')), await img('webp'));
    const lines: string[] = [];
    const f = fake();
    const isAdmin = vi.fn(async () => true);
    const code = await runCli(['--from', from, '--write', '--admin-email', 'a@b.test'], {
      repo: REPO, env: { DATABASE_URL: 'x', NEXT_PUBLIC_SUPABASE_URL: 'u', NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: 'k' }, print: (l) => lines.push(l), loadSharp,
      readPassword: async () => 'p', now: () => 't', signIn: async () => { throw new Error('Invalid login credentials'); },
      db: async () => ({ db: f.deps.db, withTx: f.deps.withTx, isAdmin, maxBytes: async () => ({ max_bytes: LIMIT, storage_timeout_ms: 1000 }), end: async () => undefined }),
    });
    expect([code, isAdmin.mock.calls.length]).toEqual([2, 0]);
    expect(lines.at(-1)).toBe('media-import: STOP: the sign-in was refused; nothing was written');
    expect(f.calls).toEqual([]);
    expect(fs.readdirSync(from).filter((n) => n.startsWith(RULES.names.run_record_prefix))).toEqual([]);
  });
});

// task-126 fix review#1 and review#2 (dated 2026-12-23; Output-Grounder-M8): nothing outside the given folder is read, and a manifest row's file
// must be the one the picture tool wrote (its sha256 and bytes); one still serving four rows stays allowed.
describe('task-126 media-import: the manifest is read only inside the folder and only as the picture tool wrote it', () => {
  const U = { kind: 'report_image', role: 'main', scenario_key: 'o1/detached_house/pitched', corner: true, storeys: 3, frame: 'phone', alt: 'Option 1 main' };
  it('I20 a manifest name with a path out, an absolute name, or a link out of the folder is refused by name; nothing is read and nothing written', async () => {
    const outer = tmp();
    const dir = path.join(outer, 'in');
    fs.mkdirSync(dir);
    const secret = await img('png');
    fs.writeFileSync(path.join(outer, 'outside.png'), secret);
    fs.symlinkSync(path.join(outer, 'outside.png'), path.join(dir, 'link.png'));
    fs.symlinkSync(path.join(outer, 'outside.png'), path.join(dir, 'named-link.png'));
    const row = (file: string) => ({ file, sha256: shaHex(secret), bytes: secret.length, upload: U });
    fs.writeFileSync(path.join(dir, 'manifest.json'), JSON.stringify({ files: [row('../outside.png'), row(path.join(outer, 'outside.png')), row('link.png')] }));
    const inputs = listInputs(dir);
    expect(inputs.every((f) => f.bytes === null)).toBe(true);
    const plan = planFiles(inputs, LIMIT);
    expect(plan.rows).toEqual([]);
    const OUT = 'the file resolves outside the given folder (a link or a path out); nothing outside the folder is read';
    expect(Object.fromEntries(plan.refused.map((r) => [r.file, r.reason]))).toEqual({
      '../outside.png': 'the manifest file name "../outside.png" is not a plain file name in the folder; nothing outside the folder is read',
      [path.join(outer, 'outside.png')]: `the manifest file name ${JSON.stringify(path.join(outer, 'outside.png'))} is not a plain file name in the folder; nothing outside the folder is read`,
      'link.png': OUT,
      'named-link.png': OUT,
    });
    const f = fake();
    expect(await runWrite(plan, f.deps)).toBe(1);
    expect(f.calls).toEqual([]);
  });

  it('I21 a manifest file that differs from its sha256 or bytes is refused; one side still serving four rows loads as four main rows', async () => {
    const dir = tmp();
    const wrote = await img('png');
    const swapped = await img('png');
    const still = await img('png');
    fs.writeFileSync(path.join(dir, 'o1-main.png'), swapped);
    fs.writeFileSync(path.join(dir, 'side.png'), still);
    const side = (corner: boolean, frame: string) => ({ file: 'side.png', sha256: shaHex(still), bytes: still.length, side: true, upload: { ...U, scenario_key: 'o1/detached_house/pitched/side', corner, frame } });
    fs.writeFileSync(path.join(dir, 'manifest.json'), JSON.stringify({ files: [
      { file: 'o1-main.png', sha256: shaHex(wrote), bytes: wrote.length, upload: U },
      side(true, 'phone'), side(true, 'desktop'), side(false, 'phone'), side(false, 'desktop'),
    ] }));
    const plan = planFiles(listInputs(dir), LIMIT);
    expect(plan.refused).toEqual([{ file: 'o1-main.png', reason: 'the file is not the one the picture tool wrote: its sha256 and bytes differ from manifest.json' }]);
    expect(plan.rows.map((r) => r.file)).toEqual(['side.png (corner, desktop)', 'side.png (corner, phone)', 'side.png (interior, desktop)', 'side.png (interior, phone)']);
    const f = fake();
    expect(await runWrite(plan, f.deps)).toBe(1);
    expect(f.calls).toEqual([]);
    // the bytes alone differ (the same file named with a wrong byte count) is refused too
    fs.writeFileSync(path.join(dir, 'manifest.json'), JSON.stringify({ files: [{ file: 'side.png', sha256: shaHex(still), bytes: still.length + 1, upload: U }] }));
    expect(planFiles(listInputs(dir), LIMIT).refused.find((r) => r.file === 'side.png')?.reason).toBe('the file is not the one the picture tool wrote: its sha256 and bytes differ from manifest.json');
  });
});

describe('task-126 media-import --export', () => {
  const sha = (b: Buffer) => crypto.createHash('sha256').update(b).digest('hex');

  it('I9 a 3000x1500 JPEG with EXIF orientation 6 becomes a 1000x2000 WebP; an 800x600 input is not enlarged; the source is unchanged', async () => {
    const from = tmp(), out = tmp();
    const s = await sharpAny();
    const tall = await s({ create: { width: 3000, height: 1500, channels: 3, background: { r: 10, g: 20, b: 30 } } }).jpeg().withMetadata({ orientation: 6 }).toBuffer();
    const small = await s({ create: { width: 800, height: 600, channels: 3, background: { r: 40, g: 20, b: 30 } } }).jpeg().toBuffer();
    const a = C('interior', 2, '1000_2000', 1, 'modern', '.jpeg'), b = C('interior', 2, '1000_2000', 2, 'modern', '.jpeg');
    fs.writeFileSync(path.join(from, a), tall);
    fs.writeFileSync(path.join(from, b), small);
    const before = [sha(tall), sha(small)];
    expect(await runExport({ from, out, limit: LIMIT, loadSharp, print: () => undefined })).toBe(0);
    const meta = async (n: string) => { const m = await s(fs.readFileSync(path.join(out, n))).metadata(); return [m.format, m.width, m.height]; };
    expect(await meta(a.replace('.jpeg', '.webp'))).toEqual(['webp', 1000, 2000]);
    expect(await meta(b.replace('.jpeg', '.webp'))).toEqual(['webp', 800, 600]);
    expect(fs.statSync(path.join(out, a.replace('.jpeg', '.webp'))).size).toBeLessThanOrEqual(LIMIT);
    expect([sha(fs.readFileSync(path.join(from, a))), sha(fs.readFileSync(path.join(from, b)))]).toEqual(before);
  });

  it('I10 export refusals: the rest export, the refusals are listed, exit 1; sharp missing exits 2; a re-run lists present outputs (h)', async () => {
    const from = tmp(), out = tmp();
    const good = C('interior', 2, '1000_2000', 1, 'modern', '.jpeg');
    fs.writeFileSync(path.join(from, good), await img('jpeg'));
    fs.writeFileSync(path.join(from, 'Pasted 1.png'), await img('png'));
    fs.writeFileSync(path.join(from, C('interior', 2, '1000_2000', 2, 'modern', '.jpeg')), await img('jpeg'));
    fs.writeFileSync(path.join(from, C('interior', 2, '1000_2000', 2, 'modern', '.jpg.jpeg', '')), await img('jpeg')); // two into one output
    const lines: string[] = [];
    expect(await runExport({ from, out, limit: LIMIT, loadSharp, print: (l) => lines.push(l) })).toBe(1);
    expect(lines.filter((l) => l.startsWith('OK     '))).toHaveLength(1);
    expect(lines).toContain('REFUSE Pasted 1.png: the unnamed pasted picture: rename it by hand');
    expect(lines.filter((l) => l.includes('two inputs map to one output concept__o1__detached_house-pitched__interior__2storey__1000_2000__p2-modern.webp'))).toHaveLength(2);
    const missing: string[] = [];
    expect(await runExport({ from, out: tmp(), limit: LIMIT, loadSharp: async () => { throw new Error('Cannot find module'); }, print: (l) => missing.push(l) })).toBe(2);
    expect(missing).toEqual([`media-import --export: STOP: ${SHARP_MISSING}`]);
    const again: string[] = [];
    expect(await runExport({ from, out, limit: LIMIT, loadSharp, print: (l) => again.push(l) })).toBe(1);
    expect(again).toContain(`REFUSE ${good}: the output ${good.replace('.jpeg', '.webp')} already exists`);
    expect(again).toContain('Some outputs are already present (a run after a stop): remove them or use a new --out.');
  });

  it('I11 export-report.json is written once, last; the --write run record once, after the last row', async () => {
    const from = tmp(), out = tmp();
    fs.writeFileSync(path.join(from, C('interior', 2, '1000_2000', 1, 'modern', '.jpeg')), await img('jpeg'));
    fs.writeFileSync(path.join(from, C('interior', 2, '1000_2000', 2, 'modern', '.jpeg')), await img('jpeg'));
    const spy = vi.spyOn(fs, 'writeFileSync');
    await runExport({ from, out, limit: LIMIT, loadSharp, print: () => undefined });
    const targets = spy.mock.calls.map(([p]) => path.basename(String(p)));
    spy.mockRestore();
    expect(targets.filter((t) => t === 'export-report.json')).toHaveLength(1);
    expect(targets.at(-1)).toBe('export-report.json');
    const f = fake();
    await runWrite(planFiles([inp(C('interior', 2, '1000_2000', 1, 'modern'), await img('webp')), inp(C('interior', 2, '1000_2000', 2, 'modern'), await img('webp'))], LIMIT), f.deps);
    expect(f.calls.filter((c) => c === 'record')).toHaveLength(1);
    expect(f.calls.at(-1)).toBe('record');
  });

  it('I13 --out inside the repo is refused and nothing is made', async () => {
    const lines: string[] = [];
    const out = path.join(REPO, 'media-import-out-test');
    expect(await runCli(['--from', tmp(), '--export', '--out', out], { repo: REPO, print: (l: string) => lines.push(l) } as unknown as CliDeps)).toBe(1);
    expect(lines[0]).toMatch(/--out .* lies inside the repo; the tool writes nothing to the repo$/);
    expect(fs.existsSync(out)).toBe(false);
  });
});

describe('task-126 media-import: a later blueprint links to a stored concept (C5, scope ruling D)', () => {
  const STORED = '9f2504e0-4f89-41d3-9a0c-0305e82c3301';
  const CONCEPT = { kind: 'concept' as const, option: 'o1', house: 'detached_house', form: 'pitched', corner: false, storeys: 2, band: '1000_2000', position: 1, style: 'modern' };
  const BP = (b: number, style = 'modern', opt = 'o1__') => `blueprint__${opt}detached_house-pitched__interior__2storey__1000_2000__p1-${style}__b${b}.webp`;
  const stored = [{ asset_id: STORED, alt: conceptAlt(CONCEPT) }];

  it('D1 a concepts-only run needs no blueprint', async () => {
    const f = fake();
    expect(await runWrite(planFiles([inp(C('interior', 2, '1000_2000', 1, 'modern'), await img('webp'))], LIMIT), f.deps)).toBe(0);
    expect(f.calls.filter((c) => c === 'find')).toEqual([]);
    expect(f.inserts.map((p) => p[1])).toEqual(['report_image']);
  });

  it('D2 a blueprint-only run resolves the stored concept and its INSERT carries that asset_id', async () => {
    const f = fake({ stored });
    expect(await runWrite(planFiles([inp(BP(2), await img('webp'))], LIMIT), f.deps)).toBe(0);
    expect(f.inserts.map((p) => [p[1], p[7], p[9], p[11]])).toEqual([['blueprint', 2, 'blueprint', STORED]]);
  });

  it('D3 a blueprint-only run with no stored concept is refused by name with zero writes', async () => {
    const f = fake();
    expect(await runWrite(planFiles([inp(BP(2), await img('webp'))], LIMIT), f.deps)).toBe(1);
    expect(f.lines).toContain(`REFUSE ${BP(2)}: its concept concept__o1__detached_house-pitched__interior__2storey__1000_2000__p1-modern is in neither the run nor the store`);
    expect(writes(f).filter((c) => c !== 'find')).toEqual([]);
  });

  it('D4 a dry run with no database says "concept to be resolved at write" and exits 0', async () => {
    const { lines, code } = dryRunText(planFiles([inp(BP(2), await img('webp'))], LIMIT), '/x', LIMIT, 1);
    expect(code).toBe(0);
    expect(lines[1]).toMatch(/^LOAD   blueprint__.* -> blueprint place 2 of concept__o1__.*p1-modern \(concept to be resolved at write\)/);
    expect(lines).toContain('Blueprints: 1.');
  });

  it('D5 a stored row of role main is refused (NOT_A_CONCEPT)', async () => {
    const f = fake({ stored, storedRole: 'main' });
    expect(await runWrite(planFiles([inp(BP(2), await img('webp'))], LIMIT), f.deps)).toBe(1);
    expect(f.lines).toContain(`REFUSE ${BP(2)}: That picture is not a 3D concept, so a blueprint cannot be linked to it`);
    expect(f.inserts).toEqual([]);
  });

  it('D6 place 6 is refused', async () => {
    const plan = planFiles([inp(BP(6), await img('webp'))], LIMIT);
    expect(plan.refused).toEqual([{ file: BP(6), reason: 'blueprint place 6 is outside 1 to 5' }]);
  });

  it('D7 a taken blueprint place is refused; --skip-taken prints SKIP', async () => {
    const f = fake({ stored, takenBp: true });
    expect(await runWrite(planFiles([inp(BP(2), await img('webp'))], LIMIT), f.deps)).toBe(1);
    expect(f.lines).toContain(`REFUSE ${BP(2)}: the blueprint place is taken in the store (a re-run after a stop: --skip-taken)`);
    expect(f.inserts).toEqual([]);
    const s = fake({ stored, takenBp: true, skipTaken: true });
    expect(await runWrite(planFiles([inp(BP(2), await img('webp'))], LIMIT), s.deps)).toBe(0);
    expect(s.lines[0]).toBe(`SKIP   ${BP(2)}: the place is taken in the store; nothing is overwritten`);
  });

  it('D8 a blueprint in the same run takes the run concept id first, even with a stored concept at that place', async () => {
    const f = fake({ stored });
    expect(await runWrite(planFiles([inp(C('interior', 2, '1000_2000', 1, 'modern'), await img('webp')), inp(BP(1), await img('webp'))], LIMIT), f.deps)).toBe(0);
    expect(f.calls.filter((c) => c === 'find')).toEqual([]);
    expect(f.inserts).toHaveLength(2);
    expect(f.inserts[1]?.[11]).toBe(f.inserts[0]?.[0]);
  });

  it('D9 a stem whose style word differs from the stored alt is refused', async () => {
    const f = fake({ stored: [{ asset_id: STORED, alt: conceptAlt({ ...CONCEPT, style: 'farmhouse' }) }] });
    expect(await runWrite(planFiles([inp(BP(2), await img('webp'))], LIMIT), f.deps)).toBe(1);
    expect(f.lines.find((l) => l.startsWith(`REFUSE ${BP(2)}`))).toMatch(/its style modern differs from the stored concept's alt ".* · farmhouse"$/);
    expect(f.inserts).toEqual([]);
  });

  it('D10 a legacy-named blueprint stem resolves through the rename rule', async () => {
    const f = fake({ stored });
    expect(await runWrite(planFiles([inp(BP(3, 'modern', ''), await img('webp'))], LIMIT), f.deps)).toBe(0);
    expect(f.inserts.map((p) => [p[7], p[11]])).toEqual([[3, STORED]]);
  });
});
