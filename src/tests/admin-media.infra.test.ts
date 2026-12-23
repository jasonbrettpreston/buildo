// 🔗 SPEC LINK: docs/specs/02-web-admin/33_web_admin_engineering_protocol.md §8.1 + §11 + §12
//             docs/specs/02-web-admin/35_web_admin_state_architecture.md §7.1
//             docs/specs/02-web-admin/126_maxbld_surface_standard.md §6.5 (dated note 2026-11-09)
//             docs/specs/00-architecture/114_rls_policy_catalog.md §6 (dated note 2026-11-09)
//
// T4 (MF-37 plan.v3 §4): the admin media write/compensation order on ONE shared call log over fakes for
// the pool, the transaction client, storage, Sentry, track and the logger. Upload: breadcrumb → track →
// BEGIN → INSERT → audit → upload → COMMIT; storage failure rolls back (502 / 403 storage_session);
// a COMMIT failure after the upload removes the object (and logs compensate_failed if that fails too);
// 23505 → 409 without logError; 413 precheck; strict decode; no audit or telemetry on refusals.
// Delete: audit committed before the object removal; removal failure → 200 object_removed:false.
// List: a failed batch sign → every row unsigned and ONE logError stage media_sign. No database.
// task-485 (MF-130; RR-0874 three kinds of picture, RR-0991 picture place): roles and rules built on the server (buildRule), the
// blueprint load and its refusals, the duplicate check by rule and role, the concept delete that removes its blueprints first, and the
// list in words, sorted by the picture place list.

import { describe, it, expect, vi, beforeEach } from 'vitest';
import type { NextRequest } from 'next/server';

const h = vi.hoisted(() => ({
  log: [] as string[],
  poolQuery: vi.fn(),
  clientQuery: vi.fn(),
  upload: vi.fn(),
  remove: vi.fn(),
  signMany: vi.fn(),
  commitFails: false,
}));

vi.mock('@/lib/db/client', () => ({
  pool: { query: h.poolQuery },
  // Mirrors src/lib/db/client.ts#withTransaction: BEGIN, fn, COMMIT; on any throw ROLLBACK and rethrow.
  withTransaction: vi.fn(async (fn: (c: unknown) => Promise<unknown>) => {
    h.log.push('BEGIN');
    try {
      const out = await fn({ query: h.clientQuery });
      if (h.commitFails) throw Object.assign(new Error('commit failed'), { code: '40001' });
      h.log.push('COMMIT');
      return out;
    } catch (e) {
      h.log.push('ROLLBACK');
      throw e;
    }
  }),
}));
vi.mock('@/lib/auth/verify-admin', () => ({ verifyAdminAuth: vi.fn() }));
vi.mock('@/lib/admin/admin-audit', () => ({
  writeAdminAudit: vi.fn(async (p: { action: string }) => {
    h.log.push(`audit:${p.action}`);
  }),
}));
vi.mock('@/lib/admin/analytics', () => ({
  track: vi.fn(async (_id: string, event: string) => {
    h.log.push(`track:${event}`);
  }),
}));
vi.mock('@/lib/logger', () => ({
  logError: vi.fn((_t: string, _e: unknown, c?: { stage?: string }) => h.log.push(`logError:${c?.stage}`)),
  logWarn: vi.fn(() => h.log.push('logWarn')),
  logInfo: vi.fn(() => h.log.push('logInfo')),
}));
vi.mock('@sentry/nextjs', () => ({ addBreadcrumb: vi.fn(() => h.log.push('breadcrumb')) }));
vi.mock('@/lib/media/storage', async (orig) => ({
  ...(await orig<typeof import('@/lib/media/storage')>()),
  sessionMediaStorage: vi.fn(async () => ({ upload: h.upload, remove: h.remove, signMany: h.signMany })),
}));

import { verifyAdminAuth } from '@/lib/auth/verify-admin';
import { writeAdminAudit } from '@/lib/admin/admin-audit';
import { MediaStorageError } from '@/lib/media/storage';
import { GET, POST } from '@/app/api/admin/media/route';
import { DELETE } from '@/app/api/admin/media/[asset_id]/route';
import { withTransaction } from '@/lib/db/client';
import { buildMediaRow, checkPlace, storeMediaAsset, takenBlueprintPlace } from '@/lib/media/write';
import { decodeDataUrl, type MediaUploadBody } from '@/lib/media/contract';

const UID = '11111111-2222-4333-8444-555555555555';
const ASSET = '3f2504e0-4f89-41d3-9a0c-0305e82c3301';
const PNG = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 13]);
const PNG_URL = `data:image/png;name=hero.png;base64,${PNG.toString('base64')}`;
const SCENARIO = 'o1/detached_house/pitched';
const LIMITS = { media_upload_max_bytes: '2000000', media_signed_url_ttl_seconds: '600', media_list_page_max: '200', media_list_cache_seconds: '60', media_storage_timeout_ms: '15000' };
const ROW = {
  asset_id: ASSET, kind: 'ad_creative', path: `ad_creative/${ASSET}.png`, mime: 'image/png', bytes: 12, alt: 'Hero',
  scenario_key: null, position: null, uploaded_by: UID, created_at: new Date('2026-11-09T14:05:00Z'),
};
let limits: Record<string, string>;
let listRows: unknown[];
let dupRows: unknown[];

function req(method: string, body: unknown, headers: Record<string, string> = {}): NextRequest {
  // A real client always sends Content-Length (the route refuses a missing one with 411); default it to the body's JSON size.
  const all: Record<string, string> = { 'content-length': String(JSON.stringify(body ?? null).length), ...headers };
  return {
    method,
    headers: { get: (k: string) => all[k.toLowerCase()] ?? null },
    nextUrl: { pathname: '/api/admin/media', searchParams: new URLSearchParams() },
    json: async () => {
      if (body === undefined) throw new SyntaxError('Unexpected end of JSON input');
      return body;
    },
  } as unknown as NextRequest;
}
const upload = (body: unknown, headers?: Record<string, string>) => POST(req('POST', body, headers));
const del = (confirm: unknown) => DELETE(req('DELETE', { confirm }), { params: Promise.resolve({ asset_id: ASSET }) });
const adBody = { kind: 'ad_creative', alt: 'Hero', file: PNG_URL };
const stages = () => h.log.filter((l) => l.startsWith('logError:')).map((l) => l.slice('logError:'.length));
const telemetryOrAudit = () => h.log.filter((l) => /^(track|audit|breadcrumb)/.test(l));

beforeEach(() => {
  vi.clearAllMocks();
  h.log.length = 0;
  h.commitFails = false;
  limits = { ...LIMITS };
  listRows = [ROW];
  dupRows = [];
  vi.mocked(verifyAdminAuth).mockResolvedValue({ uid: UID, authMethod: 'session' });
  h.poolQuery.mockImplementation(async (sql: string) => {
    if (sql.includes('logic_variables')) {
      return { rows: Object.entries(limits).map(([variable_key, variable_value]) => ({ variable_key, variable_value })) };
    }
    if (sql.includes('ORDER BY')) return { rows: listRows };
    return { rows: dupRows };
  });
  h.clientQuery.mockImplementation(async (sql: string) => {
    const verb = sql.trim().split(/\s+/)[0]!;
    h.log.push(verb === 'SELECT' && sql.includes('FOR UPDATE') ? 'SELECT_FOR_UPDATE' : verb);
    return sql.includes('FOR UPDATE') ? { rows: [ROW] } : { rows: [], rowCount: 1 };
  });
  h.upload.mockImplementation(async () => void h.log.push('upload'));
  h.remove.mockImplementation(async () => void h.log.push('remove'));
  h.signMany.mockImplementation(async (paths: string[]) => paths.map((p) => `https://signed.test/${p}`));
});

describe('POST /api/admin/media — order and compensation', () => {
  it('success: breadcrumb, track, BEGIN, INSERT, audit, upload, COMMIT; one audit, one logInfo', async () => {
    const res = await upload(adBody);
    expect(res.status).toBe(200);
    expect(h.log).toEqual([
      'breadcrumb', 'track:admin_action_performed', 'BEGIN', 'INSERT', 'audit:media_upload', 'upload', 'COMMIT',
      'track:admin_action_performed', 'logInfo',
    ]);
    expect(vi.mocked(writeAdminAudit)).toHaveBeenCalledTimes(1);
    const [params] = vi.mocked(writeAdminAudit).mock.calls[0]!;
    expect(params.action).toBe('media_upload');
    expect(params.newValue).toMatchObject({ uploaded_by: UID, kind: 'ad_creative', mime: 'image/png', bytes: PNG.length });
    expect(params.targetUid).toBe((await res.json()).data.asset_id);
    const insertArgs = h.clientQuery.mock.calls[0]![1] as unknown[];
    expect(insertArgs[8]).toBe(UID); // uploaded_by non-null
  });

  it('storage failure: ROLLBACK once, no COMMIT, no remove, 502, one logError media_upload_storage', async () => {
    h.upload.mockRejectedValue(new MediaStorageError('upload', 500));
    const res = await upload(adBody);
    expect(res.status).toBe(502);
    expect((await res.json()).error.code).toBe('STORAGE_UPLOAD_FAILED');
    expect(h.log.filter((l) => l === 'ROLLBACK')).toHaveLength(1);
    expect(h.log).not.toContain('COMMIT');
    expect(h.remove).not.toHaveBeenCalled();
    expect(stages()).toEqual(['media_upload_storage']);
    expect(h.log).not.toContain('logInfo');
  });

  for (const status of [401, 403]) {
    it(`storage status ${status}: 403 STORAGE_SESSION_REQUIRED + stage storage_session`, async () => {
      h.upload.mockRejectedValue(new MediaStorageError('upload', status));
      const res = await upload(adBody);
      expect(res.status).toBe(403);
      expect((await res.json()).error.code).toBe('STORAGE_SESSION_REQUIRED');
      expect(stages()).toEqual(['storage_session']);
    });
  }

  it('storage with no status (timeout): 502, and the possibly-landed object is removed best-effort', async () => {
    h.upload.mockRejectedValue(new MediaStorageError('upload', null));
    expect((await upload(adBody)).status).toBe(502);
    expect(stages()).toEqual(['media_upload_storage']);
    expect(h.remove).toHaveBeenCalledTimes(1);
  });

  it('timeout and the orphan remove fails: stage media_upload_timeout_orphan', async () => {
    h.upload.mockRejectedValue(new MediaStorageError('upload', null));
    h.remove.mockRejectedValue(new MediaStorageError('remove', 500));
    expect((await upload(adBody)).status).toBe(502);
    expect(stages()).toEqual(['media_upload_storage', 'media_upload_timeout_orphan']);
  });

  it('COMMIT failure after the upload: remove once + stage media_upload_commit', async () => {
    h.commitFails = true;
    const res = await upload(adBody);
    expect(res.status).toBe(500);
    expect(h.remove).toHaveBeenCalledTimes(1);
    expect(h.log.indexOf('upload')).toBeLessThan(h.log.indexOf('remove'));
    expect(stages()).toEqual(['media_upload_commit']);
  });

  it('COMMIT failure and the compensating remove fails: stage media_upload_compensate_failed', async () => {
    h.commitFails = true;
    h.remove.mockRejectedValue(new MediaStorageError('remove', 500));
    expect((await upload(adBody)).status).toBe(500);
    expect(stages()).toEqual(['media_upload_commit', 'media_upload_compensate_failed']);
  });

  it('23505 (lost the position race): 409 POSITION_TAKEN, no logError, no upload', async () => {
    h.clientQuery.mockImplementationOnce(async () => {
      throw Object.assign(new Error('duplicate key'), { code: '23505' });
    });
    const res = await upload({ kind: 'report_image', alt: 'A', file: PNG_URL, scenario_key: SCENARIO, position: 0 });
    expect(res.status).toBe(409);
    expect((await res.json()).error.code).toBe('POSITION_TAKEN');
    expect(stages()).toEqual([]);
    expect(h.upload).not.toHaveBeenCalled();
  });

  it('duplicate precheck: 409 before any write or telemetry', async () => {
    dupRows = [{ '?column?': 1 }];
    const res = await upload({ kind: 'report_image', alt: 'A', file: PNG_URL, scenario_key: SCENARIO, position: 0 });
    expect(res.status).toBe(409);
    expect(telemetryOrAudit()).toEqual([]);
    expect(h.log).not.toContain('BEGIN');
  });

  it('411 when Content-Length is missing or not a number, before parsing', async () => {
    for (const v of ['', 'abc']) {
      const res = await upload(adBody, { 'content-length': v });
      expect([v, res.status, (await res.json()).error.code]).toEqual([v, 411, 'LENGTH_REQUIRED']);
    }
  });

  it('413 precheck on content-length, before parsing', async () => {
    const res = await upload(adBody, { 'content-length': String(4_000_000) });
    expect(res.status).toBe(413);
    expect((await res.json()).error.code).toBe('FILE_TOO_LARGE');
    expect(telemetryOrAudit()).toEqual([]);
  });

  it('413 on the decoded size over media_upload_max_bytes', async () => {
    limits.media_upload_max_bytes = '4';
    expect((await upload(adBody)).status).toBe(413);
    expect(telemetryOrAudit()).toEqual([]);
  });

  const invalid: Array<[string, unknown, number]> = [
    ['not JSON', undefined, 400],
    ['report_image without position', { kind: 'report_image', alt: 'A', file: PNG_URL, scenario_key: SCENARIO }, 400],
    ['invalid base64', { ...adBody, file: 'data:image/png;base64,iVBORw0' }, 400],
    ['missing ;base64,', { ...adBody, file: `data:image/png,${PNG.toString('base64')}` }, 400],
    ['MIME != magic bytes', { ...adBody, file: `data:image/jpeg;base64,${PNG.toString('base64')}` }, 400],
    ['odd ;name=', { ...adBody, file: `data:image/png;name=a"b;base64,${PNG.toString('base64')}` }, 400],
  ];
  for (const [label, body, status] of invalid) {
    it(`validation (${label}): ${status}, no audit, no telemetry, no transaction`, async () => {
      const res = await upload(body);
      expect(res.status).toBe(status);
      expect(telemetryOrAudit()).toEqual([]);
      expect(h.log).not.toContain('BEGIN');
      expect(stages()).toEqual([]);
    });
  }

  it('auth refusals: no audit, no telemetry; logWarn once on 403', async () => {
    vi.mocked(verifyAdminAuth).mockResolvedValueOnce(null);
    expect((await upload(adBody)).status).toBe(401);
    vi.mocked(verifyAdminAuth).mockResolvedValueOnce({ uid: 'dev-user', authMethod: 'dev_bypass' });
    expect((await upload(adBody)).status).toBe(403);
    expect(telemetryOrAudit()).toEqual([]);
    expect(h.log).toEqual(['logWarn']);
  });
});

describe('DELETE /api/admin/media/[asset_id]', () => {
  it('audit committed before the object removal', async () => {
    const res = await del('Hero');
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.meta).toEqual({ object_removed: true });
    expect(h.log).toEqual([
      'breadcrumb', 'track:admin_action_performed', 'BEGIN', 'SELECT_FOR_UPDATE', 'DELETE', 'audit:media_delete', 'COMMIT',
      'remove', 'track:admin_action_performed', 'logInfo',
    ]);
    const [params] = vi.mocked(writeAdminAudit).mock.calls[0]!;
    expect(params.action).toBe('media_delete');
    expect(params.oldValue).toMatchObject({ asset_id: ASSET, alt: 'Hero', created_at: '2026-11-09T14:05:00.000Z' });
  });

  it('remove failure: 200, object_removed false, one logError media_delete_remove', async () => {
    h.remove.mockRejectedValue(new MediaStorageError('remove', 500));
    const res = await del('Hero');
    expect(res.status).toBe(200);
    expect((await res.json()).meta).toEqual({ object_removed: false });
    expect(stages()).toEqual(['media_delete_remove']);
    expect(h.log.indexOf('COMMIT')).toBeLessThan(h.log.indexOf('logError:media_delete_remove'));
  });

  it('confirm != alt: 409 CONFIRM_MISMATCH, nothing deleted, no audit, no remove', async () => {
    const res = await del('hero');
    expect(res.status).toBe(409);
    expect((await res.json()).error.code).toBe('CONFIRM_MISMATCH');
    expect(h.log).not.toContain('DELETE');
    expect(vi.mocked(writeAdminAudit)).not.toHaveBeenCalled();
    expect(h.remove).not.toHaveBeenCalled();
  });

  it('missing row: 404', async () => {
    h.clientQuery.mockImplementationOnce(async () => ({ rows: [] }));
    expect((await del('Hero')).status).toBe(404);
    expect(vi.mocked(writeAdminAudit)).not.toHaveBeenCalled();
  });

  it('empty confirm: 400 before any telemetry', async () => {
    expect((await del('')).status).toBe(400);
    expect(telemetryOrAudit()).toEqual([]);
  });
});

describe('GET /api/admin/media', () => {
  it('rows are plain JSON with server display strings; Cache-Control from the variable', async () => {
    const res = await GET(req('GET', undefined));
    expect(res.status).toBe(200);
    expect(res.headers.get('Cache-Control')).toBe('private, max-age=60');
    const body = await res.json();
    expect(body.data[0]).toMatchObject({
      asset_id: ASSET, bytes_display: '12 B', created_at: '2026-11-09T14:05:00.000Z', created_display: '2026-11-09 14:05 UTC',
      signed_url: `https://signed.test/ad_creative/${ASSET}.png`,
    });
    expect(body.meta).toEqual({ total: 1, unsigned: 0, cap: 200, partial: false });
    expect(h.signMany).toHaveBeenCalledWith([`ad_creative/${ASSET}.png`], 600);
  });

  it('batch sign failure: every row unsigned, ONE logError stage media_sign', async () => {
    listRows = [ROW, { ...ROW, asset_id: '4f2504e0-4f89-41d3-9a0c-0305e82c3301' }, { ...ROW, asset_id: '5f2504e0-4f89-41d3-9a0c-0305e82c3301' }];
    h.signMany.mockRejectedValue(new MediaStorageError('sign', 500));
    const body = await (await GET(req('GET', undefined))).json();
    expect(body.meta.unsigned).toBe(3);
    expect(body.data.every((r: { signed_url: unknown }) => r.signed_url === null)).toBe(true);
    expect(stages()).toEqual(['media_sign']);
  });

  it('partial sign: unsigned counts the nulls, one logError', async () => {
    listRows = [ROW, { ...ROW, asset_id: '4f2504e0-4f89-41d3-9a0c-0305e82c3301' }];
    h.signMany.mockResolvedValue(['https://signed.test/a', null]);
    const body = await (await GET(req('GET', undefined))).json();
    expect(body.meta.unsigned).toBe(1);
    expect(stages()).toEqual(['media_sign']);
  });

  it('partial flag when the cap is reached', async () => {
    limits.media_list_page_max = '1';
    expect((await (await GET(req('GET', undefined))).json()).meta).toMatchObject({ cap: 1, partial: true });
  });
});

// ---------------------------------------------------------------------------------------------------------------------------------------
// task-485 (MF-130)
// ---------------------------------------------------------------------------------------------------------------------------------------
const CONCEPT = '6f2504e0-4f89-41d3-9a0c-0305e82c3301';
const BP1 = '7f2504e0-4f89-41d3-9a0c-0305e82c3301';
const BP2 = '8f2504e0-4f89-41d3-9a0c-0305e82c3301';
const insertCall = () => h.clientQuery.mock.calls.find(([sql]) => String(sql).trim().startsWith('INSERT'));
const mainBody = { kind: 'report_image', alt: 'Option 1', file: PNG_URL, scenario_key: SCENARIO, position: 0 };
const bpBody = { kind: 'blueprint', alt: 'Ground floor plan', file: PNG_URL, concept_asset_id: CONCEPT, position: 1 };
const conceptRole = (role: string | null) => {
  h.poolQuery.mockImplementation(async (sql: string) => {
    if (sql.includes('logic_variables')) return { rows: Object.entries(limits).map(([variable_key, variable_value]) => ({ variable_key, variable_value })) };
    if (sql.includes('SELECT role FROM media_assets')) return { rows: role === null ? [] : [{ role }] };
    return { rows: dupRows };
  });
};

describe('task-485 POST: roles, rules and blueprints', () => {
  it('the INSERT names role, rule and concept_asset_id; a today-shaped post inserts main with rule NULL', async () => {
    const res = await upload(mainBody);
    expect(res.status).toBe(200);
    const [sql, args] = insertCall()!;
    expect(String(sql)).toContain('INSERT INTO media_assets (asset_id, kind, path, mime, bytes, alt, scenario_key, position, uploaded_by, role, rule, concept_asset_id)');
    expect((args as unknown[]).slice(9)).toEqual(['main', null, null]);
  });

  it('each role inserts with the rule buildRule makes, in rule_keys order (never client JSON)', async () => {
    await upload({ ...mainBody, frame: 'desktop', storeys: 3, corner: true });
    expect((insertCall()![1] as unknown[]).slice(9, 11)).toEqual(['main', JSON.stringify({ corner: true, storeys: 3, frame: 'desktop' })]);
    h.clientQuery.mockClear();
    await upload({ ...mainBody, role: 'concept', storeys: 2, corner: false, lot_size_band: '1000_2000' });
    expect((insertCall()![1] as unknown[]).slice(9, 11)).toEqual(['concept', JSON.stringify({ corner: false, storeys: 2, lot_size_band: '1000_2000' })]);
  });

  it('a concept with corner and storeys and no band inserts with a rule holding no band key', async () => {
    await upload({ ...mainBody, role: 'concept', storeys: 4, corner: true });
    expect((insertCall()![1] as unknown[])[10]).toBe(JSON.stringify({ corner: true, storeys: 4 }));
  });

  it('a partial set gives 400 naming the missing keys; a main picture naming a set without storeys gives 400', async () => {
    const res = await upload({ ...mainBody, corner: true, frame: 'phone' });
    expect(res.status).toBe(400);
    expect(JSON.stringify(await res.json())).toContain('storeys');
    expect(h.log).not.toContain('BEGIN');
  });

  // task-126 (C2, plan section 5 S2; dated 2026-12-22): storeys outside the contract enum [2, 3, 4] answers 400 validation with no INSERT, no audit and no
  // storage call.
  it('S2 storeys 1, 5 and 9 each answer 400 validation with no write, no audit and no upload', async () => {
    for (const n of [1, 5, 9]) {
      const res = await upload({ ...mainBody, role: 'main', corner: true, storeys: n, frame: 'phone' });
      expect([n, res.status, JSON.stringify(await res.json()).includes('storeys')]).toEqual([n, 400, true]);
    }
    expect(insertCall()).toBeUndefined();
    expect(vi.mocked(writeAdminAudit)).not.toHaveBeenCalled();
    expect(h.upload).not.toHaveBeenCalled();
    expect(h.log).not.toContain('BEGIN');
  });

  it('rule fields on ad_creative or blueprint, or a scenario_key on a blueprint, give 400 naming the field', async () => {
    for (const [body, field] of [
      [{ ...adBody, storeys: 3 }, 'storeys'],
      [{ ...bpBody, frame: 'phone' }, 'frame'],
      [{ ...bpBody, scenario_key: SCENARIO }, 'scenario_key'],
    ] as const) {
      const res = await upload(body);
      expect(res.status, field).toBe(400);
      expect(JSON.stringify(await res.json()), field).toContain(field);
    }
  });

  it('the duplicate check reads rule IS NOT DISTINCT FROM and role, for report_image only', async () => {
    await upload({ ...mainBody, frame: 'phone', storeys: 2, corner: false });
    const dup = h.poolQuery.mock.calls.find(([sql]) => String(sql).includes('IS NOT DISTINCT FROM'));
    expect(String(dup![0])).toContain('role = $4');
    expect(dup![1]).toEqual([SCENARIO, 0, JSON.stringify({ corner: false, storeys: 2, frame: 'phone' }), 'main']);
    h.poolQuery.mockClear();
    conceptRole('concept');
    await upload(bpBody);
    expect(h.poolQuery.mock.calls.some(([sql]) => String(sql).includes('IS NOT DISTINCT FROM'))).toBe(false);
  });

  it('the duplicate found: 409 POSITION_TAKEN; another frame at the same place is not a duplicate', async () => {
    dupRows = [{ '?column?': 1 }];
    expect((await upload({ ...mainBody, frame: 'phone', storeys: 2, corner: false })).status).toBe(409);
    dupRows = [];
    expect((await upload({ ...mainBody, frame: 'desktop', storeys: 2, corner: false })).status).toBe(200);
  });

  it('a blueprint on a concept inserts kind and role blueprint, its link and place, no scenario_key and no rule', async () => {
    conceptRole('concept');
    const res = await upload(bpBody);
    expect(res.status).toBe(200);
    const args = insertCall()![1] as unknown[];
    expect(args[1]).toBe('blueprint');
    expect([args[6], args[7], args[9], args[10], args[11]]).toEqual([null, 1, 'blueprint', null, CONCEPT]);
  });

  it('place 6 gives 400 "Place must be 1 to 5"', async () => {
    conceptRole('concept');
    const res = await upload({ ...bpBody, position: 6 });
    expect(res.status).toBe(400);
    expect((await res.json()).error.message).toBe('Place must be 1 to 5');
  });

  it('NOT_A_CONCEPT: 409 with its sentence, for a main picture, a missing row and a 23514 race', async () => {
    for (const role of ['main', null]) {
      conceptRole(role);
      const res = await upload(bpBody);
      expect(res.status).toBe(409);
      expect((await res.json()).error).toEqual({ code: 'NOT_A_CONCEPT', message: 'That picture is not a 3D concept, so a blueprint cannot be linked to it' });
    }
    conceptRole('concept');
    h.clientQuery.mockImplementationOnce(async () => { throw Object.assign(new Error('341: a blueprint links only to a concept picture'), { code: '23514' }); });
    const res = await upload(bpBody);
    expect(res.status).toBe(409);
    expect((await res.json()).error.code).toBe('NOT_A_CONCEPT');
  });

  it('a taken blueprint place gives 409 POSITION_TAKEN "That place is already taken for this concept"', async () => {
    conceptRole('concept');
    h.clientQuery.mockImplementationOnce(async () => { throw Object.assign(new Error('duplicate key'), { code: '23505' }); });
    const res = await upload(bpBody);
    expect(res.status).toBe(409);
    expect((await res.json()).error).toEqual({ code: 'POSITION_TAKEN', message: 'That place is already taken for this concept' });
  });

  it('a forced non-23xxx INSERT failure gives 500 with a human message and no raw err.message', async () => {
    h.clientQuery.mockImplementationOnce(async () => { throw new Error('connection reset by peer: secret detail'); });
    const res = await upload(mainBody);
    expect(res.status).toBe(500);
    const text = JSON.stringify(await res.json());
    expect(text).not.toContain('secret detail');
    expect(text).toContain('An unexpected error occurred');
  });

  it('the audit row carries role, rule and concept_asset_id', async () => {
    await upload({ ...mainBody, frame: 'phone', storeys: 3, corner: true });
    const [params] = vi.mocked(writeAdminAudit).mock.calls[0]!;
    expect(params.newValue).toMatchObject({ role: 'main', rule: { corner: true, storeys: 3, frame: 'phone' }, concept_asset_id: null });
  });
});

describe('task-485 DELETE: a concept takes its blueprints with it', () => {
  const conceptRow = { ...ROW, asset_id: CONCEPT, kind: 'report_image', role: 'concept', path: `report_image/${CONCEPT}.png`, alt: 'Concept', scenario_key: SCENARIO, position: 0, rule: null, concept_asset_id: null };
  const bpRow = (id: string, position: number) => ({ ...ROW, asset_id: id, kind: 'blueprint', role: 'blueprint', path: `blueprint/${id}.png`, alt: `Plan ${position}`, scenario_key: null, position, rule: null, concept_asset_id: CONCEPT });
  const delConcept = () => DELETE(req('DELETE', { confirm: 'Concept' }), { params: Promise.resolve({ asset_id: CONCEPT }) });
  beforeEach(() => {
    h.clientQuery.mockImplementation(async (sql: string) => {
      const verb = sql.trim().split(/\s+/)[0]!;
      if (sql.includes('FOR UPDATE') && sql.includes('concept_asset_id = $1')) { h.log.push('SELECT_BLUEPRINTS_FOR_UPDATE'); return { rows: [bpRow(BP1, 1), bpRow(BP2, 2)] }; }
      if (sql.includes('FOR UPDATE')) { h.log.push('SELECT_FOR_UPDATE'); return { rows: [conceptRow] }; }
      h.log.push(verb);
      return { rows: [], rowCount: 1 };
    });
  });

  it('the blueprints are locked and deleted first, one media_delete audit row each, then the concept; all in one transaction', async () => {
    const res = await delConcept();
    expect(res.status).toBe(200);
    expect(h.log).toEqual([
      'breadcrumb', 'track:admin_action_performed', 'BEGIN', 'SELECT_FOR_UPDATE', 'SELECT_BLUEPRINTS_FOR_UPDATE',
      'DELETE', 'audit:media_delete', 'DELETE', 'audit:media_delete', 'DELETE', 'audit:media_delete', 'COMMIT',
      'remove', 'remove', 'remove', 'track:admin_action_performed', 'logInfo',
    ]);
    const targets = vi.mocked(writeAdminAudit).mock.calls.map(([p]) => p.targetUid);
    expect(targets).toEqual([BP1, BP2, CONCEPT]);
  });

  it('a failed removal: 200, object_removed false, one logError media_delete_remove per failure', async () => {
    h.remove.mockImplementation(async (p: string) => { if (p.includes(BP2)) throw new MediaStorageError('remove', 500); h.log.push('remove'); });
    const res = await delConcept();
    expect(res.status).toBe(200);
    expect((await res.json()).meta).toEqual({ object_removed: false });
    expect(stages()).toEqual(['media_delete_remove']);
  });

  it('a forced cascade-delete failure gives 500 with a human message, no raw err.message, nothing removed', async () => {
    let n = 0;
    h.clientQuery.mockImplementation(async (sql: string) => {
      if (sql.includes('FOR UPDATE') && sql.includes('concept_asset_id = $1')) return { rows: [bpRow(BP1, 1)] };
      if (sql.includes('FOR UPDATE')) return { rows: [conceptRow] };
      if (sql.trim().startsWith('DELETE') && ++n === 1) throw new Error('deadlock detected: secret detail');
      return { rows: [], rowCount: 1 };
    });
    const res = await delConcept();
    expect(res.status).toBe(500);
    const text = JSON.stringify(await res.json());
    expect(text).not.toContain('secret detail');
    expect(text).toContain('An unexpected error occurred');
    expect(h.remove).not.toHaveBeenCalled();
  });
});

describe('task-485 GET: the list in words, sorted by the picture place list (RR-0991)', () => {
  it('the SQL orders by the picture place list before the LIMIT, then corner, storeys and frame', async () => {
    await GET(req('GET', undefined));
    const call = h.poolQuery.mock.calls.find(([sql]) => String(sql).includes('ORDER BY'))!;
    const sql = String(call[0]);
    expect(sql).toMatch(/ORDER BY array_position\(\$2::text\[\], m\.scenario_key\)/);
    expect(sql.indexOf('ORDER BY')).toBeLessThan(sql.indexOf('LIMIT'));
    expect(sql.replace(/\s+/g, ' ')).toMatch(/rule->>'corner'.*rule->>'storeys'.*rule->>'frame'/);
    const order = call[1]![1] as string[];
    expect(order[0]).toBe('o1/detached_house/pitched');
    expect(order.indexOf('o3/detached_houseplex/pitched')).toBeLessThan(order.indexOf('o8/detached_houseplex/pitched'));
  });

  it('each row shows its place, kind and set in words and its asset id; a rule-less row reads Default; an unknown key shows raw', async () => {
    listRows = [
      { ...ROW, kind: 'report_image', role: 'main', scenario_key: 'o3/detached_houseplex/flat_or_shallow_roof', position: 0, rule: { corner: true, storeys: 3, frame: 'phone' }, concept_asset_id: null, path: `report_image/${ASSET}.png` },
      { ...ROW, asset_id: CONCEPT, kind: 'report_image', role: 'concept', scenario_key: 'o1/detached_house/pitched', position: 0, rule: null, concept_asset_id: null },
      { ...ROW, asset_id: BP1, kind: 'blueprint', role: 'blueprint', scenario_key: null, position: 2, rule: null, concept_asset_id: CONCEPT, concept_alt: 'Concept' },
      { ...ROW, asset_id: BP2, kind: 'report_image', role: 'main', scenario_key: 'old/key', position: 0, rule: { corner: false, storeys: 2 }, concept_asset_id: null },
    ];
    const body = await (await GET(req('GET', undefined))).json();
    expect(body.data.map((r: Record<string, unknown>) => [r.place_display, r.role_display, r.set_display, r.asset_id])).toEqual([
      ['Option 3 · Houseplex · Flat roof', 'Main picture', 'Corner lot · 3 storeys · Phone', ASSET],
      ['Option 1 · Detached house · Pitched roof', '3D concept', 'Default', CONCEPT],
      ['Blueprint of Concept', 'Blueprint', 'Place 2', BP1],
      ['old/key', 'Main picture', 'Interior lot · 2 storeys', BP2],
    ]);
  });

  it('each row says what a delete removes: a concept takes its blueprints', async () => {
    listRows = [
      { ...ROW, asset_id: CONCEPT, kind: 'report_image', role: 'concept', scenario_key: SCENARIO, position: 0, rule: null, concept_asset_id: null },
      { ...ROW, kind: 'report_image', role: 'main', scenario_key: SCENARIO, position: 0, rule: null, concept_asset_id: null },
    ];
    const body = await (await GET(req('GET', undefined))).json();
    expect(body.data.map((r: Record<string, unknown>) => r.delete_display)).toEqual([
      'This deletes the concept and its linked blueprints. It cannot be undone.',
      'This deletes this picture. It cannot be undone.',
    ]);
  });
});

describe('task-485: the auth line stays first in both admin handlers', () => {
  it('verifyAdminAuth(request) is the first statement of POST, GET and DELETE', async () => {
    const fs = await import('node:fs');
    for (const file of ['src/app/api/admin/media/route.ts', 'src/app/api/admin/media/[asset_id]/route.ts']) {
      const src = fs.readFileSync(file, 'utf8');
      const handlers = [...src.matchAll(/withApiEnvelope\(async function (\w+)\([^)]*\) \{\n((?:\s*\/\/.*\n)*)\s*(.*)\n/g)];
      expect(handlers.length, file).toBeGreaterThan(0);
      for (const m of handlers) expect(m[3], `${file} ${m[1]}`).toBe('const adminCtx = await verifyAdminAuth(request);');
    }
  });
});

// ---------------------------------------------------------------------------------------------------------------------------------------
// task-126 (C3; RR-1329): src/lib/media/write.ts called directly, not through the route; the route cases above stay unchanged (W1).
// ---------------------------------------------------------------------------------------------------------------------------------------
describe('task-126 write.ts: the upload row, its place checks and its one transaction', () => {
  const rowOf = (body: Record<string, unknown>) => buildMediaRow(body as unknown as MediaUploadBody, decodeDataUrl(PNG_URL));
  const store = (body: Record<string, unknown>) =>
    storeMediaAsset({ withTx: withTransaction, storage: { upload: h.upload, remove: h.remove, signMany: h.signMany }, adminUid: UID, row: rowOf(body), reason: 'admin media batch import', tag: '[test]' });

  it('W2 a failing storage upload rolls back, logs media_upload_storage and returns storage_upload_failed', async () => {
    h.upload.mockRejectedValue(new MediaStorageError('upload', 500));
    const r = await store(mainBody);
    expect(r.ok ? null : r.kind).toBe('storage_upload_failed');
    expect(h.log).toEqual(['BEGIN', 'INSERT', 'audit:media_upload', 'ROLLBACK', 'logError:media_upload_storage']);
    expect(h.remove).not.toHaveBeenCalled();
  });

  it('W4 checkPlace answers the range, NOT_A_CONCEPT and POSITION_TAKEN with the route bodies; takenBlueprintPlace reads the concept place', async () => {
    const db = { query: h.poolQuery };
    conceptRole('concept');
    expect(await checkPlace(db, rowOf({ ...bpBody, position: 6 }))).toEqual({ status: 400, code: 'VALIDATION_FAILED', message: 'Place must be 1 to 5' });
    expect(await checkPlace(db, rowOf(bpBody))).toBeNull();
    conceptRole('main');
    expect(await checkPlace(db, rowOf(bpBody))).toEqual({ status: 409, code: 'NOT_A_CONCEPT', message: 'That picture is not a 3D concept, so a blueprint cannot be linked to it' });
    dupRows = [{ '?column?': 1 }];
    expect(await checkPlace(db, rowOf(mainBody))).toEqual({ status: 409, code: 'POSITION_TAKEN', message: 'That position is already taken for this scenario' });
    expect(await takenBlueprintPlace(db, rowOf(bpBody))).toBe(true);
    expect(h.poolQuery.mock.calls.at(-1)?.[1]).toEqual([CONCEPT, 1]);
    dupRows = [];
    expect(await takenBlueprintPlace(db, rowOf(bpBody))).toBe(false);
    expect(await takenBlueprintPlace(db, rowOf(mainBody))).toBe(false);
  });

  it('W5 a COMMIT failing after the upload removes the object and returns commit_failed; a failure before the upload is the rollback answer', async () => {
    h.commitFails = true;
    const r = await store(mainBody);
    expect(r.ok ? null : r.kind).toBe('commit_failed');
    expect(h.remove).toHaveBeenCalledTimes(1);
    expect(h.remove.mock.calls[0]?.[0]).toMatch(/^report_image\/.+\.png$/);
    expect(stages()).toEqual(['media_upload_commit']);
    h.commitFails = false;
    h.log.length = 0;
    h.remove.mockClear();
    h.upload.mockClear();
    h.clientQuery.mockImplementationOnce(async () => { throw Object.assign(new Error('duplicate key'), { code: '23505' }); });
    const before = await store(mainBody);
    expect(before.ok ? null : before.kind).toBe('position_taken');
    expect(h.log).toEqual(['BEGIN', 'ROLLBACK']);
    expect(h.upload).not.toHaveBeenCalled();
    expect(h.remove).not.toHaveBeenCalled();
  });
});
