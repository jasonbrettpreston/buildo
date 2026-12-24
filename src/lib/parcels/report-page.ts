// SPEC LINK: docs/specs/03-mobile/100_mobile_parcel_cost_tool.md §3.2 (dated note 2026-11-12, MF-48 Stage B: the nullable `page`),
//            docs/specs/02-web-admin/126_maxbld_surface_standard.md §11b.2 dated note 2026-11-11 (MF-48 D-4 a: the page view is built by MF-57's
//            core on the server, never a second resolver), §11a.7 dated note 2026-11-12 (Stage B), Spec 69a MB-44 (the customer report waits MB-38).
//
// MF-48 Stage B · the server half of the mobile report (operator 2026-11-12 "Ball y", B-3 a). The lookup route asks ONE producer for the lot's
// page response ({page, values, hidden, not_evaluated}, the input of MF-57's buildPage) and, when there is one, sends the mobile page view
// pageViewOf(buildPage(response), {target: 'mobile'}) as `page`. The core checks the tree and the view and throws on any problem (fail closed: the
// route's catch makes it a 500, never a half page).
// MB-44 W (task-123, 1.3; operator "1. it has to happen now - read the objectives", MORNING-DECISIONS.md:789, and "task 341 approved", :1160): the
// customer producer is W below. It is gated by the report data switch (MAXBLD_REPORT_DATA_LIVE, true since task-556, RR-1259 item 3; dated 2026-12-21, prior
// text: "the one web live switch (MAXBLD_WEB_LIVE, pinned false until LS.12)"), so with the switch off it answers
// null for every lot and reads no lot data. With it on it reads the lot's STORED results through the shared read in src/lib/report-projection/ (the same
// SQL and projection as the admin preview, shared OUT of the admin producer so lock L1 stays true: this module never imports it) and answers a page only
// when the stored record is current (or the lot is gated); a missing or stale record is a miss (null), which LOAD.1 reads as "compute". W holds no
// user check, meters nothing and writes nothing: the callers (session, plan, rate limit, meter) run around it. The tester feed of MB-94 part (f) lands
// behind its own switch and import fence.
// LOAD.1 (task-266): the lookup route asks W first and, on a miss, the one-lot compute (src/lib/parcels/report-compute.ts); that entry applies the SAME
// miss rule through the exported pageForVerdict below (one place), so a computed lot and a stored lot are served or missed by one rule.
// (Integrated with the board head, merge ba7953933.)
// ST.P1 (task-265; MORNING-DECISIONS.md:704; RR-0555 "A"; doc-16 P4, P8): W reads the RECORD table (readStoredRecord, parcel_report_records) and no
// longer the long form, through the same projection and the same miss rule; the record's whole stamp (Layer 2 table and evaluator versions, settings,
// catalogue, switchboard and building-types shas, the stored field set and the owner input stamp) must be current. The current settings sha is read
// first (settings-sha.ts, the step's own config read): a failed read throws (fail closed: no record is served, the route answers 500, nothing counted,
// MD:1400). The entry is readCustomerRecord, which answers the stored record page; the record writer (report-record.ts) applies pageForVerdict to it.
// task-586 (MF-171, ROOF.FORMS; RR-1393, RR-1350; plan rulings C1, D1, E1): roofFormsOf below builds both roof forms of each shown Option 3 or 4 that has a
// member (project.ts roofFormsFactsOf), for the lookup flow to set as page.roof_forms. KNOWING DEPARTURE from "never a half page" (line 8), for this additive
// key only: a failed member build drops that member and is logged here (the flow imports no logger); every other core failure still reaches the route as a 500.
// Prior text: W was readCustomerPageResponse over the long form (parcel_maxbld_scenarios), with one warning when that table was absent.
import { pool } from '@/lib/db/client';
import { readStoredRecord, type StoredPage, type StoredRecordPage } from '@/lib/report-projection/read-stored';
import { readCurrentSettingsSha } from '@/lib/report-projection/settings-sha';
import { MAXBLD_REPORT_DATA_LIVE } from '@/lib/surfaces/maxbld-web'; // task-556 (RR-1259 item 3): the report data switch (prior: the web live switch)
import { buildPage, pageViewOf } from '@/lib/surfaces/report/core';
import { validRoofForms, validScenes, type RoofFormView, type RoofFormsView, type ViewImage } from '@/lib/surfaces/report/core';
import { readOptionPictureSet, sceneFactsOf, type PictureFacts, type PictureOpts, type PictureSet, type Signer } from '@/lib/report-projection/pictures';
import type { FormFacts, RoofFormName, RoofFormsFacts } from '@/lib/report-projection/project';
import { logWarn } from '@/lib/logger';
import { reportCtx } from '@/lib/surfaces/report/data';
import { ReportPageViewSchema, type ReportPageView } from '@/app/api/parcels/lookup/types';

type Json = Record<string, unknown>;

/** The page view target the app renders (report-layout.json targets). */
const MOBILE_TARGET = 'mobile';

/**
 * What a lot's stored freshness verdict becomes for a customer: ONE place, so a different ruling is a one-branch change (plan D2).
 * current and gated serve the page (a gated lot is a deliberate all-not-evaluated page, not a miss); out_of_date is a miss (a stale record is never
 * served, doc-16 section 4); not_stored is a miss (no record yet: LOAD.1 computes at the pick). D2 (what a no-record lot shows): to show the
 * "Not yet evaluated" page for a lot with no record instead, change the `not_stored` branch to `return stored.response`.
 */
export function pageForVerdict(stored: StoredPage): Json | null {
  switch (stored.lineage.freshness.verdict) {
    case 'current':
    case 'gated':
      return stored.response as unknown as Json;
    case 'out_of_date':
      return null;
    case 'not_stored': // D2
      return null;
  }
}

/**
 * The customer record producer (W). `parcelRef` is parcels.parcel_id. Null = the switch is off or no such parcel; otherwise the lot's stored record page,
 * whose freshness verdict pageForVerdict turns into a page or a miss. A thrown query or settings read propagates (the route's catch makes it a 500); it is
 * never read as a miss.
 */
export async function readCustomerRecord(parcelRef: string): Promise<StoredRecordPage | null> {
  if (!MAXBLD_REPORT_DATA_LIVE) return null;
  const settingsSha = await readCurrentSettingsSha(pool);
  // task-506 (MF-110 stage 2; RR-0667 DEFAULTS Q7, read at open): the customer read takes the neighbours answer, bounded and caught inside the read.
  // task-520 (MF-125, FE-68): and the lot's stored by-law results (Sides and the By-laws that apply list), bounded and caught inside the read the same way.
  // task-556 (MF-144, PLAN-556-v5 section 3.3): and the house-details read (the two page flags and the form's house value); a thrown settings read is caught inside.
  return readStoredRecord(pool, parcelRef, settingsSha, undefined, { neighbours: true, bylaws: true, house: true });
}

/** One producer response to the mobile page view, through MF-57's core (it throws a ReportRenderError on any problem), parsed by the strict view
 * schema of the lookup contract (a ZodError on a stray key: the route's catch makes either a 500). */
export function mobilePageView(response: Json): ReportPageView {
  return ReportPageViewSchema.parse(pageViewOf(buildPage(response, reportCtx), { target: MOBILE_TARGET }, reportCtx));
}

const TAG = '[report-page]';
const STAGE = 'report_roof_forms';
const FORM_NAMES: readonly RoofFormName[] = ['flat', 'pitched'];
const otherForm = (shown: RoofFormName): RoofFormName => (shown === 'flat' ? 'pitched' : 'flat');
/** RR-1398: the form the page draws: the fitted form, or on pitched B (shown none) the title's form. */
const drawnForm = (forms: RoofFormsFacts): RoofFormName => (forms.shown === 'none' ? forms.title : forms.shown);
const NOT_STORED: RoofFormView = Object.freeze({ stored: false, section: null, scene: null, picture: null }) as RoofFormView;
const errName = (err: unknown): string => (err instanceof Error ? err.name : 'unknown');
/** The picture read's arguments, as the lookup flow passes them to its first call. */
export interface RoofPictureArgs { db: Parameters<typeof readOptionPictureSet>[0]; signer: Signer; opts: PictureOpts }
type Member = { id: string; facts: PictureFacts; forms: RoofFormsFacts };

/** task-586 (plan ruling E1): a request-scoped copy of the page response for one roof form: new values, flags, by-law, concept and side maps; for each
 *  edited option its size values set, its dropped keys removed, its roof flags and Most space set, and its by-law list, concepts and side picture left out.
 *  The page response (lot.response) is never mutated. */
function formCopy(response: Json, set: PictureSet | null, edits: Array<{ id: string; facts: FormFacts }>): Json {
  const ids = new Set(edits.map((e) => e.id));
  const dropped = new Set(edits.flatMap((e) => e.facts.drop));
  const values: Json = Object.fromEntries(Object.entries((response.values ?? {}) as Json).filter(([k]) => !dropped.has(k)));
  const flags: Json = { ...((response.flags ?? {}) as Json) };
  for (const e of edits) { Object.assign(values, e.facts.values); Object.assign(flags, e.facts.flags); }
  const without = (m: unknown): Json | null => {
    if (m === null || typeof m !== 'object') return null;
    const kept = Object.entries(m as Json).filter(([k]) => !ids.has(k));
    return kept.length ? Object.fromEntries(kept) : null;
  };
  const { bylaws: _bylaws, ...rest } = response;
  const bylaws = without(_bylaws);
  const concepts = set === null ? null : without(set.concepts);
  const sides = set === null ? null : without(set.sides);
  return { ...rest, values, flags, ...(bylaws !== null ? { bylaws } : {}), ...(concepts !== null ? { concepts } : {}), ...(sides !== null ? { sides } : {}) };
}

/**
 * task-586 (MF-171, ROOF.FORMS; plan Design 4, rulings C1, D1, E1, H1): the roof_forms value of one lookup, or null. For each option whose picture facts
 * carry forms: the shown form is the page's own section, scene and picture; the other form, when stored, is the option section of a page built from a
 * request-scoped copy for that form (at most one build per form), the scene of that form's storeys and roof, and its main picture from one second picture
 * read (made after the first, under its own deadline; a failure there loses only these pictures). A form not stored carries null section, scene and
 * picture. Dated 2026-12-24 (RR-1398): on pitched B (shown none, title pitched) the drawn form is not stored (its entry is all null) and the flat form is
 * built as the other form. Never throws: a failed build drops the member of every option it served, logged by stage, option and form (no parcel field); an entry the
 * closed check drops is logged as report_roof_forms_dropped. No member, no second read and no build.
 */
export async function roofFormsOf(pageResponse: Json, page: ReportPageView, pictureFacts: Record<string, PictureFacts>, set: PictureSet | null, pictureArgs: RoofPictureArgs): Promise<RoofFormsView | null> {
  try {
    const members: Member[] = Object.entries(pictureFacts).flatMap(([id, facts]) => (facts.forms === undefined ? [] : [{ id, facts, forms: facts.forms }]));
    if (members.length === 0) return null;
    const failed = new Set<string>();
    const sections: Json = {};
    for (const form of FORM_NAMES) {
      const served = members.filter((m) => m.forms.shown !== form && m.forms[form].stored);
      if (served.length === 0) continue;
      try {
        const view = mobilePageView(formCopy(pageResponse, set, served.map((m) => ({ id: m.id, facts: m.forms[form] }))));
        for (const m of served) {
          const s = view.sections.find((x) => x.id === m.id);
          if (s === undefined) failed.add(m.id);
          else sections[m.id] = s;
        }
      } catch (err) {
        for (const m of served) { failed.add(m.id); logWarn(TAG, 'roof form left out', { stage: STAGE, option: m.id, form, error: errName(err) }); }
      }
    }
    const formFacts = (m: Member, form: FormFacts): PictureFacts => ({ corner: m.facts.corner, lane: m.facts.lane, entered: m.facts.entered, storeys: form.storeys, frontage_m: m.facts.frontage_m, lot_size_m2: m.facts.lot_size_m2, roof: form.roof });
    const want = members.filter((m) => !failed.has(m.id) && m.forms[otherForm(drawnForm(m.forms))].stored);
    let images: Record<string, ViewImage> = {};
    if (want.length > 0) {
      try {
        images = (await readOptionPictureSet(pictureArgs.db, Object.fromEntries(want.map((m) => [m.id, formFacts(m, m.forms[otherForm(drawnForm(m.forms))])])), pictureArgs.signer, pictureArgs.opts)).images;
      } catch (err) {
        for (const m of want) logWarn(TAG, 'roof form picture left out', { stage: STAGE, option: m.id, form: otherForm(drawnForm(m.forms)), error: errName(err) });
      }
    }
    const built: Json = {};
    for (const m of members) {
      const own = page.sections.find((x) => x.id === m.id);
      if (failed.has(m.id) || own === undefined) continue;
      const drawn = drawnForm(m.forms);
      const other = otherForm(drawn);
      const o = m.forms[other];
      const shownView = { stored: true, section: own, scene: page.scenes?.[m.id] ?? null, picture: page.images?.[m.id] ?? null };
      const otherView = o.stored
        ? { stored: true, section: sections[m.id] ?? null, scene: validScenes(sceneFactsOf({ [m.id]: formFacts(m, o) }))?.[m.id] ?? null, picture: images[m.id] ?? null }
        : NOT_STORED;
      built[m.id] = { shown: m.forms.shown, title: m.forms.title, [drawn]: m.forms.shown === 'none' ? NOT_STORED : shownView, [other]: otherView };
    }
    const valid = validRoofForms(built);
    for (const id of Object.keys(built)) if (valid === null || valid[id] === undefined) logWarn(TAG, 'roof forms entry refused', { stage: 'report_roof_forms_dropped', option: id });
    return valid;
  } catch (err) {
    logWarn(TAG, 'roof forms left out', { stage: STAGE, option: null, form: null, error: errName(err) });
    return null;
  }
}
