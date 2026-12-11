// SPEC LINK: docs/specs/00-architecture/113_supabase_infrastructure.md §3 (key contract: the secret key is read only in a src/lib/supabase/ server
//            factory, never through a NEXT_PUBLIC_ variable); docs/specs/00-architecture/114_rls_policy_catalog.md §6 (dated note 2026-12-10: the private
//            surface-media bucket's customer links); docs/specs/02-web-admin/126_maxbld_surface_standard.md §6.5 (dated note 2026-12-10).
//
// task-485 (MF-130; RR-0923 (a), operator "yes" to server-signed links): the customer report's picture signer. The customer has no admin session, so
// the server signs the report picture paths with the secret key, through the MediaStorage seam's signMany (storage.ts), and sends only the short-lived
// links. It signs only the exact path shapes pathFor writes for a report picture (report_image/<uuid>.png|.jpg|.webp, and since task-525 the concept
// blueprints blueprint/<uuid>.png|.jpg|.webp); any other path is skipped (null)
// and logged by count. It reads no table (.storage.from only), does not use the admin factory (admin.ts is for the Admin API only), and fails closed when
// the project URL or the secret key is unset. Its one importer is src/lib/report-projection/pictures.ts. A later cloud store, or a store that holds only
// a reference, replaces this signer and the seam, not the rows or the chooser (RR-1065; RR-1071 item 2: not now).
import { createClient } from '@supabase/supabase-js';
import { logWarn } from '@/lib/logger';
import { createMediaStorage } from '@/lib/media/storage';

const TAG = '[report-media-signer]';
// task-525 (MF-135; plan C2 (b)): + blueprint, the other kind pathFor writes for a report picture ({kind}/{asset_id}.{ext}, media-contract.json
// path_template); prior shape: report_image only.
const REPORT_PATH = /^(report_image|blueprint)\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.(png|jpg|webp)$/;

/** One signed link per path in order, null for a path of any other shape or one the store could not sign. Throws when the store is not configured or
 *  the signing fails (the caller, pictures.ts, logs it and shows no pictures). */
export async function signReportPaths(paths: string[], ttlSeconds: number, timeoutMs: number): Promise<Array<string | null>> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) throw new Error('report-media-signer: the storage project is not configured');
  const ok = paths.filter((p) => REPORT_PATH.test(p));
  if (ok.length < paths.length) logWarn(TAG, 'paths of another shape skipped', { stage: 'report_pictures_sign_shape', skipped: paths.length - ok.length, signed: ok.length });
  if (ok.length === 0) return paths.map(() => null);
  const client = createClient(url, key, { auth: { autoRefreshToken: false, persistSession: false } });
  const links = await createMediaStorage(client, timeoutMs).signMany(ok, ttlSeconds);
  const byPath = new Map(ok.map((p, i) => [p, links[i] ?? null]));
  return paths.map((p) => byPath.get(p) ?? null);
}
