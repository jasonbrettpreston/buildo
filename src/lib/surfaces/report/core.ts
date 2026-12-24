// SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md 11a.3 (closed status list), 11a.6 (headline), 11a.7 (dated note 2026-11-09, MF-14), 5.3 (the server projects),
//            docs/specs/02-web-admin/128_surface_standard_policy.md Rule 16 (no maths), Rule 17 (honest display),
//            docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-24 (throws on an unknown field or status), FE-29 (the one node contract).
//
// MF-20 (Spec 126 11a.10, FE-22, FE-23; Spec 128 R-17, R-34): the one closed source kind `ad_slot` is routed to the root `slots[]`, never to `nodes[]`.
// Which scenario a slot sits beside is DATA (the ad contract's scenario_fields map); no field is named here.
// MF-38 (Spec 126 11a.7 and FE-29 dated notes 2026-11-11; O-1 b): ONE closed image node kind. A declared content field typed object[] is the image
// list: one {scenario, asset_id, alt, caption?} item per scenario key; caption defaults to content.illustrations.caption_default; the tree never
// carries a URL. viewOf shows the picked scenario's one image with its injected URL (pick.urls), the same on every target; no layout key.
// MF-62 (Spec 126 11a.7 dated note 2026-11-11, FE-35; operator "Mf-62 - yes"): a loading response may carry `what_we_checked`; its tree then carries ONE
// root-only `checked` object (as `slots`, never a node; never on miss, error or a reading tree): every text a content template of
// states.checked filled with the server-formatted value, the pace as sent. MF-62 follow-up (operator 2026-11-11, the processing sequence): each
// line carries its loading verb (content `verbs`) and its resolve time done_ms; `ready` (the line naming the report and the address, at ready_ms),
// `open` (the reduce-motion action "View report"); the order is checked here: done after delay, ready after every fact and the dates, by the minimum. viewOf adds `paced` (layout rows with details: collapsed) and the skip href.
// MF-14 · McFrontend queue · lane E-MF14. THE one REPORT renderer core: three pure functions. Every datum (schema, declaration, content registry,
// headline lists, layout table) is an argument, so a test can inject a synthetic one and nothing here names a field. Runs on the server (the schema
// check is AJV, the engine of the gate: scripts/surfaces/report-checks.mjs). No maths: String(n), the declared unit, the dash for null.
import Ajv2020Module from 'ajv/dist/2020.js';
import bylawResultsContract from '../../../../scripts/surfaces/_schema/bylaw-results-contract.json';
import reportImagesConfig from '../../../../scripts/surfaces/_schema/report-images.json';

/* eslint-disable @typescript-eslint/no-explicit-any -- the inputs are committed JSON files of a declared shape; the schema check is the guard */
type Json = Record<string, any>;
// The injected data: { schema, decl, content, lists, layout }. Loosely typed on purpose: a test injects synthetic files of the same shape.
export type ReportCtx = Json;
export interface ReportNode { field: string; source: string; label: string; value: string | null; status: string; confidence: string; provenance: string; disclosures: string[] }
export interface ReportSlot { field: string; slot: string; source: string; label: string; value: string; disclosure: string; scenario?: string }
export interface ReportImageItem { scenario: string; asset_id: string; alt: string; caption: string }
export interface ReportImageNode { field: string; source: 'content'; kind: 'image'; label: string; images: ReportImageItem[] }
export interface CheckedLine { key: string; text: string; verb: string; delay_ms: number; done_ms: number }
export interface CheckedTree { summary: string; groups: Array<{ key: string; lines: CheckedLine[] }>; dates?: { text: string; delay_ms: number }; skip: { text: string; after_ms: number }; ready: { text: string; at_ms: number }; open: { text: string }; min_ms: number }
// MF-62: `paced` (lines fade in at their delay, the skip appears after its delay) on layout rows with details: collapsed; `href` the skip target, or null.
export interface ViewChecked extends CheckedTree { paced: boolean; href: string | null }
export interface ReportTree { lifecycle?: string; nodes: Array<ReportNode | ReportImageNode>; slots?: ReportSlot[]; checked?: CheckedTree }
// task-485 (MF-130; RR-0923 (a), RR-0986 (3)): + expires_at, when the signed link stops working, and desktop, the desktop-framed picture of the same option
// (the phone-framed one is the image itself). Both optional: the preview card and the print row send neither.
// Departure ruling 6 (2026-12-10, AC #4): asset_id, alt and src (the phone frame) are optional too, so a desktop-only option is an entry with the desktop
// member alone; at least one frame is present (the lookup schema refuses an entry with neither). The preview card and the print row always send src.
export interface ViewImage { field: string; label: string; asset_id?: string; alt?: string; caption: string; src?: string; expires_at?: string; desktop?: { asset_id: string; alt: string; src: string; expires_at: string } }
export interface ViewSlot { field: string; slot: string; scenario?: string; label: string; text: string; disclosure: string; placement: 'beside_card' | 'after_card' }
export interface ViewNode { field: string; label: string; text: string; status: string; badge: string | null; confidence: string; provenance: string; disclosures: string[]; showMeta: boolean; unavailable: boolean }
// image_state: shown (the picked option's image with a URL), none (no image for this pick), no_url (an image exists but no URL was issued).
export interface ReportView { target: string; layout: Json; lifecycle?: string; reason?: ViewNode; headline: ViewNode[]; detail: ViewNode[]; slots: ViewSlot[]; image?: ViewImage; image_state: 'shown' | 'none' | 'no_url'; checked?: ViewChecked }

// Control keys of a response pick the tree kind; information keys ride along and are never emitted (MF-14 D-11, closed list).
const CONTROL_KEYS = ['status', 'lifecycle'];
const INFO_KEYS = ['synthetic', 'roof_form'];
// The one field the renderer itself produces: the plain-words reason (or the lifecycle message). Declared as a content field.
const REASON_FIELD = 'status_text';
// MF-57: the declared field that reads the v21 page texts (content:page). Read by buildPage from the registry, never accepted from a response.
const PAGE_TEXT_FIELD = 'page_text';

export class ReportRenderError extends Error {
  problems: string[];
  constructor(problems: string[]) {
    super(problems.join('\n'));
    this.name = 'ReportRenderError';
    this.problems = problems;
  }
}

const Ajv2020 = ((Ajv2020Module as any).default ?? Ajv2020Module) as new (o: Json) => { compile: (s: Json) => any };
const compiled = new WeakMap<object, any>();
const validatorOf = (schema: Json): any => {
  let v = compiled.get(schema);
  if (!v) { v = new Ajv2020({ allErrors: true, strict: true }).compile(schema); compiled.set(schema, v); }
  return v;
};

const fieldsOf = (decl: Json): Json[] => (decl.sections as Json[]).flatMap((s) => s.fields as Json[]);
const kindOf = (f: Json): string => String(f.source).split(':')[0] as string;
const textKey = (status: string): string => (status.startsWith('not_permitted:') ? 'not_permitted' : status);
const statusPattern = (schema: Json): RegExp => new RegExp(schema.$defs.node.properties.status.pattern);
const registryText = (content: Json, status: string): string | undefined => {
  const t = content.status_text?.[textKey(status)];
  const clause = status.split(':')[1] ?? '';
  return typeof t === 'string' ? t.replace('{clause}', () => clause) : undefined; // a function replacer: the clause is literal, never a pattern
};
const disclosureCodes = (content: Json): string[] =>
  Object.entries(content.disclosure_texts ?? {}).filter(([, v]) => v !== null && typeof v === 'object').map(([k]) => k);

// MF-20: the one closed source kind routed to root slots. The ad contract (ctx.adContract) and the Sponsored label (content) are data.
const AD_KIND = 'ad_slot';
const slotOf = (f: Json, v: unknown, ctx: ReportCtx): Json | null => {
  const ad = ctx.adContract;
  if (!ad) throw new ReportRenderError(['RR-SLOT ad contract missing']);
  if (v === null || v === '') return null;
  const member = String(f.source).split(':')[1] as string;
  // task-560 (MF-148, plan 3.5; RR-1286 "switch on and off"): the slot's placement entry in report-presentation.json ad_placements is read with an
  // optional chain; a missing entry draws nothing, and a caller-resolved position (ad_position_1 to 4) draws only when its on is true. An absent on
  // reads as on only for the three older placements, which carry none (positions 2 to 4 are seeded off). Off is the same as an empty creative: no box.
  const entry = ((ctx.content?.ad_placements?.placements ?? []) as Json[]).find((x) => x?.key === member);
  if (!entry) return null;
  if (((ad.caller_resolved_slots ?? []) as string[]).includes(member) && entry.on !== true) return null;
  const scenario = Object.entries(ad.scenario_fields ?? {}).find(([, name]) => name === f.name)?.[0];
  return { field: String(f.name), slot: member, source: AD_KIND, label: String(f.label), value: String(v), disclosure: String(ctx.content.sponsored_label), ...(scenario !== undefined ? { scenario } : {}) };
};

// MF-38: the image list. A content field typed object[] (the decl type, fold CR-9); items are checked here and again by the schema (alt both ends, D-10).
const IMAGE_KIND = 'image';
const IMAGE_KEYS = ['scenario', 'asset_id', 'alt', 'caption'];
const isImageField = (f: Json): boolean => kindOf(f) === 'content' && f.type === 'object[]';
const concrete = (v: unknown): boolean => typeof v === 'string' && v.trim() !== '' && !/[{}]/.test(v);
const imageItemProblems = (field: string, items: unknown[], ctx: ReportCtx): string[] => {
  const out: string[] = [];
  const seen = new Set<string>();
  items.forEach((it, i) => {
    const at = `RR-FIELD ${field}: item ${i}`;
    if (it === null || typeof it !== 'object' || Array.isArray(it)) { out.push(`${at} is not an object`); return; }
    const x = it as Json;
    for (const k of Object.keys(x)) if (!IMAGE_KEYS.includes(k)) out.push(`${at}: key ${k} is not allowed (the tree never carries a url or bytes)`);
    if (typeof x.scenario !== 'string' || !Object.prototype.hasOwnProperty.call(ctx.lists, x.scenario)) out.push(`${at}: scenario ${JSON.stringify(x.scenario)} is not a key of row-presentation.json`);
    else if (seen.has(x.scenario)) out.push(`${at}: scenario ${x.scenario} has two images (one image per option)`);
    else seen.add(x.scenario);
    if (typeof x.asset_id !== 'string' || x.asset_id === '') out.push(`${at}: asset_id is required`);
    if (!concrete(x.alt)) out.push(`${at}: alt is required, non-blank and concrete (no {placeholder})`);
    if ('caption' in x && !concrete(x.caption)) out.push(`${at}: caption, when sent, is non-blank and concrete`);
  });
  return out;
};

// MF-62: the loading state "What we checked". Closed keys; every value a server-formatted string (FE-05); the pace as integer milliseconds.
const LOADING = 'loading';
const CHECKED_KEY = 'what_we_checked';
const CHECKED_KEYS = ['groups', 'dates', 'skip_after_ms', 'ready_ms', 'address', 'min_ms'];
// The closed placeholders of a checked template and the response key that fills each (N-1 b, 2026-11-11: the limits line also names its house types).
const SLOTS: Array<[string, string]> = [['{value}', 'value'], ['{types}', 'types'], ['{address}', 'address']];
const isObj = (v: unknown): v is Json => v !== null && typeof v === 'object' && !Array.isArray(v);
const isMs = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v) && /^\d+$/.test(String(v));
const strayKeys = (x: Json, keys: string[], at: string, out: string[]): void => { for (const k of Object.keys(x)) if (!keys.includes(k)) out.push(`RR-CHECKED ${at}: key ${k} is not allowed`); };
const checkedLine = (tpl: unknown, x: Json, at: string, out: string[]): string => {
  if (typeof tpl !== 'string' || tpl === '') { out.push(`RR-CHECKED ${at}: no content text for ${String(x.key)}`); return ''; }
  let text = tpl;
  for (const [slot, k] of SLOTS) {
    const wants = tpl.includes(slot);
    if (wants && !(typeof x[k] === 'string' && x[k] !== '')) out.push(`RR-CHECKED ${at}: ${k} is required and is a string (the server formats, FE-05)`);
    if (!wants && x[k] !== undefined) out.push(`RR-CHECKED ${at}: this line takes no ${k}`);
    if (wants) text = text.replace(slot, () => String(x[k]));
  }
  return text;
};
const buildChecked = (w: unknown, ctx: ReportCtx, out: string[]): Json | undefined => {
  const c = ctx.content.states?.checked;
  if (!isObj(c)) { out.push('RR-CONTENT states.checked: missing'); return undefined; }
  if (!isObj(w)) { out.push(`RR-CHECKED ${CHECKED_KEY}: not an object`); return undefined; }
  strayKeys(w, CHECKED_KEYS, CHECKED_KEY, out);
  if (!isMs(w.min_ms)) out.push(`RR-CHECKED ${CHECKED_KEY}.min_ms: not integer milliseconds`);
  if (!isMs(w.skip_after_ms)) out.push(`RR-CHECKED ${CHECKED_KEY}.skip_after_ms: not integer milliseconds`);
  else if (isMs(w.min_ms) && w.skip_after_ms > w.min_ms) out.push(`RR-CHECKED ${CHECKED_KEY}.skip_after_ms: above min_ms`);
  if (!isMs(w.ready_ms)) out.push(`RR-CHECKED ${CHECKED_KEY}.ready_ms: not integer milliseconds`);
  else if (isMs(w.min_ms) && w.ready_ms > w.min_ms) out.push(`RR-CHECKED ${CHECKED_KEY}.ready_ms: after min_ms (the report opens before the ready line)`);
  let lastDone = 0;
  const groups: unknown[] = Array.isArray(w.groups) ? w.groups : [];
  if (!groups.length) out.push(`RR-CHECKED ${CHECKED_KEY}.groups: at least one group`);
  const seen = new Set<string>();
  const built = groups.map((g, gi) => {
    const at = `groups.${gi}`;
    if (!isObj(g)) { out.push(`RR-CHECKED ${at}: not an object`); return {}; }
    strayKeys(g, ['key', 'lines'], at, out);
    const tpls = c.lines?.[g.key];
    if (!isObj(tpls)) { out.push(`RR-CHECKED ${at}: unknown group ${String(g.key)}`); return {}; }
    if (seen.has(g.key)) out.push(`RR-CHECKED ${at}: group ${String(g.key)} twice`);
    seen.add(g.key);
    const lines: unknown[] = Array.isArray(g.lines) ? g.lines : [];
    if (!lines.length) out.push(`RR-CHECKED ${at}: a group carries at least one line (the producer omits an empty group)`);
    return { key: g.key, lines: lines.map((x, li) => {
      const lat = `${at}.lines.${li}`;
      if (!isObj(x)) { out.push(`RR-CHECKED ${lat}: not an object`); return {}; }
      strayKeys(x, ['key', 'value', 'types', 'delay_ms', 'done_ms'], lat, out);
      if (!isMs(x.delay_ms)) out.push(`RR-CHECKED ${lat}.delay_ms: not integer milliseconds`);
      if (!isMs(x.done_ms)) out.push(`RR-CHECKED ${lat}.done_ms: not integer milliseconds`);
      else if (isMs(x.delay_ms) && x.done_ms <= x.delay_ms) out.push(`RR-CHECKED ${lat}.done_ms: not after delay_ms`);
      if (isMs(x.done_ms) && x.done_ms > lastDone) lastDone = x.done_ms;
      const verb = c.verbs?.[g.key]?.[x.key];
      if (typeof verb !== 'string' || verb === '') out.push(`RR-CHECKED ${lat}: no content verb for ${String(x.key)}`);
      return { key: x.key, text: checkedLine(tpls[x.key], x, lat, out), verb, delay_ms: x.delay_ms, done_ms: x.done_ms };
    }) };
  });
  const tree: Json = { summary: c.summary, groups: built };
  if (w.dates !== undefined) {
    const d = w.dates;
    if (!isObj(d)) out.push(`RR-CHECKED dates: not an object`);
    else {
      strayKeys(d, ['lines', 'delay_ms'], 'dates', out);
      if (!isMs(d.delay_ms)) out.push('RR-CHECKED dates.delay_ms: not integer milliseconds');
      else if (isMs(w.ready_ms) && d.delay_ms > w.ready_ms) out.push('RR-CHECKED dates.delay_ms: after ready_ms');
      const ls: unknown[] = Array.isArray(d.lines) ? d.lines : [];
      if (!ls.length) out.push('RR-CHECKED dates.lines: at least one date (the producer omits the dates when none)');
      const texts = ls.map((x, li) => {
        if (!isObj(x)) { out.push(`RR-CHECKED dates.lines.${li}: not an object`); return ''; }
        strayKeys(x, ['key', 'value'], `dates.lines.${li}`, out);
        return checkedLine(c.dates?.[x.key], x, `dates.lines.${li}`, out);
      });
      tree.dates = { text: texts.join(' '), delay_ms: d.delay_ms };
    }
  }
  tree.skip = { text: c.skip, after_ms: w.skip_after_ms };
  if (isMs(w.ready_ms) && w.ready_ms < lastDone) out.push(`RR-CHECKED ${CHECKED_KEY}.ready_ms: before the last fact resolves`);
  tree.ready = { text: checkedLine(c.ready, w, `${CHECKED_KEY}.ready`, out), at_ms: w.ready_ms };
  tree.open = { text: c.open };
  tree.min_ms = w.min_ms;
  return tree;
};
// What the schema cannot say about checked: a loading tree only, and every text is a content template.
const reEscape = (t: string): string => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const tplRe = (t: string): string => {
  let r = reEscape(t);
  for (const [slot] of SLOTS) r = r.split(reEscape(slot)).join('.+');
  return r;
};
const checkedProblems = (tree: Json, ctx: ReportCtx): string[] => {
  const out: string[] = [];
  const ch = tree.checked;
  if (tree.lifecycle !== LOADING) out.push(`RR-LIFECYCLE checked: only on a ${LOADING} tree`);
  const c = ctx.content.states?.checked;
  if (!isObj(c) || !isObj(ch)) return [...out, ...(isObj(c) ? [] : ['RR-CONTENT states.checked: missing'])];
  if (ch.skip?.text !== c.skip) out.push('RR-CONTENT checked.skip: not content states.checked.skip');
  if (ch.summary !== c.summary) out.push('RR-CONTENT checked.summary: not content states.checked.summary');
  if (ch.open?.text !== c.open) out.push('RR-CONTENT checked.open: not content states.checked.open');
  if (typeof c.ready !== 'string' || !new RegExp(`^${tplRe(c.ready)}$`).test(String(ch.ready?.text))) out.push('RR-CONTENT checked.ready: text is not its content template');
  for (const g of Array.isArray(ch.groups) ? ch.groups : []) {
    for (const l of Array.isArray(g?.lines) ? g.lines : []) {
      const t = c.lines?.[g.key]?.[l?.key];
      if (typeof t !== 'string' || !new RegExp(`^${tplRe(t)}$`).test(String(l?.text))) out.push(`RR-CONTENT checked.${String(g.key)}.${String(l?.key)}: text is not its content template`);
      if (l?.verb !== c.verbs?.[g.key]?.[l?.key]) out.push(`RR-CONTENT checked.${String(g.key)}.${String(l?.key)}: verb is not its content verb`);
    }
  }
  if (ch.dates !== undefined) {
    const alt = Object.values(isObj(c.dates) ? c.dates : {}).map((t) => tplRe(String(t))).join('|');
    if (!new RegExp(`^(?:${alt})(?: (?:${alt}))*$`).test(String(ch.dates?.text))) out.push('RR-CONTENT checked.dates: text is not its content templates');
  }
  return out;
};

// 1. The capture: the declaration plus a response produce the tree. Accumulates every problem, then throws once.
export const buildTree = (response: Json, ctx: ReportCtx): Json => {
  const out: string[] = [];
  const fields = fieldsOf(ctx.decl);
  const reason = fields.find((f) => f.name === REASON_FIELD);
  const hasStatus = 'status' in response;
  const hasLife = 'lifecycle' in response;
  if (hasStatus === hasLife) out.push(`RR-STATUS response: exactly one of status and lifecycle is required`);
  const mk = (f: Json, value: string | null, status: string, label = String(f.label)): Json =>
    ({ field: String(f.name), source: kindOf(f), label, value, status, confidence: 'none', provenance: 'none', disclosures: [] });

  if (hasLife && !hasStatus) {
    const life = ctx.content.states?.lifecycle ?? {};
    const text = life[response.lifecycle];
    if (typeof text !== 'string' || text === '') out.push(`RR-LIFECYCLE response: unknown lifecycle: ${String(response.lifecycle)}`);
    if (!reason) out.push(`RR-FIELD declaration: no field ${REASON_FIELD}`);
    const withChecked = response.lifecycle === LOADING && CHECKED_KEY in response; // MF-62: only a loading response carries it
    for (const k of Object.keys(response)) if (k !== 'lifecycle' && !INFO_KEYS.includes(k) && !(withChecked && k === CHECKED_KEY)) out.push(`RR-FIELD unexpected field on a lifecycle response: ${k}`);
    const checked = withChecked ? buildChecked(response[CHECKED_KEY], ctx, out) : undefined;
    if (out.length) throw new ReportRenderError(out);
    return { lifecycle: response.lifecycle, nodes: [mk(reason as Json, text, 'none')], ...(checked ? { checked } : {}) };
  }

  const status = response.status;
  if (hasStatus && (typeof status !== 'string' || !statusPattern(ctx.schema).test(status))) out.push(`RR-STATUS response: unknown status: ${String(status)}`);
  const keys = Object.keys(response).filter((k) => !CONTROL_KEYS.includes(k) && !INFO_KEYS.includes(k));
  const picked: Json[] = [];
  for (const k of keys) {
    const hits = fields.filter((f) => f.name === k);
    const v = response[k];
    if (k === REASON_FIELD || k === PAGE_TEXT_FIELD) out.push(`RR-FIELD ${k}: produced by the renderer, not accepted from a response`);
    else if (hits.length === 0) out.push(`RR-FIELD unknown field: ${k}`);
    else if (hits.length > 1) out.push(`RR-FIELD ambiguous field name: ${k}`);
    else if (isImageField(hits[0] as Json)) { // MF-38: the image list
      if (v !== null && !Array.isArray(v)) out.push(`RR-FIELD ${k}: value is not a list of images`);
      else { const ps = imageItemProblems(k, v ?? [], ctx); out.push(...ps); if (!ps.length) picked.push(hits[0] as Json); }
    }
    else if (!(v === null || typeof v === 'string' || (typeof v === 'number' && Number.isFinite(v)))) out.push(`RR-FIELD ${k}: value is not a scalar`);
    else picked.push(hits[0] as Json);
  }
  const text = typeof status === 'string' ? registryText(ctx.content, status) : undefined;
  if (typeof status === 'string' && /^not_(permitted|evaluated):/.test(status) && text === undefined) out.push(`RR-CONTENT status: no content text for ${status}`);
  if (text !== undefined && !reason) out.push(`RR-FIELD declaration: no field ${REASON_FIELD}`);
  const captionDefault = ctx.content.illustrations?.caption_default;
  if (picked.some(isImageField) && !concrete(captionDefault)) out.push('RR-CONTENT illustrations.caption_default: missing');
  if (out.length) throw new ReportRenderError(out);

  const nodes: Json[] = [];
  const slots: Json[] = [];
  if (text !== undefined) nodes.push(mk(reason as Json, text, status));
  for (const f of fields) {
    if (!picked.includes(f)) continue;
    if (kindOf(f) === AD_KIND) { // MF-20: an ad field is a root slot, never a node; a null or empty value yields no slot (no empty box)
      const slot = slotOf(f, response[f.name], ctx);
      if (slot && slot.scenario !== undefined && /^not_(permitted|evaluated):/.test(String(status))) continue; // operator "4. D-7 yes": no scenario ad beside a card that is not permitted or not evaluated
      if (slot) slots.push(slot);
      continue;
    }
    if (isImageField(f)) { // MF-38: one image node; an empty or null list emits nothing (empty renders nothing)
      const items = (response[f.name] ?? []) as Json[];
      if (items.length) nodes.push({ field: String(f.name), source: kindOf(f), kind: IMAGE_KIND, label: String(f.label), images: items.map((x) => ({ scenario: x.scenario, asset_id: x.asset_id, alt: x.alt, caption: x.caption ?? captionDefault })) });
      continue;
    }
    const v = response[f.name];
    const value = v === null ? null : `${String(v)}${f.unit ? ` ${f.unit}` : ''}`;
    nodes.push(mk(f, value, status, status === 'at_least' ? `${f.label}, at least` : String(f.label)));
  }
  return slots.length ? { nodes, slots } : { nodes };
};

// MF-20 R-17 / R-34: what the schema cannot say about slots. A slot is declared with kind ad_slot, in the contract, carries the Sponsored label, and is never a node.
const slotProblems = (tree: Json, ctx: ReportCtx): string[] => {
  const out: string[] = [];
  const slots: Json[] = Array.isArray(tree?.slots) ? tree.slots : [];
  const nodes: Json[] = Array.isArray(tree?.nodes) ? tree.nodes : [];
  const fields = fieldsOf(ctx.decl);
  const ad = ctx.adContract;
  if (slots.length && !ad) out.push('RR-SLOT ad contract missing');
  if (tree?.lifecycle !== undefined && slots.length) out.push('RR-SLOT a lifecycle tree carries no slots');
  for (const n of nodes) if (n?.source === AD_KIND) out.push(`RR-SLOT ${String(n.field)}: an ad_slot source is never a node (R-34)`);
  const seen = new Set<string>();
  for (const sl of slots) {
    const at = `RR-SLOT ${String(sl?.field)}:`;
    if (seen.has(sl?.field)) out.push(`${at} duplicate slot`);
    seen.add(sl?.field);
    const hit = fields.find((f) => f.name === sl?.field);
    if (!hit || kindOf(hit) !== AD_KIND) out.push(`${at} field is not declared with kind ${AD_KIND}`);
    else if (String(hit.source).split(':')[1] !== sl.slot) out.push(`${at} slot ${String(sl.slot)} is not the declared member`);
    else if (sl.label !== hit.label) out.push(`${at} label is not the declared label`);
    if (ad && !(ad.slots ?? []).includes(sl?.slot)) out.push(`${at} slot ${String(sl?.slot)} is not in the ad contract`);
    const want = ad ? Object.entries(ad.scenario_fields ?? {}).find(([, name]) => name === sl?.field)?.[0] : undefined;
    if (sl?.slot === 'scenario_card' ? sl.scenario === undefined || sl.scenario !== want : sl?.scenario !== undefined) out.push(`${at} scenario ${String(sl?.scenario)} does not match the contract`);
    if (sl?.disclosure !== ctx.content.sponsored_label) out.push(`${at} disclosure is not content.sponsored_label (R-17)`);
  }
  return out;
};

// 2. The throw: schema (AJV, the one contract) plus what the schema cannot say. Accumulates, then throws once.
export const assertTree = (tree: Json, ctx: ReportCtx): void => {
  const out: string[] = [];
  const validate = validatorOf(ctx.schema);
  if (!validate(tree)) for (const e of validate.errors ?? []) out.push(`RR-SCHEMA ${e.instancePath || '/'}: ${e.message}`);
  const nodes: Json[] = Array.isArray(tree?.nodes) ? tree.nodes : [];
  const fields = fieldsOf(ctx.decl);
  const codes = disclosureCodes(ctx.content);
  const isLife = tree?.lifecycle !== undefined;
  if (isLife && nodes.length !== 1) out.push('RR-LIFECYCLE tree: a lifecycle tree carries exactly one message node');
  const seen = new Set<string>();
  if (nodes.filter((n) => n?.kind === IMAGE_KIND).length > 1) out.push(`RR-FIELD ${String(nodes.find((n) => n?.kind === IMAGE_KIND)?.field)}: at most one image node per tree`);
  nodes.forEach((n, i) => {
    if (seen.has(n?.field)) out.push(`RR-FIELD ${String(n?.field)}: duplicate node`);
    seen.add(n?.field);
    const hits = fields.filter((f) => f.name === n?.field);
    if (hits.length === 0) out.push(`RR-FIELD ${String(n?.field)}: node ${i} field is not declared`);
    else if (!hits.some((f) => kindOf(f) === n.source)) out.push(`RR-SOURCE ${String(n.field)}: node ${i} source ${String(n.source)} is not the declared kind`);
    if (n?.kind === IMAGE_KIND) { // MF-38: an image is not a reading; its own checks, and never in a lifecycle tree
      if (hits.length && !hits.some(isImageField)) out.push(`RR-FIELD ${String(n.field)}: node ${i} is an image but the field is not a content object[] field`);
      imageItemProblems(String(n.field), Array.isArray(n.images) ? n.images : [], ctx).forEach((p) => out.push(p));
      if (isLife) out.push(`RR-LIFECYCLE ${String(n.field)}: a lifecycle tree carries no image`);
      return;
    }
    const s = n?.status;
    if (typeof s === 'string' && /^not_(permitted|evaluated):/.test(s) && registryText(ctx.content, s) === undefined) out.push(`RR-CONTENT ${String(n.field)}: no content text for ${s}`);
    for (const c of Array.isArray(n?.disclosures) ? n.disclosures : []) if (!codes.includes(c)) out.push(`RR-CONTENT ${String(n.field)}: disclosure code not in disclosure_texts: ${String(c)}`);
    if (s === 'none' && !isLife) out.push(`RR-LIFECYCLE ${String(n.field)}: none outside a lifecycle tree`);
    if (isLife && s !== 'none') out.push(`RR-LIFECYCLE ${String(n?.field)}: a lifecycle node must carry none`);
    if (isLife && n?.field !== REASON_FIELD) out.push(`RR-LIFECYCLE ${String(n?.field)}: a lifecycle node must be ${REASON_FIELD}`);
  });
  slotProblems(tree, ctx).forEach((p) => out.push(p));
  if (tree?.checked !== undefined) checkedProblems(tree, ctx).forEach((p) => out.push(p)); // MF-62
  if (out.length) throw new ReportRenderError(out);
};

// 3. The projection: tree -> view. Target and scenario are checked first, then the tree.
export const viewOf = (tree: Json, pick: Json, ctx: ReportCtx): Json => {
  const row = ctx.layout.targets[pick.target];
  if (typeof pick.target !== 'string' || !Object.prototype.hasOwnProperty.call(ctx.layout.targets, pick.target) || !row) throw new ReportRenderError([`RR-TARGET ${String(pick.target)}: not a key of the layout table`]);
  const sc = pick.scenario;
  const noScenario = sc === undefined || sc === null;
  if (!noScenario && !(typeof sc === 'string' && Object.prototype.hasOwnProperty.call(ctx.lists, sc))) throw new ReportRenderError([`RR-SCENARIO ${JSON.stringify(sc)}: not a key of row-presentation.json`]);
  assertTree(tree, ctx);

  const dash = String(ctx.content.states.null_value);
  const fields = fieldsOf(ctx.decl);
  const view = (n: Json): ViewNode => {
    const s = String(n.status);
    const set = n.confidence !== 'none' || n.provenance !== 'none';
    return {
      field: n.field, label: n.label, text: n.value === null ? dash : n.value, status: s,
      badge: s.startsWith('not_') ? (s.split(':')[0] as string).replace(/_/g, ' ') : null,
      confidence: n.confidence, provenance: n.provenance,
      disclosures: (n.disclosures as string[]).map((c) => String(ctx.content.disclosure_texts[c].template ?? c)),
      showMeta: row.meta === 'always' || set, unavailable: false,
    };
  };
  const all: Json[] = (tree.nodes as Json[]).filter((n) => n.kind !== IMAGE_KIND);
  const reasonNode = all.find((n) => n.field === REASON_FIELD);
  const rest = all.filter((n) => n !== reasonNode);
  const listed: string[] = noScenario ? [] : (ctx.lists[sc as string] as string[]);
  const headline: ViewNode[] = listed.map((id) => {
    const n = rest.find((x) => x.field === id);
    if (n) return view(n);
    const f = fields.find((x) => x.name === id);
    return { field: id, label: String(f?.label ?? id), text: dash, status: 'none', badge: null, confidence: 'none', provenance: 'none', disclosures: [], showMeta: false, unavailable: true };
  });
  const detail = rest.filter((n) => !listed.includes(n.field)).map(view);
  const slots: ViewSlot[] = ((tree.slots ?? []) as Json[]).filter((x) => x.scenario === undefined || x.scenario === sc).map((x) => ({ field: x.field, slot: x.slot, ...(x.scenario !== undefined ? { scenario: x.scenario } : {}), label: x.label, text: x.value, disclosure: x.disclosure, placement: x.scenario !== undefined ? 'beside_card' : 'after_card' }));
  // MF-38: the picked option's one image, the same on every target; src only from the injected URL map (never from the tree).
  const imageNode = (tree.nodes as Json[]).find((n) => n.kind === IMAGE_KIND);
  const item = noScenario ? undefined : (imageNode?.images as Json[] | undefined)?.find((x) => x.scenario === sc);
  const src = item ? pick.urls?.[item.asset_id] : undefined;
  const out: Json = { target: pick.target, layout: row, headline, detail, slots, image_state: !item ? 'none' : typeof src === 'string' && src !== '' ? 'shown' : 'no_url' };
  if (item && out.image_state === 'shown') out.image = { field: imageNode?.field, label: imageNode?.label, asset_id: item.asset_id, alt: item.alt, caption: item.caption, src } as ViewImage;
  if (tree.lifecycle !== undefined) out.lifecycle = tree.lifecycle;
  if (reasonNode) out.reason = view(reasonNode);
  // MF-62: pace and the skip only on details: collapsed rows (mobile, web); admin and pdf draw every line at once and no skip (the D-K precedent:
  // data, not a target name). The skip href is the host's (pick.reportHref); without one no skip is drawn, never an inert control.
  if (tree.checked !== undefined) {
    const paced = row.details === 'collapsed';
    const href = typeof pick.reportHref === 'string' && /^\/(?![/\\])/.test(pick.reportHref) ? pick.reportHref : null; // same-origin path only (OUTPUT panel N-7)
    out.checked = { ...tree.checked, paced, href: paced ? href : null };
  }
  return out;
};

// ---- MF-57: the v21 report PAGE (approved mock v21; decision D-A (a), held for the operator) ------------------------------------------------
// A page tree is built from the page table (ctx.page = scripts/surfaces/_schema/report-page.json) and a page response
// { page, synthetic?, values: { <part key>: <server-formatted string> | null } }. Every shown text is a value the producer sent (R17, FE-05: a string,
// never a number, shown as sent), a content text (report-presentation.json `page`) or a ruled pending text (Q-G4 a: never a value).
// The contract is report-page.schema.json (it reuses the node contract's slot by $ref). Accumulates every problem, then throws once.
// MF-83 (FE-41): `ref` parts exist only in a summary section: `option` is the option section id, `ref` the role of that option's BUILT part whose text is shown.
export interface PagePart { role: string; brief: string; kind: 'value' | 'content' | 'pending' | 'ref' | 'drawing'; field?: string; key?: string; rule?: string; content?: string; pending?: string; option?: string; ref?: string; drawing?: LotDrawing; text: string }
// task-557 (MF-145, FE-75): + category, the option section's chip category (the table key, carried on the built option section; the counts are the server's).
export interface PageSection { kind: string; id: string; brief?: string; scenario?: string; category?: string; ad?: ReportSlot; parts: PagePart[] }
export interface PageTree { page: string; sections: PageSection[] }
// MF-38 follow-up (operator 2026-11-11, "y to all as built"): `images` maps an option to that option's one image (the MF-38 view image, its URL
// injected, never in the tree). pageViewOf sets none. task-485 (MF-130): the key is the option section id (o1 to o8); the customer lookup injects them
// after the view (src/lib/parcels/lookup-flow.ts, readOptionPictures), each with its short-lived link, expires_at and the desktop framing.
// task-557 (MF-145, FE-75): + counts, the chip counts the server made (validCounts), copied onto the view by lookup-flow beside house.
export interface PageView { target: string; layout: Json; sections: PageSection[]; images?: Record<string, ViewImage>; concepts?: Record<string, ConceptView[]>; sides?: Record<string, SideView>; counts?: CountView[]; scenes?: Record<string, SceneView>; roof_forms?: RoofFormsView }
// task-525 (MF-135; RR-1011 item 2, RR-0874 "Maximum five", migration 341 blueprint position 1 to 5): one concept picture of an option's gallery as the
// server signed it, with its blueprints in position order. pictures.ts builds them (readOptionPictureSet); the lookup sends them as the concepts key.
// task-574 (MF-161, ADOPT.LOTSET; RR-1348 item 2): one option's scene facts as the server resolved them (pictures.ts sceneFactsOf), copied onto the view by
// lookup-flow beside images; card 575 draws from them, and a null storeys or roof keeps the saved picture.
export interface SceneView { corner: boolean; lane: boolean; storeys: number | null; roof: string | null }
export interface BlueprintView { asset_id: string; alt: string; src: string; expires_at: string }
export interface ConceptView { asset_id: string; alt: string; src: string; expires_at: string; blueprints: BlueprintView[] }
// task-525 (MF-135 C7, the label commit; RR-1081 item 3; grounder Sonnet-PhoneLabel-G525): a From the side picture with the saved places of its shown labels,
// every leaf a string the server read from report-side-labels.json (FE-05: the clients place and anchor by these strings, never compute one).
export interface SideLabel { across: string; down: string; anchor: string; from_across?: string; from_down?: string; to_across?: string; to_down?: string }
export type SideLabels = Partial<Record<'storeys' | 'height' | 'wall', SideLabel>>;
export type SideView = ViewImage & { labels?: SideLabels };
/** The most blueprints one concept holds: migration 341's position CHECK (1 to 5), RR-0874 "Maximum five"; data in report-images.json (FE-05: no number here). */
export const MAX_BLUEPRINTS: number = (reportImagesConfig as { max_blueprints: number }).max_blueprints;

const AD_KIND_SECTION = 'ad';
/** task-522 (MF-127 commit 2; FE-41 and FE-34 dated notes): the fills a content part may name: count (the summary's drawn options), details and notes
 *  (an option section's built size.row.label and size.panel.notes parts); each fill text holds {count}. */
const FILLS = ['count', 'details', 'notes'];
const FILL_ROW = 'size.row.label';
const FILL_NOTE = 'size.panel.notes';
// task-519 (MF-122; RR-0667 ASK 2): + projects, the neighbours project cards by option section id (validProjects), never values.
// task-520 (MF-125, FE-68): + bylaws, the By-laws that apply rows by option section id (validBylaws), never values.
// task-525 (MF-135; plan C2 (d)): + concepts, the signed concept gallery by option section id (validConcepts), never values.
// task-525 (MF-135; plan C7 (b)): + sides, the signed From the side picture by option section id (validSide), never values.
// task-556 (MF-144, PLAN-556-v5 section 3.2): + house, the house-details form's value (the stepper list, its start index, the footprint minimum), sent only
// while the form is open; its shape is closed (validHouse) and a bad one is a defect.
// task-557 (MF-145, PLAN-557-v2 section 2.5): + counts, the three chip counts by category in the table's categories order, closed (validCounts).
const PAGE_RESPONSE_KEYS = ['page', 'synthetic', 'values', 'hidden', 'not_evaluated', 'flags', 'drawings', 'projects', 'bylaws', 'concepts', 'sides', 'house', 'counts'];
/** task-556: the house value the server sends while the house details form is open: { storeys: [{ value, label }], start, footprint_min_sqft }, no other key. */
export interface HouseView { storeys: Array<{ value: number; label: string }>; start: number; footprint_min_sqft: number }
const isPlain = (x: unknown): x is Json => x !== null && typeof x === 'object' && !Array.isArray(x);
const sameKeys = (o: Json, ks: string[]): boolean => Object.keys(o).length === ks.length && ks.every((k) => Object.hasOwn(o, k));
export const validHouse = (x: unknown): x is HouseView => {
  if (!isPlain(x) || !sameKeys(x, ['storeys', 'start', 'footprint_min_sqft'])) return false;
  const list = x.storeys;
  if (!Array.isArray(list) || list.length === 0) return false;
  if (!list.every((i) => isPlain(i) && sameKeys(i, ['value', 'label']) && typeof i.value === 'number' && Number.isFinite(i.value) && typeof i.label === 'string' && i.label !== '')) return false;
  return typeof x.start === 'number' && Number.isFinite(x.start) && x.start >= 0 && list[x.start] !== undefined && typeof x.footprint_min_sqft === 'number' && Number.isFinite(x.footprint_min_sqft);
};
/** task-557 (MF-145): one chip's data as the server sends it: { category, word, count, locked }, no other key. */
export interface CountView { category: string; word: string; count: number; locked: boolean }
/** task-557 (MF-145, PLAN-557-v2 section 2.5; the validHouse form): an array whose items are exactly { category, word, count, locked }, in the ids and order of
 *  the table's categories list; word a non-empty string, count a whole number of 0 or more (isMs: finite and digits only; the report-no-maths lock bans Number.isInteger here), locked a boolean. */
export const validCounts = (x: unknown, T: Json): x is CountView[] => {
  const ids: unknown[] = Array.isArray(T.categories) ? (T.categories as Json[]).map((c) => c?.id) : [];
  if (!Array.isArray(x) || x.length !== ids.length) return false;
  return x.every((i, n) => isPlain(i) && sameKeys(i, ['category', 'word', 'count', 'locked']) && i.category === ids[n] && typeof i.word === 'string' && i.word !== '' && isMs(i.count) && typeof i.locked === 'boolean');
};

// MF-83 group 2 (FE-42): the lot-view drawing, built by the server in a fixed 0..1000 frame. The client draws coordinates and does no geometry (Rule 16). The state is
// closed; an entry that is not exactly valid is DROPPED WHOLE (fail closed: the panel is left out, never half drawn). Ruled fallback lines are content keys in the table.
export interface LotDrawing { state: string; outline: number[][]; edges: { class: string; line: number[][] }[]; envelope?: number[][]; footprint?: number[][] }
// The limits are DATA (report-page.json `drawing`: frame, point_dims, min_ring, edge_ends, states, classes), never literals here (FE-05).
export const validDrawing = (d: unknown, cfg: Json): d is LotDrawing => {
  const isPt = (p: unknown): boolean => Array.isArray(p) && p.length === cfg.point_dims && p.every((n) => typeof n === 'number' && Number.isFinite(n) && n >= 0 && n <= cfg.frame);
  const isRing = (r: unknown): boolean => Array.isArray(r) && r.length >= cfg.min_ring && r.every(isPt);
  if (d === null || typeof d !== 'object' || Array.isArray(d)) return false;
  const x = d as Json;
  if (!(cfg.states as unknown[]).includes(x.state) || !isRing(x.outline)) return false;
  if (!Array.isArray(x.edges) || x.edges.length !== (x.outline as unknown[]).length) return false;
  if (!x.edges.every((e: Json) => e !== null && typeof e === 'object' && (cfg.classes as unknown[]).includes(e.class) && Array.isArray(e.line) && e.line.length === cfg.edge_ends && e.line.every(isPt))) return false;
  return (x.envelope === undefined || isRing(x.envelope)) && (x.footprint === undefined || isRing(x.footprint));
};
// task-519 (MF-122; RR-0667 ASK 2 "ensure we an existing component"; fe.42): the neighbours project cards of one option section, built and formatted by
// the server (project.ts) and checked here in the validDrawing form: closed keys, the required keys present, every leaf a non-empty string, a decision
// that is a content key the page texts hold. An invalid card is DROPPED WHOLE; an option whose region is not a non-empty string, or whose cards are all
// dropped, has none (no strip: fe.41). No cost and no link can travel: the card keys are closed.
export interface ProjectCardLine { label: string; from: string; to: string }
export interface ProjectCard { address: string; decision: string; date?: string; desc?: string; area?: string; lines?: ProjectCardLine[] }
export interface OptionProjects { region: string; cards: ProjectCard[] }
const CARD_KEYS = ['address', 'decision', 'date', 'desc', 'area', 'lines'];
const CARD_LINE_KEYS = ['label', 'from', 'to'];
const CARD_DECISIONS = ['nbr.decision.approved', 'nbr.decision.refused'];
/** The fixed page texts the card parts draw (the arrow, its screen-reader word, the permit floor-area label). */
const CARD_TEXT_KEYS = ['nbr.arrow', 'nbr.arrow_sr', 'nbr.permit_area'];
const leaf = (v: unknown): boolean => typeof v === 'string' && v !== '';
const closed = (x: unknown, keys: string[]): x is Json => x !== null && typeof x === 'object' && !Array.isArray(x) && Object.keys(x).every((k) => keys.includes(k));
export const validProjectCard = (c: unknown, texts: Json): c is ProjectCard => {
  if (!closed(c, CARD_KEYS) || !leaf(c.address) || !CARD_DECISIONS.includes(c.decision) || !leaf(texts[c.decision])) return false;
  for (const k of ['date', 'desc', 'area']) if (c[k] !== undefined && !leaf(c[k])) return false;
  if (c.lines === undefined) return true;
  return Array.isArray(c.lines) && c.lines.length > 0 && c.lines.every((l: unknown) => closed(l, CARD_LINE_KEYS) && CARD_LINE_KEYS.every((k) => leaf(l[k])));
};
export const validProjects = (o: unknown, texts: Json): OptionProjects | null => {
  if (!closed(o, ['region', 'cards']) || !leaf(o.region) || !Array.isArray(o.cards)) return null;
  // A card dropped here is not silent: the producer runs this same check before it sends and counts each drop in its lineage (project.ts lineage.projects).
  const cards = (o.cards as unknown[]).flatMap((c) => (validProjectCard(c, texts) ? [c] : []));
  return cards.length ? { region: String(o.region), cards } : null;
};
/** task-519: the built parts of one option's cards, card n under brief <brief>.n: the address, the decision, the month and year, the description, each line as
 *  label, from, the arrow (hidden from assistive tech) and its screen-reader word, to; then the floor area label and value. Every value part carries the table
 *  part's field and rule (assertPage: one declared field). */
const cardParts = (pr: OptionProjects, p: Json, texts: Json): Json[] => {
  const base = (role: string, brief: string): Json => ({ role, brief });
  const val = (role: string, brief: string, text: string): Json => ({ ...base(role, brief), kind: 'value', field: p.field, rule: p.rule, text });
  const con = (role: string, brief: string, content: string): Json => ({ ...base(role, brief), kind: 'content', content, text: String(texts[content]) });
  const out: Json[] = [{ ...base('nbr.region', String(p.brief)), kind: 'content', content: p.region, text: pr.region }];
  const numbered: ProjectCard[] = [];
  pr.cards.forEach((c) => {
    // the card's number is the length push returns (1 for the first card), so the brief B15.n is built with no arithmetic (FE-05, report-no-maths)
    const b = `${String(p.brief)}.${numbered.push(c)}`;
    out.push(val('nbr.card.address', b, c.address), con('nbr.card.decision', b, c.decision));
    if (c.date !== undefined) out.push(val('nbr.card.date', b, c.date));
    if (c.desc !== undefined) out.push(val('nbr.card.desc', b, c.desc));
    for (const l of c.lines ?? []) out.push(val('nbr.card.row.label', b, l.label), val('nbr.card.row.from', b, l.from), con('nbr.card.row.arrow', b, 'nbr.arrow'), con('nbr.card.row.arrow_sr', b, 'nbr.arrow_sr'), val('nbr.card.row.to', b, l.to));
    if (c.area !== undefined) out.push(con('nbr.card.area_label', b, 'nbr.permit_area'), val('nbr.card.area', b, c.area));
  });
  return out;
};
// task-520 (MF-125, FE-68; RR-1070 draft v4 candidate 5 :1821 and :1856; fe.42): the By-laws that apply rows of one option section, built and worded by the
// server (project.ts) and checked here in the validProjects form: closed keys cat, label, clause and value; cat one of the five categories of the bylaw_results
// contract; label and value non-empty strings; clause a string (the stored evidence_ref, or the empty string where none is stored). An invalid row is DROPPED
// WHOLE; an option whose rows are all dropped has none (no list: fe.41).
export interface BylawRow { cat: string; label: string; clause: string; value: string }
const BYLAW_CONTRACT = bylawResultsContract as unknown as { categories: Array<{ id: string; label: string }>; heading: string; all: string };
/** The five chip categories, in their order (data in the contract). */
export const BYLAW_CATEGORIES: readonly string[] = Object.freeze(BYLAW_CONTRACT.categories.map((c) => c.id));
const BYLAW_ROW_KEYS = ['cat', 'label', 'clause', 'value'];
export const validBylawRow = (r: unknown): r is BylawRow => closed(r, BYLAW_ROW_KEYS) && BYLAW_CATEGORIES.includes(String(r.cat)) && leaf(r.label) && typeof r.clause === 'string' && leaf(r.value);
export const validBylaws = (o: unknown): BylawRow[] | null => {
  if (!Array.isArray(o)) return null;
  const rows = (o as unknown[]).flatMap((r) => (validBylawRow(r) ? [r] : []));
  return rows.length ? rows : null;
};
/** task-520: the built parts of one option's list: the heading (its {count} the number of rows), the chips All and the five categories each with its count,
 *  then each category's group heading and count and its rows, row n under brief <brief>.n (label, the clause when not empty, value). Every count is the length
 *  of a list of surviving rows and every number the length push returns: no arithmetic (FE-05, report-no-maths). Every value part carries the table part's
 *  field and rule. Nothing is sorted by the renderers: the order is built here, by category in the contract order. */
const bylawParts = (rows: BylawRow[], p: Json, texts: Json): Json[] => {
  const b = String(p.brief);
  const con = (role: string, content: string, text: string): Json => ({ role, brief: b, kind: 'content', content, text });
  const val = (role: string, brief: string, text: string): Json => ({ role, brief, kind: 'value', field: p.field, rule: p.rule, text });
  const heading = String(texts[BYLAW_CONTRACT.heading] ?? '').replace('{count}', String(rows.length));
  const out: Json[] = [con('bylaws.heading', BYLAW_CONTRACT.heading, heading), con('bylaws.chip.all', BYLAW_CONTRACT.all, String(texts[BYLAW_CONTRACT.all])), val('bylaws.chip_n.all', b, String(rows.length))];
  const byCat = BYLAW_CONTRACT.categories.map((c) => ({ c, rs: rows.filter((r) => r.cat === c.id) }));
  for (const { c, rs } of byCat) out.push(con(`bylaws.chip.${c.id}`, c.label, String(texts[c.label])), val(`bylaws.chip_n.${c.id}`, b, String(rs.length)));
  const numbered: BylawRow[] = [];
  for (const { c, rs } of byCat) {
    out.push(con(`bylaws.group.${c.id}`, c.label, String(texts[c.label])), val(`bylaws.group_n.${c.id}`, b, String(rs.length)));
    for (const r of rs) {
      const n = `${b}.${numbered.push(r)}`;
      out.push(val(`bylaws.row.${c.id}.label`, n, r.label));
      if (r.clause !== '') out.push(val(`bylaws.row.${c.id}.clause`, n, r.clause));
      out.push(val(`bylaws.row.${c.id}.value`, n, r.value));
    }
  }
  return out;
};
// task-525 (MF-135; plan C2 (d)): one option's concept gallery, checked in the validProjects form: closed keys, every leaf a non-empty string, at most
// MAX_BLUEPRINTS blueprints. An invalid concept is DROPPED WHOLE and the option's other concepts stay; an option left with none has no gallery (fe.41).
// The concept count is the stored count of the chosen set (no stored cap).
const PICTURE_KEYS = ['asset_id', 'alt', 'src', 'expires_at'];
const validPicture = (x: unknown, keys: string[]): x is Json => closed(x, keys) && PICTURE_KEYS.every((k) => leaf((x as Json)[k]));
export const validConcept = (c: unknown): c is ConceptView =>
  validPicture(c, [...PICTURE_KEYS, 'blueprints']) && Array.isArray(c.blueprints) && c.blueprints.length <= MAX_BLUEPRINTS && c.blueprints.every((b: unknown) => validPicture(b, PICTURE_KEYS));
export const validConcepts = (o: unknown): ConceptView[] | null => {
  if (!Array.isArray(o)) return null;
  const list = (o as unknown[]).flatMap((c) => (validConcept(c) ? [c] : []));
  return list.length ? list : null;
};
// task-574 (MF-161, fe.69): the scene facts by option, checked in the validConcepts form: closed keys, all four present, corner and lane booleans, storeys an
// integer of one or more or null, roof a string or null. An invalid entry is DROPPED WHOLE (that option keeps its saved picture); none left is null.
const SCENE_KEYS = ['corner', 'lane', 'storeys', 'roof'];
const WHOLE = /^[1-9]\d*$/; // a whole storeys count of one or more, read as text (FE-05: no maths in this file); review#1: prior /^-?\d+$/ took 0 and below
const validScene = (x: unknown): x is SceneView => closed(x, SCENE_KEYS) && SCENE_KEYS.every((k) => k in x) && typeof x.corner === 'boolean' && typeof x.lane === 'boolean'
  && (x.storeys === null || (typeof x.storeys === 'number' && WHOLE.test(JSON.stringify(x.storeys)))) && (x.roof === null || typeof x.roof === 'string');
export const validScenes = (o: unknown): Record<string, SceneView> | null => {
  if (o === null || typeof o !== 'object' || Array.isArray(o)) return null;
  const kept = Object.entries(o as Json).filter(([, v]) => validScene(v));
  return kept.length ? Object.fromEntries(kept) as Record<string, SceneView> : null;
};
// task-525 (MF-135; plan C7 (b)): one option's From the side picture as the server signed it (pictures.ts, the main picture's ViewImage form): closed keys,
// every leaf a non-empty string, the phone frame whole or absent and the desktop frame whole or absent, at least one of them. An invalid entry is DROPPED WHOLE
// (no picture, no part: fe.41).
// task-525 C7 label commit: + labels, closed: storeys, height and wall, each a closed set of string leaves with an anchor from the closed list (an invalid
// labels member drops the whole entry).
const SIDE_KEYS = ['field', 'label', 'caption', 'expires_at', 'asset_id', 'alt', 'src', 'desktop', 'labels'];
const PHONE_KEYS = ['asset_id', 'alt', 'src'];
export const SIDE_LABEL_NAMES: readonly string[] = ['storeys', 'height', 'wall'];
export const SIDE_ANCHORS: readonly string[] = ['left middle', 'centre', 'right middle'];
const LABEL_KEYS = ['across', 'down', 'anchor', 'from_across', 'from_down', 'to_across', 'to_down'];
const LINE_KEYS = ['from_across', 'from_down', 'to_across', 'to_down'];
const validLabels = (l: unknown): boolean => closed(l, [...SIDE_LABEL_NAMES]) && Object.values(l).every((x) => closed(x, LABEL_KEYS) && leaf(x.across) && leaf(x.down) && SIDE_ANCHORS.includes(x.anchor)
  && (LINE_KEYS.every((k) => x[k] === undefined) || LINE_KEYS.every((k) => leaf(x[k]))));
export const validSide = (x: unknown): x is SideView => {
  if (!closed(x, SIDE_KEYS) || !['field', 'label', 'caption', 'expires_at'].every((k) => leaf(x[k]))) return false;
  if (x.labels !== undefined && !validLabels(x.labels)) return false;
  const phone = PHONE_KEYS.filter((k) => x[k] !== undefined);
  if (phone.length && (phone.length !== PHONE_KEYS.length || !PHONE_KEYS.every((k) => leaf(x[k])))) return false;
  if (x.desktop !== undefined && !validPicture(x.desktop, PICTURE_KEYS)) return false;
  return phone.length > 0 || x.desktop !== undefined;
};
// task-586 (MF-171, ROOF.FORMS; RR-1393, RR-1350; plan rulings A1, F1; fe.67, fe.68): both roof forms of a shown roof option as the server built them
// (src/lib/parcels/report-page.ts roofFormsOf), copied onto the view by lookup-flow: per form stored, the option section built for that form, its scene and its
// main picture. Checked here in the validScenes form: closed keys at every level, shown flat or pitched and stored; a form not stored carries null section,
// scene and picture; a stored form carries its section (the option's own id). An invalid entry is DROPPED WHOLE (that option keeps today's single form);
// none left is null. The page-view key is unrelated to the page table's section count of the same name.
// Dated 2026-12-24 (RR-1398; shape by Pitched-B-Shape-Grounder): title (flat or pitched) names the roof word the page draws; shown none is a pitched B lot,
// whose entry needs title pitched, the flat form stored and the pitched form not stored; otherwise shown equals title and that form is stored. Prior text:
// shown flat or pitched and stored, no title.
export interface RoofFormView { stored: boolean; section: PageSection | null; scene: SceneView | null; picture: ViewImage | null }
export interface RoofFormsEntry { shown: 'flat' | 'pitched' | 'none'; title: 'flat' | 'pitched'; flat: RoofFormView; pitched: RoofFormView }
export type RoofFormsView = Record<string, RoofFormsEntry>;
const ROOF_FORM_KEYS = ['stored', 'section', 'scene', 'picture'];
const ROOF_FORMS_KEYS = ['shown', 'title', 'flat', 'pitched'];
const ROOF_FORM_NAMES = ['flat', 'pitched'];
const SECTION_KEYS = ['kind', 'id', 'brief', 'scenario', 'category', 'ad', 'parts'];
const validFormSection = (x: unknown, option: string): boolean => closed(x, SECTION_KEYS) && x.id === option && typeof x.kind === 'string' && Array.isArray(x.parts);
const validFormPicture = (x: unknown): boolean => x === null || (validSide(x) && x.labels === undefined);
const validRoofForm = (x: unknown, option: string): x is RoofFormView => {
  if (!closed(x, ROOF_FORM_KEYS) || !ROOF_FORM_KEYS.every((k) => k in x) || typeof x.stored !== 'boolean') return false;
  if (x.stored === false) return x.section === null && x.scene === null && x.picture === null;
  return validFormSection(x.section, option) && (x.scene === null || validScene(x.scene)) && validFormPicture(x.picture);
};
const validRoofFormsEntry = (x: unknown, option: string): x is RoofFormsEntry => {
  if (!closed(x, ROOF_FORMS_KEYS) || !ROOF_FORMS_KEYS.every((k) => k in x)) return false;
  if (!ROOF_FORM_NAMES.includes(String(x.title)) || !(ROOF_FORM_NAMES.includes(String(x.shown)) || x.shown === 'none')) return false;
  if (!validRoofForm(x.flat, option) || !validRoofForm(x.pitched, option)) return false;
  if (x.shown === 'none') return x.title === 'pitched' && (x.flat as Json).stored === true && (x.pitched as Json).stored === false;
  return x.shown === x.title && (x[String(x.shown)] as Json).stored === true;
};
export const validRoofForms = (o: unknown): RoofFormsView | null => {
  if (o === null || typeof o !== 'object' || Array.isArray(o)) return null;
  const kept = Object.entries(o as Json).filter(([id, v]) => validRoofFormsEntry(v, id));
  return kept.length ? Object.fromEntries(kept) as RoofFormsView : null;
};
/** The page flag of an option's From the side picture, derived by buildPage from the validated entry (the producer sends none). */
export const sideFlagOf = (option: string): string => `side_${option}`;
/** The page flag of an option's gallery, derived by buildPage from the validated entry (the producer sends none). */
export const galleryFlagOf = (option: string): string => `gal_${option}`;
/** The page texts of the built slide parts (B5 :1094, :1095, :1101); the slide parts fill {i} and {n} here, never on screen (FE-05). */
export const GALLERY_TEXTS = { first: 'gal.slide.first', slide: 'gal.slide', caption: 'gal.caption', count: 'gal.count', blueprint: 'bp.button' } as const;
/** The option roles that may hold the section's own label ({label}, filled from the section's BUILT label part: FE-18, no copied value). */
export const GALLERY_LABEL_ROLES: readonly string[] = ['gal.region', 'gal.prev', 'gal.next', 'gal.dock'];
/** task-138 (MF-141; PLAN-138-v2 sections 3.1 and 3.4): the two tile suffix roles of a renovation option and the page text of the spoken name they carry: the
 *  built part's text is that text with {see} the section's built See details part of the tile and {suffix} the suffix's own page text (FE-05: filled here). */
export const SUFFIX_ROLES: Readonly<Record<string, string>> = Object.freeze({ 'size.suffix': 'size.button', 'cost.suffix': 'cost.button' });
export const SEE_NAMED_TEXT = 'tile.see_named';
/** task-525: the built slide parts of one option's gallery. The slide list starts with slide 1 (the main picture) and each concept is pushed; a slide's
 *  number is the length push returns and N the list length, so no number is computed (FE-05, report-no-maths). Slide i is brief GAL.i (its spoken name and
 *  its counter; a concept slide also its caption chip). */
const slidesOf = (cs: ConceptView[]): { first: number; numbered: Array<{ c: ConceptView; i: number }>; n: string } => {
  const slides: Array<ConceptView | null> = [];
  const first = slides.push(null);
  const numbered = cs.map((c) => ({ c, i: slides.push(c) }));
  return { first, numbered, n: String(slides.length) };
};
const galleryParts = (cs: ConceptView[], texts: Json): Json[] => {
  const con = (role: string, brief: string, content: string, text: string): Json => ({ role, brief, kind: 'content', content, text });
  const { first, numbered, n } = slidesOf(cs);
  const fill = (k: string, i: number): string => String(texts[k]).replace('{i}', String(i)).replace('{n}', n);
  const out: Json[] = [con('gal.slide.first', `GAL.${first}`, GALLERY_TEXTS.first, fill(GALLERY_TEXTS.first, first)), con('gal.count', `GAL.${first}`, GALLERY_TEXTS.count, fill(GALLERY_TEXTS.count, first))];
  for (const { i } of numbered) out.push(con('gal.slide', `GAL.${i}`, GALLERY_TEXTS.slide, fill(GALLERY_TEXTS.slide, i)), con('gal.caption', `GAL.${i}`, GALLERY_TEXTS.caption, String(texts[GALLERY_TEXTS.caption])), con('gal.count', `GAL.${i}`, GALLERY_TEXTS.count, fill(GALLERY_TEXTS.count, i)));
  return out;
};
/** task-525: the See blueprint parts of one option: for each concept slide i with blueprints, bp.button under brief BP.i, numbered as the slides are (the
 *  sheet draws that concept's blueprints from the signed list, in position order; it adds no text). */
const blueprintParts = (cs: ConceptView[], texts: Json): Json[] =>
  slidesOf(cs).numbered.flatMap(({ c, i }) => (c.blueprints.length ? [{ role: 'bp.button', brief: `BP.${i}`, kind: 'content', content: GALLERY_TEXTS.blueprint, text: String(texts[GALLERY_TEXTS.blueprint]) }] : []));
const pageValidators = new WeakMap<object, any>();
const pageValidatorOf = (pageSchema: Json, treeSchema: Json): any => {
  let v = pageValidators.get(pageSchema);
  if (!v) {
    const ajv = new Ajv2020({ allErrors: true, strict: true }) as any;
    ajv.addSchema(treeSchema);
    v = ajv.compile(pageSchema);
    pageValidators.set(pageSchema, v);
  }
  return v;
};
const pageTexts = (ctx: ReportCtx): Json => (ctx.content.page ?? {}) as Json;
const oneField = (fields: Json[], name: unknown, at: string, out: string[]): Json | undefined => {
  const hits = fields.filter((f) => f.name === name);
  if (hits.length === 0) out.push(`RR-FIELD ${String(name)}: not declared (${at})`);
  else if (hits.length > 1) out.push(`RR-FIELD ${String(name)}: ambiguous field name (${at})`);
  return hits.length === 1 ? hits[0] : undefined;
};

export const buildPage = (response: Json, ctx: ReportCtx): Json => {
  const out: string[] = [];
  const T = ctx.page as Json;
  const texts = pageTexts(ctx);
  const fields = fieldsOf(ctx.decl);
  const dash = String(ctx.content.states.null_value);
  if (response?.page !== T.layout) out.push(`RR-PAGE response: page is not ${String(T.layout)}`);
  for (const k of Object.keys(response ?? {})) if (!PAGE_RESPONSE_KEYS.includes(k)) out.push(`RR-PAGE response: unexpected key ${k}`);
  const values: Json = response?.values !== null && typeof response?.values === 'object' ? response.values : {};
  if (values !== response?.values) out.push('RR-PAGE response: values is not an object');
  // MF-19 (D-5, D-6): the page flags are the server's (response.flags; names from the table's closed `flags` list). A section or part whose
  // `when` flag is not sent true is left out: no flag, no section (fail closed). A hidden part's key is still a declared key (the values check).
  const declared: unknown[] = Array.isArray(T.flags) ? T.flags : [];
  const rawFlags: unknown = response?.flags;
  const sentFlags: Json = rawFlags !== null && typeof rawFlags === 'object' && !Array.isArray(rawFlags) ? (rawFlags as Json) : {};
  if (rawFlags !== undefined && sentFlags !== rawFlags) out.push('RR-PAGE response: flags is not an object');
  // task-525 (MF-135; plan C2 (d)): valid concept galleries by option section id; an invalid concept is dropped whole, a non-option key or a non-object is a
  // defect. The gal_<o> flag is buildPage's own, set in its own copy of the flags from the validated entry, so the stored response and the producer send none
  // and a sent gal flag with no valid entry reads false.
  const rawConcepts: unknown = response?.concepts;
  const concepts = new Map<string, ConceptView[]>();
  if (rawConcepts !== undefined && (rawConcepts === null || typeof rawConcepts !== 'object' || Array.isArray(rawConcepts))) out.push('RR-PAGE response: concepts is not an object');
  else for (const [k, o] of Object.entries((rawConcepts ?? {}) as Json)) {
    if (!(T.sections as Json[]).some((x) => x.id === k && x.kind === 'option')) out.push(`RR-PAGE concepts ${k}: not an option section id`);
    else { const v = validConcepts(o); if (v) concepts.set(k, v); }
  }
  // task-525 (MF-135; plan C7 (b)): valid From the side pictures by option section id, in the concepts form; side_<o> is buildPage's own flag.
  const rawSides: unknown = response?.sides;
  const sides = new Map<string, SideView>();
  if (rawSides !== undefined && (rawSides === null || typeof rawSides !== 'object' || Array.isArray(rawSides))) out.push('RR-PAGE response: sides is not an object');
  else for (const [k, o] of Object.entries((rawSides ?? {}) as Json)) {
    if (!(T.sections as Json[]).some((x) => x.id === k && x.kind === 'option')) out.push(`RR-PAGE sides ${k}: not an option section id`);
    else if (validSide(o)) sides.set(k, o);
  }
  // task-556 (MF-144, PLAN-556-v5 section 3.2): the house value, closed shape; it is the view's (lookup-flow copies it), never a tree part.
  if (response?.house !== undefined && !validHouse(response.house)) out.push('RR-PAGE response: house is not the closed house value');
  // task-557 (MF-145, PLAN-557-v2 section 2.5): the counts value, closed against the table's categories; checked only when sent and only when the table holds a
  // categories list (a ctx that plants none never fails on counts); it is the view's (lookup-flow copies it), never a tree part.
  if (response?.counts !== undefined && Array.isArray(T.categories) && !validCounts(response.counts, T)) out.push('RR-PAGE response: counts is not the closed counts value');
  const flags: Json = { ...sentFlags };
  for (const s of T.sections as Json[]) if (s.kind === 'option' && declared.includes(galleryFlagOf(String(s.id)))) flags[galleryFlagOf(String(s.id))] = concepts.has(String(s.id));
  for (const s of T.sections as Json[]) if (s.kind === 'option' && declared.includes(sideFlagOf(String(s.id)))) flags[sideFlagOf(String(s.id))] = sides.has(String(s.id));
  for (const [k, v] of Object.entries(flags)) {
    if (!declared.includes(k)) out.push(`RR-PAGE flag ${k}: not a flag of the page table`);
    if (typeof v !== 'boolean') out.push(`RR-PAGE flag ${k}: not a boolean`);
  }
  const on = (w: unknown, at: string): boolean => {
    if (w === undefined) return true;
    if (!declared.includes(w)) { out.push(`RR-PAGE ${at}: when ${String(w)} is not a flag of the page table`); return false; }
    return flags[w as string] === true;
  };
  // MF-83 (FE-42): valid drawings by option section id; an invalid entry is dropped whole, a non-option key or a non-object is a defect.
  const rawDrawings: unknown = response?.drawings;
  const drawings = new Map<string, LotDrawing>();
  if (rawDrawings !== undefined && (rawDrawings === null || typeof rawDrawings !== 'object' || Array.isArray(rawDrawings))) out.push('RR-PAGE response: drawings is not an object');
  else for (const [k, d] of Object.entries((rawDrawings ?? {}) as Json)) {
    if (!(T.sections as Json[]).some((x) => x.id === k && x.kind === 'option')) out.push(`RR-PAGE drawings ${k}: not an option section id`);
    else if (validDrawing(d, T.drawing)) drawings.set(k, d);
  }
  // task-519 (MF-122): valid project cards by option section id; an invalid card is dropped whole, a non-option key or a non-object is a defect.
  const rawProjects: unknown = response?.projects;
  const projects = new Map<string, OptionProjects>();
  if (rawProjects !== undefined && (rawProjects === null || typeof rawProjects !== 'object' || Array.isArray(rawProjects))) out.push('RR-PAGE response: projects is not an object');
  else for (const [k, o] of Object.entries((rawProjects ?? {}) as Json)) {
    if (!(T.sections as Json[]).some((x) => x.id === k && x.kind === 'option')) out.push(`RR-PAGE projects ${k}: not an option section id`);
    else { const v = validProjects(o, texts); if (v) projects.set(k, v); }
  }
  // task-520 (MF-125): valid by-law rows by option section id; an invalid row is dropped whole, a non-option key or a non-object is a defect.
  const rawBylaws: unknown = response?.bylaws;
  const bylaws = new Map<string, BylawRow[]>();
  if (rawBylaws !== undefined && (rawBylaws === null || typeof rawBylaws !== 'object' || Array.isArray(rawBylaws))) out.push('RR-PAGE response: bylaws is not an object');
  else for (const [k, o] of Object.entries((rawBylaws ?? {}) as Json)) {
    if (!(T.sections as Json[]).some((x) => x.id === k && x.kind === 'option')) out.push(`RR-PAGE bylaws ${k}: not an option section id`);
    else { const v = validBylaws(o); if (v) bylaws.set(k, v); }
  }
  const keys = new Set<string>();
  const built: [Json, Json | null][] = []; // [table section, built section or null], in table order
  for (const s of T.sections as Json[]) {
    const vocab: unknown = T.kinds?.[s.kind];
    if (!Array.isArray(vocab)) out.push(`RR-PAGE ${String(s.id)}: unknown section kind ${String(s.kind)}`);
    if (s.kind === AD_KIND_SECTION) { // MF-20 path: a declared ad_slot field; a null or empty creative yields no section (no empty box)
      if (s.when !== undefined) out.push(`RR-PAGE ${String(s.id)}: an ad section takes no when (it shows by its creative only; MF-19 OUTPUT fold RG-2)`);
      // task-560 (MF-148, plan 3.6): an ad section's option key, when present, names the option section it follows.
      if (s.option !== undefined && !(T.sections as Json[]).some((x) => x.kind === 'option' && x.id === s.option)) out.push(`RR-PAGE ${String(s.id)}: option ${String(s.option)} is not an option section`);
      const f = oneField(fields, s.field, String(s.id), out);
      if (f && kindOf(f) !== AD_KIND) out.push(`RR-SLOT ${String(s.field)}: field is not declared with kind ${AD_KIND}`);
      keys.add(String(s.field));
      const v = values[s.field];
      if (!(v === undefined || v === null || typeof v === 'string')) out.push(`RR-PAGE ${String(s.field)}: value is not a string`);
      const slot = f && kindOf(f) === AD_KIND && typeof v === 'string' ? slotOf(f, v, ctx) : null;
      built.push([s, slot ? { kind: s.kind, id: s.id, brief: s.brief, ad: slot, parts: [] } : null]);
      continue;
    }
    const shown = on(s.when, String(s.id));
    const partsShown: boolean[] = [];
    // task-525 (MF-135 C7, the label commit; RR-1081 item 3; Q5; FE-41): a From the side label is two table parts with the same label name, its value (field,
    // rule, key, the fitted value) and its word (content); both are kept only when the side picture carries that label (the saved row shows it) AND the value
    // is sent: a label switched off (Main wall height on a flat roof) or with no value is left out, never a dash.
    const labelOn = (p: Json): boolean => {
      if (p.label === undefined) return true;
      // task-132 (MF-119, dated 2026-12-18): the value part whose own when flag is on (a label with a flat and a pitched value part reads the shown arm);
      // prior form: the first value part with that label name.
      const vp = (s.parts as Json[]).find((q) => q.label === p.label && q.field !== undefined && (q.when === undefined || flags[q.when as string] === true));
      const v = vp ? values[vp.key] : undefined;
      return sides.get(String(s.id))?.labels?.[p.label as 'storeys' | 'height' | 'wall'] !== undefined && typeof v === 'string' && v !== '';
    };
    const parts = (s.parts as Json[]).map((p): Json | Json[] => {
      const at = `${String(s.id)}.${String(p.role)}`;
      const need = p.needs === undefined || (Array.isArray(p.needs) && drawings.has(String(s.id)) && p.needs.includes(drawings.get(String(s.id))!.state));
      partsShown.push(on(p.when, at) && need && labelOn(p));
      if (p.label !== undefined && (s.kind !== 'option' || !SIDE_LABEL_NAMES.includes(p.label))) out.push(`RR-PAGE ${at}: a label part is only in an option section and names storeys, height or wall`);
      if (p.drawing === true && s.kind !== 'option') out.push(`RR-PAGE ${at}: a drawing part is only in an option section`);
      if (Array.isArray(vocab) && !vocab.includes(p.role)) out.push(`RR-PAGE ${at}: role not in the ${String(s.kind)} vocabulary`);
      const base = { role: p.role, brief: p.brief };
      // MF-83 (FE-41): a summary part names its option and may be a reference to that option's built part (resolved below, after the options are built).
      if (p.option !== undefined && s.kind !== 'summary') out.push(`RR-PAGE ${at}: option is only for a summary part`);
      // task-521 (MF-126; FE-41 and FE-18 dated note 2026-12-08; RR-0867 item 3, RR-0794: draft v3 B-current.html:1591 the This lot rows): a table part with
      // from is a reference to a part of the lot_facts section named by from, found by its role (ref) and its own element id (brief); it is built as a plain ref
      // part (no option, no new key: the lookup route's strict page schema) and its text is filled below from that BUILT part, never copied (FE-18).
      if (p.from !== undefined) {
        const src = (T.sections as Json[]).find((x) => x.id === p.from);
        if (s.kind !== 'summary') out.push(`RR-PAGE ${at}: a from part is only in a summary section`);
        if (!src || src.kind !== 'lot_facts') out.push(`RR-PAGE ${at}: from ${String(p.from)} is not a lot_facts section id`);
        else if (!(Array.isArray(T.kinds?.lot_facts) && T.kinds.lot_facts.includes(p.ref))) out.push(`RR-PAGE ${at}: ref ${String(p.ref)} is not a role of the lot_facts kind`);
        if (p.option !== undefined) out.push(`RR-PAGE ${at}: a from part names no option`);
        return { ...base, kind: 'ref', ref: p.ref, text: '' };
      }
      if (p.ref !== undefined) {
        if (s.kind !== 'summary') out.push(`RR-PAGE ${at}: a ref part is only in a summary section`);
        if (typeof p.option !== 'string' || !(T.sections as Json[]).some((x) => x.id === p.option && x.kind === 'option')) out.push(`RR-PAGE ${at}: a ref part names an option section id`);
        if (!(Array.isArray(T.kinds?.option) && T.kinds.option.includes(p.ref))) out.push(`RR-PAGE ${at}: ref ${String(p.ref)} is not a role of the option kind`);
        return { ...base, kind: 'ref', option: p.option, ref: p.ref, text: '' };
      }
      // task-519 (MF-122): the project cards part, field-only in the table (field nbr_projects, rule neighbours_cards, region the strip-name content key): the
      // projection never sends a value for its key; it builds the strip name and every card's parts from response.projects, or none (fe.41).
      if (p.projects === true) {
        if (s.kind !== 'option') out.push(`RR-PAGE ${at}: a projects part is only in an option section`);
        oneField(fields, p.field, at, out);
        if (typeof p.key !== 'string' || p.key === '') out.push(`RR-PAGE ${at}: a projects part has no key`);
        else if (keys.has(p.key)) out.push(`RR-PAGE ${p.key}: duplicate key`);
        keys.add(String(p.key));
        if (values[p.key] !== undefined) out.push(`RR-PAGE ${String(p.key)}: a projects part takes no value (the cards travel under projects)`);
        if (typeof p.region !== 'string' || !leaf(texts[p.region])) out.push(`RR-CONTENT ${at}: no page text for the region ${String(p.region)}`);
        // task-519 review round 1 fold (grounder Sonnet-Rule-OG519, p4#2): the card's fixed texts are checked like the region, so none ships as the word undefined.
        for (const k of CARD_TEXT_KEYS) if (!leaf(texts[k])) out.push(`RR-CONTENT ${at}: no page text ${k}`);
        const pr = projects.get(String(s.id));
        return pr ? cardParts(pr, p, texts) : [];
      }
      // task-520 (MF-125, FE-68): the By-laws that apply part, field-only in the table (field bylaw_list, rule bylaws_list): the projection never sends a value
      // for its key; it builds the heading, the chips, the groups and every row from response.bylaws, or none (fe.41).
      if (p.bylaws === true) {
        if (s.kind !== 'option') out.push(`RR-PAGE ${at}: a bylaws part is only in an option section`);
        oneField(fields, p.field, at, out);
        if (typeof p.key !== 'string' || p.key === '') out.push(`RR-PAGE ${at}: a bylaws part has no key`);
        else if (keys.has(p.key)) out.push(`RR-PAGE ${p.key}: duplicate key`);
        keys.add(String(p.key));
        if (values[p.key] !== undefined) out.push(`RR-PAGE ${String(p.key)}: a bylaws part takes no value (the rows travel under bylaws)`);
        for (const k of [BYLAW_CONTRACT.heading, BYLAW_CONTRACT.all, ...BYLAW_CONTRACT.categories.map((c) => c.label)]) if (!leaf(texts[k])) out.push(`RR-CONTENT ${at}: no page text ${k}`);
        if (!String(texts[BYLAW_CONTRACT.heading] ?? '').includes('{count}')) out.push(`RR-CONTENT ${at}: the heading text has no {count}`);
        const rs = bylaws.get(String(s.id));
        return rs ? bylawParts(rs, p, texts) : [];
      }
      // task-525 (MF-135; plan C2 (d) and (e); grounder Sonnet-Schema-G525 ruling 2): the gallery part (content gal.slide, gallery: true) and, on the options
      // that draw See blueprint, the blueprints part (content bp.button, blueprints: true), content-bound in the table and shown when gal_<o>: they build every
      // slide part and every See blueprint part from response.concepts, or none (fe.41).
      if (p.gallery === true || p.blueprints === true) {
        const want = p.gallery === true ? GALLERY_TEXTS.slide : GALLERY_TEXTS.blueprint;
        if (s.kind !== 'option') out.push(`RR-PAGE ${at}: a ${p.gallery === true ? 'gallery' : 'blueprints'} part is only in an option section`);
        if (p.gallery === true && p.blueprints === true) out.push(`RR-PAGE ${at}: a part is a gallery part or a blueprints part, not both`);
        if (p.content !== want) out.push(`RR-PAGE ${at}: the part is bound to the content ${want}`);
        for (const k of Object.values(GALLERY_TEXTS)) if (!leaf(texts[k])) out.push(`RR-CONTENT ${at}: no page text ${k}`);
        const cs = concepts.get(String(s.id));
        return cs ? (p.gallery === true ? galleryParts(cs, texts) : blueprintParts(cs, texts)) : [];
      }
      // task-525 (MF-135; plan C7 (b); grounder Sonnet-C7-G525 ruling B 1): the From the side picture part (content-bound, side: true, shown when side_<o>): it is
      // kept only when response.sides holds a valid picture for its option, or none (fe.41); the clients draw the picture from the view's sides map.
      if (p.side === true) {
        if (s.kind !== 'option') out.push(`RR-PAGE ${at}: a side part is only in an option section`);
        const t = texts[p.content];
        if (typeof t !== 'string' || t === '') out.push(`RR-CONTENT ${String(p.content)}: no page text`);
        return sides.has(String(s.id)) ? { ...base, kind: 'content', content: p.content, text: String(t) } : [];
      }
      if (p.field !== undefined) {
        const f = oneField(fields, p.field, at, out);
        if (f && kindOf(f) === AD_KIND) out.push(`RR-FIELD ${String(p.field)}: an ad_slot field is a section, never a part (R-34)`);
        if (typeof p.key !== 'string' || p.key === '') out.push(`RR-PAGE ${at}: a value part has no key`);
        else if (keys.has(p.key)) out.push(`RR-PAGE ${p.key}: duplicate key`);
        keys.add(String(p.key));
        const v = values[p.key];
        if (!(v === undefined || v === null || typeof v === 'string')) out.push(`RR-PAGE ${String(p.key)}: value is not a string (the server formats, R17)`);
        return { ...base, kind: 'value', field: p.field, key: p.key, rule: p.rule, text: typeof v === 'string' && v !== '' ? v : dash };
      }
      if (p.key !== undefined) { out.push(`RR-PAGE ${String(p.key)}: a ${p.content !== undefined ? 'content' : 'pending'} part takes no value (Q-G4 a)`); keys.add(String(p.key)); }
      if (p.content !== undefined) {
        const t = texts[p.content];
        if (typeof t !== 'string' || t === '') out.push(`RR-CONTENT ${String(p.content)}: no page text`);
        if (p.drawing === true) return { ...base, kind: 'drawing', content: p.content, ...(drawings.has(String(s.id)) ? { drawing: drawings.get(String(s.id)) } : {}), text: String(t) };
        return { ...base, kind: 'content', content: p.content, ...(p.option !== undefined ? { option: p.option } : {}), text: String(t) };
      }
      const key = T.pending_texts?.[p.pending];
      const t = typeof key === 'string' ? texts[key] : undefined;
      if (typeof t !== 'string' || t === '') out.push(`RR-CONTENT ${at}: no pending text for ${String(p.pending)}`);
      return { ...base, kind: 'pending', pending: p.pending, text: String(t) };
    });
    built.push([s, shown ? { kind: s.kind, id: s.id, ...(s.scenario !== undefined ? { scenario: s.scenario } : {}), ...(s.kind === 'option' && typeof s.category === 'string' ? { category: s.category } : {}), parts: parts.flatMap((x, i) => (partsShown[i] ? (Array.isArray(x) ? x : [x]) : [])) } : null]);
  }
  for (const k of Object.keys(values)) if (!keys.has(k)) out.push(`RR-PAGE ${k}: not a key of the page table`);
  // Which options show is the server's: `hidden` (option section ids the server hides: report-presentation.json states.hidden) and `not_evaluated`
  // (option ids shown with a not_evaluated result). A hidden option is left out. A section anchored `after_option: N` follows the N-th SHOWN option,
  // or the last shown option when fewer show: positions follow the visible cards (brief v4 review). An ad section with an option key (task-560, MF-148,
  // dated 2026-12-22; RR-1287) follows ITS OWN option card, after the card's after_option sections and in table order with the other ad sections of
  // that option, and is left out when that option is hidden or not_evaluated (MF-20 D-7, operator "4. D-7 yes": no ad beside a card that is not
  // permitted or not evaluated); prior: a scenario ad (its slot names a scenario, ad-contract.json scenario_fields) followed its own option by scenario.
  // An ad section with no option key (ad_reno) keeps its table place. Nothing anchored is ever dropped silently.
  const optionIds = (T.sections as Json[]).filter((x) => x.kind === 'option').map((x) => x.id);
  const listOf = (k: string): unknown[] => {
    const v = response?.[k];
    if (v !== undefined && !Array.isArray(v)) out.push(`RR-PAGE response: ${k} is not a list`);
    const xs: unknown[] = Array.isArray(v) ? v : [];
    for (const h of xs) if (!optionIds.includes(h)) out.push(`RR-PAGE ${k} ${String(h)}: not an option section id`);
    return xs;
  };
  const hidden = listOf('hidden');
  const notEvaluated = listOf('not_evaluated');
  // task-522 (MF-127 commit 2; RR-0867 item 3 Reading, RR-0794: draft v3 draws the chip and the Notes heading): the fill mechanism widened to the option
  // sections, per section, from its BUILT parts: notes is the list of its size.panel.notes parts, labels the list of its size.row.label parts (a dash row
  // is counted: its label is built; a sub part is not a row); fill notes is the notes list's length, fill details the length of the two lists joined. A
  // fill notes part with a count of 0 is left out (no "Notes (0)" heading).
  for (const b of built) {
    const [t, x] = b;
    if (t.kind !== 'option' || !x) continue;
    const tp = t.parts as Json[];
    const xs = x.parts as Json[];
    const notes = xs.filter((p) => p.role === FILL_NOTE);
    const labels = xs.filter((p) => p.role === FILL_ROW);
    const counts: Record<string, number> = { notes: notes.length, details: [...labels, ...notes].length };
    // task-525 (MF-135): a gallery part's {label} is the text of the section's one BUILT label part (FE-18: never a copied value).
    // task-138 (MF-141; PLAN-138-v2 section 3.6; dated 2026-12-20): a section whose table holds no label part and exactly one built title part (the six
    // renovation options) takes its title; two labels, or no label and no title, still refuse. Prior form: the built label parts only.
    const labelParts = xs.filter((p) => p.role === 'label');
    const titles = xs.filter((p) => p.role === 'title');
    const own = labelParts.length === 0 && !tp.some((q) => q.role === 'label') && titles.length === 1 ? titles : labelParts;
    b[1] = { ...x, parts: xs.flatMap((p): Json[] => {
      if (GALLERY_LABEL_ROLES.includes(String(p.role))) {
        if (own.length !== 1) { out.push(`RR-PAGE ${String(t.id)}.${String(p.role)}: ${own.length} built label parts (one is required for {label})`); return [p]; }
        return [{ ...p, text: String(p.text).replace('{label}', String(own[0]?.text)) }];
      }
      // task-138 (MF-141): a tile suffix part carries the spoken name of its tile's See details button, filled from the built button part.
      // review#3 of Sonnet-Review-138 (dated 2026-12-20): own keys only, so an inherited object key (constructor) is never read as a suffix role; prior form: SUFFIX_ROLES[String(p.role)].
      const see = Object.hasOwn(SUFFIX_ROLES, String(p.role)) ? SUFFIX_ROLES[String(p.role)] : undefined;
      if (see !== undefined) {
        const btn = xs.filter((q) => q.role === see);
        const named = texts[SEE_NAMED_TEXT];
        if (btn.length !== 1) { out.push(`RR-PAGE ${String(t.id)}.${String(p.role)}: ${btn.length} built ${see} parts (one is required for its spoken name)`); return [p]; }
        if (typeof named !== 'string' || named === '') { out.push(`RR-CONTENT ${SEE_NAMED_TEXT}: no page text`); return [p]; }
        return [{ ...p, text: named.replace('{see}', () => String(btn[0]?.text)).replace('{suffix}', () => String(p.text)) }];
      }
      const spec = tp.find((q) => q.role === p.role && q.content !== undefined && q.content === p.content && q.fill !== undefined);
      if (!spec) return [p];
      const c = counts[spec.fill];
      if (c === undefined) { out.push(`RR-PAGE ${String(t.id)}.${String(p.role)}: fill ${String(spec.fill)} is not an option fill`); return [p]; }
      if (spec.fill === 'notes' && c === 0) return [];
      return [{ ...p, text: String(p.text).replace('{count}', String(c)) }];
    }) };
  }
  // MF-83 (FE-41): the summary is resolved here, from the BUILT option parts (never a copied value, FE-18). A hidden or undrawn option has no item; a not-evaluated
  // option shows the table's `ne` content text instead of a size, or no part when `ne` is false (FE-06); the `{count}` of a `fill: count` part is the number of items.
  const drawn = new Map<string, Json>(built.flatMap(([t, x]) => (t.kind === 'option' && x && !hidden.includes(t.id) ? [[String(t.id), x] as [string, Json]] : [])));
  for (const b of built) {
    const [t, x] = b;
    if (t.kind !== 'summary' || !x) continue;
    const tp = t.parts as Json[];
    const count = new Set((x.parts as Json[]).flatMap((p) => (typeof p.option === 'string' && drawn.has(p.option) ? [p.option] : []))).size;
    const parts: Json[] = [];
    (x.parts as Json[]).forEach((p) => {
      const spec = (tp.find((q) => q.role === p.role && q.option === p.option) ?? {}) as Json;
      // task-521 (MF-126): a lot ref takes the text of the ONE built part of its lot_facts section whose role is its ref and whose element id is its own
      // (a null lot value is that part's own dash); none or two is a defect.
      if (p.kind === 'ref' && p.option === undefined) {
        const from = (tp.find((q) => q.role === p.role && q.brief === p.brief && q.from !== undefined) ?? {}) as Json;
        const lot = built.find(([q]) => q.id === from.from)?.[1];
        const hits = ((lot?.parts ?? []) as Json[]).filter((q) => q.role === p.ref && q.brief === p.brief);
        if (hits.length === 1) parts.push({ ...p, text: hits[0]?.text }); else out.push(`RR-PAGE ${String(t.id)}.${String(p.role)}: ${hits.length} built ${String(p.ref)} parts with element id ${String(p.brief)} in ${String(from.from)} (one is required)`);
        return;
      }
      if (p.option === undefined) { parts.push(spec.fill === 'count' ? { ...p, text: String(p.text).replace('{count}', String(count)) } : p); return; }
      const o = drawn.get(p.option);
      if (!o) return;
      if (notEvaluated.includes(p.option) && spec.ne !== undefined) {
        if (spec.ne === false) return;
        const ne = texts[spec.ne];
        if (typeof ne !== 'string' || ne === '') out.push(`RR-CONTENT ${String(t.id)}.${String(p.role)}: no page text ${String(spec.ne)}`);
        parts.push({ role: p.role, brief: p.brief, kind: 'content', content: spec.ne, option: p.option, text: String(ne) });
        return;
      }
      if (p.kind !== 'ref') { parts.push(p); return; }
      const src = (o.parts as Json[]).find((q) => q.role === p.ref);
      if (src) parts.push({ ...p, text: src.text }); else out.push(`RR-PAGE ${String(t.id)}.${String(p.role)}: option ${String(p.option)} has no built part ${String(p.ref)}`);
    });
    b[1] = count === 0 ? null : { ...x, parts }; // no drawn option, no summary (never an empty "0 options" box)
  }
  if (out.length) throw new ReportRenderError(out);
  let lastOption = -1;
  built.forEach(([t], i) => { if (t.kind === 'option') lastOption = i; });
  const anchored = built.filter(([t]) => t.after_option !== undefined);
  const placed = new Set<[Json, Json | null]>();
  const ordered: Json[] = [];
  const shown: string[] = [];
  const place = (b: [Json, Json | null]): void => { placed.add(b); if (b[1]) ordered.push(b[1]); };
  built.forEach((b, i) => {
    const [t, x] = b;
    if (t.after_option !== undefined || (t.kind === AD_KIND_SECTION && t.option !== undefined)) return;
    if (t.kind === 'option') {
      if (hidden.includes(t.id)) return;
      if (x) ordered.push(x);
      shown.push(t.id);
      for (const a of anchored) if (a[0].after_option === shown.length) place(a);
      // task-560 (MF-148, plan 3.6): the ad sections whose option key names this option, in table order; prior (task-484): the scenario ad whose slot
      // named this option's scenario, guarded so an option with no scenario placed none.
      if (!notEvaluated.includes(t.id)) for (const a of built) if (a[0].kind === AD_KIND_SECTION && a[0].option === t.id) place(a);
      return;
    }
    if (i > lastOption) for (const a of anchored) if (!placed.has(a)) place(a);
    if (x) ordered.push(x);
  });
  for (const a of anchored) if (!placed.has(a)) place(a);
  return { page: T.layout, sections: ordered };
};

// task-521 (MF-126): the ref rule of assertPage. A ref is only in a summary section and names its ref; an item. ref names its option; a lot. ref names no
// option and shows the text of the one lot_facts part with its role (ref) and its element id (brief), so a copied or stale value is refused (FE-18).
const refProblem = (s: Json, p: Json, lotParts: Json[]): boolean => {
  if (s?.kind !== 'summary' || typeof p.ref !== 'string') return true;
  const role = String(p.role);
  if (role.startsWith('item.')) return typeof p.option !== 'string';
  if (role.startsWith('lot.')) {
    const hits = lotParts.filter((q) => q?.role === p.ref && q?.brief === p.brief);
    return p.option !== undefined || hits.length !== 1 || hits[0]?.text !== p.text;
  }
  return typeof p.option !== 'string'; // any other ref role keeps the prior rule (names its option)
};

// The throw: the page schema (AJV) plus what it cannot say. Accumulates, then throws once.
export const assertPage = (tree: Json, ctx: ReportCtx): void => {
  const out: string[] = [];
  const validate = pageValidatorOf(ctx.pageSchema, ctx.schema);
  if (!validate(tree)) for (const e of validate.errors ?? []) out.push(`RR-SCHEMA ${e.instancePath || '/'}: ${e.message}`);
  const T = ctx.page as Json;
  const texts = pageTexts(ctx);
  const pend = new Set(Object.values(T.pending_texts ?? {}).map((k) => texts[k as string]));
  const fields = fieldsOf(ctx.decl);
  const ad = ctx.adContract;
  // task-522 (MF-127 commit 2): a table part with a fill is a content part, its fill is one of FILLS and its page text holds {count}.
  // task-519 (MF-122): a table part with projects is only in an option section.
  for (const ts of (Array.isArray(T.sections) ? T.sections : []) as Json[]) for (const p of (Array.isArray(ts?.parts) ? ts.parts : []) as Json[]) {
    if (p?.projects !== undefined && ts?.kind !== 'option') out.push(`RR-PAGE ${String(ts?.id)}.${String(p.role)}: a projects part is only in an option section`);
    // task-519 review round 1 fold (grounder Sonnet-Rule-OG519, p4#6): any projects value but true would build an ordinary value part showing the dash.
    if (p?.projects !== undefined && p.projects !== true) out.push(`RR-PAGE ${String(ts?.id)}.${String(p.role)}: a projects part must have projects: true`);
    // task-520 (MF-125): a bylaws part is only in an option section, in the task-519 form.
    if (p?.bylaws !== undefined && ts?.kind !== 'option') out.push(`RR-PAGE ${String(ts?.id)}.${String(p.role)}: a bylaws part is only in an option section`);
    if (p?.bylaws !== undefined && p.bylaws !== true) out.push(`RR-PAGE ${String(ts?.id)}.${String(p.role)}: a bylaws part must have bylaws: true`);
    // task-525 (MF-135): a gallery or blueprints part (C7: or a side part) is only in an option section, and its marker is exactly true, in the task-519 form.
    for (const m of ['gallery', 'blueprints', 'side']) {
      if (p?.[m] !== undefined && ts?.kind !== 'option') out.push(`RR-PAGE ${String(ts?.id)}.${String(p.role)}: a ${m} part is only in an option section`);
      if (p?.[m] !== undefined && p[m] !== true) out.push(`RR-PAGE ${String(ts?.id)}.${String(p.role)}: a ${m} part must have ${m}: true`);
    }
    if (p?.fill === undefined) continue;
    const at = `${String(ts.id)}.${String(p.role)}`;
    if (p.content === undefined) out.push(`RR-PAGE ${at}: a fill part is a content part`);
    if (!FILLS.includes(p.fill)) out.push(`RR-PAGE ${at}: fill ${String(p.fill)} is not one of ${FILLS.join(', ')}`);
    else if (p.content !== undefined && !String(texts[p.content] ?? '').includes('{count}')) out.push(`RR-CONTENT ${at}: the fill text ${String(p.content)} has no {count}`);
  }
  const lotParts = ((Array.isArray(tree?.sections) ? tree.sections : []) as Json[]).filter((x) => x?.kind === 'lot_facts').flatMap((x) => (Array.isArray(x.parts) ? x.parts : []) as Json[]);
  for (const s of (Array.isArray(tree?.sections) ? tree.sections : []) as Json[]) {
    const vocab: unknown = T.kinds?.[s?.kind];
    if (s?.kind === AD_KIND_SECTION) {
      const sl = s.ad as Json | undefined;
      const f = sl ? fields.find((x) => x.name === sl.field) : undefined;
      if (!sl || !f || kindOf(f) !== AD_KIND) out.push(`RR-SLOT ${String(s?.id)}: an ad section carries one declared ${AD_KIND} slot`);
      if (sl && !(ad?.slots ?? []).includes(sl.slot)) out.push(`RR-SLOT ${String(sl.field)}: slot ${String(sl.slot)} is not in the ad contract`);
      if (sl && sl.disclosure !== ctx.content.sponsored_label) out.push(`RR-SLOT ${String(sl.field)}: disclosure is not content.sponsored_label (R-17)`);
      if ((s.parts ?? []).length) out.push(`RR-SLOT ${String(s.id)}: an ad section has no parts`);
      continue;
    }
    if (s?.ad !== undefined) out.push(`RR-SLOT ${String(s?.id)}: an ad is never inside a ${String(s?.kind)} section (R-34)`);
    for (const p of (Array.isArray(s?.parts) ? s.parts : []) as Json[]) {
      const at = `${String(s?.id)}.${String(p?.role)}`;
      if (Array.isArray(vocab) && !vocab.includes(p?.role)) out.push(`RR-PAGE ${at}: role not in the ${String(s?.kind)} vocabulary`);
      if (p?.kind === 'value' && fields.filter((x) => x.name === p.field).length !== 1) out.push(`RR-FIELD ${String(p?.field)}: not one declared field (${at})`);
      // task-521 (MF-126; prior text: 'a ref part is only in a summary section and names its option and role (FE-41)').
      if (p?.kind === 'ref' && refProblem(s, p, lotParts)) out.push(`RR-PAGE ${at}: a ref part is only in a summary section and names its ref; an item. ref names its option; a lot. ref names no option and its text equals the text of the one part of the lot_facts section whose role is its ref and whose element id is its own (FE-41, FE-18)`);
      if (p?.kind === 'drawing' && s?.kind !== 'option') out.push(`RR-PAGE ${at}: a drawing part is only in an option section (FE-42)`);
      if (p?.kind === 'drawing' && !validDrawing(p.drawing, T.drawing)) out.push(`RR-PAGE ${at}: drawing geometry is not valid (FE-42)`);
      if (p?.kind === 'pending' && !pend.has(p.text)) out.push(`RR-CONTENT ${at}: a pending part shows only a ruled pending text (Q-G4 a)`);
      // task-525 (MF-135; plan C2 (d)): a gallery or See blueprint part is only a picture-box part of an option section, under its own element id (GAL, GAL.n,
      // BP.n), so none can reach a CoA box, a nearby-project card (B15.n) or any other section.
      if (/^(gal|bp)\./.test(String(p?.role)) && (s?.kind !== 'option' || !/^(GAL|BP)([.][0-9]+)?$/.test(String(p?.brief)))) out.push(`RR-PAGE ${at}: a gallery or See blueprint part is only in an option section's picture box, under brief GAL, GAL.n or BP.n`);
      // task-525 (MF-135; plan C7; grounder Sonnet-C7-G525 ruling B 2): a From the side part (role view.*) is only in an option section, under brief VIEW-S exactly.
      if (/^view\./.test(String(p?.role)) && (s?.kind !== 'option' || p?.brief !== 'VIEW-S')) out.push(`RR-PAGE ${at}: a From the side part is only in an option section, under brief VIEW-S`);
    }
  }
  if (out.length) throw new ReportRenderError(out);
};

// The projection: the page tree plus the target's layout row. The target is checked first, then the tree.
// D-K (operator 2026-11-11, "y to all as built"): a page-table section that names `details` is drawn only on layout rows whose `details` equals it
// (the lot-size box and the Add lot size sheet: collapsed rows only, so admin and pdf print no inert input). Data, not a target name.
export const pageViewOf = (tree: Json, pick: Json, ctx: ReportCtx): Json => {
  const row = ctx.layout.targets[pick.target];
  if (typeof pick.target !== 'string' || !Object.prototype.hasOwnProperty.call(ctx.layout.targets, pick.target) || !row) throw new ReportRenderError([`RR-TARGET ${String(pick.target)}: not a key of the layout table`]);
  assertPage(tree, ctx);
  const only = new Map<string, unknown>(((ctx.page as Json).sections as Json[]).filter((s) => s.details !== undefined).map((s) => [String(s.id), s.details]));
  const bad = [...only].filter(([, d]) => !(ctx.layout.closed?.details ?? []).includes(d)).map(([id, d]) => `RR-PAGE ${id}: details ${String(d)} is not a layout details value`);
  if (bad.length) throw new ReportRenderError(bad);
  return { target: pick.target, layout: row, sections: (tree.sections as Json[]).filter((s) => !only.has(s.id) || only.get(s.id) === row.details) };
};
