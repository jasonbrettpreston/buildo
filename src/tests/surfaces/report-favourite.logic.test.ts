// SPEC LINK: docs/specs/02-web-admin/135_mcfrontend_decisions_register.md (the favourite heart row: drawn from host state only, never from the shared
//            page response; a saved lot only; the Track this lot pattern), docs/specs/02-web-admin/126_maxbld_surface_standard.md §11a.7 report sub-note,
//            docs/specs/03-mobile/90_mobile_engineering_protocol.md §7 and §14 dated notes (RR-0662), docs/specs/03-mobile/99_mobile_state_architecture.md
//            parcel-tracked row dated note (favourite; cache write on 200).
//
// MF-106 (task-484 commit 5; RR-0641, RR-0652, RR-0661 A1, RR-0662) · the lock of the heart row. The heart on each option frame is drawn from HOST state (the
// caller's own Tracked Lots list) and never from the page: (a) the shared page table, the page schema and the stored read name no favourite and no user key;
// (b) the web page draws no heart without the host prop, and one per option section with it (top right of the frame, not inside the picture), its name the
// same page texts as the phone; (c) the phone binding draws a heart only when the host passes the heart state, and its press is the closed `heart` action
// carrying the option id; (d) the phone press is the Track pattern: it waits for the server (busy), one press at a time (a ref cleared in a finally),
// the cache is written on 200 and then invalidated with the logged line; no offline queue. No DB, no network.
import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { pageViewOf, type PageView } from '../../lib/surfaces/report/core';
import { reportCtx } from '../../lib/surfaces/report/data';
import { ReportPage } from '../../components/report/ReportPage';
import { pickFooterText } from '../../components/surfaces/web/footerNode';
import { SEARCH_CONTENT as FOOTER_SOURCE } from '../../lib/surfaces/maxbld-web';
import { PAGE_GOLDEN_DIR } from '../../../scripts/surfaces/report-page-capture';
import { favouriteBodyFromForm, TrackedFavouriteBodySchema } from '../../app/api/parcels/tracked/types';

type Json = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any -- JSON under test
const ROOT = process.cwd();
const read = (rel: string): string => fs.readFileSync(path.join(ROOT, rel), 'utf8');
const USER_KEY = /favourite|favorite|user_id|user_tracked_lots|\buid\b/i;
const CONTENT = JSON.parse(read('scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json')) as Record<string, string>;
const FOOTER = pickFooterText(FOOTER_SOURCE);
const view = (target: string): PageView => pageViewOf(JSON.parse(read(path.join(PAGE_GOLDEN_DIR, `v21.${target}.json`))).rendered_tree, { target }, reportCtx) as PageView;
const optionIds = (v: PageView): string[] => (v.sections as Json[]).filter((s) => s.kind === 'option').map((s) => s.id as string);

describe('MF-106 the heart row lock (task-484 commit 5)', () => {
  it('(a) the shared page carries no user key: the page table, its schema, the report schema and the stored read name no favourite', () => {
    for (const f of ['scripts/surfaces/_schema/report-page.json', 'scripts/surfaces/_schema/report-page.schema.json', 'docs/reference/maxbld-report-v2.schema.json', 'src/lib/report-projection/read-stored.ts']) {
      expect([f, USER_KEY.test(read(f))]).toEqual([f, false]);
    }
    const v = view('web');
    expect(USER_KEY.test(JSON.stringify(v))).toBe(false);
  });

  it('(b) web: no host prop draws no heart; with it, one per option section, outside the picture, named from the phone page texts', () => {
    const v = view('web');
    const ids = optionIds(v);
    // task-138 (MF-141 C2, dated 2026-12-20; RR-1228): the v21 state hides the six renovation options (response.hidden), so seven sections and seven hearts; prior pin: expect(ids.length).toBe(8).
    expect(ids).toEqual(['o1', 'o2', 'o3', 'o4', 'o5', 'o6', 'o8']);
    const none = renderToStaticMarkup(createElement(ReportPage, { view: v, footer: FOOTER }));
    expect(none.includes('data-heart')).toBe(false);
    const html = renderToStaticMarkup(createElement(ReportPage, {
      view: v, footer: FOOTER,
      heart: { favourite: 'o2', action: () => undefined, mark: CONTENT['heart.mark'] as string, marked: CONTENT['heart.marked'] as string },
    }));
    const hearts = [...html.matchAll(/data-heart="([a-z0-9_]+)"/g)].map((m) => m[1]);
    expect(hearts).toEqual(ids);
    expect(html).toContain('aria-pressed="true"');
    // task-520 (MF-125 C2, dated 2026-12-11): the By-laws that apply chips carry aria-pressed too (All on open, one per list), so the count is of the heart
    // buttons only; prior pin: every aria-pressed="true" of the page, 1.
    expect([...html.matchAll(/<button[^>]*>/g)].map((m) => m[0]).filter((t) => t.includes('data-heart') && t.includes('aria-pressed="true"'))).toHaveLength(1);
    expect(html).toContain(`aria-label="${(CONTENT['heart.marked'] as string).replace('{label}', 'Option 2')}"`);
    expect(html).toContain(`aria-label="${(CONTENT['heart.mark'] as string).replace('{label}', 'Option 1')}"`);
    const pictures = [...html.matchAll(/<div data-picture[^]*?<\/div><\/div>/g)].map((m) => m[0]);
    expect(pictures.length).toBeGreaterThan(0); // task-484 round 1 fix (out-code-review-p7#6, dated 2026-12-01): the loop below is never vacuous
    for (const p of pictures) expect(p.includes('data-heart')).toBe(false);
  });

  it('(c) phone binding: the heart is drawn only from the host argument and its press is the closed heart action with the option id', () => {
    const src = read('mobile/src/components/surfaces/ReportBinding.tsx');
    // re-pin 2026-12-23 task-565 C2 (8f695e574; G-STATION-1): 4th parameter shown (prior: the signature ended at heart = null)
    expect(src).toMatch(/export function reportProps\(view: PageView, ui: ReportUi = REPORT_UI_CLOSED, heart: HeartState \| null = null(, shown\?: string \| null)?\)/);
    expect(src).toMatch(/onPress: heart\.busy \? null : \{ action: 'heart', option: id \}/);
    expect(src.includes('favourite_scenario_key')).toBe(false);
    for (const k of ['heart.mark', 'heart.marked', 'heart.failed', 'heart.unloaded']) expect([k, typeof CONTENT[k]]).toEqual([k, 'string']);
    expect(CONTENT['heart.mark']).toContain('{label}');
    expect(CONTENT['heart.marked']).toContain('{label}');
    const r = read('mobile/src/components/surfaces/SurfaceRenderer.tsx');
    expect(r).toMatch(/case 'heart':\n\s+return \(\) => act\.heart\?\.\(String\(a\.option\)\);/);
  });

  it('(d) phone press: waits for the server, one at a time (ref cleared in finally), cache written on 200 then the logged invalidate; no offline queue', () => {
    const hook = read('mobile/src/hooks/useTrackedLots.ts');
    expect(hook).toMatch(/method: 'PATCH'/);
    expect(hook).toMatch(/\.finally\(\(\) => \{ pressing\.current = false;/);
    expect(hook).toMatch(/successNotification\(\)/);
    expect(hook).toMatch(/errorNotification\(\)/);
    // task-484 round 3, 2026-12-02 (out-code-review-p8#2): the cache write is present, so the ordering check below is not vacuous
    expect(hook).toContain('setQueryData<TrackedList>(TRACKED_QUERY_KEY, (prev) => (prev === undefined ? prev : withFavourite(');
    expect(hook.indexOf('setQueryData<TrackedList>(TRACKED_QUERY_KEY, (prev) => (prev === undefined ? prev : withFavourite(')).toBeLessThan(hook.lastIndexOf('void refresh();'));
    expect(hook.indexOf('export function useHeart')).toBeGreaterThanOrEqual(0); // task-484 round 2 (out-code-review-p8#4): the marker is found, so the slice below is not vacuous
    expect(/offline|mutationQueue|persistMutation/i.test(hook.slice(hook.indexOf('export function useHeart')))).toBe(false);
    const screen = read('mobile/app/(app)/parcel-tool/[parcelId].tsx');
    // re-pin 2026-12-23 task-565 C3 (2898dc39c; G-STATION-1): tracked is boolean or null until the list loads ([parcelId].tsx:90) (prior: useHeart(parcelId, trackedList, tracked))
    expect(screen).toMatch(/useHeart\(parcelId, trackedList, tracked === true\)/);
  });
});

// task-489 (MF-106; task-484 review round 2, out-code-review-p6#1; RR-0738 Q-C "yes to both"; Spec 136 fe.63 "or null to clear") · the web press
// that clears a favourite. The hearted option's form posts an empty favourite (b2); the mount's server action maps it through favouriteBodyFromForm,
// which turns only the empty string into null (a clear) before PATCH /api/parcels/tracked; a missing or non-string value is refused (e).
const formValues = (html: string): Array<[string, string]> =>
  [...html.matchAll(/name="favourite" value="([^"]*)"\/><button type="submit" data-heart="([a-z0-9_]+)"/g)].map((m) => [m[2] as string, m[1] as string]);
const heartHtml = (favourite: string | null): string => renderToStaticMarkup(createElement(ReportPage, {
  view: view('web'), footer: FOOTER,
  heart: { favourite, action: () => undefined, mark: CONTENT['heart.mark'] as string, marked: CONTENT['heart.marked'] as string },
}));

describe('MF-106 the heart clear (task-489 commit 1)', () => {
  it('(b2) web form values: the hearted option posts an empty favourite, every other option posts its own id', () => {
    const ids = optionIds(view('web'));
    const forms = formValues(heartHtml('o2'));
    expect(forms.map(([id]) => id)).toEqual(ids);
    for (const [id, value] of forms) expect([id, value]).toEqual([id, id === 'o2' ? '' : id]);
    for (const [id, value] of formValues(heartHtml(null))) expect([id, value]).toEqual([id, id]);
  });

  it('(e) favouriteBodyFromForm: only the empty string clears (null); an option id passes; a missing or non-string value is refused', () => {
    const ok = (v: unknown) => favouriteBodyFromForm('p1', v);
    expect(ok('').success && ok('').data).toEqual({ parcel_id: 'p1', favourite: null });
    expect(ok('o3').success && ok('o3').data).toEqual({ parcel_id: 'p1', favourite: 'o3' });
    expect(ok(null).success).toBe(false);
    expect(ok(undefined).success).toBe(false);
    expect(ok(new FormData().get('favourite')).success).toBe(false);
    expect(ok(5).success).toBe(false);
    expect(ok(new Blob(['o3'])).success).toBe(false);
    expect(TrackedFavouriteBodySchema.safeParse({ parcel_id: 'p1', favourite: '' }).success).toBe(false);
    const forms = new Map(formValues(heartHtml('o2')));
    expect(forms.get('o2')).toBe('');
    expect(ok(forms.get('o2')).success && ok(forms.get('o2')).data).toEqual({ parcel_id: 'p1', favourite: null });
    expect(ok(forms.get('o3')).success && ok(forms.get('o3')).data).toEqual({ parcel_id: 'p1', favourite: 'o3' });
  });
});
