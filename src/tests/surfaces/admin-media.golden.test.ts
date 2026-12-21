// SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md 11b.2 (one props golden per reachable state per declared target),
//            docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-31, FE-32; docs/specs/02-web-admin/33_web_admin_engineering_protocol.md
//            (server page -> client mount passes plain data only).
//
// MF-37 · T7. (a) the 17 committed admin media goldens equal a fresh build from the bindings byte for byte (RED: a hand edit differs);
// (b) each golden covers its own state and every declared state has one; (c) the server page hands the client mount plain data only
// (JSON values: no function, Date, Map, class instance or undefined), RED on a planted function prop. No DB, no network.
// Binding standard (MF-40 plan delta 1 section 8 folds 2 and 4): the builder is surface-goldens.ts over the converted manifest, and admin_media is
// built by the GENERIC LIST from its declared image column, id_field and delete row action; (a) is the fold-2 plant (the 7 admin_media goldens
// regenerate equal to the committed files), and (a2) shows the generic code is what decides it (RED: a sort_field on the image column differs).
import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { listTree } from '../../components/surfaces/web/ListBinding';
import { buildGoldens, convertedIds, descriptorFile, MOBILE_GOLDEN_TESTS, otherTarget } from './surface-goldens';

type Json = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any -- golden JSON
const ROOT = process.cwd();

/** Problems that stop a value crossing the server -> client boundary as plain data. */
export const plainProblems = (v: unknown, at = '/'): string[] => {
  if (v === null || ['string', 'boolean'].includes(typeof v)) return [];
  if (typeof v === 'number') return Number.isFinite(v) ? [] : [`${at}: non-finite number`];
  if (Array.isArray(v)) return v.flatMap((x, i) => plainProblems(x, `${at}${i}/`));
  if (typeof v === 'object' && Object.getPrototypeOf(v) === Object.prototype) return Object.entries(v as Json).flatMap(([k, x]) => plainProblems(x, `${at}${k}/`));
  return [`${at}: ${typeof v === 'object' ? (v as object).constructor?.name ?? 'object' : typeof v} is not plain data`];
};

describe('T7 (a) the committed goldens equal a fresh build', () => {
  // MF-40 (2026-11-10): the builder covers the three admin placements surfaces too (17 + 17 = 34 web goldens; mobile_parcel_search is built by mobile jest).
  // MF-44 (dated 2026-11-11): + the 10 web goldens of mobile_parcel_search (searchWebTree over the mobile golden's situation; 34 -> 44).
  // MF-19 (dated 2026-11-11; operator D-1..D-8 "all as recommmended"): admin_lot_size_revert and report_lot_size_entry add 6 web goldens each (44 -> 56,
  // re-measured on the MF-44 tip); red evidence docs/reports/red-evidence/MF-19/count-locks-red.txt.
  it('56 goldens, byte for byte', () => {
    const fresh = buildGoldens(ROOT);
    // MF-46 stage C (restacked onto 34520a43b, dated 2026-11-11): the first web STATIC surfaces web_help, web_terms, web_privacy, web_maxbld_error (+4 converted) and the binding binding_web_static join. 56 -> 61 goldens.
    // MF-76 (dated 2026-11-11; plan v3 §12 fold 14): the landing's 2 web goldens (static, degraded) join (49 -> 51).
    // Dated 2026-11-25 (task-465 McFixV2.1; prior pin 70): + the search typing state partial (golden suggest) web golden: 70 -> 71.
    // task-466 McWeb card 7 (dated 2026-11-28; PLAN-466-v1 T9; RR-0541): + the 11 web goldens of web_plans, web_checkout_success and web_checkout_cancel (71 -> 82).
    // task-468 McWeb card 8 (dated 2026-11-28; PLAN-468-v1 T8; RR-0547): + the 7 web goldens of web_account (82 -> 89).
    // task-474 McWeb card 9 (dated 2026-11-29; PLAN-474-v1 D3, T10): + web_account_delete S-102 (the delete page and the page after Delete): + its 3 web goldens (89 -> 92).
    // task-474 session 15 (dated 2026-11-30; RR-0586 item 2 plans reachable signed out; RR-0594 only /subscribe goes public): + the web_plans static golden (92 -> 93).
    // task-555 (dated 2026-12-21; MF-143, PLAN-555-v4 section 5 pin 5; RR-1226): + the six web goldens of report_house_details_entry (93 -> 99); prior pin 93.
    expect(fresh.size).toBe(99); // SRCH.A6 (task-320; dated 2026-11-19): 69 -> 70, the search state hit (golden reports_left) web golden; MF-19 plan v3 (2026-11-15): + the area form's 6 web goldens (63 -> 69); MF-76: + the landing's 2 web goldens
    for (const [p, text] of fresh) expect([p, fs.readFileSync(path.join(ROOT, p), 'utf8') === text]).toEqual([p, true]);
  });
  it('RED: a hand edit of one golden differs from the fresh build', () => {
    const [p, text] = [...buildGoldens(ROOT)][0] as [string, string];
    expect(text.replace('"fetching": false', '"fetching": true')).not.toBe(fs.readFileSync(path.join(ROOT, p), 'utf8'));
  });
});

describe('T7 (a2) admin_media comes from the generic LIST', () => {
  it('the descriptor declares the image column first, id_field and one delete action; the hit golden props equal listTree of it', () => {
    const d: Json = JSON.parse(fs.readFileSync(path.join(ROOT, descriptorFile(ROOT, 'admin_media')), 'utf8'));
    expect([d.render.list.columns[0], d.render.list.id_field, d.render.list.row_actions]).toEqual([
      { field: 'signed_url', label: 'admin_media.col.preview', display: 'image', alt_field: 'alt' }, 'asset_id', [{ kind: 'delete', label: 'admin_media.action.delete' }]]);
    const g: Json = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/tests/fixtures/surfaces/admin_media/hit.web.json'), 'utf8'));
    expect(listTree(d as never, 'hit')).toEqual(g.props);
  });
  it('RED: a sort_field planted on the image column changes the props (the generic map, not a hard-coded preview)', () => {
    const d: Json = JSON.parse(fs.readFileSync(path.join(ROOT, descriptorFile(ROOT, 'admin_media')), 'utf8'));
    const g: Json = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/tests/fixtures/surfaces/admin_media/hit.web.json'), 'utf8'));
    d.render.list.columns[0].display = 'text'; d.render.list.columns[0].sort_field = 'signed_url';
    expect(listTree(d as never, 'hit')).not.toEqual(g.props);
  });
});

describe('T7 (b) coverage', () => {
  it('each golden covers its state, every state of the three surfaces has one', () => {
    // MF-35 (dated 2026-11-10): mobile_parcel_search is converted too; its mobile goldens are built and checked by mobile jest
    // (mobile/__tests__/parcelScreens.golden.test.ts), so this web coverage case reads the web surfaces only.
    expect(convertedIds(ROOT)).toEqual(['admin_media', 'admin_media_upload', 'admin_media_delete', 'mobile_parcel_search', 'admin_placements', 'admin_offers', 'admin_advertiser_entry', 'mobile_parcel_disambiguation_map', 'mobile_parcel_semi_question', 'admin_lot_size_revert', 'report_lot_size_entry', 'report_lot_size_entry_area',
      // MF-46 stage C (dated 2026-11-11): the MaxBLD plain pages and their error page, the first web STATIC surfaces.
      // MF-76 (dated 2026-11-11): the MaxBLD landing.
      // task-452 SEARCHFIX.4 (dated 2026-11-24): + the wall (mobile only).
      // task-313 McApp card 1 (dated 2026-11-26): + the Opening (mobile only).
      'web_help', 'web_terms', 'web_privacy', 'web_maxbld_error', 'web_landing', 'web_plans', 'web_checkout_success', 'web_checkout_cancel', 'web_account', 'web_account_delete', 'mobile_parcel_wall', 'mobile_parcel_opening', 'mobile_parcel_account', 'mobile_tracked_lots', 'report_house_details_entry']); // task-555 (dated 2026-12-21; MF-143, PLAN-555-v4 section 5 pin 5; RR-1226): + report_house_details_entry last; prior pin ended at mobile_tracked_lots // merge of cards 7 and 8 into card 3 (dated 2026-11-28; tasks 269, 466, 468): the union of both lists (task-466 + web_plans, web_checkout_success, web_checkout_cancel; task-468 + web_account; task-269 + Tracked Lots, mobile only; prior pin ended at mobile_parcel_account) // task-271 (dated 2026-11-26): + the Account // MF-53: + the map page (mobile only); MF-19: +2 FORM surfaces
    for (const id of convertedIds(ROOT).filter((x) => JSON.parse(fs.readFileSync(path.join(ROOT, descriptorFile(ROOT, x)), 'utf8')).identity.platforms.includes('web'))) {
      const d: Json = JSON.parse(fs.readFileSync(path.join(ROOT, descriptorFile(ROOT, id)), 'utf8'));
      for (const s of d.states) {
        const g: Json = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/tests/fixtures/surfaces', id, `${s.golden}.web.json`), 'utf8'));
        expect([g.surface, g.state, g.covers]).toEqual([id, s.name, [s.name]]);
      }
    }
  });
});

describe('T7 (c) the page passes plain data only', () => {
  const page = { rows: [{ asset_id: 'a1', kind: 'ad_creative', scenario_key: null, position: null, alt: 'x', mime: 'image/png', bytes: 1, bytes_display: '1 B', created_at: '2026-11-09T00:00:00.000Z', created_display: '2026-11-09 00:00 UTC', signed_url: null }], state: 'hit' };
  it('the page props shape (the MediaListRow fields of src/lib/media/list.ts and a state name) is plain data', () => {
    expect(plainProblems(page)).toEqual([]);
    const listText = fs.readFileSync(path.join(ROOT, 'src/lib/media/list.ts'), 'utf8');
    expect(listText).toMatch(/created_at: string/);
  });
  it('RED: a function prop, a Date and undefined are refused', () => {
    expect(plainProblems({ ...page, onDelete: () => undefined, at: new Date(0), gone: undefined })).toEqual(['/onDelete/: function is not plain data', '/at/: Date is not plain data', '/gone/: undefined is not plain data']);
  });
});

// MF-35 OUTPUT fold MEDIUM 2 (Spec 126 §11b.2 item (6): the builder covers every converted surface): a target the root builder cannot build is
// either declared in MOBILE_GOLDEN_TESTS (a mobile jest test that checks those goldens) or the build throws; never a silent skip.
describe('T7 (d) non-web targets fail closed', () => {
  it('every converted surface with a mobile target names its mobile golden test, and that file exists', () => {
    const mobile = convertedIds(ROOT).filter((id) => JSON.parse(fs.readFileSync(path.join(ROOT, descriptorFile(ROOT, id)), 'utf8')).identity.platforms.includes('mobile'));
    expect(mobile).toEqual(['mobile_parcel_search', 'mobile_parcel_disambiguation_map', 'mobile_parcel_semi_question', 'mobile_parcel_wall', 'mobile_parcel_opening', 'mobile_parcel_account', 'mobile_tracked_lots', 'report_house_details_entry']); // task-556 (dated 2026-12-21; MF-144, route ruling Sonnet-Route-556-C2 amendment A1): + the house details form's mobile platform; prior pin ended at mobile_tracked_lots // task-269 McApp card 3 (dated 2026-11-28): + Tracked Lots // task-271 (dated 2026-11-26): + the Account // task-313 (dated 2026-11-26): + the Opening // MF-53: + the map page; SEMI-B: + the one-question page; task-452 (dated 2026-11-24): + the wall
    for (const id of mobile) expect([id, fs.existsSync(path.join(ROOT, MOBILE_GOLDEN_TESTS[id] ?? 'none'))]).toEqual([id, true]);
  });
  it('RED: a mobile target with no declared test, and a pdf target, throw', () => {
    expect(() => otherTarget('mobile_new_page', 'mobile')).toThrow('no mobile golden test declared for mobile_new_page');
    expect(() => otherTarget('mobile_parcel_search', 'pdf')).toThrow('no pdf binding for mobile_parcel_search');
    expect(otherTarget('mobile_parcel_search', 'mobile')).toBe('mobile/__tests__/parcelScreens.golden.test.ts');
  });
});
