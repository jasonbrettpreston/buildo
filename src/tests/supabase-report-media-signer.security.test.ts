// SPEC LINK: docs/specs/00-architecture/113_supabase_infrastructure.md §3 (the key contract: a secret key only in a src/lib/supabase/ server factory,
// never in a NEXT_PUBLIC_ variable), docs/specs/00-architecture/114_rls_policy_catalog.md §6 (the private surface-media bucket), Spec 126 §6.5.
// task-485 (MF-130; RR-0923 (a), server-signed links): the customer picture signer signs only the exact report_image path shape pathFor writes, reads
// no table, does not touch admin.ts, has no NEXT_PUBLIC secret and no non-null assertion, fails closed with no project URL, and has one importer.
import { afterEach, describe, expect, it, vi } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(__dirname, '../..');
const FILE = path.join(ROOT, 'src/lib/supabase/report-media-signer.ts');
const SRC = fs.readFileSync(FILE, 'utf8');
const CODE = SRC.split('\n').filter((l) => !/^\s*(\/\/|\*|\/\*)/.test(l)).join('\n');

const walk = (dir: string): string[] => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
  const p = path.join(dir, e.name);
  if (e.isDirectory()) return e.name === 'node_modules' ? [] : walk(p);
  return /\.(ts|tsx)$/.test(e.name) ? [p] : [];
});

afterEach(() => { vi.unstubAllEnvs(); vi.resetModules(); vi.restoreAllMocks(); vi.doUnmock('@supabase/supabase-js'); });

describe('the signer file', () => {
  it('lives under src/lib/supabase/ and exports only signReportPaths', () => {
    expect(fs.existsSync(FILE)).toBe(true);
    const exported = [...CODE.matchAll(/export\s+(?:async\s+)?(?:function|const|class|let|type|interface)\s+(\w+)/g)].map((m) => m[1]);
    expect(exported).toEqual(['signReportPaths']);
  });
  it('no .from( except .storage.from(, no admin.ts or database import, no NEXT_PUBLIC secret, no non-null assertion', () => {
    for (const m of CODE.matchAll(/\.from\(/g)) expect(CODE.slice(Math.max(0, (m.index ?? 0) - 8), m.index)).toMatch(/storage$/);
    expect(CODE).not.toMatch(/supabase\/admin|@\/lib\/db|from 'pg'/);
    expect(CODE).not.toMatch(/NEXT_PUBLIC_\w*(SECRET|SERVICE)/);
    expect(CODE).not.toMatch(/\w[)\]]?!\s*[.,;)]/);
  });
  it('only src/lib/report-projection/pictures.ts imports it', () => {
    const importers = walk(path.join(ROOT, 'src')).filter((f) => !f.includes(`${path.sep}tests${path.sep}`) && /report-media-signer/.test(fs.readFileSync(f, 'utf8')) && f !== FILE);
    expect(importers.map((f) => path.relative(ROOT, f))).toEqual(['src/lib/report-projection/pictures.ts']);
  });
});

describe('signReportPaths', () => {
  const ID = '00000000-0000-4000-8000-000000000001';
  const load = async (signed: (paths: string[]) => Array<{ path: string; signedUrl: string; error: null }>) => {
    const createSignedUrls = vi.fn(async (paths: string[]) => ({ data: signed(paths), error: null }));
    const from = vi.fn(() => ({ createSignedUrls }));
    const createClient = vi.fn(() => ({ storage: { from } }));
    vi.doMock('@supabase/supabase-js', () => ({ createClient }));
    const mod = await import('@/lib/supabase/report-media-signer');
    return { mod, createSignedUrls, createClient, from };
  };
  it('fails closed with no project URL or no secret key: nothing is signed', async () => {
    vi.stubEnv('NEXT_PUBLIC_SUPABASE_URL', '');
    vi.stubEnv('SUPABASE_SECRET_KEY', 'k');
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    const { mod, createClient } = await load((p) => p.map((x) => ({ path: x, signedUrl: `u/${x}`, error: null })));
    await expect(mod.signReportPaths([`report_image/${ID}.png`], 600, 1000)).rejects.toThrow();
    expect(createClient).not.toHaveBeenCalled();
  });
  it('signs only report_image/<uuid>.png|.jpg|.webp; any other path is skipped (null) and the rest are signed in one call', async () => {
    vi.stubEnv('NEXT_PUBLIC_SUPABASE_URL', 'http://127.0.0.1:1');
    vi.stubEnv('SUPABASE_SECRET_KEY', 'k');
    vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    const { mod, createSignedUrls, from } = await load((p) => p.map((x) => ({ path: x, signedUrl: `u/${x}`, error: null })));
    const good = [`report_image/${ID}.png`, `report_image/${ID}.jpg`, `report_image/${ID}.webp`];
    // task-525 (MF-135, dated 2026-12-11; plan C2 (b)): the blueprint path pathFor writes (blueprint/<uuid>.png|.jpg|.webp) moves out of the refused
    // list; prior refused list: + `blueprint/${ID}.png`.
    const bad = [`ad_creative/${ID}.png`, `report_image/${ID}.gif`, `report_image/../${ID}.png`, `report_image/not-a-uuid.png`];
    const out = await mod.signReportPaths([...good, ...bad], 600, 1000);
    expect(out).toEqual([...good.map((g) => `u/${g}`), ...bad.map(() => null)]);
    expect(createSignedUrls).toHaveBeenCalledTimes(1);
    expect(createSignedUrls).toHaveBeenCalledWith(good, 600);
    expect(from).toHaveBeenCalledWith('surface-media');
  });
  it('task-525: signs blueprint/<uuid>.png|.jpg|.webp in the same one call; other blueprint shapes, svg and html names stay refused', async () => {
    vi.stubEnv('NEXT_PUBLIC_SUPABASE_URL', 'http://127.0.0.1:1');
    vi.stubEnv('SUPABASE_SECRET_KEY', 'k');
    vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    const { mod, createSignedUrls } = await load((p) => p.map((x) => ({ path: x, signedUrl: `u/${x}`, error: null })));
    const good = [`report_image/${ID}.png`, `blueprint/${ID}.jpg`, `blueprint/${ID}.png`, `blueprint/${ID}.webp`];
    const bad = [`blueprint/${ID}.gif`, `blueprint/../${ID}.png`, `blueprint/not-a-uuid.png`, `blueprint/${ID}.svg`, `blueprint/${ID}.html`, `report_image/${ID}.svg`, `ad_creative/${ID}.jpg`, `blueprints/${ID}.png`];
    const out = await mod.signReportPaths([...good, ...bad], 600, 1000);
    expect(out).toEqual([...good.map((g) => `u/${g}`), ...bad.map(() => null)]);
    expect(createSignedUrls).toHaveBeenCalledTimes(1);
    expect(createSignedUrls).toHaveBeenCalledWith(good, 600);
  });
  it('an empty or all-refused list signs nothing', async () => {
    vi.stubEnv('NEXT_PUBLIC_SUPABASE_URL', 'http://127.0.0.1:1');
    vi.stubEnv('SUPABASE_SECRET_KEY', 'k');
    vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    const { mod, createSignedUrls } = await load(() => []);
    expect(await mod.signReportPaths([`ad_creative/${ID}.png`], 600, 1000)).toEqual([null]);
    expect(createSignedUrls).not.toHaveBeenCalled();
  });
});
// task-485 C3 part A red proof redone 2026-12-10 (departure ruling 8, grounder Sonnet-Depart-G485): run against signature-only stubs; docs/reports/red-evidence/MF-130/c3a-red.txt.
