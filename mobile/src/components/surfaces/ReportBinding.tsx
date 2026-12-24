// SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md §11b.2 and its dated note 2026-11-11 (MF-48: the mobile REPORT binding, the
//            part ref), §11b.1 dated note 2026-11-11 (Button and a plain View), §11a.7 dated note 2026-11-11 (the three approved state texts),
//            docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-05 (no maths here), FE-18, FE-31, FE-32; approved mock v21.
//
// MF-48 · the mobile REPORT binding (props half). Pure: no React, no JSX. `reportProps(view, ui)` maps one v21 page view (MF-57's pageViewOf, built
// and checked by the core on the server side; never rebuilt here) and the screen-local UI state (open panels, How?) to two props trees: the page and
// the Add lot size sheet body (the host holds the sheet). It reads parts by ROLE and section by KIND, never a field name or a target name: the layout
// row decides whether the details start open (`details: expanded`, no toggles) or closed with toggles. Every shown text is a ref, never a string:
//   {"part": "<section id>.<part index>.<role>"}   one part of the view (SurfaceRenderer resolves it; a role mismatch throws);
//   {"part": "<section id>.ad.value|disclosure"}   the two shown texts of an ad section;
//   {"content": "states.lifecycle.<state>"}        an approved lifecycle text (report-presentation.json; lifecycleProps);
//   {"content": "note.marker.<place>"}             a size sheet note marker (task-522 round 1 fix: 1. to 6., the screen content file).
// A pending part shows its ruled text in its own slot with REPORT_PENDING appended last (MF-57 D-E). Nothing is skipped silently: an unknown
// section kind throws, and so does any part of the view that is neither placed nor a declared unshown role (UNSHOWN). FE-05: no numeric literal but
// 0 and 1, no arithmetic.
// task-267 LOAD.2 + task-317 LOAD.4 (PLAN-267-v2 step 5; approved mock MOCK-LOADING-ENDINGS-v3, RR-0491; RR-0492, RR-0493, RR-0494): the loading screen.
// checkedProps draws the What we checked view the server built (whatWeChecked, the fast read) as five screens from existing kinds only: the lines
// playing (checking), the ready line and View report (ready), the centred spinner and the loading words (holding), the failure sentence and Try again
// (error), the no-report sentence and Back to search (miss). Every text is a ref: {"derived": "checked.<path>"} into the view the server sent, or an
// approved content key. A line is a node present or absent by its delay_ms against the elapsed time the host passes in (no maths but the compare).
// reportScreenState is total over the screen's stable signals and picks one of view, checking, ready, holding, error, miss.
// MF-106 (task-484 commit 5, plan fold 10; RR-0641, RR-0652, RR-0661 A1, RR-0662): the favourite heart. reportProps takes the HOST's heart state as a third
// argument (the caller's own Tracked Lots list; never a part of the page, which carries no user key); with none, no heart is drawn. Each option frame then
// carries one heart Button in a row above the picture (top right of the card, not on the image): selected on the favourite, busy and disabled while a press
// runs, named by the content texts heart.mark / heart.marked with the option's label part; the press is the closed `heart` action with the option id. A
// failed press draws the heart.failed line on that frame; a failed Tracked Lots read draws the heart.unloaded line where the heart would be.
// task-532 (MF-131; RR-0984, RR-1004, RR-1009, RR-1010; PLAN-532-v3): the shell as B5 (B-draft-v4-candidate-5.html) draws it at phone width: the title, address and
// summary sections drawn in one cover card at the head of the column (the wordmark, the house mark from data.derived.mark beside the title, the TM nested in
// the title); the glance three across on the page (summaryItems' page form; the options sheet keeps the row form); the option title row (label, title,
// heart) above the picture; the icon-only Back; the footer links (the closed open_page action) before change, sources and copyright; and, with
// details_view sheet, the See details bar as its own tree (detailBar: Back to close_detail, the option title part, the panel heading part).
import { BUILD_STAGE_LAYOUT, REPORT_BACK as BACK, REPORT_BAR_BACK as BAR_BACK, REPORT_BUBBLE as BUBBLE, REPORT_BAR_CHEVRON as CHEVRON, REPORT_CARD as CARD, REPORT_GLANCE as GLANCE, REPORT_HEART as HEART, REPORT_HEX as H, REPORT_PAGE_LAYOUT as L, REPORT_PENDING, REPORT_RAIL_ICON as RAIL_ICON, SHOW_CATEGORY_COUNTS } from '@/constants/reportPage';
import type { RailModel } from '@/hooks/useReportShell';
import { LOOP_COPIES } from '@/lib/reportSizing';
import slice from '@/generated/surfaces/mobile_parcel_detail.json';
// task-499 W: types only from the phone's frame library (erased at build), so the root tests that load this binding need no further mobile mock
import { areaSplitOf, type ListWords, type StoryRow } from '@/lib/buildFrame';

/** MF-48 Stage B: the generated content slice of S-001 (emit-mobile-surfaces.mjs: the approved lifecycle texts and Retry, Back), the MF-35 form. */
export const REPORT_SLICE = slice;

export type PagePart = { role: string; brief: string; kind: 'value' | 'content' | 'pending' | 'ref' | 'drawing'; option?: string; ref?: string; drawing?: LotDrawing; text: string };
/** MF-83 group 2 (FE-42): the server-built lot view (a 0..1000 frame, already validated by the core); drawn as sent, never computed. */
export type LotDrawing = { state: string; outline: number[][]; edges: { class: string; line: number[][] }[]; envelope?: number[][]; footprint?: number[][] };
export type PageAd = { field: string; slot: string; value: string; disclosure: string };
export type PageSection = { kind: string; id: string; scenario?: string; category?: string; ad?: PageAd; parts: PagePart[] }; // task-565 C2: + category (nb, rent, ren: the card height key)
/** task-485 (MF-130; RR-0923 (a)): one option's main picture as the server signed it (core ViewImage): the phone frame's link, its words and expiry. The
 *  binding reads only whether an option has one; every shown value is a {"derived": "images.<option id>.<field>"} ref the host feeds (data.derived.images). */
export type PageImage = { asset_id: string; alt: string; caption: string; src: string; expires_at?: string };
/** task-525 (MF-135): one signed concept of an option's gallery and its blueprints (in position order), as the server sent them; `failed` is the host's
 *  screen state (a picture that failed to load here), never sent. The binding reads only whether a concept or blueprint is there; every shown value is a
 *  {"derived": "concepts.<option id>.<k>..."} ref the host feeds. */
export type PageBlueprint = { asset_id: string; alt: string; src: string; expires_at: string; failed?: boolean };
export type PageConcept = { asset_id: string; alt: string; src: string; expires_at: string; blueprints: PageBlueprint[]; failed?: boolean };
// task-556 (MF-144): + house, the house details form's value the server sends while the form is open (the stepper list, its start index, the footprint minimum).
// task-564 (MF-152 C4; PLAN-564-v2 section 2.4): + counts, the server's chip data (task-557: lookup-flow.ts copies it onto the page; schemas.ts reads it
// leniently, a bad item drops the whole value). The chip row draws the word and the lock from it, never the number; task-572 C5: the loading closing
// (BuildAnimation) draws each count's integer as its text, with no grouping or sum (FE-05: the server's figure as sent).
export type PageView = { target: string; layout: { details: string; details_view?: string }; sections: PageSection[]; images?: Record<string, PageImage>; concepts?: Record<string, PageConcept[]>; sides?: Record<string, PageSide>; house?: PageHouse; counts?: PageCount[]; scenes?: Record<string, { corner: boolean; lane: boolean; storeys: number | null; roof: string | null }> }; // task-578 P3: + scenes (schemas.ts ReportScenes)
/** task-564 (MF-152): one category chip's data as the server sent it (schemas.ts PageCountSchema): the category id, its word, the count and the lock. */
export type PageCount = { category: string; word: string; count: number; locked: boolean };
/** task-556 (MF-144, PLAN-556-v5 section 3.5): the stepper as a server list (each label the server's own text), the start index, the footprint minimum (a value
 *  the hook compares; this binding reads none of them as numbers). */
export type PageHouse = { storeys: { value: number; label: string }[]; start: number; footprint_min_sqft: number };
/** task-556 (FE-45 device state, Spec 99): the house details form's screen state the host holds: the typed text, the shown stepper index (null: the server's
 *  start), the chosen basement, a submit in flight, the shown line key and whether the form is locked (after a 409 or a 429). Never stored. */
export type HouseBasementChoice = 'none' | 'unfinished' | 'finished';
export type HouseUi = { text: string; index: number | null; basement: HouseBasementChoice | null; busy: boolean; line: string | null; locked: boolean };
export const HOUSE_UI_EMPTY: HouseUi = { text: '', index: null, basement: null, busy: false, line: null, locked: false };
const HOUSE_BASEMENTS: readonly HouseBasementChoice[] = ['none', 'unfinished', 'finished'];
const HOUSE_LINES = ['footprint', 'basement', 'too_large', 'hit', 'sign_in', 'offline', 'error', 'rate_limited'];
/** task-525 (MF-135; plan C7 (b)): one option's From the side picture as the server signed it (the main picture's form; the phone draws its phone frame). */
export type PageSide = { asset_id?: string; alt?: string; caption: string; src?: string; expires_at?: string; labels?: Partial<Record<'storeys' | 'height' | 'wall', PageSideLabel>> };
/** task-525 (MF-135 C7, the label commit): one saved label place of a side picture, strings only (the server's report-side-labels.json read). */
export type PageSideLabel = { across: string; down: string; anchor: string; from_across?: string; from_down?: string; to_across?: string; to_down?: string };
export type PanelName = 'size' | 'cost';
/** Screen-local UI state (Spec 99: ephemeral, never persisted; every visit starts closed). Keyed by option section id. */
// task-520 (MF-125; FE-45 device state): + chip, the By-laws that apply chip chosen per option (a category id; absent means All). Never stored.
// task-525 (MF-135; plan C4 (b); FE-45 device state): + slide, the gallery slide shown per option (the slide id, its brief GAL.i; absent means slide 1),
// and blueprint, whether that slide's blueprint sheet is open. Never stored; a stale slide id reads as slide 1.
// task-556 (MF-144): + house, the house details form's device state (HouseUi); absent reads as empty.
export type ReportUi = { panel: Record<string, PanelName | null>; how: Record<string, boolean>; chip?: Record<string, string>; house?: HouseUi; slide?: Record<string, string>; blueprint?: Record<string, boolean> };
export type LifecycleState = 'loading' | 'miss' | 'error';
/** task-267: the server-built What we checked view (core ViewChecked; mobile/src/lib/schemas.ts CheckedViewSchema). */
export type CheckedLine = { key: string; text: string; verb: string; delay_ms: number; done_ms: number };
export type CheckedView = {
  summary: string; groups: { key: string; lines: CheckedLine[] }[]; dates?: { text: string; delay_ms: number }; skip: { text: string; after_ms: number };
  ready: { text: string; at_ms: number }; open: { text: string }; min_ms: number; paced: boolean; href: string | null;
  lot?: { corner: boolean | null; lane: boolean | null }; // task-574 (MF-161): the lot facts the loader draws (null = no centreline stamp)
};
/** task-267: what the report screen shows. `view` is the page; the other five are the loading screen and its endings. */
export type ReportScreen = 'view' | 'checking' | 'ready' | 'holding' | 'error' | 'miss';
export type Ref = { part: string } | { content: string } | { derived: string } | { text: Ref; vars: Record<string, Ref> }; // task-565 C3: + the template ref as a child (the renderer resolves it; the untrack failure line with its address) // task-267: + derived (the checked view and the address the host passes as data.derived)
export type PropsNode = { component: string; props: Record<string, unknown>; children: (PropsNode | Ref)[] };

export const REPORT_UI_CLOSED: ReportUi = { panel: {}, how: {}, chip: {}, slide: {} };
/** MF-106: the host's heart state (from useHeart): the favourite option id or null, a press running, the option whose press failed, the list read failed. */
export type HeartState = { favourite: string | null; busy: boolean; failed: string | null; unloaded: boolean };
const EXPANDED = 'expanded';
const DETAILS = [EXPANDED, 'collapsed']; // report-layout.json closed.details
const DETAIL_VIEWS = ['inline', 'sheet']; // report-layout.json closed.details_view (MF-83, FE-43)
/** task-532 (MF-131): the section kinds drawn inside the cover card (B5 .rc-cover: the title, the address and the options at a glance). */
const COVER_KINDS = ['title', 'address', 'summary'];
/** Parts the v21 page does not show, by section kind and role, with when (web parity, ReportPage.tsx): the count chip while its count is pending;
 * the sheet's input error until the input exists (MF-19). */
// task-519 (MF-122; dated 2026-12-08, prior list: option size.count only): + nbr.scroll, the strip's pointer word (Scroll): the phone is a touch screen and
// draws Swipe only.
// task-521 (MF-126; dated 2026-12-08): + summary lot.heading, lot.label, lot.value and lot.all, the This lot box parts: the box is wide web only (v3 :270);
// the phone's options sheet draws the list heading, the items and Close (optionsBody).
export const UNSHOWN: Record<string, { role: string; whenPending: boolean }[]> = {
// task-525 C4 ruling 1 (grounder Sonnet-C4-G525, dated 2026-12-11; prior list: size.count, nbr.scroll): + bp.back, the web blueprint sheet's Back words; the
// phone's blueprint sheet closes with its own detail bar Back (detail.back), so the part is placed by gallery() and drawn on the web only.
// task-525 C7 (dated 2026-12-11; plan C7): + view.picture, the From the side picture part: its words are the face label's own (lotview.side.label, drawn
// once by the face), so neither surface draws its text; faces() draws the side picture itself from the host's sides (a derived ref), never the part.
  option: [{ role: 'size.count', whenPending: true }, { role: 'nbr.scroll', whenPending: false }, { role: 'bp.back', whenPending: false }, { role: 'view.picture', whenPending: false }],
  summary: [{ role: 'lot.heading', whenPending: false }, { role: 'lot.label', whenPending: false }, { role: 'lot.value', whenPending: false }, { role: 'lot.all', whenPending: false }],
  sheet: [{ role: 'error', whenPending: true }],
  // task-556 (MF-144; PLAN-556-v5 section 3.6): the house details form's eight lines; one is drawn only after a submit (the host's line key), so a page
  // state shows none of them; houseDetails() places the shown one.
  house_details: ['footprint', 'basement', 'too_large', 'hit', 'sign_in', 'offline', 'error', 'rate_limited'].map((l) => ({ role: `line.${l}`, whenPending: false })),
};

const node = (component: string, props: Record<string, unknown>, children: (PropsNode | Ref)[] = []): PropsNode => ({ component, props, children });
const isPending = (p: PagePart | undefined): boolean => p?.kind === 'pending';

/** One section's part picker: it hands out refs by role, in order, and remembers which parts were placed. */
function picker(s: PageSection) {
  const used = new Set<number>();
  const at = (role: string): number[] => s.parts.flatMap((p, i) => (p.role === role ? [i] : []));
  const ref = (i: number): Ref => ({ part: `${s.id}.${i}.${s.parts[i]!.role}` });
  const has = (role: string): boolean => at(role).length !== 0;
  const one = (role: string): number | undefined => at(role)[0];
  /** A Text node for the first part of a role (or none): the pending style appended last. A part may be shown twice (the hide label). */
  const text = (role: string, key: string, cls: string, extra: Record<string, unknown> = {}): PropsNode[] => {
    const i = one(role);
    if (i === undefined) return [];
    used.add(i);
    return [node('Text', { key, className: isPending(s.parts[i]) ? `${cls} ${REPORT_PENDING}` : cls, ...extra }, [ref(i)])];
  };
  /** Text nodes for every part of a role, in order. */
  const texts = (role: string, key: string, cls: string): PropsNode[] =>
    at(role).map((i) => {
      used.add(i);
      return node('Text', { key: `${key}-${i}`, className: isPending(s.parts[i]) ? `${cls} ${REPORT_PENDING}` : cls }, [ref(i)]);
    });
  /** The parts whose brief is the brief b or a sub-id of it (F3 -> F3.1; B9.14 -> B9.14.1): the one join by brief of groupRows and rows. The index i
   *  comes from at(), which returns only indexes of s.parts, so the part exists (the non-null assertion; Eng Standards 2.3). */
  const ofBrief = (b: string) => (i: number): boolean => { const vb = String(s.parts[i]!.brief); return vb === b || vb.startsWith(`${b}.`); };
  /** Label/value rows: the k-th label with the k-th value. task-522 (MF-127): `source` names a role whose parts (B9.14.1 "(estimated)") sit under the
   *  row's value, joined to the row by brief only (the groupRows source form); the k-th pairing of label and value is kept, so a sub part never shifts it. */
  const rows = (label: string, value: string, key: string, row: string, lc: string, vc: string, firstRow = row, source?: { role: string; col: string; cls: string }): PropsNode[] => {
    const vs = at(value);
    const ss = source ? at(source.role) : [];
    return at(label).map((li, k) => {
      used.add(li);
      const vi = vs[k];
      if (vi !== undefined) used.add(vi);
      const cell = (i: number, cls: string, tag: string): PropsNode => node('Text', { key: `${key}-${tag}-${i}`, className: isPending(s.parts[i]) ? `${cls} ${REPORT_PENDING}` : cls }, [ref(i)]);
      const vcells = vi === undefined ? [] : [cell(vi, vc, 'v')];
      // li comes from at(label), which only returns indexes of s.parts, so the part exists (§2.3 why).
      const mineSrc = ss.filter(ofBrief(String(s.parts[li]!.brief)));
      const right = source && mineSrc.length > 0
        ? [node('View', { key: `${key}-c-${li}`, className: source.col }, [...vcells, ...line(mineSrc, `${key}-s-${mineSrc[0]}`, source.cls)])]
        : vcells;
      return node('View', { key: `${key}-${li}`, className: k === 0 ? firstRow : row }, [cell(li, lc, 'l'), ...right]);
    });
  };
  /** task-484 (MF-106): ONE Text node of several parts in table order (the address; a row value of several parts), joined with nothing of its own: the
   *  spaces, the comma and the "×" are page texts. One part keeps the single-part form (its pending style); several are pending only when all are. */
  const line = (idx: number[], key: string, cls: string, extra: Record<string, unknown> = {}): PropsNode[] => {
    if (idx.length === 0) return [];
    idx.forEach((i) => used.add(i));
    const allPending = idx.every((i) => isPending(s.parts[i]));
    return [node('Text', { key, className: allPending ? `${cls} ${REPORT_PENDING}` : cls, ...extra }, idx.map(ref))];
  };
  /** task-484: About this lot rows: each label with the value parts whose brief is its element id or a sub-id of it (F3 -> F3.1 to F3.3). */
  /** task-518 (MF-121): `source` names a role whose parts (F2.1 City lot record) sit under the row's value, joined by brief only, in one column. */
  const groupRows = (label: string, value: string, key: string, row: string, lc: string, vc: string, firstRow = row, source?: { role: string; col: string; cls: string }): PropsNode[] => {
    const vs = at(value);
    const ss = source ? at(source.role) : [];
    return at(label).map((li, k) => {
      used.add(li);
      // li comes from at(label), which only returns indexes of s.parts, so the part exists (§2.3 why).
      const b = String(s.parts[li]!.brief);
      // vi and si come from at(), which only returns indexes of s.parts, so the part exists (§2.3 why).
      const ofRow = ofBrief(b);
      const mine = vs.filter(ofRow);
      const mineSrc = ss.filter(ofRow);
      const lcell = node('Text', { key: `${key}-l-${li}`, className: isPending(s.parts[li]) ? `${lc} ${REPORT_PENDING}` : lc }, [ref(li)]);
      const vcells = line(mine, `${key}-v-${mine[0] ?? li}`, vc);
      const right = source && mineSrc.length > 0
        ? [node('View', { key: `${key}-c-${li}`, className: source.col }, [...vcells, ...line(mineSrc, `${key}-s-${mineSrc[0]}`, source.cls)])]
        : vcells;
      return node('View', { key: `${key}-${li}`, className: k === 0 ? firstRow : row }, [lcell, ...right]);
    });
  };
  const mark = (role: string): void => { const i = one(role); if (i !== undefined) used.add(i); };
  /** Every part is placed or a declared unshown role, else the binding throws: a part is never dropped silently. */
  const done = (): void => {
    const skip = UNSHOWN[s.kind] ?? [];
    s.parts.forEach((p, i) => {
      if (used.has(i)) return;
      if (skip.some((u) => u.role === p.role && (!u.whenPending || isPending(p)))) return;
      throw new Error(`ReportBinding: part ${s.id}.${i}.${p.role} of a ${s.kind} section is not placed`);
    });
  };
  return { has, one, ref, text, texts, rows, line, groupRows, at, mark, done, used, part: (role: string): PagePart | undefined => { const i = one(role); return i === undefined ? undefined : s.parts[i]; } };
}

const tile = (s: PageSection, P: ReturnType<typeof picker>, pre: PanelName | 'unit', wide: boolean, toggle: PropsNode[]): PropsNode =>
  node('View', { key: `${s.id}-${pre}-tile`, testID: `report-${s.id}-${pre}-tile`, className: wide ? L.tileWide : L.tile }, [
    ...P.text(`${pre}.badge`, `${s.id}-${pre}-badge`, L.badge),
    ...P.text(`${pre}.label`, `${s.id}-${pre}-label`, L.tileLabel),
    ...P.text(`${pre}.sub`, `${s.id}-${pre}-sub`, L.tileSub),
    // MF-57 D-J (operator 2026-11-11): the number and its unit are two server-formatted parts, side by side (web parity).
    node('View', { key: `${s.id}-${pre}-value-row`, className: L.tileValueRow }, [
      ...P.text(`${pre}.value`, `${s.id}-${pre}-value`, L.tileValue),
      ...P.text(`${pre}.unit`, `${s.id}-${pre}-unit`, L.tileUnitWord),
    ]),
    ...P.text(`${pre}.m2`, `${s.id}-${pre}-m2`, L.tileUnit),
    ...P.text(`${pre}.rate`, `${s.id}-${pre}-rate`, L.tileUnit),
    ...toggle,
  ]);

/** MF-83 (FE-43): with details_view: sheet the open panel (or the open How? steps) is returned as `detail` for the host's bottom sheet and is NOT in the page; inline keeps today's in-place path. */
const ptsOf = (ring: number[][]): string => ring.map((p) => p.join(',')).join(' ');
const EDGE_STROKE: Record<string, string> = { front: H.amberInk, side: H.ink, rear: H.muted };
/** The lot view (FE-42): label, the drawing as react-native-svg nodes, the one outline-state note and the one caption; none when the view carries no drawing part. */
function lotView(s: PageSection, P: ReturnType<typeof picker>): PropsNode[] {
  const g = P.part('lotview.above')?.drawing;
  if (!g) return [];
  const id = s.id;
  return [node('View', { key: `${id}-lotview`, testID: `report-${id}-lotview`, className: L.lotView }, [
    ...P.text('lotview.above', `${id}-lotview-label`, L.lotViewLabel),
    node('Svg', { key: `${id}-lotview-svg`, viewBox: '0 0 1000 1000', width: '100%', height: '200' }, [
      node('SvgPolygon', { key: `${id}-lv-outline`, points: ptsOf(g.outline), fill: H.card, stroke: H.line, strokeWidth: '4' }),
      ...(g.envelope ? [node('SvgPolygon', { key: `${id}-lv-envelope`, points: ptsOf(g.envelope), fill: H.amberSoft, stroke: H.amberInk, strokeWidth: '4', strokeDasharray: '16 10' })] : []),
      ...(g.footprint ? [node('SvgPolygon', { key: `${id}-lv-footprint`, points: ptsOf(g.footprint), fill: H.sky, stroke: H.ink, strokeWidth: '4' })] : []),
      ...g.edges.map((e, i) => node('SvgLine', { key: `${id}-lv-edge-${i}`, x1: String(e.line[0]![0]), y1: String(e.line[0]![1]), x2: String(e.line[1]![0]), y2: String(e.line[1]![1]), stroke: EDGE_STROKE[e.class], strokeWidth: '8' })),
    ]),
    ...P.text('lotview.note', `${id}-lotview-note`, L.lotViewNote),
    ...P.text('lotview.caption', `${id}-lotview-caption`, L.lotViewCaption),
  ])];
}

/** task-497 (MF-113; RR-0652 (f); RR-0703 item 4 reuse): the option's faces (From above, From the side), each its label then label/value rows, in the lot
 *  view's frame and the size-sheet row form; none for a face the section does not carry. No width of its own: the label wraps (flex-1), the value keeps its width. */
// task-525 (MF-135; plan C7 (b) and (d); RR-1018): the From the side face also draws the option's saved side picture (the phone frame, a contained expo-image
// Image as the main picture) when the server built the view.picture part AND the host hands the option's side picture; the part is placed either way (fe.41).
// A failed load calls picture_failed with the option and the slide id VIEW-S (the host leaves the side picture out; the main picture stays).
const SIDE_SLIDE = 'VIEW-S';
// task-525 (MF-135 C7, the label commit; RR-1081 item 3, card Q5; grounder Sonnet-PhoneLabel-G525, option (a)): the labels over the side picture, inside one relative
// box of the picture's aspect: the leader lines as SvgLine with the server's percent coordinates in an Svg hidden from assistive tech, then each label in an
// absolutely placed View whose style object the host builds whole from the server's strings (sides.<o>.labels.<name>.style), anchored by a closed class table,
// holding one accessible pill (Storeys: the bold number, then the word; Height and Main wall height: the word, then the bold value). The label parts are placed
// always (fe.41: buildPage keeps them only for a shown label with a value); a label draws only with its place and both parts.
const SIDE_LABELS = ['storeys', 'height', 'wall'] as const;
const SIDE_ANCHOR: Record<string, string> = { 'left middle': L.sideAnchorLeft, centre: L.sideAnchorCentre, 'right middle': L.sideAnchorRight };
function sideLabels(s: PageSection, P: ReturnType<typeof picker>, side: PageSide | undefined): PropsNode[] {
  const parts = SIDE_LABELS.map((k) => ({ k, v: P.one(`view.label.${k}`), w: P.one(`view.word.${k}`) }));
  for (const k of SIDE_LABELS) { P.mark(`view.label.${k}`); P.mark(`view.word.${k}`); }
  const drawn = parts.filter((x) => x.v !== undefined && x.w !== undefined && side?.labels?.[x.k] !== undefined);
  if (!drawn.length) return [];
  const lines = drawn.filter((x) => side?.labels?.[x.k]?.from_across !== undefined);
  return [
    node('View', { key: `${s.id}-side-lines`, className: L.sideLayer, accessibilityElementsHidden: true, importantForAccessibility: 'no-hide-descendants' }, [
      node('Svg', { key: `${s.id}-side-svg`, width: '100%', height: '100%' }, lines.map((x) => node('SvgLine', {
        key: `${s.id}-side-line-${x.k}`, testID: `report-${s.id}-side-line-${x.k}`, stroke: H.muted, strokeWidth: 1,
        x1: { derived: `sides.${s.id}.labels.${x.k}.from_across` }, y1: { derived: `sides.${s.id}.labels.${x.k}.from_down` },
        x2: { derived: `sides.${s.id}.labels.${x.k}.to_across` }, y2: { derived: `sides.${s.id}.labels.${x.k}.to_down` },
      }))),
    ]),
    ...drawn.map((x) => node('View', { key: `${s.id}-side-label-${x.k}`, testID: `report-${s.id}-side-label-${x.k}`, className: SIDE_ANCHOR[String(side?.labels?.[x.k]?.anchor)] ?? L.sideAnchorCentre, style: { derived: `sides.${s.id}.labels.${x.k}.style` } }, [
      node('View', { key: `${s.id}-side-pill-${x.k}`, className: x.k === 'storeys' ? L.sideKeyPill : L.sidePill, accessible: true }, x.k === 'storeys'
        ? [node('Text', { key: `${s.id}-side-v-${x.k}`, className: L.sideKeyNum }, [P.ref(x.v as number)]), node('Text', { key: `${s.id}-side-w-${x.k}`, className: L.sideKeyWord }, [P.ref(x.w as number)])]
        : [node('Text', { key: `${s.id}-side-w-${x.k}`, className: L.sideWord }, [P.ref(x.w as number)]), node('Text', { key: `${s.id}-side-v-${x.k}`, className: L.sideValue }, [P.ref(x.v as number)])]),
    ])),
  ];
}
function faces(s: PageSection, P: ReturnType<typeof picker>, side?: PageSide): PropsNode[] {
  const sided = side?.src !== undefined;
  return (['above', 'side'] as const).filter((view) => P.has(`${view}.label`) || (view === 'side' && P.has('view.picture'))).map((view) =>
    node('View', { key: `${s.id}-${view}`, testID: `report-${s.id}-${view}`, className: L.lotView }, [
      ...P.text(`${view}.label`, `${s.id}-${view}-label`, L.lotViewLabel),
      ...(view === 'side' && P.has('view.picture') ? (P.mark('view.picture'), sided ? [node('View', { key: `${s.id}-side-box`, testID: `report-${s.id}-side-box`, className: L.sideBox }, [node('Image', {
        key: `${s.id}-side-image`, testID: `report-${s.id}-side-image`, className: L.sidePicture, source: { derived: `sides.${s.id}.source` }, cachePolicy: 'memory-disk', contentFit: 'contain',
        accessibilityLabel: { derived: `sides.${s.id}.alt` }, onError: { action: 'picture_failed', option: s.id, slide: SIDE_SLIDE },
      }), ...sideLabels(s, P, side)])] : (sideLabels(s, P, undefined), [])) : []),
      ...P.rows(`${view}.row.label`, `${view}.row.value`, `${s.id}-${view}-row`, L.row, L.rowLabel, L.rowValue),
    ]));
}

/** task-522 (MF-127 commit 2; RR-0794: draft v3 B-current.html:1810 and :1845 number the notes): the size sheet notes as a numbered list, a View with the
 *  role list and one row per size.panel.notes part (role listitem): its marker, then the note's part. No part, no list. Round 1 fix (2026-12-08, output
 *  grounder Sonnet-Rule-O522, out-code-review-p1#1; prior text: the marker was the note's place written as the length of the notes up to it, a string
 *  cast to Ref): the marker is the content ref note.marker.<index> (1. to 6. in the screen content file; no numeral, no maths, FE-05), a key picked in
 *  code as states.lifecycle is; a seventh note is an unknown content key and throws (fails closed).
 *  task-553 (MF-140; RR-1192 item 3, RR-1195; draft v4 candidate 5 :1840, RR-1070): the role and the key tag default to the size sheet's, so its keys and
 *  testIDs are unchanged; the How? steps reuse the list with role bigger.how.steps, tag how and their glyphs: each step row is the 36 round circle holding
 *  the step's glyph (hidden from assistive tech) and the 17 dot with its marker, then the step text. */
function notesList(s: PageSection, P: ReturnType<typeof picker>, id: string, role = 'size.panel.notes', tag = 'size', glyphs?: ReadonlyArray<(key: string) => PropsNode>): PropsNode[] {
  const all = P.at(role);
  if (all.length === 0) return [];
  return [node('View', { key: `${id}-${tag}-notes`, testID: `report-${id}-${tag}-notes`, role: 'list' }, all.map((p, i) => {
    P.used.add(p);
    // the marker is the one text of the notes list that is not a part: a content ref keyed by the note's index (every shown text is a ref).
    const marker: Ref = { content: `note.marker.${i}` };
    const k = `${id}-${tag}-note-${p}`;
    const textCls = glyphs ? L.stepText : L.panelNotes;
    const text = node('Text', { key: `${k}-t`, className: isPending(s.parts[p]) ? `${textCls} ${REPORT_PENDING}` : textCls }, [P.ref(p)]);
    if (glyphs) {
      const glyph = glyphs[i];
      return node('View', { key: k, className: L.stepRow, role: 'listitem' }, [
        node('View', { key: `${k}-c`, className: L.stepCircle }, [
          ...(glyph ? [glyph(`${k}-glyph`)] : []),
          node('View', { key: `${k}-dot`, className: L.stepDot }, [node('Text', { key: `${k}-n`, className: L.stepDotText }, [marker])]),
        ]),
        text,
      ]);
    }
    return node('View', { key: k, className: L.noteRow, role: 'listitem' }, [
      node('Text', { key: `${k}-n`, className: L.noteMarker }, [marker]),
      text,
    ]);
  }))];
}

/** task-519 (MF-122; RR-0794 draft v3, the operator 2026-11-10 "swieable sideways will work better"; RR-0667 ASK 2, existing pieces only): the neighbours
 *  project strip, a horizontal ScrollView (the REPORT set's ScrollView, its horizontal prop) named by the nbr.region part, of View and Text cards: one card per
 *  brief B15.n in the order built. A card's lines are its label/from/arrow/screen-reader word/to parts read in step; the arrow Text is read as its word (the
 *  word part is its accessibilityLabel). The description Text holds the whole City text, three lines on screen. A card is about 80% of the screen with v3's
 *  280 px cap; the row's gap and end padding leave the next card in view. No region part, no strip. */
function strip(s: PageSection, P: ReturnType<typeof picker>): PropsNode[] {
  const ri = P.one('nbr.region');
  if (ri === undefined) return [];
  P.used.add(ri);
  const id = s.id;
  // each card part with its index, so no index is looked up again (no non-null assertion)
  const all = s.parts.flatMap((p, i) => (p.role.startsWith('nbr.card.') ? [{ i, p }] : []));
  const briefs = [...new Set(all.map((x) => String(x.p.brief)))];
  const card = (b: string): PropsNode => {
    const mine = all.filter((x) => String(x.p.brief) === b);
    mine.forEach((x) => P.used.add(x.i));
    const of = (role: string): number[] => mine.flatMap((x) => (x.p.role === role ? [x.i] : []));
    const txt = (i: number | undefined, key: string, cls: string, extra: Record<string, unknown> = {}): PropsNode[] => (i === undefined ? [] : [node('Text', { key, className: cls, ...extra }, [P.ref(i)])]);
    const [froms, arrows, words, tos] = [of('nbr.card.row.from'), of('nbr.card.row.arrow'), of('nbr.card.row.arrow_sr'), of('nbr.card.row.to')];
    const lines = of('nbr.card.row.label').map((li, k) => {
      const word = words[k];
      return node('View', { key: `${id}-${b}-line-${li}`, className: L.cardLine }, [
        ...txt(li, `${id}-${b}-label-${li}`, L.cardLabel),
        ...txt(froms[k], `${id}-${b}-from-${li}`, L.cardValue),
        ...txt(arrows[k], `${id}-${b}-arrow-${li}`, L.cardArrow, word === undefined ? {} : { accessibilityLabel: P.ref(word) }),
        ...txt(tos[k], `${id}-${b}-to-${li}`, L.cardValue),
      ]);
    });
    const area = of('nbr.card.area_label');
    return node('View', { key: `${id}-${b}`, testID: `report-${id}-nbr-card-${b}`, className: L.card }, [
      ...txt(of('nbr.card.address')[0], `${id}-${b}-address`, L.cardAddress),
      node('View', { key: `${id}-${b}-meta`, className: L.cardMeta }, [
        ...txt(of('nbr.card.decision')[0], `${id}-${b}-decision`, L.cardDecision),
        ...txt(of('nbr.card.date')[0], `${id}-${b}-date`, L.cardDate),
      ]),
      ...txt(of('nbr.card.desc')[0], `${id}-${b}-desc`, L.cardDesc, { numberOfLines: CARD.descLines }),
      ...lines,
      ...(area.length ? [node('View', { key: `${id}-${b}-area`, className: L.cardLine }, [...txt(area[0], `${id}-${b}-area-label`, L.cardDate), ...txt(of('nbr.card.area')[0], `${id}-${b}-area-value`, L.cardValue)])] : []),
    ]);
  };
  return [node('ScrollView', {
    key: `${id}-nbr-strip`, testID: `report-${id}-nbr-strip`, horizontal: true, showsHorizontalScrollIndicator: false, accessibilityLabel: P.ref(ri),
    className: L.strip,
  }, [node('View', { key: `${id}-nbr-strip-row`, className: L.stripRow }, briefs.map(card))])];
}

/** task-520 (MF-125, FE-68; RR-1070 draft v4 candidate 5 :1821 and :1856; Spec 90 section 9, 44 px targets; FE-45): the By-laws that apply list of one size sheet,
 *  from the parts the server built (bylaws.*), in their order: the heading, the chips in a horizontal ScrollView (the task-519 strip form), each a Button at
 *  least 44 px high whose press selects its category (select_chip; All on open, accessibilityState selected), then each group shown for the chosen chip (All
 *  shows every group) with its heading and count and its rows: the label with the clause under it (small) and the value to the right. The binding counts and
 *  sorts nothing; a group the chip hides is marked, not drawn. No heading part, no list. */
const BYLAW_CATS = ['size', 'setbacks', 'coverage', 'units', 'overlays'];
function bylawList(s: PageSection, P: ReturnType<typeof picker>, chosen: string | undefined): PropsNode[] {
  const hi = P.one('bylaws.heading');
  if (hi === undefined) return [];
  const id = s.id;
  const cur = chosen ?? 'all';
  const chips = ['all', ...BYLAW_CATS].flatMap((cat) => (P.has(`bylaws.chip.${cat}`) ? [node('Button', {
    key: `${id}-bylaws-chip-${cat}`, testID: `report-${id}-bylaws-chip-${cat}`, className: cat === cur ? `${L.chip} ${L.chipOn}` : L.chip, accessibilityRole: 'button',
    accessibilityState: { selected: cat === cur }, onPress: { action: 'select_chip', option: id, category: cat },
  }, [...P.text(`bylaws.chip.${cat}`, `${id}-bylaws-chip-${cat}-label`, cat === cur ? L.chipTextOn : L.chipText), ...P.text(`bylaws.chip_n.${cat}`, `${id}-bylaws-chip-${cat}-n`, L.chipCount)])] : []));
  const groups = BYLAW_CATS.flatMap((cat) => {
    const rowIdx = s.parts.flatMap((p, i) => (p.role.startsWith(`bylaws.row.${cat}.`) ? [i] : []));
    if (cur !== 'all' && cur !== cat) {
      P.mark(`bylaws.group.${cat}`); P.mark(`bylaws.group_n.${cat}`);
      rowIdx.forEach((i) => P.used.add(i));
      return [];
    }
    const briefs = [...new Set(rowIdx.map((i) => String(s.parts[i]?.brief)))];
    const row = (b: string): PropsNode => {
      const of = (part: string): number | undefined => rowIdx.find((i) => String(s.parts[i]?.brief) === b && s.parts[i]?.role === `bylaws.row.${cat}.${part}`);
      const [li, ci, vi] = [of('label'), of('clause'), of('value')];
      for (const i of [li, ci, vi]) if (i !== undefined) P.used.add(i);
      const t = (i: number | undefined, key: string, cls: string): PropsNode[] => (i === undefined ? [] : [node('Text', { key, className: cls }, [P.ref(i)])]);
      return node('View', { key: `${id}-bylaws-row-${b}`, className: L.bylawRow }, [
        node('View', { key: `${id}-bylaws-row-${b}-k`, className: L.bylawKey }, [...t(li, `${id}-bylaws-row-${b}-label`, L.rowLabel), ...t(ci, `${id}-bylaws-row-${b}-clause`, L.bylawClause)]),
        ...t(vi, `${id}-bylaws-row-${b}-value`, L.bylawValue),
      ]);
    };
    return [node('View', { key: `${id}-bylaws-group-${cat}`, testID: `report-${id}-bylaws-group-${cat}`, className: L.bylawGroup }, [
      node('View', { key: `${id}-bylaws-group-${cat}-h`, className: L.bylawGroupHead }, [...P.text(`bylaws.group.${cat}`, `${id}-bylaws-group-${cat}-label`, L.bylawGroupLabel), ...P.text(`bylaws.group_n.${cat}`, `${id}-bylaws-group-${cat}-n`, L.chipCount)]),
      ...briefs.map(row),
    ])];
  });
  return [
    ...P.text('bylaws.heading', `${id}-bylaws-h`, L.panelH5),
    node('ScrollView', { key: `${id}-bylaws-chips`, testID: `report-${id}-bylaws-chips`, horizontal: true, showsHorizontalScrollIndicator: false, className: L.strip },
      [node('View', { key: `${id}-bylaws-chips-row`, className: L.chipRow }, chips)]),
    ...groups,
  ];
}

/** MF-106: the heart Button of one option frame (none without the host's heart state, or while the list read failed). task-532 (MF-131; fe.63, B5 :1090-1111):
 *  it sits at the right of the option's title row (prior: a row of its own above the picture, heartRow). */
function heartButton(s: PageSection, P: ReturnType<typeof picker>, heart: HeartState | null): PropsNode[] {
  if (heart === null || heart.unloaded) return [];
  const id = s.id;
  const on = heart.favourite === id;
  // task-138 (MF-141; PLAN-138-v2 section 3.6, T14; dated 2026-12-20): the name takes the label part, else the title part (a renovation option has no label:
  // "Mark as favourite, Addition Back"); a section with neither is refused. Prior form: the label part, else the content text alone.
  const li = P.one('label') ?? P.one('title');
  if (li === undefined) throw new Error(`ReportBinding: option ${id} has neither a label nor a title part for its heart`);
  const name = { text: { content: on ? 'heart.marked' : 'heart.mark' }, vars: { label: P.ref(li) } };
  return [node('Button', {
    key: `${id}-heart`, testID: `report-${id}-heart`, className: heart.busy ? L.heartBusy : L.heart, accessibilityRole: 'button', accessibilityLabel: name,
    accessibilityState: { selected: on, busy: heart.busy, disabled: heart.busy }, disabled: heart.busy,
    onPress: heart.busy ? null : { action: 'heart', option: id },
  }, [node('Icon', { key: `${id}-heart-icon`, icon: 'Heart', size: HEART.size, color: on ? HEART.on : HEART.off, fill: on ? HEART.on : HEART.none })])];
}

/** MF-106: the heart's lines under the title row: the failed-save alert on the frame of the failed press, or the list-read note (the first frame only,
 *  reportProps' heartOf). task-532: they no longer wrap the title. */
function heartNotes(id: string, heart: HeartState | null): PropsNode[] {
  if (heart === null) return [];
  if (heart.unloaded) return [node('Text', { key: `${id}-heart-unloaded`, testID: `report-${id}-heart-unloaded`, className: L.heartNote }, [{ content: 'heart.unloaded' }])];
  return heart.failed === id ? [node('Text', { key: `${id}-heart-failed`, testID: `report-${id}-heart-failed`, className: L.heartFailed, role: 'alert' }, [{ content: 'heart.failed' }])] : [];
}

/** task-532 (MF-131; B5 :57, :1080): an icon-only 44 px round Back (the ChevronLeft icon, the closed Icon kind), spoken by its content label. */
const backButton = (key: string, testID: string, action: string, label: string): PropsNode =>
  node('Button', { key, testID, className: L.back, accessibilityRole: 'button', accessibilityLabel: { content: label }, onPress: { action } }, [
    node('Icon', { key: `${key}-icon`, icon: 'ChevronLeft', size: BACK.size, color: BACK.color, 'aria-hidden': true }),
  ]);

/** task-485 (MF-130): the option's picture, a contained expo-image Image of the phone-framed still (RR-0922 (3)), spoken by its alt; a failed load calls the
 *  closed picture_failed action with the option id, and the host drops that picture (the Image, its caption and its tiles go). task-525 (MF-135): the
 *  source is { uri, cacheKey } (the host builds it; the cache key is the asset id, RR-0923 (b), RR-1080 item 1) with the memory-disk cache policy. */
const pictureNode = (o: string, key: string, testID: string, cls: string): PropsNode => node('Image', {
  key, testID, className: cls, source: { derived: `images.${o}.source` }, cachePolicy: 'memory-disk', contentFit: 'contain', accessibilityLabel: { derived: `images.${o}.alt` },
  onError: { action: 'picture_failed', option: o },
});

/** task-525 (MF-135; plan C4 (b) and (c); RR-1011 item 2, RR-1012 item 2, RR-1079 item 2; D4: no swipe): an option's concept gallery on the phone, one slide
 *  at a time through the existing View, Button, Text, Icon and Image. Drawn only when the server built the gallery parts AND the host hands the option's
 *  concepts (an expired or dropped entry draws none, and its built parts are left out: fe.41). Slide i is the brief GAL.i; concept slide k pairs with
 *  concept k by order (both in position order), and BP.i with slide GAL.i by brief, so nothing is renumbered. One pass with a last-seen variable finds the
 *  shown slide's neighbours (no index arithmetic, FE-05). Every control calls select_slide with its target's id; See blueprint also opens the slide's
 *  blueprint sheet (blueprint: true), drawn by the existing detail-sheet host. A slide whose picture failed (the host marks it) is left out with its See
 *  blueprint; a blueprint that failed is left out of its sheet, and with none left the See blueprint goes. Every Image carries its asset id as its cache
 *  key inside its source (RR-0923 (b), RR-1080 item 1: the phone keeps a copy). */
const GAL_ROLE = /^(gal|bp)\./; // C4 ruling 1: bp.back (the web sheet's Back words) is placed here too; the phone sheet keeps its own Back (detail.back)
/** C4 ruling 5 (grounder Sonnet-C4-G525; B5 :1094-1095, .hint .chev :333): the chips end with the chevron the project strip draws, in the amber ink. */
const galChev = (key: string): PropsNode => node('Svg', { key, viewBox: '0 0 24 24', width: L.chevronSize, height: L.chevronSize, accessibilityElementsHidden: true, importantForAccessibility: 'no-hide-descendants' }, [
  node('SvgLine', { key: `${key}-a`, x1: '9', y1: '6', x2: '15', y2: '12', stroke: H.amberInk, strokeWidth: '2' }),
  node('SvgLine', { key: `${key}-b`, x1: '15', y1: '12', x2: '9', y2: '18', stroke: H.amberInk, strokeWidth: '2' }),
]);
const imageNode = (key: string, testID: string, cls: string, base: string, onError: Record<string, unknown>): PropsNode =>
  node('Image', { key, testID, className: cls, source: { derived: `${base}.source` }, cachePolicy: 'memory-disk', contentFit: 'contain', accessibilityLabel: { derived: `${base}.alt` }, onError });
function gallery(s: PageSection, P: ReturnType<typeof picker>, ui: ReportUi, cs: PageConcept[] | undefined, pictured: boolean): { first: boolean; nodes: PropsNode[]; sheet: PropsNode | null; region: number } | null {
  const id = s.id;
  const galIdx = s.parts.flatMap((p, i) => (GAL_ROLE.test(p.role) ? [i] : []));
  galIdx.forEach((i) => P.used.add(i)); // every gallery part is placed by this function or left out with the gallery (fe.41)
  const region = P.one('gal.region');
  const firstPart = P.part('gal.slide.first');
  if (!cs || cs.length === 0 || region === undefined || firstPart === undefined) return null;
  const idx = (role: string, b: string): number | undefined => s.parts.findIndex((p) => p.role === role && p.brief === b) as number | undefined;
  const has = (role: string, b: string): boolean => s.parts.some((p) => p.role === role && p.brief === b);
  const briefs = [...new Set(galIdx.map((i) => String(s.parts[i]!.brief)).filter((b) => b.startsWith('GAL.')))]; // i comes from galIdx, indexes of s.parts only, so the part exists (§2.3 why)
  const concepts = briefs.filter((b) => has('gal.slide', b)).flatMap((b, k) => {
    const c = cs[k];
    if (!c || c.failed === true) return [];
    const blueprints = c.blueprints.flatMap((p, j) => (p.failed === true ? [] : [{ j, asset: p.asset_id }]));
    return [{ b, k, bp: has('bp.button', b.replace('GAL.', 'BP.')) && blueprints.length !== 0, blueprints }];
  });
  const slides = [firstPart.brief, ...concepts.map((c) => c.b)];
  const want = ui.slide?.[id];
  const cur = want !== undefined && slides.includes(want) ? want : firstPart.brief;
  let before: string | undefined;
  let after: string | undefined;
  let last: string | undefined;
  let seen = false;
  for (const b of slides) {
    if (seen && after === undefined) after = b;
    if (b === cur) { before = last; seen = true; }
    last = b;
  }
  const first = cur === firstPart.brief;
  const go = (slide: string | undefined, extra: Record<string, unknown> = {}): Record<string, unknown> => (slide === undefined ? {} : { onPress: { action: 'select_slide', option: id, slide, ...extra } });
  const ref = (role: string, b: string): Ref => P.ref(idx(role, b) as number);
  const shown = concepts.find((c) => c.b === cur);
  const nodes: PropsNode[] = [
    ...(shown ? [
      imageNode(`${id}-gal-image`, `report-${id}-gal-image`, L.galImage, `concepts.${id}.${shown.k}`, { action: 'picture_failed', option: id, slide: shown.b }),
      node('Text', { key: `${id}-gal-caption`, testID: `report-${id}-gal-caption`, className: L.galCaption }, [ref('gal.caption', shown.b)]),
      ...(shown.bp ? [node('Button', { key: `${id}-gal-bp`, testID: `report-${id}-gal-bp`, className: L.galHint, accessibilityRole: 'button', ...go(shown.b, { blueprint: true }) }, [
        node('Text', { key: `${id}-gal-bp-text`, className: L.galHintText }, [ref('bp.button', shown.b.replace('GAL.', 'BP.'))]),
        galChev(`${id}-gal-bp-chev`),
      ])] : []),
      node('Button', { key: `${id}-gal-dock`, testID: `report-${id}-gal-dock`, className: L.galDock, accessibilityRole: 'button', accessibilityLabel: P.ref(P.one('gal.dock') as number), ...go(firstPart.brief) },
        pictured ? [pictureNode(id, `${id}-gal-dock-image`, `report-${id}-gal-dock-image`, L.thumbImage)] : []),
    ] : [
      node('Button', { key: `${id}-gal-concepts`, testID: `report-${id}-gal-concepts`, className: L.galHint, accessibilityRole: 'button', ...go(concepts[0]?.b) }, [
        node('Text', { key: `${id}-gal-concepts-text`, className: L.galHintText }, [P.ref(P.one('gal.concepts') as number)]),
        galChev(`${id}-gal-concepts-chev`),
      ]),
    ]),
    node('Button', { key: `${id}-gal-prev`, testID: `report-${id}-gal-prev`, className: `${L.galNav} ${L.galPrev}`, accessibilityRole: 'button', accessibilityLabel: P.ref(P.one('gal.prev') as number), disabled: before === undefined, accessibilityState: { disabled: before === undefined }, ...go(before) }, [
      node('Icon', { key: `${id}-gal-prev-icon`, icon: 'ChevronLeft', size: BACK.size, color: BACK.color, 'aria-hidden': true }),
    ]),
    node('Button', { key: `${id}-gal-next`, testID: `report-${id}-gal-next`, className: `${L.galNav} ${L.galNext}`, accessibilityRole: 'button', accessibilityLabel: P.ref(P.one('gal.next') as number), disabled: after === undefined, accessibilityState: { disabled: after === undefined }, ...go(after) }, [
      node('Icon', { key: `${id}-gal-next-icon`, icon: 'ChevronRight', size: BACK.size, color: BACK.color, 'aria-hidden': true }),
    ]),
    node('Text', { key: `${id}-gal-count`, testID: `report-${id}-gal-count`, className: L.galCount, accessibilityLiveRegion: 'polite', accessibilityLabel: ref(first ? 'gal.slide.first' : 'gal.slide', cur) }, [ref('gal.count', cur)]),
  ];
  const sheet = shown?.bp && ui.blueprint?.[id] === true ? node('View', { key: `${id}-bp-sheet`, testID: `report-${id}-bp-sheet`, className: L.blueprintList },
    shown.blueprints.map(({ j, asset }) => node('View', { key: `${id}-bp-${j}`, testID: `report-${id}-bp-${j}` }, [
      imageNode(`${id}-bp-${j}-image`, `report-${id}-bp-${j}-image`, L.blueprintImage, `concepts.${id}.${shown.k}.blueprints.${j}`, { action: 'picture_failed', option: id, slide: shown.b, blueprint: asset }),
      node('Text', { key: `${id}-bp-${j}-alt`, className: L.blueprintAlt }, [{ derived: `concepts.${id}.${shown.k}.blueprints.${j}.alt` }]),
    ]))) : null;
  return { first, nodes, sheet, region };
}

function option(s: PageSection, ui: ReportUi, expanded: boolean, sheetMode: boolean, heart: HeartState | null, pictured: boolean, cs?: PageConcept[], side?: PageSide, inCard = false): { node: PropsNode; detail: PropsNode | null; detailBar: PropsNode | null; picture: PropsNode | null } {
  const P = picker(s);
  const id = s.id;
  const openPanel = ui.panel[id] ?? null;
  const gal = gallery(s, P, ui, cs, pictured);
  if (gal !== null && !gal.first) P.mark('tag');
  const isOpen = (name: PanelName): boolean => expanded || openPanel === name;
  /** The tile's See details button: closed label `<pre>.button`, open label `<pre>.panel.hide`; the count chip unless its count is pending. */
  const opener = (pre: PanelName): PropsNode[] => {
    if (!P.has(`${pre}.button`)) return []; // task-484 (MF-106): no details panel on this option (Options 4 to 8 draw the frame only), so no opener
    if (expanded) { P.mark(`${pre}.button`); P.mark(`${pre}.suffix`); if (pre === 'size') P.mark('size.count'); return []; } // OUTPUT fold CR MED-1: no opener, no count chip (web parity); task-138: nor its spoken suffix
    const open = openPanel === pre;
    const label = open ? `${pre}.panel.hide` : `${pre}.button`;
    P.mark(open ? `${pre}.button` : `${pre}.panel.hide`); // the other label of the same opener
    const count = pre === 'size' ? P.part('size.count') : undefined;
    // task-138 (MF-141; PLAN-138-v2 section 3.1, T15): a renovation tile's See details is spoken by its suffix part, whose text the server built as the button
    // words and the option's suffix ("See details: Back"); the suffix is never drawn.
    const sfx = P.one(`${pre}.suffix`);
    if (sfx !== undefined) P.used.add(sfx);
    return [node('Button', {
      key: `${id}-${pre}-open`, testID: `report-${id}-${pre}-open`, className: open ? `${L.pill} ${L.pillOpen}` : L.pill, accessibilityRole: 'button',
      accessibilityState: { expanded: open }, onPress: { action: 'toggle_panel', option: id, panel: pre }, ...(sfx === undefined || open ? {} : { accessibilityLabel: P.ref(sfx) }), // task-138 (dated 2026-12-20; route ruling Sonnet-Route-138-C2): the suffix names the closed button only (the open label is Hide details)
    }, [
      ...P.text(label, `${id}-${pre}-open-label`, L.pillText),
      ...(count && !isPending(count) ? P.text('size.count', `${id}-size-count`, L.count) : []),
    ])];
  };
  const hide = (pre: PanelName): PropsNode[] => {
    if (expanded) { P.mark(`${pre}.panel.hide`); return []; }
    return [node('Button', {
      key: `${id}-${pre}-hide`, testID: `report-${id}-${pre}-hide`, className: L.hide, accessibilityRole: 'button',
      onPress: { action: 'toggle_panel', option: id, panel: pre },
    }, P.text(`${pre}.panel.hide`, `${id}-${pre}-hide-label`, L.hideText))];
  };
  // task-132 (MF-119 C2; RR-0632; plan 2.5): the Option 4 Suite Size box carries its own See details (unit.button), which opens the size panel, so the
  // box sits in the pair (not wide); its open label is the size panel's Hide, as on the size tile. unit.button is marked in every state (done() throws on
  // an unplaced part); with no unit.button (Option 3) the tile stays wide with no opener.
  const unitOpener = (): PropsNode[] => {
    if (!P.has('unit.button')) return [];
    P.mark('unit.button');
    if (expanded || !P.has('size.button')) return [];
    const open = openPanel === 'size';
    return [node('Button', {
      key: `${id}-unit-open`, testID: `report-${id}-unit-open`, className: open ? `${L.pill} ${L.pillOpen}` : L.pill, accessibilityRole: 'button',
      accessibilityState: { expanded: open }, onPress: { action: 'toggle_panel', option: id, panel: 'size' },
    }, P.text(open ? 'size.panel.hide' : 'unit.button', `${id}-unit-open-label`, L.pillText))];
  };
  const tiles: PropsNode[] = [tile(s, P, 'size', false, opener('size')), tile(s, P, 'cost', false, opener('cost'))];
  if (P.has('unit.value')) tiles.push(tile(s, P, 'unit', !P.has('unit.button'), unitOpener()));
  const panels: PropsNode[] = [];
  if (isOpen('size') && P.has('size.button')) panels.push(node('View', { key: `${id}-size-panel`, testID: `report-${id}-size-panel`, className: L.panel }, [
    ...P.text('size.panel.h', `${id}-size-h`, L.panelH),
    ...P.text('size.panel.why', `${id}-size-why`, L.panelP),
    ...P.text('size.panel.notes_h', `${id}-size-notes-h`, L.panelH5),
    ...notesList(s, P, id),
    ...P.text('size.panel.all', `${id}-size-all`, L.panelH5),
    ...P.rows('size.row.label', 'size.row.value', `${id}-size-row`, L.row, L.rowLabel, L.rowValue, L.row, { role: 'size.row.sub', col: L.factValueCol, cls: L.rowSub }),
    ...bylawList(s, P, ui.chip?.[id]),
    ...P.text('size.panel.ver', `${id}-size-ver`, L.panelVer),
    ...hide('size'),
  ]));
  if (isOpen('cost') && P.has('cost.button')) panels.push(node('View', { key: `${id}-cost-panel`, testID: `report-${id}-cost-panel`, className: L.panel }, [
    ...P.text('cost.panel.h', `${id}-cost-h`, L.panelH),
    ...P.rows('cost.row.label', 'cost.row.value', `${id}-cost-row`, L.row, L.rowLabel, L.rowValue),
    ...P.text('cost.panel.note', `${id}-cost-note`, L.panelNote),
    ...P.text('cost.panel.ver', `${id}-cost-ver`, L.panelVer),
    ...hide('cost'),
  ]));
  // A closed panel's parts are part of the view but not drawn until opened: mark them so the totality check holds for the closed tree.
  if (!isOpen('size')) for (const r of ['size.panel.h', 'size.panel.why', 'size.panel.notes_h', 'size.panel.all', 'size.panel.ver']) P.mark(r);
  // task-522 (MF-127 commit 2): every size.panel.notes part of a closed panel is marked, not the first only (the notes are a list).
  // task-520 (MF-125): and every By-laws that apply part of a closed panel (the list is in the size sheet).
  if (!isOpen('size')) s.parts.forEach((p, i) => { if (p.role === 'size.row.label' || p.role === 'size.row.value' || p.role === 'size.row.sub' || p.role === 'size.panel.notes' || p.role.startsWith('bylaws.')) P.used.add(i); });
  if (!isOpen('cost')) for (const r of ['cost.panel.h', 'cost.panel.note', 'cost.panel.ver']) P.mark(r);
  if (!isOpen('cost')) s.parts.forEach((p, i) => { if (p.role === 'cost.row.label' || p.role === 'cost.row.value') P.used.add(i); });

  const howOpen = expanded || ui.how[id] === true;
  const how = P.part('bigger.how');
  // task-553 (MF-140; RR-1192 item 3, RR-1195; draft v4 candidate 5 :1836-1841): the How? detail is the Building bigger sheet: the title (in the body only
  // when details are inline; in sheet mode it heads the See details bar), the numbered steps with their glyphs and the note.
  const steps = how && howOpen ? node('View', { key: `${id}-how-steps`, testID: `report-${id}-how-steps` }, [
    ...(sheetMode ? [] : P.text('bigger.how.h', `${id}-how-h`, L.panelH, { role: 'header' })),
    ...notesList(s, P, id, 'bigger.how.steps', 'how', STEP_GLYPHS),
    ...P.text('bigger.how.note', `${id}-how-note`, L.howSteps),
  ]) : null;
  const qa: PropsNode[] = [node('View', { key: `${id}-bigger`, testID: `report-${id}-bigger`, className: L.qa }, [
    ...P.text('bigger.q', `${id}-bigger-q`, L.qaQ, { role: 'header' }),
    node('View', { key: `${id}-bigger-row`, className: L.qaRow }, [
      ...P.text('bigger.answer', `${id}-bigger-answer`, L.qaAnswer),
      ...(how && !expanded ? [node('Button', {
        key: `${id}-how`, testID: `report-${id}-how`, className: howOpen ? `${L.how} ${L.pillOpen}` : L.how, accessibilityRole: 'button',
        accessibilityState: { expanded: howOpen }, onPress: { action: 'toggle_how', option: id },
      }, P.text('bigger.how', `${id}-how-label`, L.pillText))] : []),
    ]),
    ...(steps && !sheetMode ? [steps] : []),
  ])];
  if (how && expanded) P.mark('bigger.how');
  // task-553 (MF-140): while How? is closed every steps part, the title and the note are marked (prior: the first steps part only).
  if (how && !howOpen) s.parts.forEach((p, i) => { if (p.role === 'bigger.how.steps' || p.role === 'bigger.how.h' || p.role === 'bigger.how.note') P.used.add(i); });
  // the title is also marked whenever the body does not draw it (sheet mode: the bar draws it only while How? is the open detail).
  if (how && sheetMode) P.mark('bigger.how.h');
  // task-532 (MF-131; B5 :155 .qa + .qa): the neighbours question follows Can you build bigger?, so it carries the hairline between questions.
  if (P.has('nbr.q')) qa.push(node('View', { key: `${id}-nbr`, testID: `report-${id}-nbr`, className: `${L.qa} ${L.qaNext}` }, [
    ...P.text('nbr.q', `${id}-nbr-q`, L.qaQ, { role: 'header' }),
    ...P.text('nbr.answer', `${id}-nbr-answer`, L.qaAnswer),
    ...(P.has('nbr.recent') ? [node('View', { key: `${id}-nbr-recent`, className: L.recent }, [
      ...P.text('nbr.recent', `${id}-nbr-recent-text`, L.recentText),
      // task-519 (MF-122): the phone is a touch screen, so it draws Swipe (nbr.scroll, the pointer word, is a declared unshown role) with the chevron; both hidden from assistive tech.
      node('View', { key: `${id}-nbr-swipe-row`, className: L.swipeRow, accessibilityElementsHidden: true, importantForAccessibility: 'no-hide-descendants' }, [
        ...P.text('nbr.swipe', `${id}-nbr-swipe`, L.swipe),
        node('Svg', { key: `${id}-nbr-chevron`, viewBox: '0 0 24 24', width: L.chevronSize, height: L.chevronSize }, [
          node('SvgLine', { key: `${id}-nbr-chevron-a`, x1: '9', y1: '6', x2: '15', y2: '12', stroke: H.soft, strokeWidth: '2' }),
          node('SvgLine', { key: `${id}-nbr-chevron-b`, x1: '15', y1: '12', x2: '9', y2: '18', stroke: H.soft, strokeWidth: '2' }),
        ]),
      ]),
    ])] : []),
    ...strip(s, P),
  ]));

  // task-532 (MF-131; B5 :86, :94-98, :499-500; fe.63): the title row first (the label until task-485's number badge, the title as the header, the heart at
  // its right), the heart's lines under it, then the picture (its tag and caption; the label and title no longer drawn on it), then the body.
  // task-485 (MF-130; RR-1018 item 3, B5 :96): with a number part the title row leads with the 28 px badge holding it, and the label part is the badge's
  // spoken name (shown on the web as a visually hidden word; the phone has no hidden text, so it is the accessibilityLabel). Without one the label stays.
  // The picture box (RR-0989): the option's Image and its caption chip only when the server sent a picture (the caption is the image's own words, the
  // page text the server attached); with none, the box is the ruled empty state (MF-38: no figure, no caption). No ground strip.
  const ni = P.one('number');
  const li = P.one('label');
  if (ni !== undefined) { P.used.add(ni); if (li !== undefined) P.used.add(li); }
  const badge = ni === undefined ? [] : [node('View', { key: `${id}-badge`, testID: `report-${id}-badge`, className: L.badge28, accessible: true, ...(li === undefined ? {} : { accessibilityLabel: P.ref(li) }) }, [
    node('Text', { key: `${id}-number`, className: L.badgeNumber, 'aria-hidden': true }, [P.ref(ni)]),
  ])];
  // task-565 (MF-153 C2; plan 5.4): the picture box is built once; for the option the host shows (inCard) it moves whole, with its caption and gallery
  // controls, into the picture card (report-card, cardProps) until task-575 draws the model there; every other option keeps it in its section.
  const picture = node('View', { key: `${id}-picture`, testID: `report-${id}-picture`, className: L.picture, ...(gal ? { accessibilityLabel: P.ref(gal.region) } : {}) }, [
    ...(gal === null || gal.first ? [
      ...(pictured ? [pictureNode(id, `${id}-image`, `report-${id}-image`, L.pictureImage)] : []),
      ...P.text('tag', `${id}-tag`, L.tag),
      ...(pictured ? [node('Text', { key: `${id}-caption`, testID: `report-${id}-caption`, className: L.caption }, [{ derived: `images.${id}.caption` }])] : []),
    ] : []),
    ...(gal ? gal.nodes : []),
  ]);
  const out = node('View', { key: id, testID: `report-${id}`, className: L.option }, [
    node('View', { key: `${id}-title-row`, testID: `report-${id}-title-row`, className: L.optionHead }, [
      ...badge,
      node('View', { key: `${id}-title-text`, className: L.optionHeadText }, [
        ...(ni === undefined ? P.text('label', `${id}-label`, L.optionLabel) : []),
        ...P.text('title', `${id}-title`, L.optionTitle, { role: 'header' }),
      ]),
      ...heartButton(s, P, heart),
    ]),
    ...heartNotes(id, heart),
    ...(inCard ? [] : [picture]),
    node('View', { key: `${id}-body`, className: L.optionBody }, [
      ...lotView(s, P),
      ...faces(s, P, side),
      ...P.text('spec_label', `${id}-spec`, L.specLabel),
      node('View', { key: `${id}-tiles`, className: L.tiles }, tiles),
      ...(sheetMode ? [] : panels),
      ...(P.has('var_label') ? [node('View', { key: `${id}-vars`, className: L.vars }, [...P.text('var_label', `${id}-var`, L.varLabel), ...qa])] : []), // task-484: Options 4 to 8 carry no variances block yet
    ]),
  ]);
  const detail = sheetMode ? (panels[0] ?? steps ?? gal?.sheet ?? null) : null;
  // task-532 (MF-131; B5 :1810-1835 .ds-bar): the See details bar, a tree of its own the host draws above the scrolling body: Back (close_detail, spoken as
  // detail.back), the option's title part (the picker shows a part twice) and the open panel's heading part (How? heads with its question).
  // task-553 (MF-140): How? heads with its sheet title (bigger.how.h) when the option has one, else with its question (prior: the question always).
  const head = openPanel !== null && panels.length !== 0 ? `${openPanel}.panel.h` : panels.length === 0 && steps === null && gal?.sheet ? 'bp.button' : P.has('bigger.how.h') ? 'bigger.how.h' : 'bigger.q';
  const detailBar = detail === null ? null : node('SafeAreaView', { key: `${id}-detail-top`, className: L.detailTop, edges: { top: 'additive' } }, [
    node('View', { key: `${id}-detail-bar`, testID: 'report-detail-bar', className: L.detailBar }, [
      backButton(`${id}-detail-back`, 'report-detail-back', 'close_detail', 'detail.back'),
      node('View', { key: `${id}-detail-head`, className: L.detailHead }, [
        ...P.text('title', `${id}-detail-title`, L.detailOption),
        ...P.text(head, `${id}-detail-h`, L.detailH, { role: 'header' }),
      ]),
    ]),
  ]);
  P.done();
  return { node: out, detail, detailBar, picture: inCard ? picture : null };
}

/** A See details tree and its bar (task-532: the bar is the host's fixed header of the full-height page). */
type Detail = { detail: PropsNode; bar: PropsNode | null };

/**
 * task-556 (MF-144, PLAN-556-v5 sections 3.5 and 3.6; RR-1228; the phone report mock v24 question form .q10; Spec 90 section 9 touch targets): the house
 * details section, drawn in place of the six renovation options while the server sends house_details_open. Existing house, the prompt, then the form: the
 * footprint input (numeric keypad, the unit beside it), the storeys stepper (Fewer storeys and More storeys by index over the server's list; the shown label
 * is the server's text, a derived ref; the ends disable by comparison with the first index and with no next item), the basement choice (selected state),
 * the line the host sets (a part of this section, a polite live region) and Add details (busy and disabled while a submit runs or once locked). Every
 * part is placed. No maths: comparisons and look-ups only.
 */
function houseDetails(s: PageSection, P: ReturnType<typeof picker>, house: PageHouse | undefined, hu: HouseUi): PropsNode {
  const items = house?.storeys ?? [];
  const idx = hu.index ?? house?.start ?? 0;
  const shown = items[idx] !== undefined;
  const atFirst = !shown || idx === 0;
  const atLast = !shown || items.findIndex((_x, k) => k > idx) < 0;
  const off = hu.busy || hu.locked;
  const ref = (role: string): Ref => { const i = P.one(role); if (i === undefined) throw new Error(`ReportBinding: house_details has no ${role} part`); P.used.add(i); return P.ref(i); };
  const step = (role: string, act: string, name: string, icon: string, disabled: boolean): PropsNode =>
    node('Button', { key: `${s.id}-${act}`, testID: `report-house-${name}`, className: L.houseStep, accessibilityRole: 'button', accessibilityLabel: ref(role), accessibilityState: { disabled }, disabled, onPress: { action: act } }, [
      node('Icon', { key: `${s.id}-${act}-icon`, icon, size: BACK.size, color: BACK.color, 'aria-hidden': true }),
    ]);
  const choice = (b: HouseBasementChoice): PropsNode => {
    const on = hu.basement === b;
    return node('Button', { key: `${s.id}-basement-${b}`, testID: `report-house-basement-${b}`, className: on ? L.houseChoiceOn : L.houseChoiceOff, accessibilityRole: 'button', accessibilityState: { selected: on, disabled: off }, disabled: off, onPress: { action: 'house_basement', value: b } }, [
      node('Text', { key: `${s.id}-basement-${b}-text`, className: on ? L.houseChoiceOnText : L.houseChoiceOffText }, [ref(`basement.${b}`)]),
    ]);
  };
  const lineRole = hu.line !== null && HOUSE_LINES.includes(hu.line) ? `line.${hu.line}` : null;
  for (const l of HOUSE_LINES) if (`line.${l}` !== lineRole) P.mark(`line.${l}`);
  return node('View', { key: s.id, testID: `report-${s.id}`, className: L.box }, [
    ...P.text('heading', `${s.id}-heading`, L.boxTitle, { role: 'header' }),
    ...P.text('body', `${s.id}-body`, L.boxBody),
    node('View', { key: `${s.id}-form`, testID: 'report-house-form', className: L.houseForm }, [
      ...P.text('form.h', `${s.id}-form-h`, L.houseFormH, { role: 'header' }),
      node('View', { key: `${s.id}-footprint`, className: L.houseField }, [
        ...P.text('footprint.label', `${s.id}-footprint-label`, L.houseLabel),
        node('View', { key: `${s.id}-footprint-row`, className: L.houseInputRow }, [
          node('Input', { key: `${s.id}-footprint-input`, testID: 'report-house-footprint', className: L.houseInput, value: hu.text, onChangeText: { action: 'house_footprint' }, inputMode: 'numeric', placeholder: ref('footprint.placeholder'), placeholderTextColor: H.soft, accessibilityLabel: ref('footprint.input'), editable: !off }),
          ...P.text('footprint.unit', `${s.id}-footprint-unit`, L.houseUnit),
        ]),
      ]),
      node('View', { key: `${s.id}-storeys`, className: L.houseField }, [
        ...P.text('storeys.label', `${s.id}-storeys-label`, L.houseLabel),
        node('View', { key: `${s.id}-stepper`, className: L.houseStepper, role: 'group' }, [
          step('storeys.fewer', 'house_fewer', 'fewer', 'Minus', atFirst || off),
          node('Text', { key: `${s.id}-storeys-value`, testID: 'report-house-storeys', className: L.houseStoreys, accessibilityLiveRegion: 'polite' }, shown ? [{ derived: `house.storeys.${String(idx)}.label` }] : []),
          step('storeys.more', 'house_more', 'more', 'Plus', atLast || off),
        ]),
      ]),
      node('View', { key: `${s.id}-basement`, className: L.houseField }, [
        ...P.text('basement.label', `${s.id}-basement-label`, L.houseLabel),
        node('View', { key: `${s.id}-choices`, className: L.houseChoices, role: 'group' }, HOUSE_BASEMENTS.map(choice)),
      ]),
      node('Text', { key: `${s.id}-line`, testID: 'report-house-line', className: L.houseLine, accessibilityLiveRegion: 'polite' }, lineRole === null ? [] : [ref(lineRole)]),
      node('Button', { key: `${s.id}-submit`, testID: 'report-house-submit', className: L.houseSubmit, accessibilityRole: 'button', accessibilityState: { disabled: off, busy: hu.busy }, disabled: off, onPress: { action: 'house_submit' } },
        P.text('submit', `${s.id}-submit-text`, L.houseSubmitText)),
    ]),
  ]);
}

function section(s: PageSection, ui: ReportUi, expanded: boolean, sheetMode: boolean, details: Detail[], heart: HeartState | null, pictured: Set<string>, concepts?: PageView['concepts'], sides?: PageView['sides'], house?: PageView['house'], card?: PropsNode[], shownId?: string | null): PropsNode {
  const P = picker(s);
  let out: PropsNode;
  switch (s.kind) {
    case 'option': {
      const o = option(s, ui, expanded, sheetMode, heart, pictured.has(s.id), concepts?.[s.id], sides?.[s.id], card !== undefined && s.id === shownId);
      if (o.detail) details.push({ detail: o.detail, bar: o.detailBar });
      if (o.picture && card) card.push(o.picture); // task-565 C2: the shown option's picture, for the picture card
      return o.node;
    }
    case 'title': {
      // task-532 (MF-131; B5 :350, :653-654, :1088; RR-1009, RR-1010): the title row of the cover: the house mark (the loading cover's drawing,
      // data.derived.mark, hidden from assistive tech) then the title, which wraps beside it; the TM is a nested Text of the screen content (build.tm).
      const title = P.text('title', `${s.id}-title`, L.title, { role: 'header' });
      // task-132 (MF-119 C3; RR-1018, its 2026-12-09 note): the amber "Report" is a nested Text of its own part (title.accent), before the TM.
      for (const t of title) t.children.push(...P.text('title.accent', `${s.id}-title-accent`, L.titleAccent), node('Text', { key: `${s.id}-tm`, className: L.titleTm }, [{ content: 'build.tm' }]));
      out = node('View', { key: s.id, className: L.coverHead }, [
        node('View', { key: `${s.id}-mark`, testID: 'report-cover-mark', className: L.coverMark, 'aria-hidden': true }, [
          node('SvgXml', { key: `${s.id}-mark-svg`, xml: { derived: 'mark' }, width: '100%', height: '100%' }),
        ]),
        ...title,
      ]);
      break;
    }
    case 'address':
      out = node('View', { key: s.id }, P.line(P.at('address'), `${s.id}-address`, L.address)); // task-484: number, space, street, city
      break;
    case 'summary': {
      // MF-83 (FE-41): options at a glance; every text is a part ref (the option's own built part). Mobile shows text only: no jump yet (no scroll host).
      const ids = [...new Set(s.parts.flatMap((p) => (p.option === undefined ? [] : [p.option])))];
      const cell = (o: string, role: string, cls: string, extra: Record<string, unknown> = {}): PropsNode[] => {
        const i = s.parts.findIndex((p) => p.option === o && p.role === role);
        if (i < 0) return [];
        P.used.add(i);
        return [node('Text', { key: `${s.id}-${o}-${role}`, className: isPending(s.parts[i]) ? `${cls} ${REPORT_PENDING}` : cls, ...extra }, [P.ref(i)])];
      };
      // task-532 (MF-131; B5 :371-383): the page form, three across in one wrapping list (the sheet keeps the row form, optionsBody).
      out = node('View', { key: s.id, testID: `report-${s.id}`, className: L.summary }, [
        ...P.text('heading', `${s.id}-heading`, L.summaryHeading, { role: 'header' }),
        node('View', { key: `${s.id}-list`, className: L.glanceList }, summaryItems(s, P, ids, cell, 'page', pictured)),
      ]);
      // task-521 (MF-126): the list heading and Close are placed by the options sheet tree (optionsBody), not on the page.
      P.mark('list.heading');
      P.mark('close');
      break;
    }
    case 'house_details': // task-556 (MF-144): the house details form, in place of the six renovation options while house_details_open
      out = houseDetails(s, P, house, ui.house ?? HOUSE_UI_EMPTY);
      break;
    case 'lot_size':
      out = node('View', { key: s.id, testID: `report-${s.id}`, className: L.box }, [
        ...P.text('title', `${s.id}-title`, L.boxTitle, { role: 'header' }),
        ...P.text('body', `${s.id}-body`, L.boxBody),
        node('Button', { key: `${s.id}-open`, testID: 'report-lot-size-open', className: L.boxButton, accessibilityRole: 'button', onPress: { action: 'open_sheet' } },
          P.text('button', `${s.id}-button`, L.boxButtonText)),
      ]);
      break;
    case 'ad':
      if (!s.ad) throw new Error(`ReportBinding: ad section ${s.id} has no ad`);
      out = node('View', { key: s.id, testID: `report-${s.id}`, className: L.ad, accessibilityLabel: { part: `${s.id}.ad.disclosure` } }, [
        node('Text', { key: `${s.id}-disclosure`, className: L.adLabel }, [{ part: `${s.id}.ad.disclosure` }]),
        node('Text', { key: `${s.id}-value`, className: L.adValue }, [{ part: `${s.id}.ad.value` }]),
      ]);
      break;
    case 'coming_soon':
      out = node('View', { key: s.id, testID: `report-${s.id}` }, [...P.text('heading', `${s.id}-heading`, L.h2, { role: 'header' }), node('View', { key: `${s.id}-list`, className: L.list }, P.texts('items', `${s.id}-item`, L.listItem))]);
      break;
    case 'lot_facts':
      out = node('View', { key: s.id, testID: `report-${s.id}` }, [
        ...P.text('heading', `${s.id}-heading`, L.h2, { role: 'header' }),
        node('View', { key: `${s.id}-box`, className: L.facts }, P.groupRows('row.label', 'row.value', `${s.id}-row`, L.factRow, L.factLabel, L.factValue, L.factRowFirst, { role: 'row.source', col: L.factValueCol, cls: L.factSource })),
      ]);
      break;
    case 'legal':
      out = node('View', { key: s.id, testID: `report-${s.id}` }, P.text('line', `${s.id}-line`, L.legal));
      break;
    case 'footer':
      // task-532 (MF-131; B5 :216-219, :1598-1604): the links first (Terms of Service, Privacy Policy, Help & Support: the closed open_page action of the
      // Account binding, RR-0525, RR-0526, reused pending the operator, plan open item 8), then change, sources (the date), copyright. Prior order:
      // sources, change, copyright, with no links.
      out = node('View', { key: s.id, testID: `report-${s.id}`, className: L.footer }, [
        node('View', { key: `${s.id}-links`, className: L.footerLinks }, (['terms', 'privacy', 'help'] as const).map((page) =>
          node('Button', { key: `${s.id}-${page}`, testID: `report-footer-${page}`, className: L.footerLink, accessibilityRole: 'link', onPress: { action: 'open_page', page } }, [
            node('Text', { key: `${s.id}-${page}-label`, className: L.footerLinkText }, [{ content: `footer.${page}` }]),
          ]))),
        ...P.text('change', `${s.id}-change`, L.footerText),
        ...P.text('sources', `${s.id}-sources`, L.footerText),
        // task-132 (MF-119 C3; RR-1001 item 6, RR-1016, RR-1018; c5:1601-1602): the legal sentence and the Sources line, before the copyright.
        ...P.text('legal', `${s.id}-legal`, L.footerText),
        ...P.text('sources.text', `${s.id}-sources-text`, L.footerText),
        ...P.text('copyright', `${s.id}-copyright`, L.footerText),
      ]);
      break;
    default:
      throw new Error(`ReportBinding: unknown section kind ${s.kind} (${s.id})`);
  }
  P.done();
  return out;
}

/** MF-83 (FE-41): the summary's option items, one View per option, its label, title and size line (the cells the caller places). task-521 (MF-126; fe.31)
 *  and task-532 (MF-131, dated 2026-12-09; prior text: ONE item form, drawn on the page and in the options sheet): one set of parts, two class sets. The
 *  page form (B5 :371-383) is a tile of the three-across glance: label, title on two lines over a reserved 32, max, then value and unit in one bold block;
 *  the sheet form keeps the row (label, title, then max, value and unit on one line). */
type Cell = (o: string, role: string, cls: string, extra?: Record<string, unknown>) => PropsNode[];
// task-485 (MF-130; RR-1004, RR-1018; the card's RR-1017 note; B5 :294-295, :375): every option item carries a tile: on the page a full-width 56 px tile
// above the label (BUILD_STAGE_LAYOUT.cellThumb, the loading cover's own class, by reference), in the options sheet a 72 x 52 tile at the row's left. A
// tile holds the option's picture when the server sent one; with none it is the tile's empty background, with no words.
const thumb = (o: string, at: string, cls: string, pictured: Set<string>): PropsNode =>
  node('View', { key: `${at}-${o}-thumb`, testID: `report-${at}-${o}-thumb`, className: cls }, pictured.has(o) ? [pictureNode(o, `${at}-${o}-thumb-image`, `report-${at}-${o}-thumb-image`, L.thumbImage)] : []);
function summaryItems(s: PageSection, P: ReturnType<typeof picker>, ids: string[], cell: Cell, form: 'page' | 'sheet', pictured: Set<string>, at = s.id): PropsNode[] {
  if (form === 'page') return ids.map((o) => node('View', { key: `${at}-${o}`, testID: `report-${at}-${o}`, className: L.glanceItem }, [
    thumb(o, at, BUILD_STAGE_LAYOUT.cellThumb, pictured),
    ...cell(o, 'item.label', L.glanceLabel), ...cell(o, 'item.title', L.glanceTitle, { numberOfLines: GLANCE.titleLines }), ...cell(o, 'item.max', L.glanceMax),
    node('View', { key: `${at}-${o}-size`, className: L.glanceValueRow }, [...cell(o, 'item.value', L.glanceValue), ...cell(o, 'item.unit', L.glanceValue)]),
  ]));
  // the sheet row (prior class kept as text: summaryItem, the texts directly in the item): the tile, then the texts beside it
  return ids.map((o) => node('View', { key: `${at}-${o}`, testID: `report-${at}-${o}`, className: L.sheetRow }, [
    thumb(o, at, L.sheetThumb, pictured),
    node('View', { key: `${at}-${o}-text`, className: L.sheetText }, [
      ...cell(o, 'item.label', L.summaryLabel), ...cell(o, 'item.title', L.summaryTitle),
      node('View', { key: `${at}-${o}-size`, className: L.summarySize }, [...cell(o, 'item.max', L.summaryMax), ...cell(o, 'item.value', L.summaryValue), ...cell(o, 'item.unit', L.summaryMax)]),
    ]),
  ]));
}

/** task-521 (MF-126; RR-0867 item 3, RR-0794: draft v3 B-current.html:2079-2085): the phone options sheet body, from the summary's own parts: the list heading
 *  ("8 Possibilities"), the drawn option items in the summary's item form (text rows, no jump: Question 2, ruled) and Close. None when the summary holds no
 *  list heading. Its other parts (the heading and the box parts) are placed by the page tree or are web only. */
function optionsBody(s: PageSection, pictured: Set<string>): PropsNode | null {
  const P = picker(s);
  if (!P.has('list.heading')) return null;
  const ids = [...new Set(s.parts.flatMap((p) => (p.option === undefined ? [] : [p.option])))];
  const cell = (o: string, role: string, cls: string): PropsNode[] => {
    const i = s.parts.findIndex((p) => p.option === o && p.role === role);
    if (i < 0) return [];
    return [node('Text', { key: `options-${o}-${role}`, className: isPending(s.parts[i]) ? `${cls} ${REPORT_PENDING}` : cls }, [P.ref(i)])];
  };
  return node('View', { key: 'options', testID: 'report-options-body', className: L.sheet }, [
    ...P.text('list.heading', 'options-heading', L.sheetTitle, { role: 'header' }),
    node('View', { key: 'options-list', className: L.summary }, summaryItems(s, P, ids, cell, 'sheet', pictured, 'options')),
    node('Button', { key: 'options-close', testID: 'report-options-close', className: L.cancel, accessibilityRole: 'button', onPress: { action: 'close_options' } },
      P.text('close', 'options-close-label', L.cancelText)),
  ]);
}

/** The Add lot size sheet body (H0). MF-19 plan v3 (operator 2026-11-15, amendment "b"): the lot width (frontage) and depth, one ft / m switch and the link to the
 * area form; the 1st input.label and input.placeholder are the width's, the 2nd the depth's. The inputs are read-only, Recalculate and the link are disabled
 * until the sheet mounts the form (MF-48); Cancel closes the sheet. */
function sheetBody(s: PageSection): PropsNode {
  const P = picker(s);
  const idx = (role: string): number[] => s.parts.flatMap((p, i) => (p.role === role ? [i] : []));
  const labels = idx('input.label');
  const phs = idx('input.placeholder');
  const sides = ['width', 'depth'].flatMap((side, k) => {
    const li = labels[k];
    const pi = phs[k];
    if (li !== undefined) P.used.add(li);
    if (pi !== undefined) P.used.add(pi);
    return [
      ...(li === undefined ? [] : [node('Text', { key: `${s.id}-${side}-label`, className: L.inputLabel }, [P.ref(li)])]),
      node('Input', {
        key: `${s.id}-${side}-input`, testID: `report-sheet-${side}`, className: L.input, editable: false, inputMode: 'decimal',
        accessibilityState: { disabled: true }, ...(pi === undefined ? {} : { placeholder: P.ref(pi) }),
      }),
    ];
  });
  const out = node('View', { key: s.id, testID: 'report-sheet', className: L.sheet }, [
    ...P.text('title', `${s.id}-title`, L.sheetTitle, { role: 'header' }),
    ...P.text('body', `${s.id}-body`, L.sheetBody),
    node('View', { key: `${s.id}-record`, className: L.record }, [
      ...P.text('record.label', `${s.id}-record-label`, L.recordLabel),
      ...P.text('record.value', `${s.id}-record-value`, L.recordValue),
    ]),
    ...sides,
    node('View', { key: `${s.id}-units`, className: L.units }, [
      node('Button', { key: `${s.id}-ft`, testID: 'report-sheet-ft', className: L.unitOn, accessibilityRole: 'radio', accessibilityState: { checked: true, disabled: true }, disabled: true },
        P.text('unit.ft', `${s.id}-ft-label`, L.unitOnText)),
      node('Button', { key: `${s.id}-m`, testID: 'report-sheet-m', className: L.unitOff, accessibilityRole: 'radio', accessibilityState: { checked: false, disabled: true }, disabled: true },
        P.text('unit.m', `${s.id}-m-label`, L.unitOffText)),
    ]),
    node('Button', { key: `${s.id}-link`, testID: 'report-sheet-link', className: L.cancel, accessibilityRole: 'link', accessibilityState: { disabled: true }, disabled: true },
      P.text('link', `${s.id}-link-label`, L.cancelText)),
    ...P.text('note', `${s.id}-note`, L.sheetNote),
    node('Button', { key: `${s.id}-submit`, testID: 'report-sheet-submit', className: L.submit, accessibilityRole: 'button', accessibilityState: { disabled: true }, disabled: true },
      P.text('submit', `${s.id}-submit-label`, L.submitText)),
    node('Button', { key: `${s.id}-cancel`, testID: 'report-sheet-cancel', className: L.cancel, accessibilityRole: 'button', onPress: { action: 'close_sheet' } },
      P.text('cancel', `${s.id}-cancel-label`, L.cancelText)),
  ]);
  P.done();
  return out;
}

/** task-565 (MF-153 C5; plan 2 U1, U2, U4, 5.5, 5.6): the top bubble of the shown option, overlaid at the card top (its place and sizes the derived styles
 *  shell.bubbleBox and shell.bubble*, k from the window). The texts are derived refs the host feeds (bubble.title, bubble.size, bubble.cost: the server's
 *  strings, or the roll's frames while it rolls); the binding only picks the structure: the question screen reads report.existing_house with no figures
 *  and no heart; a missing figure (pending or the page's null mark) draws the null mark with no unit and one build.not_evaluated line; the unit word is
 *  build.unit or shell.unit_m2 (Units). The option heart sits beside the title where heartButton draws (the lot's saved option, host state), with its own
 *  testID, no press (the press rules are task-581) and spoken shell.heart.save_named or saved_named with the title. The (i) after the cost label toggles
 *  the one-line note shell.cost_estimate_from_sample, 6 under the bubble. */
export type BubbleShape = { option: string; none: boolean; sizeDash: boolean; costDash: boolean; metric: boolean; noteOpen: boolean };
export function bubbleProps(b: BubbleShape, heart: HeartState | null): PropsNode {
  const nye = !b.none && (b.sizeDash || b.costDash);
  const on = heart !== null && heart.favourite === b.option;
  const heartNode = b.none || heart === null || heart.unloaded ? [] : [node('Button', {
    key: 'bubble-heart', testID: 'report-bubble-heart', className: L.bubbleHeart, accessibilityRole: 'button',
    accessibilityLabel: { text: { content: on ? 'shell.heart.saved_named' : 'shell.heart.save_named' }, vars: { name: { derived: 'bubble.title' } } },
    accessibilityState: { selected: on, disabled: true }, disabled: true, onPress: null,
  }, [node('Icon', { key: 'bubble-heart-icon', icon: 'Heart', size: BUBBLE.heart, color: on ? HEART.on : HEART.off, fill: on ? HEART.on : HEART.none })])];
  const dash = (key: string): PropsNode => node('Text', { key, testID: `report-${key}`, className: L.bubbleDash, style: { derived: 'shell.bubbleFig' }, accessibilityLabel: { content: 'build.not_evaluated' } }, [{ content: 'states.null_value' }]);
  const figs = b.none ? [] : [node('View', { key: 'bubble-figs', testID: 'report-bubble-figs', className: L.bubbleFigs, style: { derived: 'shell.bubbleFigs' } }, [
    node('View', { key: 'bubble-size', className: L.bubbleFig }, [
      b.sizeDash ? dash('bubble-size-dash') : node('View', { key: 'bubble-size-num', className: L.bubbleNum }, [
        node('Text', { key: 'bubble-size-value', testID: 'report-bubble-size', className: L.bubbleFigText, style: { derived: 'shell.bubbleFig' } }, [{ derived: 'bubble.size' }]),
        node('Text', { key: 'bubble-size-unit', testID: 'report-bubble-size-unit', className: L.bubbleUnit, style: { derived: 'shell.bubbleUnit' } }, [{ content: b.metric ? 'shell.unit_m2' : 'build.unit' }]),
      ]),
      node('Text', { key: 'bubble-size-label', testID: 'report-bubble-size-label', className: L.bubbleLabel, style: { derived: 'shell.bubbleLabel' } }, [{ content: 'tile.size.label' }]),
    ]),
    node('View', { key: 'bubble-cost', className: L.bubbleFig }, [
      b.costDash ? dash('bubble-cost-dash') : node('Text', { key: 'bubble-cost-value', testID: 'report-bubble-cost', className: L.bubbleFigText, style: { derived: 'shell.bubbleFig' } }, [{ derived: 'bubble.cost' }]),
      node('View', { key: 'bubble-cost-label-row', className: L.bubbleLabelRow }, [
        node('Text', { key: 'bubble-cost-label', testID: 'report-bubble-cost-label', className: L.bubbleLabel, style: { derived: 'shell.bubbleLabel' } }, [{ content: 'tile.cost.label' }]),
        node('Button', { key: 'bubble-cost-info', testID: 'report-cost-info', className: L.bubbleInfo, style: { derived: 'shell.bubbleInfo' }, accessibilityRole: 'button', accessibilityLabel: { content: 'shell.about_total_build_cost' }, accessibilityState: { expanded: b.noteOpen }, onPress: { action: 'toggle_cost_note' } }, [
          node('Icon', { key: 'bubble-cost-info-icon', icon: 'Info', size: BUBBLE.info, color: BUBBLE.infoColor, 'aria-hidden': true }),
        ]),
      ]),
    ]),
  ])];
  const nyeLine = nye ? [node('Text', { key: 'bubble-nye', testID: 'report-bubble-nye', className: L.bubbleNye, style: { derived: 'shell.bubbleNyeLine' } }, [{ content: 'build.not_evaluated' }])] : [];
  const note = b.noteOpen && !b.none ? [node('View', { key: 'cost-note', testID: 'report-cost-note', className: L.costNote, style: { derived: 'shell.costNote' }, role: 'alert' }, [
    node('Text', { key: 'cost-note-text', className: L.costNoteText }, [{ content: 'shell.cost_estimate_from_sample' }]),
  ])] : [];
  return node('View', { key: `bubble-${b.option}`, testID: 'report-bubble-box', className: L.bubbleBox, style: { derived: 'shell.bubbleBox' } }, [
    node('View', { key: 'bubble', testID: 'report-bubble', className: L.bubble, style: { derived: nye ? 'shell.bubbleWithNye' : 'shell.bubble' } }, [
      node('View', { key: 'bubble-title-row', className: L.bubbleTitleRow, style: { derived: 'shell.bubbleTitleRow' } }, [
        node('Text', { key: 'bubble-title', testID: 'report-bubble-title', className: L.bubbleTitle, style: { derived: 'shell.bubbleTitle' }, numberOfLines: 1 }, [b.none ? { content: 'report.existing_house' } : { derived: 'bubble.title' }]),
        ...heartNode,
      ]),
      ...figs,
      ...nyeLine,
    ]),
    ...note,
  ]);
}

/** task-565 (MF-153 C2; plan 5.7; the mock's .v10-wmk M:1324-1325): the wordmark in the picture card, the screen content build.wordmark with BLD in the
 *  wordmark amber (accentTail), its sizes the derived style shell.wordmark (reportSizing.ts); never pressable (pointerEvents none) and hidden from assistive
 *  tech (the cover's wordmark is the spoken one). The mock's dead .up class (M:1501) is not ported. */
export function wordmarkProps(): PropsNode {
  return node('Text', { key: 'card-wordmark', testID: 'report-wordmark', className: L.cardWordmark, style: { derived: 'shell.wordmark' }, accentTail: L.cardWordmarkTail, pointerEvents: 'none', 'aria-hidden': true }, [{ content: 'build.wordmark' }]);
}

/** task-565 (MF-153 C2; plan 5.4; the mock's picture card M:1266-1267, M:6528-6549): the picture card between the chip band and the page: a constant key, its
 *  sizes the derived style shell.card (width W - 32, the height by category), the mock's radial gradient as an SvgXml from shell.gradient, the shown option's
 *  picture box filling it (null: the gradient alone) and the wordmark. */
export function cardProps(picture: PropsNode | null): PropsNode {
  return node('View', { key: 'report-card', testID: 'report-card', className: L.shellCard, style: { derived: 'shell.card' } }, [
    node('View', { key: 'report-card-fill', className: L.cardFill, pointerEvents: 'none', 'aria-hidden': true }, [
      node('SvgXml', { key: 'report-card-gradient', xml: { derived: 'shell.gradient' }, width: '100%', height: '100%' }),
    ]),
    ...(picture === null ? [] : [{ ...picture, props: { ...picture.props, className: L.cardPicture } }]),
    wordmarkProps(),
  ]);
}

/** The page tree and the sheet body tree of one view, for the given UI state. task-565 (MF-153 C2): with shown (the option the host shows; null: none) the
 *  picture card tree (card) is built and that option's picture moves into it; with shown undefined (the goldens, the default) card is null and every
 *  picture stays in its section. */
export function reportProps(view: PageView, ui: ReportUi = REPORT_UI_CLOSED, heart: HeartState | null = null, shown?: string | null): { page: PropsNode; sheet: PropsNode | null; detail: PropsNode | null; detailBar: PropsNode | null; options: PropsNode | null; card: PropsNode | null } {
  if (!DETAILS.includes(view.layout.details)) throw new Error(`ReportBinding: unknown layout details ${String(view.layout.details)}`); // OUTPUT fold CR LOW-1
  if (view.layout.details_view !== undefined && !DETAIL_VIEWS.includes(view.layout.details_view)) throw new Error(`ReportBinding: unknown layout details_view ${String(view.layout.details_view)}`);
  const expanded = view.layout.details === EXPANDED;
  const sheetMode = view.layout.details_view === 'sheet' && !expanded;
  const details: Detail[] = [];
  // task-485 (MF-130): the options the server sent a picture for (the host has already dropped an expired or failed one)
  const pictured = new Set(Object.keys(view.images ?? {}));

  const sheets = view.sections.filter((s) => s.kind === 'sheet');
  if (sheets.length > 1) throw new Error('ReportBinding: more than one sheet section');
  // task-484 round 1 fix (grounder G7-2, dated 2026-12-01; plan fold 10 and Question 10 "one content line"): a failed Tracked Lots read draws the
  // heart.unloaded line once, on the first option section; every other section gets no heart state, so it draws nothing.
  const firstOption = view.sections.find((s) => s.kind === 'option')?.id;
  const heartOf = (s: PageSection): HeartState | null => (heart !== null && heart.unloaded && s.id !== firstOption ? null : heart);
  // task-532 (MF-131; B5 :366-383, :1088): the title, address and summary sections are drawn inside one cover card at the head of the column, under the
  // wordmark (the screen content build.wordmark, BLD in the wordmark amber through accentTail); the other sections follow in table order.
  const cardPics: PropsNode[] | undefined = shown === undefined ? undefined : [];
  const drawn = view.sections.filter((s) => s.kind !== 'sheet').map((s) => ({ kind: s.kind, n: section(s, ui, expanded, sheetMode, details, heartOf(s), pictured, view.concepts, view.sides, view.house, cardPics, shown) }));
  const inCover = drawn.filter((d) => COVER_KINDS.includes(d.kind)).map((d) => d.n);
  const cover = inCover.length === 0 ? [] : [node('View', { key: 'cover', testID: 'report-cover', className: L.cover }, [
    node('Text', { key: 'cover-wordmark', className: L.coverWordmark, accentTail: L.coverWordmarkTail, 'aria-hidden': true }, [{ content: 'build.wordmark' }]),
    ...inCover,
  ])];
  const page = node('ScrollView', { key: 'report', testID: 'report-page', className: L.scroll }, [
    node('View', { key: 'report-column', className: L.column, ...(shown === undefined ? {} : { style: { derived: 'shell.column' } }) }, [...cover, ...drawn.filter((d) => !COVER_KINDS.includes(d.kind)).map((d) => d.n)]),
  ]);
  // task-521 (MF-126): the options sheet body, from the summary (none with no summary: no drawn option).
  const summary = view.sections.find((s) => s.kind === 'summary');
  return { page, sheet: sheets[0] ? sheetBody(sheets[0]) : null, detail: details[0]?.detail ?? null, detailBar: details[0]?.bar ?? null, options: summary ? optionsBody(summary, pictured) : null, card: cardPics === undefined ? null : cardProps(cardPics[0] ?? null) };
}

/** A lifecycle state (no page view): the approved text, never a blank or the dash; loading adds a spinner. No new copy (D-6).
 * MF-48 Stage B (operator 2026-11-12 "Ball y", B-4 b; DECISIONS L-2): the error state adds Retry, its text the approved "Try again" (the label is the
 * text, so no accessibilityLabel of its own). */
export function lifecycleProps(state: LifecycleState): PropsNode {
  if (state === 'miss') return missProps();
  if (state === 'error') return errorProps();
  return node('View', { key: 'report-lifecycle', testID: `report-${state}`, className: L.lifecycle }, [
    ...(state === 'loading' ? [node('ActivityIndicator', { key: 'spinner', testID: 'report-spinner', size: 'small', color: H.amber })] : []),
    node('Text', { key: 'message', className: L.lifecycleText, accessibilityRole: 'text' }, [{ content: `states.lifecycle.${state}` }]),
  ]);
}

/**
 * task-480 commit 7 (dated 2026-12-01; item 12; RR-0516 item 2, MORNING-DECISIONS.md:2677, "1 y 2 y ...": the no-report screen is a centred message with no
 * check lines, replacing RR-0492 item 2 for a miss; the accepted mock screen 4, RR-0517 :2681, with the button at the bottom above the navigation bar). Prior
 * shape kept as text: the lifecycle View with the message and Back to search under it (task-317 LOAD.4, RR-0490 "4 B - no report screen"), and a miss after
 * lines drew the lines, the label and the miss end area (checkedProps). Every miss now draws this one tree: the 56 px tile with the document glyph (mock
 * i-doc: the page and two lines, drawn with the Svg kinds as the tick is), the heading (states.lifecycle.miss), the note (miss.note), and Back to search.
 */
const missProps = (): PropsNode => node('View', { key: 'report-lifecycle', testID: 'report-miss', className: L.missScreen }, [
  node('View', { key: 'miss-centre', className: L.missCentre }, [
    node('View', { key: 'miss-tile', className: L.missTile }, [
      node('Svg', { key: 'miss-glyph', viewBox: '0 0 24 24', width: '48', height: '48' }, [
        node('SvgPolygon', { key: 'miss-page', points: '7,3.5 14,3.5 18,7.5 18,20.5 7,20.5', fill: 'none', stroke: H.field, strokeWidth: '1.2' }),
        node('SvgLine', { key: 'miss-line-a', x1: '9.5', y1: '13', x2: '14.5', y2: '13', stroke: H.field, strokeWidth: '1.2' }),
        node('SvgLine', { key: 'miss-line-b', x1: '9.5', y1: '16.5', x2: '12.5', y2: '16.5', stroke: H.field, strokeWidth: '1.2' }),
      ]),
    ]),
    // task-565 C9 (mock .v23-state h2 and p M:2064-2065: one line, cut with an ellipsis): the heading and the note keep one line (the bar title's numberOfLines path)
    node('Text', { key: 'message', className: L.missTitle, accessibilityRole: 'text', role: 'heading', numberOfLines: 1 }, [{ content: 'states.lifecycle.miss' }]),
    node('Text', { key: 'miss-note', className: L.missNote, accessibilityRole: 'text', numberOfLines: 1 }, [{ content: 'miss.note' }]),
    node('Button', { key: 'back-to-search', testID: 'report-back-to-search', className: L.missBack, accessibilityRole: 'button', onPress: { action: 'back' } }, [
      node('Text', { key: 'back-to-search-label', className: L.missBackText }, [{ content: 'back_to_search.text' }]),
    ]),
  ]),
]);

/** task-565 C8 (grounder ruling G-M2-SHELL-REMAINDER item 3; mock screen('err') M:9568-9570): the error screen is the miss screen's column: the 48 alert glyph
 *  (a ring with a mark), the heading, Try again under it. Prior: the lifecycle View with the message 16/24 and Retry, no glyph. */
const errorProps = (): PropsNode => node('View', { key: 'report-lifecycle', testID: 'report-error', className: L.missScreen }, [
  node('View', { key: 'error-centre', className: L.missCentre }, [
    node('View', { key: 'error-tile', className: L.missTile }, [
      node('Svg', { key: 'error-glyph', viewBox: '0 0 24 24', width: '48', height: '48' }, [
        node('SvgPolygon', { key: 'error-ring', points: '12,2.5 18.7,5.3 21.5,12 18.7,18.7 12,21.5 5.3,18.7 2.5,12 5.3,5.3', fill: 'none', stroke: H.field, strokeWidth: '1.2' }),
        node('SvgLine', { key: 'error-mark', x1: '12', y1: '7', x2: '12', y2: '13.5', stroke: H.field, strokeWidth: '1.5' }),
        node('SvgLine', { key: 'error-dot', x1: '12', y1: '16.3', x2: '12', y2: '17.2', stroke: H.field, strokeWidth: '2' }),
      ]),
    ]),
    node('Text', { key: 'message', className: L.missTitle, accessibilityRole: 'text', role: 'heading', numberOfLines: 1 }, [{ content: 'states.lifecycle.error' }]),
    retryButton(),
  ]),
]);

const retryButton = (): PropsNode => node('Button', { key: 'retry', testID: 'report-retry', className: L.retry, accessibilityRole: 'button', onPress: { action: 'retry' } }, [
  node('Text', { key: 'retry-label', className: L.retryText }, [{ content: 'retry.text' }]),
]);

/**
 * task-267 LOAD.2 + task-317 LOAD.4: the loading screen over the server's checked view (data.derived.checked). `lineElapsedMs` is the time since the pick
 * mark (the host passes a number past every delay under Reduce Motion or after Try again: all lines at once). A line shows its verb from delay_ms and its
 * finding from done_ms; the dates line from its delay_ms. The end area is the screen's: none while checking; the ready line and View report (submit) when
 * the lines are done and the report is in; the centred spinner and the loading words while the report is still building; the failure sentence and Try again;
 * the no-report sentence and Back to search. On an ending the host stops the clock, so the lines stay as far as they got (RR-0492 item 2). No Skip (RR-0176)
 * for a lot with no story; on the story stage RR-0176 is superseded by RR-1163 and RR-1166 (task-572 C6: the Skip pill in the bar, backProps).
 */
/** The approved mock's done-line tick (MOCK-LOADING-ENDINGS-v3 .tick: path M5 12.5 l4.5 4.5 L19 7.5), drawn with the existing Svg kinds of the REPORT table (no Icon,
 *  no new component); the stroke is the report-ok green. strokeLinecap is not passed: it is not a declared non-display key (bindings.json). */
const tick = (): PropsNode => node('Svg', { key: 'tick', viewBox: '0 0 24 24', width: '18', height: '18' }, [
  node('SvgLine', { key: 'tick-a', x1: '5', y1: '12.5', x2: '9.5', y2: '17', stroke: H.ok, strokeWidth: '2.25' }),
  node('SvgLine', { key: 'tick-b', x1: '9.5', y1: '17', x2: '19', y2: '7.5', stroke: H.ok, strokeWidth: '2.25' }),
]);

/** task-553 (MF-140; draft v4 candidate 5 :1840, the step glyphs: M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h4, M4 5h16v10H9l-5 4zM8 9h8M8 12h5, M5 12l5 5L20 7):
 *  the three How? step glyphs (document, speech bubble, check), 20 on a 24 grid in report amber-ink, drawn with the existing Svg kinds as the tick and the
 *  miss document are (no Icon, no new component); the line ends are square (strokeLinecap is not a declared non-display key, bindings.json). */
const stepSvg = (key: string, kids: PropsNode[]): PropsNode => node('Svg', { key, viewBox: '0 0 24 24', width: '20', height: '20', accessibilityElementsHidden: true, importantForAccessibility: 'no-hide-descendants' }, kids);
const stepLine = (key: string, x1: string, y1: string, x2: string, y2: string): PropsNode => node('SvgLine', { key, x1, y1, x2, y2, stroke: H.amberInk, strokeWidth: '1.75' });
const STEP_GLYPHS: ReadonlyArray<(key: string) => PropsNode> = [
  (key) => stepSvg(key, [
    node('SvgPolygon', { key: `${key}-page`, points: '7,3 14,3 19,8 19,21 7,21', fill: 'none', stroke: H.amberInk, strokeWidth: '1.75' }),
    stepLine(`${key}-fold-a`, '14', '3', '14', '8'), stepLine(`${key}-fold-b`, '14', '8', '19', '8'),
    stepLine(`${key}-line-a`, '10', '13', '16', '13'), stepLine(`${key}-line-b`, '10', '17', '14', '17'),
  ]),
  (key) => stepSvg(key, [
    node('SvgPolygon', { key: `${key}-bubble`, points: '4,5 20,5 20,15 9,15 4,19', fill: 'none', stroke: H.amberInk, strokeWidth: '1.75' }),
    stepLine(`${key}-line-a`, '8', '9', '16', '9'), stepLine(`${key}-line-b`, '8', '12', '13', '12'),
  ]),
  (key) => stepSvg(key, [stepLine(`${key}-a`, '5', '12', '10', '17'), stepLine(`${key}-b`, '10', '17', '20', '7')]),
];

/** task-480 commit 7 (dated 2026-12-01; items 12 and 13; prior shape kept as text: one View holding the label, the lines, the dates line once its delay came,
 *  then the end area): a miss draws the centred no-report screen (missProps, no lines). Otherwise the label and the lines scroll and the end area is pinned
 *  after the scroll (nothing while checking); the dates line is in the ready block only, under View report (RR-0576). */
/** task-499 W (MF-114; PLAN-499-v4 section 4 W): with `stage` (a story lot, the host passes the hook's stage signal), the stage draws the drawing and its
 *  fixed list (BuildAnimation), so this tree draws only the end area: no label and no server lines beside the stage; the ready line is the report name
 *  (content build.report_name, branded) and then the rest of the server's sentence (data.derived.story.ready.rest, split by the host with readyParts).
 *  task-550 (MF-137; RR-1132, operator, verbatim: "Goes in both.. for some reason we have the title of the report at the bottom but forgot the logo"):
 *  with `stage`, the small Lot Intelligence mark (data.derived.mark, the loading cover's drawing, hidden from assistive tech) comes first, before the
 *  report name, at 1 em of the line (BUILD_STAGE_LAYOUT.readyMark); the plain ready line of a lot with no story is unchanged. */
export function checkedProps(checked: CheckedView, lineElapsedMs: number, screen: Exclude<ReportScreen, 'view'>, stage = false): PropsNode {
  if (screen === 'miss') return missProps();
  const lines: PropsNode[] = [];
  checked.groups.forEach((g, gi) => g.lines.forEach((l, li) => {
    if (stage || lineElapsedMs < l.delay_ms) return;
    const at = `checked.groups.${gi}.lines.${li}`;
    const done = lineElapsedMs >= l.done_ms;
    lines.push(node('View', { key: `line-${g.key}-${l.key}`, testID: `report-line-${g.key}-${l.key}`, className: L.checkLine }, done
      ? [tick(), node('Text', { key: 'text', className: L.checkText }, [{ derived: `${at}.text` }])]
      : [node('ActivityIndicator', { key: 'wait', size: 'small', color: H.amber }), node('Text', { key: 'text', className: L.checkWait }, [{ derived: `${at}.verb` }])]));
  }));
  const dates = checked.dates ? [node('Text', { key: 'dates', className: L.checkDates }, [{ derived: 'checked.dates.text' }])] : [];
  const end: PropsNode[] = screen === 'ready'
    ? [node('View', { key: 'end', testID: 'report-ready', className: L.checkEnd }, [
        node('Text', { key: 'ready', className: L.checkReady, accessibilityRole: 'text' }, stage
          ? [
              node('View', { key: 'ready-mark', testID: 'report-ready-mark', className: BUILD_STAGE_LAYOUT.readyMark, 'aria-hidden': true }, [
                node('SvgXml', { key: 'ready-mark-svg', xml: { derived: 'mark' }, width: '100%', height: '100%' }),
              ]),
              node('Text', { key: 'ready-name', className: L.checkReadyName }, [{ content: 'build.report_name' }]), { derived: 'story.ready.rest' },
            ]
          : [{ derived: 'checked.ready.text' }]),
        // submit is the existing optional action (SurfaceRenderer); here it opens the report (View report; RR-0176: no auto-open)
        node('Button', { key: 'open', testID: 'report-open', className: L.open, accessibilityRole: 'button', onPress: { action: 'submit' } }, [
          node('Text', { key: 'open-label', className: L.openText }, [{ derived: 'checked.open.text' }]),
        ]),
        ...dates,
      ])]
    : screen === 'holding'
      ? [node('View', { key: 'end', testID: 'report-holding', className: L.checkHold }, [
          node('ActivityIndicator', { key: 'spinner', testID: 'report-spinner', size: 'small', color: H.amber }),
          node('Text', { key: 'message', className: L.checkHoldText, accessibilityRole: 'text' }, [{ content: 'states.lifecycle.loading' }]),
        ])]
      : screen === 'error'
        ? [node('View', { key: 'end', testID: 'report-error', className: L.checkEnd }, [
            node('Text', { key: 'message', className: L.checkEndText, accessibilityRole: 'text' }, [{ content: 'states.lifecycle.error' }]),
            retryButton(),
          ])]
        : [];
  if (stage) return node('View', { key: 'report-checked', testID: `report-checked-${screen}`, className: L.checkHost }, end);
  return node('View', { key: 'report-checked', testID: `report-checked-${screen}`, className: L.checkHost }, [
    node('ScrollView', { key: 'checked-scroll', testID: 'checked-scroll', className: L.checkScroll }, [
      node('View', { key: 'checked-body', className: L.check }, [
        node('Text', { key: 'label', className: L.checkLabel, role: 'heading' }, [{ content: 'checks.label' }]),
        node('View', { key: 'lines', className: L.checkLines }, lines),
      ]),
    ]),
    ...end,
  ]);
}

/** MF-48 Stage B (nav-by-route audit #3, review F-11): the screen's one Back control, above the page and every lifecycle state, inside the top safe
 * area. The screen decides where it goes (router.back() with history, else the Lookup route: the MF-53 rule). */
/** task-565 (MF-153 C3; PLAN-565-v3 section 5.2; the mock's #trk M:6494, syncTrack M:6919, M:7014, M:7017): the lot heart's state on a drawn page: tracked
 *  (true, false, or null while the tracked list is not loaded: the heart is drawn neutral and disabled, and nothing toasts) and busy (a write in flight for this
 *  lot). Prior: task-269's 'track' | 'tracked' | 'failed' Track this lot button (removal was in Manage only); the failure lines now sit in the toast's place. */
export type TrackState = { tracked: boolean | null; busy: boolean };
/** task-565 C3: the toast of a drawn page (the host draws it at shell.toast): Tracked with Undo after a track (D3: never after an untrack), or one failure line. */
export type ToastKind = 'tracked' | 'track_failed' | 'untrack_failed';

/** task-565 C3: the top bar's Back, a 44 round card holding the ChevronLeft at 20 (REPORT_BAR_BACK) in a 48 hit Button, spoken back.text; the screen decides
 *  where it goes (history back, else the Lookup route). backButton (22) stays for the See details back. */
const topBackProps = (): PropsNode => node('Button', { key: 'back', testID: 'report-back', className: L.barHit, accessibilityRole: 'button', accessibilityLabel: { content: 'back.text' }, onPress: { action: 'back' } }, [
  node('View', { key: 'back-round', testID: 'report-back-round', className: L.barRound }, [
    node('Icon', { key: 'back-icon', icon: 'ChevronLeft', size: BAR_BACK.size, color: BAR_BACK.color, 'aria-hidden': true }),
  ]),
]);

/** task-565 C3: the lot heart inside the address pill (22 pt, the existing Heart icon and REPORT_HEART colours, a 48 hit Button with margin -14 on its right),
 *  filled and selected when tracked; spoken shell.track.track_named or tracked_named with the full address (data.derived.address), or track.text with no
 *  address. Off: save_lot (POST); on: undo_track (DELETE); neutral (the list not loaded) or busy: disabled, no action. */
export function lotHeart(track: TrackState, address: boolean): PropsNode {
  const on = track.tracked === true;
  const off = track.busy || track.tracked === null;
  const label = !address ? { content: 'track.text' } : { text: { content: on ? 'shell.track.tracked_named' : 'shell.track.track_named' }, vars: { addr: { derived: 'address' } } };
  return node('Button', {
    key: 'track', testID: 'report-track', className: L.lotHeart, accessibilityRole: 'button', accessibilityLabel: label,
    accessibilityState: { selected: on, busy: track.busy, disabled: off }, disabled: off, onPress: off ? null : { action: on ? 'undo_track' : 'save_lot' },
  }, [node('Icon', { key: on ? 'track-icon-on' : 'track-icon', icon: 'Heart', size: HEART.size, color: on ? HEART.on : HEART.off, fill: on ? HEART.on : HEART.none, 'aria-hidden': true })]);
}

/** task-565 C3 (plan 5.2; showSave M:7263, the failure lines in the RR-0536 words with their testIDs): the toast tree. Tracked: tracked.text and Undo (shell.undo,
 *  undo_track). A failed track: track.failed; a failed untrack: untrack.failed with the full address, or untrack.address_not_published with none (the F17
 *  form, grounder ruling G-C3-already-and-wording 2). Both failures are role alert, drawn where the toast sits; the bar never moves. */
export function toastProps(kind: ToastKind, address: boolean): PropsNode {
  if (kind === 'tracked') return node('View', { key: 'toast', testID: 'report-toast', className: L.toast, style: { derived: 'shell.toast' }, accessibilityLiveRegion: 'polite' }, [
    node('Text', { key: 'toast-text', className: L.toastText }, [{ content: 'tracked.text' }]),
    node('Button', { key: 'undo', testID: 'report-undo', className: L.undo, accessibilityRole: 'button', accessibilityLabel: { content: 'shell.undo' }, onPress: { action: 'undo_track' } }, [
      node('Text', { key: 'undo-text', className: L.undoText }, [{ content: 'shell.undo' }]),
    ]),
  ]);
  const failed = kind === 'track_failed'
    ? node('Text', { key: 'track-failed', testID: 'report-track-failed', className: L.trackFailed, role: 'alert' }, [{ content: 'track.failed' }])
    : node('Text', { key: 'untrack-failed', testID: 'report-untrack-failed', className: L.trackFailed, role: 'alert' }, [{ text: { content: 'untrack.failed' }, vars: { address: address ? { derived: 'address' } : { content: 'untrack.address_not_published' } } }]);
  return node('View', { key: 'toast', testID: 'report-toast-alert', className: L.toastAlert, style: { derived: 'shell.toast' } }, [failed]);
}

/** task-565 (MF-153 C4; plan 5.3; the mock's #gear M:6495): the gear, a 44 round card holding the Settings icon at 20 in a 48 hit Button, spoken
 *  shell.preferences, opening the settings sheet. */
const gearButton = (): PropsNode => node('Button', { key: 'gear', testID: 'report-gear', className: L.barHit, accessibilityRole: 'button', accessibilityLabel: { content: 'shell.preferences' }, onPress: { action: 'open_settings' } }, [
  node('View', { key: 'gear-round', testID: 'report-gear-round', className: L.barRound }, [
    node('Icon', { key: 'gear-icon', icon: 'Settings', size: BAR_BACK.size, color: BAR_BACK.color, 'aria-hidden': true }),
  ]),
]);

/** task-565 (MF-153 C4; plan 5.3; the mock's settings sheet M:6503-6506): the sheet body the host draws in the existing BottomSheet: the title
 *  shell.preferences (a header), the close X (Icon X, spoken summary.close), the label bylaw.cat.units and the two-button segment (build.unit and
 *  shell.unit_m2, the chosen one selected). The mock's line under the segment (shell.more_preferences_go_here) is not drawn (RR-1367 item 1, a ruled
 *  difference from the mock). */
export function settingsProps(units: 'imperial' | 'metric'): PropsNode {
  // output review round 1 review#21 (grounder ruling G-R1-FOLD item 10): the two segment buttons are radios with checked (the radiogroup's options). Prior: role button, selected.
  const seg = (u: 'imperial' | 'metric', key: string, label: string): PropsNode => {
    const on = units === u;
    return node('Button', { key: `units-${u}`, testID: `report-units-${u}`, className: on ? L.segOn : L.segOff, accessibilityRole: 'radio', accessibilityState: { checked: on }, onPress: { action: 'set_units', units: u } }, [
      node('Text', { key: `units-${u}-label`, className: on ? L.segOnText : L.segOffText }, [{ content: label }]),
    ]);
  };
  return node('View', { key: 'settings', testID: 'report-settings', className: L.settings }, [
    node('View', { key: 'settings-head', className: L.settingsHead }, [
      node('Text', { key: 'settings-title', className: L.settingsTitle, role: 'header' }, [{ content: 'shell.preferences' }]),
      node('Button', { key: 'settings-close', testID: 'report-settings-close', className: L.settingsX, accessibilityRole: 'button', accessibilityLabel: { content: 'summary.close' }, onPress: { action: 'close_settings' } }, [
        node('View', { key: 'settings-close-round', className: L.settingsXRound }, [node('Icon', { key: 'settings-close-icon', icon: 'X', size: BAR_BACK.size, color: BAR_BACK.color, 'aria-hidden': true })]),
      ]),
    ]),
    node('Text', { key: 'settings-units-label', className: L.settingsLabel }, [{ content: 'bylaw.cat.units' }]),
    node('View', { key: 'settings-units', className: L.seg, accessibilityRole: 'radiogroup', accessibilityLabel: { content: 'bylaw.cat.units' } }, [seg('imperial', 'imperial', 'build.unit'), seg('metric', 'metric', 'shell.unit_m2')]),
  ]);
}

/** task-521 (MF-126; v3 B-current.html:1079): with options (a drawn page whose summary holds the list heading) the bar's address Text sits, unchanged, in a
 *  Button that opens the options sheet (spoken hint options.hint), with the down chevron. Without it, or with no address, the address is the plain Text.
 *  task-572 C6 (MF-159; PLAN-572-v2 2.4; RR-1163, RR-1166): skip adds the loading story's Skip pill at the bar's end (the server's checked.skip.text, spoken
 *  as shell.skip_loading_animation, the closed skip action).
 *  task-565 (MF-153 C3, dated 2026-12-23; plan 5.1; the mock's header M:6493-6497): the bar is the mock's: Back (topBackProps), the address pill (the address
 *  without the city part, data.derived.address_short, 800 16/20 on one line cut with an ellipsis; the lot heart inside it on a drawn page), then the gear
 *  (C4) or, while the story plays, Skip in its place (never both, ldUi M:7991-7994). With no address and no heart the pill is an empty spacer. */
export function barProps({ title = false, track = null, options = false, skip = false, gear = false }: { title?: boolean; track?: TrackState | null; options?: boolean; skip?: boolean; gear?: boolean }): PropsNode {
  const titleText = node('Text', { key: 'title', testID: 'report-title', className: L.barTitle, numberOfLines: 1, role: 'heading', accessibilityLabel: { derived: 'address' } }, [{ derived: 'address_short' }]);
  const titleNodes = !title ? [] : options
    ? [node('Button', { key: 'options-open', testID: 'report-options-open', className: L.barOptions, accessibilityRole: 'button', accessibilityHint: { content: 'options.hint' }, onPress: { action: 'open_options' } }, [
      titleText,
      node('Icon', { key: 'options-chevron', icon: 'ChevronDown', size: CHEVRON.size, color: CHEVRON.color, 'aria-hidden': true }),
    ])]
    : [titleText];
  const inPill = [...titleNodes, ...(track === null ? [] : [lotHeart(track, title)])];
  return node('SafeAreaView', { key: 'report-top', className: L.top, edges: { top: 'additive' } }, [
    node('View', { key: 'report-bar', testID: 'report-bar', className: L.bar }, [
      topBackProps(),
      inPill.length === 0 ? node('View', { key: 'pill-space', className: L.barSpace }) : node('View', { key: 'pill', testID: 'report-pill', className: L.barPill }, inPill),
      ...(skip ? [node('Button', { key: 'skip', testID: 'report-skip', className: L.skip, accessibilityRole: 'button', accessibilityLabel: { content: 'shell.skip_loading_animation' }, onPress: { action: 'skip' } }, [
        node('View', { key: 'skip-pill', className: L.skipPill }, [node('Text', { key: 'skip-label', className: L.skipText }, [{ derived: 'checked.skip.text' }])]),
      ])] : gear ? [gearButton()] : []),
    ]),
  ]);
}

/** The bar in its earlier call form, kept as a thin call for its readers (the host and the goldens). */
export function backProps(title = false, track: TrackState | null = null, options = false, skip = false, gear = false): PropsNode {
  return barProps({ title, track, options, skip, gear });
}

/** task-499 W (MF-114; PLAN-499-v4 sections 4 W and 5): the story's words, all content of this screen (mobile_parcel_detail.content.json): the eight
 *  option labels and names (the report's own, RR-0772; pinned by BC5), the cover and alert words, the screen-reader label, and the fixed list's words
 *  (RR-0770). Key lists only: the stage fills its own templates (buildFrame.listAt). */
// The list keys are buildAnimation.ts's BUILD_LIST keys, written here as data (the binding imports no phone module value); BC2 pins the content keys to
// those rows and reportPage.behaviour pins the slice to SCREEN_CONTENT_KEYS, so a drift fails both.
// task-564 (MF-152 C2, dated 2026-12-23; PLAN-564-v2 section 2.4): the option lists are page-table data: the loader rows of report-page.json ({key, option},
// one per loader slot, in BUILD_OPTION_KEYS' order; BC10 pins them), emitted into the slice by emit-mobile-surfaces.mjs. Prior text kept: "The option and
// list keys are buildAnimation.ts's BUILD_OPTION_KEYS and BUILD_LIST keys, written here as data"; the prior option key and option id literal arrays
// (task-138: "the page's option id of each loader slot ... written here as data") are deleted.
type LoaderRow = { key: string; option: string };
// task-572 (MF-159; PLAN-572-v2 section 2.4; RR-1018 note of 2026-12-23): the emit step's shape test here too: a row that is not an object with a non-empty
// string key and option makes the rows [] (the stage then draws no option and no list), never a half list.
const isLoaderRow = (r: unknown): r is LoaderRow =>
  r !== null && typeof r === 'object' && typeof (r as LoaderRow).key === 'string' && (r as LoaderRow).key !== '' && typeof (r as LoaderRow).option === 'string' && (r as LoaderRow).option !== '';
function loaderOf(s: { loader?: unknown }): readonly LoaderRow[] {
  if (!Array.isArray(s.loader)) throw new Error('ReportBinding: the report slice has no loader rows (run emit-mobile-surfaces.mjs --write)');
  return s.loader.every(isLoaderRow) ? (s.loader as LoaderRow[]) : [];
}
const LOADER = loaderOf(slice);
const STORY_LIST_KEYS = ['lots', 'regulations', 'buildings', 'builds', 'mapAreas', 'ravine', 'heritage', 'decisions', 'lotArea', 'limits'] as const;
const STORY_CHECK_KEYS = ['height', 'setbacks', 'lot_coverage', 'building_depth', 'best_build_fit', 'concepts', 'blueprints'] as const;
// task-510 (MF-133; PLAN-510-v3b sections B and G): + coverMax, the loading cover's "Max build:" line (build.cover_max, equal to the page's summary.max, BC5).
// task-572 (MF-159; PLAN-572-v2 section 2.2 and D11; scope ruling Q4, RR-1263 item 7, RR-1292): + the loader's and the closing's ten mock words under the
// mock's keys: the closing headline, the Locked and Unlocked chips, the band's words, the intro's two lines and the starter count's unit.
const STORY_TEXT_KEYS = {
  title: 'build.report_name', tm: 'build.tm', wordmark: 'build.wordmark', max: 'build.max', coverMax: 'build.cover_max', achieved: 'build.achieved', unit: 'build.unit', loading: 'build.loading', notEvaluated: 'build.not_evaluated',
  headline: 'build.now_s_yours_explore', locked: 'build.close.locked', unlocked: 'build.close.unlocked', bandLot: 'build.lot', bandLaws: 'build.laws', complete: 'build.complete',
  intro1: 'build.watch_lot_become_options', intro2: 'build.then_tap_explore', barOptions: 'build.bar.options', startUnit: 'build.bubble.start.unit',
} as const;
// task-572 (MF-159; re-ruling H2, RR-1175 "Working Words - Trade", RR-1173): the working words, Trade set A (mock WSETS.a :7713-7715): the five opening
// words (the pool, in its order; BUILD_STAGE.word.pre picks one by the running list row), the eight check-step words and the held last word.
const STORY_TRADE_KEYS = {
  pre: ['build.finding_lot', 'build.reading_laws_2', 'build.measuring_lot', 'build.measuring_house', 'build.checking_permits'],
  step: ['build.checking_zoning', 'build.checking_height', 'build.checking_setbacks', 'build.checking_coverage', 'build.checking_depth', 'build.fitting_best_build', 'build.drawing_house', 'build.drawing_blueprints'],
  last: 'build.finishing_model',
} as const;
const STORY_WORD_KEYS = { count: 'build.count', optionDone: 'build.option_done', checkOn: 'build.check_on', checkDone: 'build.check_done' } as const;
export const STORY_CONTENT_KEYS: string[] = [
  ...Object.values(STORY_TEXT_KEYS), 'build.a11y', ...Object.values(STORY_WORD_KEYS), ...STORY_CHECK_KEYS.map((c) => `build.check.${c}`),
  ...LOADER.flatMap(({ key }) => [`build.option.${key}.label`, `build.option.${key}.title`]),
  ...STORY_LIST_KEYS.flatMap((k) => [`build.list.${k}.load`, `build.list.${k}.done`]),
  ...STORY_TRADE_KEYS.pre, ...STORY_TRADE_KEYS.step, STORY_TRADE_KEYS.last,
];
/** task-572: the working words read from the content (absent keys read as empty; buildFrame.wordsOf then gives no schedule). */
export type TradeWords = { pre: string[]; step: string[]; last: string };
export type StoryWords = {
  options: { label: string; title: string }[]; texts: { [K in keyof typeof STORY_TEXT_KEYS]: string }; a11y: string; words: ListWords; trade: TradeWords;
};
/** The stage's words from the screen content (a lookup of the keys above; a missing key reads as empty). */
export function storyWordsOf(content: Readonly<Record<string, string>>): StoryWords {
  const c = (k: string): string => content[k] ?? '';
  const options = LOADER.map(({ key }) => ({ label: c(`build.option.${key}.label`), title: c(`build.option.${key}.title`) }));
  const texts = Object.fromEntries(Object.entries(STORY_TEXT_KEYS).map(([n, k]) => [n, c(k)])) as StoryWords['texts'];
  const words: ListWords = {
    load: Object.fromEntries(STORY_LIST_KEYS.map((k) => [k, c(`build.list.${k}.load`)])),
    done: Object.fromEntries(STORY_LIST_KEYS.map((k) => [k, c(`build.list.${k}.done`)])),
    count: c(STORY_WORD_KEYS.count), optionDone: c(STORY_WORD_KEYS.optionDone), checkOn: c(STORY_WORD_KEYS.checkOn), checkDone: c(STORY_WORD_KEYS.checkDone),
    checks: STORY_CHECK_KEYS.map((k) => c(`build.check.${k}`)), names: options.map((o) => o.title),
  };
  const trade: TradeWords = { pre: STORY_TRADE_KEYS.pre.map(c), step: STORY_TRADE_KEYS.step.map(c), last: c(STORY_TRADE_KEYS.last) };
  return { options, texts, a11y: c('build.a11y'), words, trade };
}
/** task-499 W (RR-0668, RR-0704 item 2; SW-COUNT built arm): the stage's per-option rows from the page's summary items. task-138 (MF-141, dated 2026-12-20;
 *  route ruling Sonnet-Route-138-C3; RR-0609, RR-1228): one row per loader option, by the option's id (the loader rows; task-564: prior the option id literal array), never by the item's place in the
 *  summary: the page draws no item for an option it hides (Option 7 with no stored row, an option the server hides), and that option's slot is a pending row,
 *  so no other option's row takes its place; the page's options with no loader model (o9 to o13) have no slot. Each row: the value part's text (null when it is
 *  pending), the unit part's text and the pending mark. No page or no summary: null (the cover reads Loading…). Prior text kept: "the page's per-option rows in
 *  the summary's order". */
// task-565 (MF-153 C5; plan 2 U5; acceptance #12, fmtSz M:8049): with metric (the m² word passed in, the screen content shell.unit_m2), each row reads its option
// section's size.m2 through areaSplitOf with that word; the summary row's pending is read first; a missing section, a pending part or a string that does not
// split (the null mark) is pending. The closing counts do not change. With no metric word (the default) the rows are as before.
export function storyRowsOf(page: PageView | null | undefined, m2Word?: string): StoryRow[] | null {
  const s = page?.sections.find((x) => x.kind === 'summary');
  if (!s) return null;
  return LOADER.map(({ option: o }): StoryRow => {
    const v = s.parts.find((p) => p.option === o && p.role === 'item.value');
    const u = s.parts.find((p) => p.option === o && p.role === 'item.unit');
    const pending = v === undefined || isPending(v);
    if (m2Word !== undefined) {
      const m2 = page?.sections.find((x) => x.kind === 'option' && x.id === o)?.parts.find((p) => p.role === 'size.m2');
      const split = pending || m2 === undefined || isPending(m2) ? null : areaSplitOf(m2.text);
      return split === null ? { value: null, unit: null, pending: true } : { value: split.num, unit: m2Word, pending: false };
    }
    return { value: pending ? null : v.text, unit: u === undefined || isPending(u) ? null : u.text, pending };
  });
}

/** task-510 (MF-133; PLAN-510-v3b section C, RULING 3): the loading cover's address once the page is in: the page's own address parts (number, space,
 *  street, city; report-page.json A2 to A2.3) in table order, joined with nothing of its own, as the page's address line joins them (picker line). A
 *  pending part is not shown; no page, no address section or nothing shown: null (the host then passes the stored match address). */
export function storyAddressOf(page: PageView | null | undefined): string | null {
  const s = page?.sections.find((x) => x.kind === 'address');
  const text = (s?.parts ?? []).filter((p) => p.role === 'address' && !isPending(p)).map((p) => p.text).join('');
  return text === '' ? null : text;
}

/** The lifecycle content keys the host needs (report-presentation.json states.lifecycle): the screen passes their texts in. */
/** task-522 round 1 fix (MF-127): the size sheet note markers 1. to 6. (notesList; six is the most notes the page table puts on one option, o2). */
const NOTE_MARKER_KEYS = ['note.marker.0', 'note.marker.1', 'note.marker.2', 'note.marker.3', 'note.marker.4', 'note.marker.5'];
export const LIFECYCLE_CONTENT_KEYS = ['states.lifecycle.loading', 'states.lifecycle.miss', 'states.lifecycle.error'];
/** MF-48 Stage B: the screen's own content keys (mobile_parcel_detail.content.json): Retry and Back. task-267: + Back to search (RR-0490 4 B) and the
 *  visible label Checks for this lot (RR-0493). task-269 (PLAN-269-v6 M6): + Track this lot, Tracked and the failed-save sentence (RR-0535, RR-0536). */
/** task-532 (MF-131): the footer links' words and the See details bar's spoken Back (B5 :1599, :1811; the account surface's three link words). */
// task-572 (MF-159; scope ruling Q4): + the Skip pill's spoken label (shell.skip_loading_animation, the mock's key).
// task-565 (MF-153 C3): + the bar and toast keys (the mock label table M:3284; untrack.failed and untrack.address_not_published copied from F17, grounder ruling G-C3-already-and-wording 2).
const SHELL_CONTENT_KEYS = ['footer.terms', 'footer.privacy', 'footer.help', 'detail.back', 'shell.skip_loading_animation', 'shell.undo', 'shell.track.track_named', 'shell.track.tracked_named', 'untrack.failed', 'untrack.address_not_published', 'shell.preferences', 'summary.close', 'bylaw.cat.units', 'shell.unit_m2', 'states.null_value', 'report.existing_house', 'shell.heart.save_named', 'shell.heart.saved_named', 'shell.about_total_build_cost', 'tile.size.label', 'tile.cost.label', 'shell.cost_estimate_from_sample'];
// task-578 (MF-165 P2; RR-1350, RR-1382, RR-1388 item 3): the words of the category nav, the option rail, its two lock sentences and the Coming soon tag,
// in the approved mock v34 words (LABELS M:3284; shell.categories M:6495; report.rear_pitched_only the rearFlat literal M:6761 with a {rear} placeholder).
const NAV_CONTENT_KEYS = ['report.flat_roof', 'report.6_units', 'report.secondary_suite', 'report.garden_suite', 'report.laneway_suite', 'report.add', 'report.inside', 'report.back_up', 'report.envelope', 'report.gut_job', 'row.basement', 'report.underpinning', 'report.flat_rear_not_offered', 'report.rear_pitched_only', 'shell.options', 'shell.categories', 'soon.h'];
export const SCREEN_CONTENT_KEYS = ['retry.text', 'back.text', 'back_to_search.text', 'checks.label', 'track.text', 'tracked.text', 'track.failed', 'miss.note', 'heart.mark', 'heart.marked', 'heart.failed', 'heart.unloaded', 'options.hint', 'house.form_h', ...NOTE_MARKER_KEYS, ...STORY_CONTENT_KEYS, ...SHELL_CONTENT_KEYS, ...NAV_CONTENT_KEYS]; // task-578 P2: + NAV_CONTENT_KEYS; task-480 commit 7: + miss.note (item 12); task-484 commit 5: + the four heart texts (MF-106); task-499 W: + the story's words (STORY_CONTENT_KEYS); task-522 round 1 fix: + the six note markers (NOTE_MARKER_KEYS); task-564 C4: + house.form_h (the locked chip's hint)

/** task-578 (MF-165 P4; catChip and the three-copy row M:6454-6456, syncChips M:6857-6880; Design rulings B1, E2, E8, H1; RR-1356 item 2): the three
 *  category chips as the mock's loop, replacing task-564's row (chipSelected, CATEGORY_CHIP and the stored ui.chip.report are retired: the pressed chip
 *  is the shown option's category, pressed, from the host). The chips run in order (the rail list's open order, CAT_ORDER M:6454) three times in one
 *  row; the left and right copies are hidden from the screen reader and never focused, and only the middle copy carries the report-cat-<category> ids.
 *  Each chip reads its server item by category id (derived cats.<id>, never an index); a category with no item or a count of 0 is dimmed, disabled and
 *  opens nothing (B1, zero over locked); a locked chip keeps the hint house.form_h. The Lock glyph and the digit count are drawn only with
 *  SHOW_CATEGORY_COUNTS (E2). A press is open_category (the host's chooseOption). The ScrollView carries its ref (derived loop.ref), its name
 *  (shell.categories), onScroll and onLayout; every chip and the row report their layout; the edge mask is an SvgXml over the loop (derived loop.mask).
 *  No numbers and no text in the tree (traps 16 and 18). No counts, or an empty list: no loop, null. */
export function categoryLoopProps(view: PageView, pressed: string | null, order: readonly string[], showCounts: boolean = SHOW_CATEGORY_COUNTS): PropsNode | null {
  const counts = view.counts ?? [];
  if (counts.length === 0) return null;
  const chip = (copy: string, cat: string): PropsNode => {
    const c = counts.find((x) => x.category === cat);
    const zero = c === undefined || c.count === 0;
    const on = !zero && cat === pressed;
    const lock = c !== undefined && c.locked && !zero;
    const mid = copy === LOOP_COPIES[1];
    const id = mid ? `report-cat-${cat}` : `report-cat-${copy}-${cat}`;
    return node('Button', {
      key: id, ...(mid ? { testID: id } : { accessibilityElementsHidden: true, importantForAccessibility: 'no-hide-descendants', focusable: false }),
      className: zero ? L.catChipOff : on ? `${L.catChip} ${L.chipOn}` : L.catChip,
      accessibilityRole: 'button', accessibilityState: { selected: on, disabled: zero }, disabled: zero,
      ...(lock ? { accessibilityHint: { content: 'house.form_h' } } : {}),
      onPress: zero ? null : { action: 'open_category', value: cat },
      onLayout: { action: 'strip_layout', id: 'cats', value: `${copy}:${cat}` },
    }, [
      node('Text', { key: `${id}-word`, className: zero ? L.catTextOff : on ? L.catTextOn : L.catText }, [{ derived: `cats.${cat}.word` }]),
      ...(showCounts && !zero ? [node('Text', { key: `${id}-count`, className: on ? L.catTextOn : L.catText }, [{ derived: `cats.${cat}.count` }])] : []),
      ...(showCounts && lock ? [node('Icon', { key: `${id}-lock`, icon: 'Lock', size: BACK.size, color: on ? H.card : H.ink, 'aria-hidden': true })] : []),
    ]);
  };
  const chips = LOOP_COPIES.flatMap((copy) => order.map((cat) => chip(copy, cat)));
  return node('View', { key: 'report-cats-loop' }, [
    node('ScrollView', {
      key: 'report-cats', testID: 'report-cats', horizontal: true, showsHorizontalScrollIndicator: false, className: L.strip,
      accessibilityLabel: { content: 'shell.categories' }, ref: { derived: 'loop.ref' },
      onScroll: { action: 'strip_scroll', id: 'cats' }, onLayout: { action: 'strip_layout', id: 'cats', value: 'view' },
    }, [node('View', { key: 'report-cats-row', className: L.catRow, onLayout: { action: 'strip_layout', id: 'cats', value: 'row' } }, chips)]),
    node('SvgXml', { key: 'report-cats-mask', testID: 'report-cats-mask', xml: { derived: 'loop.mask' }, style: { derived: 'shell.loopMask' } }),
  ]);
}

/** task-578 (MF-165 P5; railModel M:6766-6783, chipHTML M:6784-6789, the .oc CSS M:1395-1402, .v4-chip.soon M:934-935; RR-1382, RR-1388 item 3): the option
 *  rail of the shown option (railModelOf) under the card: one ScrollView named shell.options, its row and a 44 hit Button per chip holding the 36 high
 *  pill. A live chip opens its target (open_rail, the host's chooseOption); a locked chip is dimmed with the Lock glyph and its press shows the lock note
 *  (rail_lock); a soon chip is the Coming soon form with the soon.h tag and opens nothing. A chip that is on is pressed (the amber look, checked) with the
 *  Check glyph unless locked. The ref, the offset and the layouts reach the host as in the loop (derived rail.ref; strip_scroll and strip_layout id rail);
 *  the edge fades are an SvgXml over the rail (derived rail.mask). No numbers and no text in the tree (traps 16 and 18). No model: no rail, null. */
export function railProps(model: RailModel | null): PropsNode | null {
  if (model === null) return null;
  const chips = model.chips.map((c) => {
    const id = `report-rail-${c.key}`, live = c.state === 'live', lock = c.state === 'lock', soon = c.state === 'soon';
    const pill = lock ? L.railInLock : c.on ? L.railInOn : soon ? L.railInSoon : L.railIn;
    return node('Button', {
      key: id, testID: id, className: L.railChip, accessibilityRole: 'togglebutton', accessibilityState: c.unsure ? { disabled: true } : { checked: c.on, disabled: !live },
      onPress: live ? { action: 'open_rail', value: c.key, option: c.to } : lock ? { action: 'rail_lock', value: c.key } : null,
      onLayout: { action: 'strip_layout', id: 'rail', value: c.key },
    }, [
      node('View', { key: `${id}-in`, testID: `${id}-in`, className: pill }, [
        ...(lock ? [node('Icon', { key: `${id}-lock`, icon: 'Lock', size: RAIL_ICON.lock, color: RAIL_ICON.lockColor, 'aria-hidden': true })]
          : c.on ? [node('Icon', { key: `${id}-check`, icon: 'Check', size: RAIL_ICON.check, color: RAIL_ICON.checkColor, 'aria-hidden': true })] : []),
        node('Text', { key: `${id}-word`, className: soon && !c.on ? L.railTextSoon : L.railText }, [{ content: c.text }]),
        ...(soon ? [node('View', { key: `${id}-soon`, testID: `${id}-soon`, className: L.soonTag }, [node('Text', { key: `${id}-soon-text`, className: L.soonTagText }, [{ content: 'soon.h' }])])] : []),
      ]),
    ]);
  });
  return node('View', { key: 'report-rail-box', testID: 'report-rail-box', style: { derived: 'shell.rail' } }, [
    node('ScrollView', {
      key: 'report-rail', testID: 'report-rail', horizontal: true, showsHorizontalScrollIndicator: false, accessibilityLabel: { content: 'shell.options' },
      ref: { derived: 'rail.ref' }, onScroll: { action: 'strip_scroll', id: 'rail' }, onLayout: { action: 'strip_layout', id: 'rail', value: 'view' },
    }, [node('View', { key: 'report-rail-row', className: L.railRow, onLayout: { action: 'strip_layout', id: 'rail', value: 'row' } }, chips)]),
    node('SvgXml', { key: 'report-rail-mask', testID: 'report-rail-mask', xml: { derived: 'rail.mask' }, style: { derived: 'shell.railMask' } }),
  ]);
}
/** task-578 P5 (lockNote M:6855, .v11-lk M:1406; E6): the lock note, a white pill 46 above the rail top, spoken politely (role status): the locked chip's
 *  sentence with the lot's rear word ({rear}, derived rail.rear). */
export const railNoteProps = (why: string): PropsNode => node('View', { key: 'report-rail-note', style: { derived: 'shell.railNote' } }, [
  node('View', { key: 'report-rail-note-pill', testID: 'report-rail-note', className: L.railNote, role: 'status', accessibilityLiveRegion: 'polite' }, [
    node('Text', { key: 'report-rail-note-text', className: L.railNoteText }, [{ text: { content: why }, vars: { rear: { derived: 'rail.rear' } } }]),
  ]),
]);

/** The screen's stable signals (Spec 99 §6.5: never isFetching). `data` is the report read's answer (the page), `checked` the fast read's view (null: no
 *  lines), `elapsedMs` the time since the pick mark, `gaveUp` the 60 s give-up, `answeredThisVisit` whether `data` was answered since this visit (or
 *  this Try again) began, `opened` whether View report was pressed, `linesFull` whether the lines are drawn in full (after Try again). */
export type ScreenSignals = {
  data: { page?: PageView | null } | undefined; checked: CheckedView | null; isError: boolean; elapsedMs: number; gaveUp: boolean;
  answeredThisVisit: boolean; opened: boolean; linesFull: boolean;
  /** task-499 W: the story is done (absent: no story), and the stage failed (absent: it did not). */
  storyDone?: boolean; stageFailed?: boolean;
};

/** MF-48 Stage B (D-6; Spec 99 §6.5: loading is a gate state, not data). task-267 LOAD.2 + task-317 LOAD.4 (PLAN-267-v2 step 5; dated 2026-11-25, prior
 * text: a page, else a settled miss, else error or loading): total over the signals. Only the report read decides an ending, and an ending shows at once:
 * the give-up or an error (after the ruled retries) is error (RR-0492 item 3, RR-0493); this visit's answer with no page is miss (RR-0494). A page shows at
 * once with no lines (a cached or stored page, or no checked view), else after the lines are done and View report is pressed (RR-0176): checking while the
 * lines play, ready when they are done. With no page and no ending: checking while the lines play, then holding. `lifecycle` is the state of the
 * no-lines screen (lifecycleProps) and of the wall branch. A page that stays in the cache from an earlier visit is a page; a miss from one is not an answer. */
/** task-499 W (PLAN-499-v4 section 4 W): View report and holding also wait for storyDone (the story's end, RR-0176), and a failed stage is the error state
 *  (RR-0769 (12)); the host then draws lifecycleProps('error') with no lines. */
export function reportScreenState(q: ScreenSignals): { view: PageView | null; lifecycle: LifecycleState; screen: ReportScreen } {
  const page = q.data?.page ?? null;
  const linesDone = (q.checked === null || q.linesFull || q.elapsedMs >= q.checked.min_ms) && q.storyDone !== false;
  if (q.gaveUp) return { view: null, lifecycle: 'error', screen: 'error' };
  if (page && (q.checked === null || q.opened)) return { view: page, lifecycle: 'loading', screen: 'view' }; // the host ignores lifecycle when a view is given
  if (q.stageFailed) return { view: null, lifecycle: 'error', screen: 'error' };
  if (page) return { view: null, lifecycle: 'loading', screen: linesDone ? 'ready' : 'checking' };
  if (q.isError) return { view: null, lifecycle: 'error', screen: 'error' };
  if (q.data && q.answeredThisVisit) return { view: null, lifecycle: 'miss', screen: 'miss' };
  return { view: null, lifecycle: 'loading', screen: linesDone ? 'holding' : 'checking' };
}

/**
 * task-556 (MF-144; route ruling Sonnet-Route-556-C2 amendment A1; FE-07): the F02 report_house_details_entry states on the phone, each the house form's
 * device state the host holds in that state: static (nothing typed), loading (a submit in flight), error, hit (stored; locked), unauthorized (the sign-in
 * line) and offline. scripts/surfaces/house-details-golden-capture.ts draws one mobile golden per state from these.
 */
export const HOUSE_STATES: Record<string, HouseUi> = {
  static: HOUSE_UI_EMPTY,
  loading: { ...HOUSE_UI_EMPTY, busy: true },
  error: { ...HOUSE_UI_EMPTY, line: 'error' },
  hit: { ...HOUSE_UI_EMPTY, line: 'hit', locked: true },
  unauthorized: { ...HOUSE_UI_EMPTY, line: 'sign_in' },
  offline: { ...HOUSE_UI_EMPTY, line: 'offline' },
};
const findTestID = (n: PropsNode, id: string): PropsNode | null => {
  if (n.props.testID === id) return n;
  for (const c of n.children) if (typeof c === 'object' && c !== null && 'component' in c) { const r = findTestID(c as PropsNode, id); if (r !== null) return r; }
  return null;
};
/** task-556: the house details section's props tree in one F02 state (the page tree of the view with that state's house form), for the F02 mobile goldens. */
export function houseSectionProps(view: PageView, state: string): PropsNode {
  const hu = HOUSE_STATES[state];
  if (hu === undefined) throw new Error(`ReportBinding: no house form state ${state}`);
  const out = findTestID(reportProps(view, { ...REPORT_UI_CLOSED, house: hu }).page, 'report-house_details');
  if (out === null) throw new Error('ReportBinding: the view draws no house details section');
  return out;
}
