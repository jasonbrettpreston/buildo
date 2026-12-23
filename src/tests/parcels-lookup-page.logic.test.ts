// SPEC LINK: docs/specs/03-mobile/100_mobile_parcel_cost_tool.md §3.2 (dated note 2026-11-12, MF-48 Stage B: the nullable `page`),
//            docs/specs/02-web-admin/126_maxbld_surface_standard.md §11b.2 dated note 2026-11-11 (MF-48 D-4 a: the page view is built by MF-57's
//            core on the server, never a second resolver), §11a.7 dated note 2026-11-12 (Stage B).
//
// MF-48 Stage B · T-B3 (operator 2026-11-12 "Ball y", B-3 a; plan ~/Buildo-scratch/mcfrontend/MF-48/plan-stageB.md §3). The mocked-route harness of
// parcel-lookup-gate.infra.test.ts (MF-45):
//   (1) today every customer hit answers `page: null` (no producer has a lot until MB-44), and candidates, a miss and a dangling id answer null;
//   (2) with a producer response (the committed synthetic v21 mobile response) the route answers exactly pageViewOf(buildPage(response)), equal to
//       the committed mobile golden view (src/tests/fixtures/report-page/props/page_v21.mobile.json, MF-48 Stage A), through the .strict() schema;
//   (3) a page never rides a response without a parcel, and a stray key in the view fails the boundary parse;
//   (4) a producer response the core refuses is a 500 with no payload (fail closed); the meter is unchanged by the page; the log says only
//       whether a page was sent, never its text;
//   (5) the route imports the producer from src/lib/parcels/report-page.ts only, and that module never imports the admin preview producer (L1).
// ST.P1 (task-265, plan R3): the flow asks readOrComputeLot (src/lib/parcels/report-record.ts) for the lot's page; the mock and call pins move to it
// (`served` below is its answer for a stored page), and the import-line pin is rewritten for it.
import fs from 'node:fs';
import path from 'node:path';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import type { NextRequest } from 'next/server';

const poolQuery = vi.fn();
const txQuery = vi.fn();
vi.mock('@/lib/db/client', () => ({
  pool: { query: (...a: unknown[]) => poolQuery(...a) },
  withTransaction: vi.fn(async (fn: (client: unknown) => Promise<unknown>) => fn({ query: txQuery })),
}));
vi.mock('@/lib/auth/get-user-context', () => ({ getCurrentUserContext: vi.fn() }));
vi.mock('@/lib/auth/rate-limit', () => ({ withRateLimit: vi.fn(async () => ({ allowed: true, remaining: 10 })) }));
vi.mock('@/lib/admin/parcel-lookup', async (orig) => ({
  ...(await orig<typeof import('@/lib/admin/parcel-lookup')>()),
  resolveAddress: vi.fn(),
  fetchParcelById: vi.fn(),
  fetchCoaProjects: vi.fn(async () => []),
}));
// task-556 (MF-144, dated 2026-12-21; RR-1259 item 3): the report data switch is true in committed code, so the default answer is nothing (the
// parcel-routes.security.test.ts form) instead of the real read, which would read the record table; prior mock: vi.fn(a.readOrComputeLot).
vi.mock('@/lib/parcels/report-record', async (orig) => {
  const a = await orig<typeof import('@/lib/parcels/report-record')>();
  return { ...a, readOrComputeLot: vi.fn(async () => ({ response: null, source: 'none', computeMs: null, pending: null, phases: null })) };
});
const logInfo = vi.fn();
// SEMI-B: the lot-form read is mocked (its SQL is pinned in parcel-lot-form.logic.test.ts); a form never changes the page or the meter.
vi.mock('@/lib/parcels/lot-form', async (orig) => ({
  ...(await orig<typeof import('@/lib/parcels/lot-form')>()),
  readLotForm: vi.fn(async () => ({ detected: 'detached', basis: 'o4_not_met', unsure: false })),
}));
vi.mock('@/lib/logger', () => ({ logInfo: (...a: unknown[]) => logInfo(...a), logWarn: vi.fn(), logError: vi.fn() }));
// task-485 (MF-130): the picture read is replaced by a spy (its own lock is report-pictures.logic.test.ts); the flow's wiring is what this file pins.
// task-525 (MF-135 C2 (c), dated 2026-12-11): the flow reads the picture set (main pictures and concepts) once, before the page is built; the spy is
// readOptionPictureSet (prior: readOptionPictures, which stays a thin wrapper returning .images).
vi.mock('@/lib/report-projection/pictures', async (orig) => {
  const a = await orig<typeof import('@/lib/report-projection/pictures')>();
  return { ...a, readOptionPictureSet: vi.fn(async () => ({ images: {}, concepts: {}, sides: {} })) }; // task-525 C7: + sides
});

import { getCurrentUserContext } from '@/lib/auth/get-user-context';
import { resolveAddress, fetchParcelById } from '@/lib/admin/parcel-lookup';
import { mobilePageView } from '@/lib/parcels/report-page';
import { readOrComputeLot, type LotOutcome } from '@/lib/parcels/report-record';
import { CONSUMER_WITHHELD_LEGACY_COLS } from '@/lib/parcels/consumer-lookup';
import { ConsumerParcelLookupResponseSchema, ReportPageViewSchema } from '@/app/api/parcels/lookup/types';
import { GET } from '@/app/api/parcels/lookup/route';
import { readOptionPictureSet, type PictureFacts } from '@/lib/report-projection/pictures';
import { buildPage, pageViewOf } from '@/lib/surfaces/report/core';
import { reportCtx } from '@/lib/surfaces/report/data';

type Json = Record<string, unknown>;
/** readOrComputeLot's answer for a stored page (nothing to write). */
// Dated 2026-12-04 (task-501 A1, PLAN-501-v3 section 4; RR-0696 item 12; RR-0749): LotOutcome gains phases (null for a stored page). Prior: no phases key.
const served = (response: Json): LotOutcome => ({ response, source: 'stored', computeMs: null, pending: null, phases: null });
const ROOT = path.resolve(__dirname, '..', '..');
const read = (p: string): string => fs.readFileSync(path.join(ROOT, p), 'utf8');
const GOLDEN = JSON.parse(read('src/tests/fixtures/report-page/props/page_v21.mobile.json')) as { response_fixture: Json; view: Json };
// task-564 (MF-152 C3, dated 2026-12-23; PLAN-564-v2 section 2.9): the v21 response fixture carries the server's counts, and lookup-flow.ts copies counts
// onto the page, so a page served from GOLDEN.response_fixture is the golden view plus those counts; prior pin: toEqual(GOLDEN.view) at the four route
// cases (:127, :203, :246, :249) and the no-concepts case. BARE is the fixture without counts, for the counts-absent case.
const PAGE = { ...GOLDEN.view, counts: GOLDEN.response_fixture.counts };
const { counts: _counts, ...BARE } = GOLDEN.response_fixture;
const UID = '00000000-0000-0000-0000-0000000048b3';
const ROW = { parcel_id: 'P-48', lot_size_sqm: 400, neighbourhood_id: null, __display_address: '5 Elm St' };

type Body = { data: (Json & { page: Json | null; parcel: unknown }) | null; error: { code: string } | null };
const req = (qs: string): NextRequest => ({ url: `https://x.test/api/parcels/lookup?${qs}`, nextUrl: { pathname: '/api/parcels/lookup' }, headers: { get: () => null } } as unknown as NextRequest);
const call = async (qs = 'parcelId=P-48'): Promise<{ status: number; body: Body }> => {
  const res = await GET(req(qs));
  return { status: res.status, body: (await res.json()) as Body };
};

/** task-454 SEARCHFIX.6: the lookup route reads its search settings rows first (readSearchSettings, the shared ANY read, told apart by its bound keys); the seed defaults. */
const SEARCH_SETTINGS = { rows: Object.entries({ parcel_lookup_search_per_min: '60', parcel_lookup_detail_per_min: '30', parcel_entitlement_read_per_min: '30', parcel_lookup_slow_query_ms: '500', maxbld_page_candidate_cap: '10' }).map(([variable_key, variable_value]) => ({ variable_key, variable_value })) };
const isSearchSettings = (text: string, params: unknown): boolean =>
  /FROM logic_variables WHERE variable_key = ANY/.test(text) && Array.isArray(params) && Array.isArray(params[0]) && (params[0] as unknown[]).includes('parcel_lookup_search_per_min');

beforeEach(() => {
  vi.clearAllMocks();
  // The transitional lead_gen path (unmetered): the page logic is the same on both access paths and needs no meter mock.
  vi.mocked(getCurrentUserContext).mockResolvedValue({ uid: UID, subscription_status: 'active' } as never);
  poolQuery.mockImplementation(async (text: string, params?: unknown) => {
    if (isSearchSettings(text, params)) return SEARCH_SETTINGS;
    if (/FROM entitlements WHERE user_id = \$1 AND product = \$2/.test(text)) return { rows: [], rowCount: 0 };
    throw new Error(`unexpected pool query: ${text}`);
  });
  vi.mocked(fetchParcelById).mockResolvedValue({ ...ROW } as never);
  vi.mocked(resolveAddress).mockResolvedValue({ match: { parcelId: 'P-48', matchType: 'exact', address: '5 Elm St' }, candidates: [], truncated: false, resolution: 'unique', lotMap: null } as never);
});

describe('T-B3 (1) no customer producer today: every hit answers page null', () => {
  it('a hit: 200 with the parcel and page null; the producer was asked once with the matched parcels.parcel_id', async () => {
    const r = await call();
    expect(r.status).toBe(200);
    expect(r.body.data?.parcel).not.toBeNull();
    expect(r.body.data?.page).toBeNull();
    expect(vi.mocked(readOrComputeLot).mock.calls).toEqual([['P-48', { compute: true }]]);
  });
  it('candidates, a miss and a dangling id answer page null and never ask the producer', async () => {
    vi.mocked(resolveAddress).mockResolvedValueOnce({ match: null, candidates: [{ parcelId: 'A', address: '1 A St' }, { parcelId: 'B', address: '1 A Ave' }], truncated: false, resolution: 'text_candidates', lotMap: null } as never);
    expect((await call('q=1%20a%20st')).body.data?.page).toBeNull();
    vi.mocked(resolveAddress).mockResolvedValueOnce({ match: null, candidates: [], truncated: false, resolution: 'no_match', lotMap: null } as never);
    expect((await call('q=nowhere%20road')).body.data?.page).toBeNull();
    vi.mocked(fetchParcelById).mockResolvedValueOnce(null as never);
    const dangling = await call('parcelId=GONE');
    expect([dangling.status, dangling.body.data?.page, dangling.body.data?.parcel]).toEqual([200, null, null]);
    expect(vi.mocked(readOrComputeLot)).not.toHaveBeenCalled();
  });
});

describe('T-B3 (2) with a producer response: the view is MF-57 pageViewOf(buildPage(...)), equal to the committed mobile golden view', () => {
  it('the route answers the golden view exactly', async () => {
    vi.mocked(readOrComputeLot).mockResolvedValueOnce(served(GOLDEN.response_fixture));
    const r = await call();
    expect(r.status).toBe(200);
    expect(r.body.data?.page).toEqual(PAGE); // task-564 C3: prior pin GOLDEN.view
  });
  it('the log says only that a page was sent, never a page text', async () => {
    vi.mocked(readOrComputeLot).mockResolvedValueOnce(served(GOLDEN.response_fixture));
    await call();
    const log = logInfo.mock.calls.find((c) => c[1] === 'consumer parcel lookup')?.[2] as Json;
    expect(log.page).toBe(true);
    expect(JSON.stringify(logInfo.mock.calls)).not.toContain('By-law specifications');
  });
});

describe('T-B3 (3) the boundary: a page only with a parcel; every view level is .strict()', () => {
  const base = { match: null, candidates: [], warnings: [], resolution: 'no_match' as const, map: null };
  it('a page on a response with no parcel fails the parse; page null passes', () => {
    expect(ConsumerParcelLookupResponseSchema.safeParse({ ...base, parcel: null, page: null }).success).toBe(true);
    expect(ConsumerParcelLookupResponseSchema.safeParse({ ...base, parcel: null, page: GOLDEN.view }).success).toBe(false);
  });
  it('the response schema checks `page` with this view schema: the route own hit (a parcel present) passes, and a stray view key alone fails it', async () => {
    vi.mocked(readOrComputeLot).mockResolvedValueOnce(served(GOLDEN.response_fixture));
    const hit = (await call()).body.data as Json;
    expect(hit.parcel).not.toBeNull();
    expect(ConsumerParcelLookupResponseSchema.safeParse(hit).success).toBe(true);
    const bad = ConsumerParcelLookupResponseSchema.safeParse({ ...hit, page: { ...(hit.page as Json), groups: [] } });
    expect(bad.success).toBe(false);
    expect(bad.error?.issues.map((i) => [i.code, i.path.join('.')])).toEqual([['unrecognized_keys', 'page']]);
  });
  it('RED (planted): a stray key at the view, a section or a part, and a non-mobile target each fail', () => {
    const shape = ReportPageViewSchema;
    expect(shape.safeParse(GOLDEN.view).success).toBe(true);
    const v = JSON.parse(JSON.stringify(GOLDEN.view)) as { sections: Array<Json & { parts: Json[] }> } & Json;
    expect(shape.safeParse({ ...v, groups: [] }).success).toBe(false);
    expect(shape.safeParse({ ...v, target: 'web' }).success).toBe(false);
    const sec = JSON.parse(JSON.stringify(v)) as typeof v;
    sec.sections[0]!.lineage = 'x';
    expect(shape.safeParse(sec).success).toBe(false);
    const part = JSON.parse(JSON.stringify(v)) as typeof v;
    part.sections[0]!.parts[0]!.raw_value = 1;
    expect(shape.safeParse(part).success).toBe(false);
  });
});

describe('T-B3 (4) fail closed', () => {
  it('a producer response the core refuses is a 500 with no payload', async () => {
    vi.mocked(readOrComputeLot).mockResolvedValueOnce(served({ ...GOLDEN.response_fixture, page: 'not_a_page_table' }));
    const r = await call();
    expect(r.status).toBe(500);
    expect(r.body.data).toBeNull();
  });
});

// OUTPUT panel fold (regression guardian item 1): the EI-D1 / W-0 hide was a screen lock (parcelDetailW0Hide, retired with the old screen). The
// screen now draws only the page, so the fence moves to the page producer path: a producer response that carries any legacy column the lookup
// withholds (CONSUMER_WITHHELD_LEGACY_COLS) is refused by MF-57's core (not a key of the page table), and the route answers 500, never a page.
describe('T-B3 (6) EI-D1 at the producer: a legacy value can never ride the page', () => {
  it.each([...CONSUMER_WITHHELD_LEGACY_COLS])('a producer response carrying %s is refused (500, no payload)', async (col) => {
    expect(() => mobilePageView({ ...GOLDEN.response_fixture, values: { ...(GOLDEN.response_fixture.values as Json), [col]: '3.17' } })).toThrow(/not a key of the page table/);
    vi.mocked(readOrComputeLot).mockResolvedValueOnce(served({ ...GOLDEN.response_fixture, values: { ...(GOLDEN.response_fixture.values as Json), [col]: '3.17' } }));
    const r = await call();
    expect([r.status, r.body.data]).toEqual([500, null]);
  });
});

// OUTPUT panel fold (regression guardian item 2): the meter still keys on the legacy payload ("1 b": hasEvaluatedOption), so today a served page
// is NOT what counts. Pinned as it is, with its owner: when MB-44 (or the MB-94 part (f) tester feed, which is unmetered by EI-D2) serves real pages
// to customers, the MB-94 part (c) / MB-44 change must make a hit whose page carries an evaluated option count (MF-45 "a report shown counts"),
// and flip this pin (Spec 100 §3.2 dated note 2026-11-12, MF-48 Stage B).
describe('T-B3 (7) the meter is unchanged by a page today (owner MB-94 c / MB-44)', () => {
  it('a parcel_tool hit with a served page and no evaluated legacy option is served and not counted', async () => {
    poolQuery.mockImplementation(async (text: string, params?: unknown) => {
    if (isSearchSettings(text, params)) return SEARCH_SETTINGS;
      if (/FROM entitlements WHERE user_id = \$1 AND product = \$2/.test(text)) return { rows: [{ status: 'active', trial_started_at: null }], rowCount: 1 };
      throw new Error(`unexpected pool query: ${text}`);
    });
    vi.mocked(readOrComputeLot).mockResolvedValueOnce(served(GOLDEN.response_fixture));
    const r = await call();
    expect(r.status).toBe(200);
    expect(r.body.data?.page).toEqual(PAGE); // task-564 C3: prior pin GOLDEN.view
    expect(txQuery).not.toHaveBeenCalled();
    const log = logInfo.mock.calls.find((c) => c[1] === 'consumer parcel lookup')?.[2] as Json;
    expect([log.access, log.meter, log.page]).toEqual(['parcel_tool', 'not_evaluated', true]);
  });
});

describe('T-B3 (5) the imports', () => {
  it('the route reads the page through src/lib/parcels/report-page.ts; that module uses MF-57 core and never the admin preview producer (L1)', () => {
    // STD.ROUTE (task-383): the exact import-line pin on the route is dropped (the import moved to src/lib/parcels/lookup-flow.ts); the importer-list lock is customer-report-read.logic.test.ts T10.
    // ST.P1 (task-265): the flow reads the page through the record writer's readOrComputeLot (which reads W) and views it through report-page.ts.
    expect(read('src/lib/parcels/lookup-flow.ts')).toContain("import { mobilePageView } from '@/lib/parcels/report-page';");
    expect(read('src/lib/parcels/lookup-flow.ts')).toContain("import { readOrComputeLot, type PendingRecord } from '@/lib/parcels/report-record';");
    const lib = read('src/lib/parcels/report-page.ts');
    expect(lib).toContain("import { buildPage, pageViewOf } from '@/lib/surfaces/report/core';");
    expect(lib).not.toMatch(/from '[^']*report-preview-live/);
    // MB-44 W (task-123): the customer read module reads the stored lot through the shared read in src/lib/report-projection/ and the pool; never the admin dir
    expect([...lib.matchAll(/from '(@\/lib\/db\/[^']*)'/g)].map((m) => m[1])).toEqual(['@/lib/db/client']);
    expect(lib).toMatch(/from '@\/lib\/report-projection\/read-stored'/);
  });
});

// task-485 (MF-130; RR-0923 (a), RR-0986 (3), fe.54): the page carries the options' main pictures beside the tree, as page.images keyed by option id,
// read once per lookup that has a page and picture facts; the fast read and a lookup with no page read none. The server schema is strict.
describe('task-485 the main pictures ride the page', () => {
  const ID = '00000000-0000-4000-8000-000000000485';
  const IMG = {
    field: 'o1', label: 'Option 1', asset_id: ID, alt: 'A two-storey house with a pitched roof', caption: 'Not from a survey. Illustrative.',
    src: 'https://store.test/sign/report_image/x.png?t=1', expires_at: '2026-12-10T12:10:00.000Z',
    desktop: { asset_id: ID, alt: 'A two-storey house with a pitched roof', src: 'https://store.test/sign/report_image/y.png?t=1', expires_at: '2026-12-10T12:10:00.000Z' },
  };
  // task-574 (MF-161): + lane and entered; the page then carries scenes built from these facts (sceneFactsOf). Prior literal: the five members.
  const FACTS = { o1: { corner: false, lane: false, entered: null, storeys: 2, frontage_m: 10, lot_size_m2: 300, roof: null } } as Record<string, PictureFacts>;
  const SCENES = { o1: { corner: false, lane: false, storeys: 2, roof: 'pitched' } };
  it('with picture facts: one read with those facts, and page.images carries the phone and desktop pictures', async () => {
    vi.mocked(readOrComputeLot).mockResolvedValueOnce({ ...served(GOLDEN.response_fixture), picture_facts: FACTS });
    vi.mocked(readOptionPictureSet).mockResolvedValueOnce({ images: { o1: IMG }, concepts: {}, sides: {} } as never); // task-525 C7: + sides
    const r = await call();
    expect(r.status).toBe(200);
    expect((r.body.data?.page as Json).images).toEqual({ o1: IMG });
    expect(vi.mocked(readOptionPictureSet).mock.calls).toHaveLength(1);
    expect(vi.mocked(readOptionPictureSet).mock.calls[0]?.[1]).toEqual(FACTS);
  });
  it('without picture facts, or with no picture chosen: no images key and the page is the golden view', async () => {
    vi.mocked(readOrComputeLot).mockResolvedValueOnce(served(GOLDEN.response_fixture));
    expect((await call()).body.data?.page).toEqual(PAGE); // task-564 C3: prior pin GOLDEN.view
    expect(readOptionPictureSet).not.toHaveBeenCalled();
    vi.mocked(readOrComputeLot).mockResolvedValueOnce({ ...served(GOLDEN.response_fixture), picture_facts: FACTS });
    expect((await call()).body.data?.page).toEqual({ ...PAGE, scenes: SCENES }); // task-574: + scenes from the facts; task-564 C3: prior pin GOLDEN.view
  });
  it('task-574 page.scenes is built from the picture facts, on the fast stored read too; no facts, no scenes key', async () => {
    vi.mocked(readOrComputeLot).mockResolvedValueOnce({ ...served(GOLDEN.response_fixture), picture_facts: { ...FACTS, o9: { ...FACTS.o1!, entered: 2.5 } as PictureFacts } });
    expect(((await call()).body.data?.page as Json).scenes).toEqual({ ...SCENES, o9: { corner: false, lane: false, storeys: 3, roof: null } });
    vi.mocked(readOrComputeLot).mockResolvedValueOnce({ ...served(GOLDEN.response_fixture), picture_facts: FACTS });
    expect(((await call('parcelId=P-48&fast=1')).body.data?.page as Json).scenes).toEqual(SCENES);
    vi.mocked(readOrComputeLot).mockResolvedValueOnce(served(GOLDEN.response_fixture));
    expect(Object.keys((await call()).body.data?.page as Json)).not.toContain('scenes');
  });
  it('the fast read and a lookup with no page read no pictures', async () => {
    vi.mocked(readOrComputeLot).mockResolvedValueOnce({ ...served(GOLDEN.response_fixture), picture_facts: FACTS });
    await call('parcelId=P-48&fast=1');
    vi.mocked(readOrComputeLot).mockResolvedValueOnce({ response: null, source: 'none', computeMs: null, pending: null, phases: null, picture_facts: FACTS });
    await call();
    expect(readOptionPictureSet).not.toHaveBeenCalled();
  });
  it('the strict server schema: a picture entry with a stray key, or a stray desktop key, is refused; the entry as built passes', () => {
    expect(ReportPageViewSchema.safeParse({ ...GOLDEN.view, images: { o1: IMG } }).success).toBe(true);
    expect(ReportPageViewSchema.safeParse({ ...GOLDEN.view, images: { o1: { ...IMG, url: 'x' } } }).success).toBe(false);
    expect(ReportPageViewSchema.safeParse({ ...GOLDEN.view, images: { o1: { ...IMG, desktop: { ...IMG.desktop, path: 'x' } } } }).success).toBe(false);
  });
  // departure ruling 6 (2026-12-10, grounder Sonnet-Depart-G485): a desktop-only entry (no phone fields) passes; an entry with neither frame is refused.
  it('the strict server schema: a desktop-only entry passes, a phone-only entry passes, an entry with neither frame or half a phone frame is refused', () => {
    const omit = (o: Record<string, unknown>, ...ks: string[]) => Object.fromEntries(Object.entries(o).filter(([k]) => !ks.includes(k)));
    const deskOnly = omit(IMG, 'asset_id', 'alt', 'src');
    const phoneOnly = omit(IMG, 'desktop');
    expect(ReportPageViewSchema.safeParse({ ...GOLDEN.view, images: { o1: deskOnly } }).success).toBe(true);
    expect(ReportPageViewSchema.safeParse({ ...GOLDEN.view, images: { o1: phoneOnly } }).success).toBe(true);
    const neither = omit(deskOnly, 'desktop');
    expect(ReportPageViewSchema.safeParse({ ...GOLDEN.view, images: { o1: neither } }).success).toBe(false);
    expect(ReportPageViewSchema.safeParse({ ...GOLDEN.view, images: { o1: { ...deskOnly, src: IMG.src } } }).success).toBe(false);
  });
});
// task-525 (MF-135; plan C2 (c) and section 7 (6), dated 2026-12-11): the concepts ride the page. The page is built from a request-scoped copy holding the
// signed concepts, so its gallery parts are built; the response the lot read gave (lot.response, the stored and pending record) is never mutated; the fast
// read, a lookup with no page and the report data switch off (readOrComputeLot gives no page and no picture facts) read none and send no concepts key.
// (task-556, dated 2026-12-21: prior wording named the web live switch.)
describe('task-525 the concepts ride the page', () => {
  // task-574 (MF-161): + lane and entered; the page then carries scenes built from these facts (sceneFactsOf). Prior literal: the five members.
  const FACTS = { o1: { corner: false, lane: false, entered: null, storeys: 2, frontage_m: 10, lot_size_m2: 300, roof: null } } as Record<string, PictureFacts>;
  const SCENES = { o1: { corner: false, lane: false, storeys: 2, roof: 'pitched' } };
  const CONCEPTS = JSON.parse(read('src/tests/fixtures/report-page/gallery.mobile.json')).response_fixture.concepts as Json;
  it('with concepts: page.concepts is the signed list, the page is built with them (gallery parts), and the lot response is not mutated', async () => {
    const response = JSON.parse(JSON.stringify(GOLDEN.response_fixture)) as Json;
    const before = JSON.stringify(response);
    vi.mocked(readOrComputeLot).mockResolvedValueOnce({ ...served(response), picture_facts: FACTS });
    vi.mocked(readOptionPictureSet).mockResolvedValueOnce({ images: {}, concepts: CONCEPTS, sides: {} } as never); // task-525 C7: + sides
    const page = (await call()).body.data?.page as Json;
    expect(page.concepts).toEqual(CONCEPTS);
    expect(page.sections).toEqual(pageViewOf(buildPage({ ...response, concepts: CONCEPTS }, reportCtx), { target: 'mobile' }, reportCtx).sections);
    expect((page.sections as Json[]).flatMap((x) => x.parts as Json[]).some((p) => p.role === 'gal.count')).toBe(true);
    expect(JSON.stringify(response)).toBe(before);
    expect(Object.keys(response)).not.toContain('concepts');
  });
  // task-525 (MF-135 C7, dated 2026-12-11; plan C7 (b)): the From the side pictures ride the page the same way: page.sides is the signed record, the page is
  // built from the copy holding them (the view.picture parts), and the lot response is not mutated.
  it('with sides: page.sides is the signed record, the page is built with them (view.picture parts), and the lot response is not mutated', async () => {
    const SIDES = JSON.parse(read('src/tests/fixtures/report-page/gallery.mobile.json')).response_fixture.sides as Json;
    const response = JSON.parse(JSON.stringify(GOLDEN.response_fixture)) as Json;
    const before = JSON.stringify(response);
    vi.mocked(readOrComputeLot).mockResolvedValueOnce({ ...served(response), picture_facts: FACTS });
    vi.mocked(readOptionPictureSet).mockResolvedValueOnce({ images: {}, concepts: {}, sides: SIDES } as never);
    const page = (await call()).body.data?.page as Json;
    expect(page.sides).toEqual(SIDES);
    expect(Object.keys(page)).not.toContain('concepts');
    expect(page.sections).toEqual(pageViewOf(buildPage({ ...response, sides: SIDES }, reportCtx), { target: 'mobile' }, reportCtx).sections);
    expect((page.sections as Json[]).flatMap((x) => x.parts as Json[]).filter((p) => p.role === 'view.picture')).toHaveLength(2);
    expect(JSON.stringify(response)).toBe(before);
  });
  it('with no concepts the page is the golden view, byte for byte, and has no concepts key', async () => {
    vi.mocked(readOrComputeLot).mockResolvedValueOnce({ ...served(GOLDEN.response_fixture), picture_facts: FACTS });
    const page = (await call()).body.data?.page as Json;
    expect(page).toEqual({ ...PAGE, scenes: SCENES }); // task-574: + scenes from the facts; task-564 C3: prior pin GOLDEN.view
    expect(Object.keys(page)).not.toContain('concepts');
    expect(Object.keys(page)).not.toContain('sides'); // task-525 C7
  });
  // task-556 (dated 2026-12-21): prior title named the web live switch.
  it('the fast read, a lookup with no page and the report data switch off (no page, no picture facts) read none and send no concepts', async () => {
    vi.mocked(readOrComputeLot).mockResolvedValueOnce({ ...served(GOLDEN.response_fixture), picture_facts: FACTS });
    const fast = (await call('parcelId=P-48&fast=1')).body.data?.page as Json | null;
    expect(Object.keys(fast ?? {})).not.toContain('concepts');
    vi.mocked(readOrComputeLot).mockResolvedValueOnce({ response: null, source: 'none', computeMs: null, pending: null, phases: null });
    expect((await call()).body.data?.page ?? null).toBeNull();
    expect(readOptionPictureSet).not.toHaveBeenCalled();
  });
  it('the strict server schema: concepts as built passes; a stray concept or blueprint key, or a sixth blueprint, is refused', () => {
    expect(ReportPageViewSchema.safeParse({ ...GOLDEN.view, concepts: CONCEPTS }).success).toBe(true);
    const c = (CONCEPTS.o1 as Json[])[0] as Json;
    const b0 = (c.blueprints as Json[])[0] as Json;
    expect(ReportPageViewSchema.safeParse({ ...GOLDEN.view, concepts: { o1: [{ ...c, path: 'x' }] } }).success).toBe(false);
    expect(ReportPageViewSchema.safeParse({ ...GOLDEN.view, concepts: { o1: [{ ...c, blueprints: [{ ...b0, url: 'x' }] }] } }).success).toBe(false);
    expect(ReportPageViewSchema.safeParse({ ...GOLDEN.view, concepts: { o1: [{ ...c, blueprints: Array.from({ length: 6 }, () => b0) }] } }).success).toBe(false);
  });
});

// task-485 C3 part A red proof redone 2026-12-10 (departure ruling 8, grounder Sonnet-Depart-G485): run against signature-only stubs; docs/reports/red-evidence/MF-130/c3a-red.txt.

// task-557 (MF-145 C2; PLAN-557-v2 sections 2.6 and 12 row 33; integration#2): the counts the server made ride the page through the real route handler and
// lookup-flow, beside house, validated by buildPage inside mobilePageView; with no counts the page is the golden view unchanged.
describe('T33 task-557 the counts on the page through the lookup route (MF-145)', () => {
  const COUNTS = [
    { category: 'nb', word: 'New Build', count: 4, locked: false },
    { category: 'ren', word: 'Renovate Existing', count: 6, locked: true },
    { category: 'rent', word: 'Rental Build', count: 2, locked: false },
  ];
  it('a stored response with a valid counts: page.counts equals it and the rest of the page equals the golden view', async () => {
    vi.mocked(readOrComputeLot).mockResolvedValueOnce(served({ ...GOLDEN.response_fixture, counts: COUNTS }));
    const r = await call();
    expect(r.status).toBe(200);
    const { counts, ...rest } = r.body.data?.page as Json;
    expect(counts).toEqual(COUNTS);
    expect(rest).toEqual(GOLDEN.view);
  });
  it('with counts absent the page equals the golden view', async () => {
    // task-564 C3 (dated 2026-12-23): the fixture now carries counts, so the absent case serves BARE; prior: served(GOLDEN.response_fixture).
    vi.mocked(readOrComputeLot).mockResolvedValueOnce(served(BARE));
    const r = await call();
    expect(r.body.data?.page).toEqual(GOLDEN.view);
    expect('counts' in (r.body.data?.page as Json)).toBe(false);
  });
});

// task-564 (MF-152 C3; PLAN-564-v2 section 5 T11): the counts of the v21 fixture ride through the real route onto the page, unchanged.
describe('task-564 T11 the fixture counts on the served page', () => {
  it('page.counts deep-equals the fixture counts, and the page is the golden view plus counts', async () => {
    vi.mocked(readOrComputeLot).mockResolvedValueOnce(served(GOLDEN.response_fixture));
    const page = (await call()).body.data?.page as Json;
    expect(GOLDEN.response_fixture.counts).toBeDefined();
    expect(page.counts).toEqual(GOLDEN.response_fixture.counts);
    expect(page).toEqual(PAGE);
  });
});
