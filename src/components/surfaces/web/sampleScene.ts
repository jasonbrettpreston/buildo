// SPEC LINK: docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-05 (dated note 2026-11-30: this one file is illustrative and exempt from
//            the no-maths scan, src/tests/surfaces/report-no-maths.logic.test.ts EXEMPT), docs/specs/02-web-admin/126_maxbld_surface_standard.md 11b.3
//            (web_landing).
//
// task-138 (MF-141, dated 2026-12-20; RR-1227 supersedes RR-0609 for the sample report's listed options only, thirteen, prior eight; RR-0609 stands for the
// eight animated models and the phone loader): the scene reads the summary by option id and numbers an option by the number in its id.
// task-474 (RR-0601, RR-0602, RR-0603, RR-0604; session 9: RR-0608, RR-0609): the ONE web scene engine, a neutral module (no React). The landing
// sample box (LandingSampleAnimation.tsx, the thin wrapper) starts it today; the web loading animation (task-481) imports it later; no second engine
// is written. It is the approved Lot Intelligence artifact's engine (~/Buildo-scratch/mcfrontend/landing-v11/index.html :690-1335, wire.js
// playback), typed, moved here unchanged from LandingSampleAnimation.tsx in session 9 step 1. It is a sample: its count-up only shows a number being
// reached; the real report page is unchanged (no maths there).
// task-563 C4 (MF-151; PLAN-563-v4 sections 1.4 and 4.5; RR-1248 "The policy is one engine as we have done with Mock", RR-1306 "the sample report should
// look like the mock"): the scene's own engine copy (projection, faces, city, rows, model and pictures) and the player's own pieces, camera and angle are
// deleted; the player plays the one shared engine (mobile/src/lib/buildScene.ts, loaderEngine, by relative path as SearchBinding.tsx does) at the
// engine's pace (options.each 3450, prior 2400) through engineTimeOf, with the engine's camera in the phone view's frame (webCameraOf) and its look.
import type { PageView } from '@/lib/surfaces/report/core';
import { glowOf, loaderEngine, MODEL_ROWS, OPTION_EACH, PHONE_VIEW, type Engine } from '../../../../mobile/src/lib/buildScene';

/** One built option of the sample: its report number, label, name and size (the count-up target). */
export type SceneOption = { n: number; label: string; name: string; size: number };
/** The option label's fixed words, as the sample's option rows have them ("Max build:", "sq ft"). */
export type SceneWords = { max: string; unit: string };
/** A done line: runs of text, a run with num counts up from 0 to its digits; bold is drawn bold without a count (the artifact's sTypes). */
export type Seg = { t: string; num?: boolean | undefined; bold?: boolean | undefined };
export type Step = { active: string; done: Seg[] };

/** task-138 (MF-141): an option's number is the number in its id (o9 is 9), not its place in the report (prior: its place, i + 1). */
const idNumber = (id: string): number => parseInt(id.replace(/[^0-9]/g, ''), 10);
/** task-138: whether option n has a model in the scene (the engine's rows: the existing house at 0, then the eight animated options, RR-0609). task-563:
 *  read from MODEL_ROWS, a number, so the server render builds no engine (prior: the scene's own specsAll().length). */
const hasModel = (n: number): boolean => n >= 1 && n < MODEL_ROWS;
/** The sample's option rows (the server's trimmed summary of the committed sample): each option's label, name and size. Dated 2026-12-20 (task-138, MF-141;
 * prior text: "only an option with a size is built by the scene (the artifact's W-1: "only options with an engine size are built"), numbered by its place in
 * the report"): the items are grouped by their option id (a renovation item has no label), each is numbered by its id, and only an option that has a size
 * AND a model in specsAll is built (the eight of today; the five renovation options o9 to o13 have no model, task-537). */
export function sceneOptionsOf(view: PageView | undefined): { options: SceneOption[]; words: SceneWords } {
  const parts = view?.sections.find((s) => s.kind === 'summary')?.parts ?? [];
  const ids = [...new Set(parts.flatMap((p) => (p.option ? [p.option] : [])))];
  const words: SceneWords = { max: '', unit: '' };
  const options: SceneOption[] = [];
  for (const id of ids) {
    const it = parts.filter((p) => p.option === id);
    const text = (role: string): string => it.find((p) => p.role === role)?.text ?? '';
    const value = it.find((p) => p.role === 'item.value' && p.kind === 'ref' && p.text !== '');
    if (value === undefined || !hasModel(idNumber(id))) continue;
    words.max = words.max || text('item.max');
    words.unit = words.unit || text('item.unit');
    options.push({ n: idNumber(id), label: text('item.label'), name: text('item.title'), size: parseInt(value.text.replace(/[^0-9]/g, ''), 10) });
  }
  return { options, words };
}

/** Session 10 step A: the report top the fold builds (the artifact's cover, index.html:557), in the sample view's own words: its title, its
 * address, the summary's heading (the cover nav's name) and one cell per summary item (the option id it links to, its label, name, max line). */
export type SceneCell = { id: string; n: number; label: string; name: string; max: string; value: string; unit: string };
/** titleHead / titleLast: the title split before its last word (the lockup draws the last word in amber ink with the small TM). */
export type SceneCover = { titleHead: string; titleLast: string; address: string; heading: string; cells: SceneCell[] };
export function sceneCoverOf(view: PageView | undefined): SceneCover {
  const sec = (kind: string) => view?.sections.find((s) => s.kind === kind);
  const textOf = (kind: string, role: string): string => sec(kind)?.parts.find((p) => p.role === role)?.text ?? '';
  const parts = sec('summary')?.parts ?? [];
  const ids = [...new Set(parts.flatMap((p) => (p.option ? [p.option] : [])))];
  const cells = ids.map((id) => {
    const at = (role: string): string => parts.find((p) => p.option === id && p.role === role)?.text ?? '';
    return { id, n: idNumber(id), label: at('item.label'), name: at('item.title'), max: at('item.max'), value: at('item.value'), unit: at('item.unit') }; // task-138: n is the id's number; prior i + 1
  });
  // task-132 (MF-119 C3; RR-1018): the report title is two parts now (title, the lead, and title.accent, the amber word), joined in table order.
  const title = `${textOf('title', 'title')}${textOf('title', 'title.accent')}`, sp = title.lastIndexOf(' ');
  return { titleHead: title.slice(0, sp + 1), titleLast: title.slice(sp + 1), address: (sec('address')?.parts ?? []).filter((p) => p.role === 'address').map((p) => p.text).join('') /* task-484: number, space, street, city */, heading: textOf('summary', 'heading'), cells };
}

/* ---------- the play's timing (the artifact's, index.html :690-1335; the options at the engine's pace, task-563) ---------- */
export const TIMING = {
  approach: { end: 4300, slowAtStreet: 0.55 },            // city → street → lot in one move; eases through street level
  blockGlow: { in: 450, out: 2300, fade: 450 },           // the typical block is outlined while far out
  lotTint: { in: 1900, fade: 550 },                        // the lot takes its warm tint as the street comes in
  reframe: { start: 4500, dur: 900 },                     // camera eases up to make room for the by-law card
  cityOut: { start: 3900, dur: 600 },                      // the city drops away and clears first
  lift: { start: 4150, dur: 900, height: 4.6 },            // then the plinth and turntable rise (metres)
  facts: [[0, 850], [1050, 550], [1800, 550], [2550, 550], [3300, 550], [5200, 450], [5750, 450], [6300, 450], [7500, 450], [8200, 900]] as Array<[number, number]>,
  factIn: 320, factPop: 280, count: 420, factScroll: 340,
  bylaw: { in: 4900, inDur: 420, roll: 5000, rollDur: 900, check: 5900, checkStep: 60, checkDur: 240, out: 6720, outDur: 260 },   // settled card holds 0.4 s
  options: { start: 7000, each: OPTION_EACH, /* task-563 (RR-1306): the engine's pace, prior 2400 */ turn: 1100, turnDelay: 300, drift: 0.45, reframeDur: 800, reframeLead: 170, labelOut: 200, labelIn: 380, countFrom: 200, countDur: 1250, countStart: 0.5 },
  fold: { clear: 320, card: 60, cardDur: 560, head: 300, headDur: 360, flip: 120, flipDur: 640, discOut: 60, discDur: 360, deal: 480, dealStep: 60, dealDur: 520, labelOut: 220 },
  readyAfterFold: 1250,
  readyMove: 420,                                           // app: the checklist moves up, then the ready line appears in it
  readyIn: 320,
  hold: 2500,                                               // still: nothing moves between the ready line and the report
  sheet: 560,
};
/** The play's marks for n built options (the artifact: T_FOLD, T_READY, and wire.js T_DONE, the ready line held 1.8 s). */
export function timesOf(n: number): { T_FOLD: number; T_READY: number; T_DONE: number } {
  const T_FOLD = TIMING.options.start + n * TIMING.options.each;
  const T_READY = T_FOLD + TIMING.readyAfterFold;
  return { T_FOLD, T_READY, T_DONE: T_READY + 1800 };
}

/** The artifact's lot lines (MAXBLD_STEPS 6-10 over its sample lot): the scene's illustration, kept as the artifact has it. */
export const LOT_STEPS: Step[] = [
  { active: 'Loading ravine areas', done: [{ t: 'Not in a ravine protection area' }] },
  { active: 'Loading heritage records', done: [{ t: 'Not heritage designated' }] },
  { active: 'Matching nearby applications', done: [{ t: 'No Committee of Adjustment decisions within 25 m yet' }] },
  { active: 'Measuring the lot', done: [{ t: 'Lot area: ' }, { t: '2,749', num: true }, { t: ' sq ft (' }, { t: '255', num: true }, { t: ' m²)' }] },
  { active: 'Matching by-law limits', done: [{ t: '196', num: true }, { t: ' by-law checks across ' }, { t: '8', bold: true }, { t: ' house types' }] },   // RR-0612 item 6: 8 (the artifact's sTypes 5)
];
// Real Zoning By-law 569-2013 regulation ids and article titles (docs/reference/bylaw-provisions.json). The roll flicks past, then settles.
const ROLL = ['10.20.30.10|Lot Area', '150.8.60.20|Setbacks', '10.20.40.20|Building Length', '150.7.60.40|Height', '10.20.30.20|Lot Frontage', '150.7.60.50|Floor Area',
  '150.8.60.50|Floor Area', '150.8.60.40|Height', '150.7.60.70|Lot Coverage', '10.20.40.40|Floor Area', '150.8.60.70|Lot Coverage', '150.7.60.20|Setbacks', '10.20.30.40|Lot Coverage', '10.20.40.20|Building Length'];
const SETTLED = ['10.20.40.10|Height', '10.20.40.70|Setbacks', '10.20.30.40|Lot Coverage', '10.20.40.30|Building Depth'];

/* Geometry: metres. x east, y south, z up. The typical lot is x 0–7.6, y 0–37 (front on the street at y 0, lane behind at y 37–43).

/* ---------- the player's helpers and the engine adapter (task-563 C4) ---------- */
type P2 = [number, number];
const ix = <T,>(a: readonly T[], i: number, d: T): T => a[i] ?? d;
const f1 = (n: number): number => Math.round(n * 100) / 100;
const cl = (x: number, a = 0, b = 1): number => (x < a ? a : x > b ? b : x);
const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;
const prog = (t: number, a: number, d: number): number => cl((t - a) / d);
const eOut = (x: number): number => 1 - Math.pow(1 - x, 4);                  // confident arrival, same family as cubic-bezier(.16,1,.3,1)
const eInOut = (x: number): number => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const eIn = (x: number): number => x * x * x;
const eBack = (x: number, s: number): number => { const c = s + 1; return 1 + c * Math.pow(x - 1, 3) + s * Math.pow(x - 1, 2); };
const fmt = (n: number): string => Math.round(n).toLocaleString('en-CA');
const TICK = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';

let ENG: Engine | null = null;
/** The one engine, built at the first play (the server render never builds it). */
const eng = (): Engine => (ENG ??= loaderEngine());
/** The engine time for web time t, ns the built options' engine numbers: before the options the same; in web option i the engine's option ns[min(i, n - 1)]
 *  at the same offset (the scale is 1: TIMING.options.each is the engine's, so the full set is the identity); after the web fold the engine's last built
 *  option's end plus the time since; no option built: the engine's options start. On a built subset the engine draws each option from its own previous row. */
export function engineTimeOf(t: number, ns: readonly number[]): number {
  const E = eng(), n = ns.length, O = TIMING.options;
  if (n === 0) return Math.min(t, E.turnStart(1));
  if (t < O.start) return t;
  const webFold = O.start + n * O.each;
  if (t >= webFold) return E.turnStart(ix(ns, n - 1, 1)) + O.each + (t - webFold);
  const i = Math.floor((t - O.start) / O.each), j = Math.min(i, n - 1);
  return E.turnStart(ix(ns, j, 1)) + (t - (O.start + i * O.each));
}
/** The engine's camera at engine time te on a W by H stage: the phone view's frame (Hn 440, the plate at 0.672 x 424 / 440 of any height), scale K. */
export function webCameraOf(te: number, W: number, H: number): { s: number; fy: number; ts: P2; y: number } {
  const K = Math.min(W / PHONE_VIEW.W, H / 360), c = eng().camAt(te, { W, H, K, Hn: PHONE_VIEW.H });
  return { s: c.s * K, fy: c.fy, ts: [ix(c.ts, 0, 0), ix(c.ts, 1, 0)], y: H * c.fy };
}
/** Option n's picture (1-based, the report numbering; 0 the existing house): the engine's picture in the shared frame (class rc-svg; the cover cell sizes it). */
export function thumbSVG(n: number): string {
  const E = eng(), vb = (E.ISO_VB as readonly number[]).join(' ');
  return E.thumbSVG(n).replace(/^<svg [^>]*>/, `<svg class="rc-svg" viewBox="${vb}" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">`);
}

/** Session 10 step B (RR-0604 (2)): every option picture of the landing sample in scope, by the sample's option ids in report order (option n =
 * ids[n - 1]): each empty slot naming an option ([data-thumb-option], the step 2 rows and the alert card row) and each option card of #sample
 * (a picture layer in its picture box, index.html:567 .ropt .pic .model). Drawn once; a card already pictured is left. */
export function fillThumbs(scope: ParentNode, ids: readonly string[]): void {
  ids.forEach((id) => {
    const svg = thumbSVG(hasModel(idNumber(id)) ? idNumber(id) : 0); // task-138 (MF-141): by the id's number, an option with no model draws the existing house; prior thumbSVG(i + 1)
    scope.querySelectorAll<HTMLElement>(`[data-thumb-option="${id}"]`).forEach((e) => { e.innerHTML = svg; });
    const box = scope.querySelector<HTMLElement>(`#sample article[data-section="option"][id="${id}"] [data-picture]`);
    if (box === null || box.querySelector('.lsa-pic') !== null) return;
    const pic = document.createElement('span'); pic.className = 'lsa-pic'; pic.setAttribute('aria-hidden', 'true'); pic.innerHTML = svg; box.prepend(pic);
  });
}

/** The engine's hooks (the artifact's window.__demo, wire.js): seek(ms) renders that exact moment and pauses; replay plays again from 0. */
export type SampleController = { TIMING: typeof TIMING; T_FOLD: number; T_READY: number; T_DONE: number; seek: (ms: number) => void; play: () => void; replay: () => void; toEnd: () => void; readonly state: string; destroy: () => void };
/** onReady (task-481): called each time the report is ready (the end of a play, Skip, or the end at once). */
export type SampleModel = { steps: Step[]; options: SceneOption[]; words: SceneWords; ready: string; onReady?: (() => void) | undefined };

/** Starts the scene engine on the sample box's root: draws t = 0, plays once when the box is 35% in view, ends at once when it leaves mid-play. */
export function startSample(root: HTMLElement, model: SampleModel): SampleController {
  const part = <E extends Element>(name: string): E => { const e = root.querySelector<E>(`[data-part="${name}"]`); if (e === null) throw new Error(`landing sample: no ${name}`); return e; };
  const stage = part<HTMLElement>('stage'), fwin = part<HTMLElement>('fwin'), fclip = part<HTMLElement>('fclip'), facts = part<HTMLOListElement>('facts'), ready = part<HTMLElement>('ready');
  const sv = part<SVGSVGElement>('sv'), flipg = part<SVGGElement>('flipg'), cam = part<SVGGElement>('cam'), city = part<SVGGElement>('city'), dyn = part<SVGGElement>('dyn');
  const lab = part<HTMLElement>('lab'), labIn = part<HTMLElement>('labIn'), labO = part<HTMLElement>('labO'), labT = part<HTMLElement>('labT'), labN = part<HTMLElement>('labN');
  const bl = part<HTMLElement>('bl'), blRoll = part<HTMLElement>('blRoll'), blBar = part<HTMLElement>('blBar'), wmk = part<HTMLElement>('wmk');
  const cover = part<HTMLElement>('cover'), cvbg = part<HTMLElement>('cvbg');
  const cvhead = [...cover.querySelectorAll<HTMLElement>('.rc-wm, .bpr-cover, .rc-addr')];
  const cells = [...cover.querySelectorAll<HTMLAnchorElement>('.rc-gi')];
  const frame = root.closest<HTMLElement>('.landing-frame');
  const status = frame?.querySelector<HTMLElement>('[data-testid="landing-status"]') ?? null, progI = frame?.querySelector<HTMLElement>('.lsa-prog-fill') ?? null;
  // the report view's scroller (the frame's demo area), the sample that continues under the cover, and the frame bar's Skip / Replay link
  const scroller = root.parentElement, sample = frame?.querySelector<HTMLElement>('#sample') ?? null;
  const ctl = frame?.querySelector<HTMLAnchorElement>('[data-testid="landing-frame-bar"] a[href="/#sample"]') ?? null;
  const VIEW = 'app' as 'app' | 'web';
  const STEPS = model.steps;
  const OPTIONS = model.options;
  const ANIM = OPTIONS;   // W-1: the options with an engine size (report numbering kept)
  const NOPT = ANIM.length, NS = ANIM.map((o) => o.n);   // task-563: the built options' engine numbers (prior LANE_K, the lane strip, dropped)
  const { T_FOLD, T_READY, T_DONE } = timesOf(NOPT);
  // The fold builds the report top (the cover, session 10 step A); the last built option's model shrinks into its own cell.
  const thumbN = (c: Element): number => Number(c.querySelector<HTMLElement>('[data-thumb]')?.dataset.thumb ?? 0);
  const LAST_CELL = cells.findIndex((c) => thumbN(c) === ANIM[NOPT - 1]?.n);


  const E = eng();
  // share of an option's new pieces that have landed: drives the size count, so it ends as the last piece (the roof) lands (task-563: the engine's rows, paced)
  type Row = { k: string; b: number[]; m: string; in?: { d?: number; u?: number } };
  function builtShare(n: number, tl: number): number {
    const ps = (E.specAt(n).pieces as Row[]).filter((p) => p.m !== 'ctx' && p.in);
    let s = 0, w = 0; for (const p of ps) { const v = vol(p.b) * (p.k === 'gable' ? 0.5 : 1); s += v * eInOut(prog(tl, p.in?.d || 0, p.in?.u || 600)); w += v; }
    return w > 0 ? s / w : 1;
  }
  const vol = (b: number[]): number => (ix(b, 1, 0) - ix(b, 0, 0)) * (ix(b, 3, 0) - ix(b, 2, 0)) * (ix(b, 5, 0) - ix(b, 4, 0));
  let W = 358, H = 440;


  /* DOM */
  city.innerHTML = E.cityLayer();
  // the cover pictures (index.html:1156-1181): each cell's option drawn by the engine; THUMB holds where the camera target sits in each picture
  const THUMB = cells.map((c) => {
    // task-138 (MF-141): a cell of an option with no model (o9 to o13) draws the existing house, thumbSVG(0), which every renovation starts from.
    const n0 = thumbN(c), n = hasModel(n0) ? n0 : 0, th = c.querySelector<HTMLElement>('[data-thumb]');
    if (th) th.innerHTML = thumbSVG(n);
    // task-563: the camera target is the plate centre, the projection origin of a picture drawn at dz 0 (prior: optFrame's centre of the scene's own rows)
    const vb = E.ISO_VB as readonly number[];
    return { x0: ix(vb, 0, 0), y0: ix(vb, 1, 0), w: ix(vb, 2, 1), h: ix(vb, 3, 1), p: [0, 0] as P2 };
  });
  // by-law rows
  blRoll.innerHTML = ROLL.concat(SETTLED).map((r, i) => { const [id, title] = r.split('|'); return `<div class="bl-r${i >= ROLL.length ? ' set' : ''}"><span>${id}</span><span>${title}</span><i class="ck">${i >= ROLL.length ? TICK : ''}</i></div>`; }).join('');
  const setRows = [...blRoll.querySelectorAll<HTMLElement>('.set')];
  // facts
  const NARROW = fwin.clientWidth > 0 && fwin.clientWidth < 400;
  const ROW_H = NARROW ? 40 : 28, VIS = NARROW ? 5 : 6;
  root.classList.toggle('narrow', NARROW); root.style.setProperty('--fh', VIS * ROW_H + 'px');
  const lis = [...facts.children].filter((e): e is HTMLLIElement => e instanceof HTMLLIElement);
  lis.forEach((li, i) => { li.style.top = i * ROW_H + 'px'; });
  const liState = lis.map(() => '');
  const fill = (tx: Element, segs: Seg[]): void => {
    tx.textContent = '';
    for (const s of segs) {
      if (!s.num && !s.bold) { tx.append(s.t); continue; }
      const b = document.createElement('b');
      if (s.num) { b.className = 'num'; b.dataset.to = String(parseInt(s.t.replace(/[^0-9]/g, ''), 10)); }
      b.textContent = s.t; tx.append(b);
    }
  };

  /* render(t): every visible state is a function of t */
  function measure(): void {
    W = stage.clientWidth || 358; H = stage.clientHeight || 440;
    sv.setAttribute('viewBox', `0 0 ${W} ${H}`);
  }
  let lastCityOp = -1, lastLab = -1, lastDynKey = '';
  function render(t: number, opt: { allDone?: boolean | undefined } = {}): void {
    const O = TIMING.options, F = TIMING.fold;
    // camera + turntable
    const te = engineTimeOf(t, NS);   // task-563: the engine's time for this web time
    const th = Math.round(E.thetaAt(te) / 0.05) * 0.05;   // 0.05° steps: invisible, and lets unchanged frames skip work
    const c = webCameraOf(te, W, H), sc = c.s, ts = c.ts;
    cam.setAttribute('transform', `translate(${f1(W / 2)} ${f1(c.y)}) scale(${sc.toFixed(4)}) translate(${f1(-ts[0])} ${f1(-ts[1])})`);
    // city dissolves while the model lifts onto the turntable
    const L = TIMING.lift, CO = TIMING.cityOut, cq0 = prog(t, CO.start, CO.dur), lp = eOut(prog(t, L.start, L.dur));
    const cityOp = f1(1 - eInOut(prog(t, CO.start + CO.dur - 450, 450)));   // held opaque while it sinks, faded only at the end
    city.setAttribute('transform', `translate(0 ${f1(eIn(cq0) * 26)})`);
    if (cityOp !== lastCityOp) { city.setAttribute('opacity', String(cityOp)); city.style.display = cityOp <= 0 ? 'none' : ''; lastCityOp = cityOp; }
    const lift = L.height * lp;
    // task-563: the state the engine reads (dz, g, disc, plinth, lot, ctx, fill, by name); the block outline is glowOf; sink, discScale, lane and the
    // tree fade are not the engine's and are dropped (the mock's look, RR-1306; c4-before-after.txt)
    const st = { dz: Math.max(0, lift - 0.6), g: 0.35 + lift, disc: eOut(prog(t, L.start, 400)), plinth: eOut(prog(t, L.start, 400)),
      lot: eOut(prog(t, TIMING.lotTint.in, TIMING.lotTint.fade)), ctx: 1, fill: lerp(1, 0.22, eInOut(prog(t, O.start - 200, 900))) };
    const block = prog(t, TIMING.blockGlow.in, TIMING.blockGlow.fade) * (1 - prog(t, TIMING.blockGlow.out, TIMING.blockGlow.fade));
    const q6 = opt.allDone ? 1 : eInOut(prog(t, T_FOLD + F.flip, F.flipDur));
    const modelOp = 1 - cl((q6 - 0.9) / 0.1);   // stays opaque while it shrinks; hands over to cell 6 only once the sizes match
    const fd = eIn(prog(t, T_FOLD - F.clear, F.clear)); st.disc *= 1 - eInOut(prog(t, T_FOLD + F.discOut, F.discDur)); st.ctx = 1 - cl((fd - 0.7) / 0.3);
    const pcs = E.piecesAt(te) as { b: number[]; op: number }[];
    const dk = th + '|' + JSON.stringify(st) + '|' + f1(block) + '|' + f1(modelOp) + '|' + pcs.map((p) => p.b.map(f1).join(',') + p.op).join(';');
    if (dk !== lastDynKey) {
      // the engine's shadow filters by the landing's own ids (the always-drawn lsa-defs svg): url(#soft) and url(#softer) would dangle on the web
      const model = E.modelSVG(th, st, pcs, false).replace(/url\(#soft(er)?\)/g, 'url(#lsa-soft$1)');
      const body = block > 0.001 ? glowOf(th, block, 1.5) + model : model;
      dyn.innerHTML = modelOp > 0.003 || st.disc > 0.003 ? (modelOp < 0.999 ? `<g opacity="${f1(modelOp)}">${body}</g>` : body) : '';
      lastDynKey = dk;
    }

    // by-law card
    const B = TIMING.bylaw;
    const bin = eOut(prog(t, B.in, B.inDur)), bout = prog(t, B.out, B.outDur);
    bl.style.opacity = String(f1(bin * (1 - eOut(bout))));
    bl.style.transform = `translateY(${f1((1 - bin) * 26 + eIn(bout) * 14)}px) scale(${f1(0.97 + 0.03 * bin)})`;
    const rp = prog(t, B.roll, B.rollDur), re = 1 - Math.pow(1 - rp, 3.2);
    const rowH = (blRoll.firstElementChild instanceof HTMLElement ? blRoll.firstElementChild.offsetHeight : 0) || 26, travel = ROLL.length * rowH;
    blRoll.style.marginTop = '0px';
    blRoll.style.transform = `translateY(${f1(-travel * re)}px)`;
    const vel = rp > 0 && rp < 1 ? 3.2 * Math.pow(1 - rp, 2.2) : 0;
    blRoll.style.filter = vel > 0.25 ? `blur(${f1(Math.min(1.1, vel * 0.5))}px)` : 'none';
    blBar.style.transform = `scaleX(${f1(re)})`;
    setRows.forEach((r, i) => { const q = eOut(prog(t, B.check + i * B.checkStep, B.checkDur)); const ck = r.lastElementChild;
      if (ck instanceof HTMLElement) { ck.style.opacity = String(f1(q)); ck.style.transform = `scale(${f1(0.5 + 0.5 * eBack(q, 1.4))})`; }
      r.style.color = q > 0.5 ? 'var(--ink)' : ''; });

    // option label: slides up out, the next slides up in, the size counts up
    let k = 0; for (let i = 1; i <= NOPT; i++) if (t >= O.start + (i - 1) * O.each) k = i;
    let labOp = 0, labY = 0, show = k;
    if (k > 0) {
      const tl = t - (O.start + (k - 1) * O.each);
      const swapAt = 180;
      let to = 1, ty = 0;
      if (k > 1 && tl < swapAt) { show = k - 1; const q = eIn(prog(tl, swapAt - 160, 160)); to = 1 - q; ty = -8 * q; labOp = 1; }
      else if (k > 1) { const q = eOut(prog(tl, swapAt, 300)); to = q; ty = 10 * (1 - q); labOp = 1; }
      else { const q = eOut(prog(tl, swapAt, O.labelIn)); labOp = q; labY = 12 * (1 - q); }
      labIn.style.setProperty('--to', String(f1(to))); labIn.style.setProperty('--ty', f1(ty) + 'px');
      const fq = prog(t, T_FOLD, F.labelOut); if (fq > 0) { labOp *= 1 - fq; labY -= 8 * fq; }
      const shown = ix(OPTIONS, show - 1, { n: 0, label: '', name: '', size: 0 });
      if (show !== lastLab) { labO.textContent = shown.label; labT.textContent = shown.name; lastLab = show; }
      const n = show === k ? shown.size * builtShare(shown.n, te - E.turnStart(shown.n)) : shown.size;   // 0 until the first piece moves; ends as the roof lands (task-563: at the engine's time)
      labN.textContent = fmt(n);
    }
    lab.style.opacity = String(f1(labOp)); labIn.style.transform = `translateY(${f1(labY)}px)`;

    // the finish (index.html:1257-1296): the model shrinks into its own cell, the others are dealt from the turntable into theirs, then the white card rises behind them
    const fit = Math.min(1, (H - 20) / (cover.offsetHeight || 1));
    const folding = t >= T_FOLD || opt.allDone === true;
    cover.style.opacity = folding ? '1' : '0';
    cover.style.transform = `translateY(-50%) scale(${f1(fit)})`;
    const bp = opt.allDone ? 1 : eOut(prog(t, T_FOLD + F.card, F.cardDur));
    cvbg.style.opacity = String(f1(opt.allDone ? 1 : eInOut(prog(t, T_FOLD + F.card, F.cardDur))));
    cvbg.style.transform = `translateY(${f1((1 - bp) * 30)}px) rotateX(${f1((1 - bp) * 20)}deg) scale(${f1(0.96 + 0.04 * bp)})`;
    cover.style.setProperty('--sh', String(f1(bp)));
    const hp = opt.allDone ? 1 : eOut(prog(t, T_FOLD + F.head, F.headDur));
    cvhead.forEach((e) => { e.style.opacity = String(f1(hp)); e.style.transform = `translateY(${f1((1 - hp) * 8)}px)`; });
    wmk.style.opacity = String(f1(0.88 * (1 - prog(t, T_FOLD, 300)) * (1 - cl(+bl.style.opacity))));
    if (!folding || opt.allDone) { flipg.setAttribute('transform', ''); sv.style.zIndex = ''; }
    if (folding) {
      const cx = W / 2, cy = H * c.fy, ccx = cover.offsetLeft + cover.offsetWidth / 2, ccy = cover.offsetTop;
      sv.style.zIndex = q6 < 1 && !opt.allDone ? '2' : '';
      cells.forEach((el, i) => {
        const th = el.firstElementChild, cap = el.lastElementChild, m = THUMB[i];
        if (!(th instanceof HTMLElement) || !(cap instanceof HTMLElement) || m === undefined) return;
        const tw = th.offsetWidth, thh = th.offsetHeight, sc0 = Math.min(tw / m.w, thh / m.h) || 1;
        // where the camera target sits inside this picture, relative to its centre
        const dx0 = (tw - m.w * sc0) / 2 + (m.p[0] - m.x0) * sc0 - tw / 2, dy0 = (thh - m.h * sc0) / 2 + (m.p[1] - m.y0) * sc0 - thh / 2;
        const ex = ccx + (th.offsetLeft + tw / 2 - cover.offsetWidth / 2) * fit, ey = ccy + (th.offsetTop + thh / 2 - cover.offsetHeight / 2) * fit;
        const k0 = c.s / (sc0 * fit);   // task-563: c.s already carries K
        let q: number, op: number;
        if (i === LAST_CELL) { // the live model scales as one group into this cell, then the picture takes over
          const ql = opt.allDone ? 1 : prog(t, T_FOLD + F.flip, F.flipDur), qs = 1 - Math.pow(1 - ql, 3);   // shrink leads, travel follows
          const fx = ex + dx0 * fit, fy2 = ey + dy0 * fit, m6 = Math.exp(lerp(0, Math.log(1 / k0), qs));
          flipg.setAttribute('transform', q6 > 0 && q6 < 1 ? `translate(${f1(lerp(cx, fx, q6))} ${f1(lerp(cy, fy2, q6))}) scale(${m6.toFixed(4)}) translate(${f1(-cx)} ${f1(-cy)})` : '');
          q = 1; op = cl((q6 - 0.88) / 0.12);
        } else { q = eOut(prog(t, T_FOLD + F.deal + i * F.dealStep, F.dealDur)); op = cl(q * 3); }
        if (opt.allDone) { q = 1; op = 1; }
        const k = i === LAST_CELL ? lerp(k0, 1, q) : lerp(0.85, 1, q);   // the others rise into their own cells from just below
        const tx = i === LAST_CELL ? ((cx - ex) / fit - k * dx0) * (1 - q) : 0, ty = i === LAST_CELL ? ((cy - ey) / fit - k * dy0) * (1 - q) : 20 * (1 - q);
        th.style.opacity = String(f1(op)); th.style.transform = q >= 1 ? 'none' : `translate(${f1(tx)}px, ${f1(ty)}px) scale(${f1(k)})`;
        th.style.zIndex = q < 1 ? '2' : '';
        const cq = opt.allDone ? 1 : cl((prog(t, T_FOLD + F.head, F.headDur) - 0.2) / 0.8) * (i === LAST_CELL ? cl((t - (T_FOLD + F.flip + F.flipDur)) / 160) : cl((q - 0.7) / 0.3));
        cap.style.opacity = String(f1(cq)); cap.style.transform = `translateY(${f1((1 - cq) * 4)}px)`;
      });
    }

    // facts: each appears, works, resolves with a count-up; the window keeps the newest in view
    let off = 0;
    lis.forEach((li, i) => {
      const [a, d] = ix(TIMING.facts, i, [0, 0]);
      const vis = t >= a, done = t >= a + d || opt.allDone;
      const st2 = !vis && !opt.allDone ? 'hide' : done ? 'done' : 'on';
      const step = ix(STEPS, i, { active: '', done: [] });
      const tx = li.querySelector('.tx');
      if (st2 !== liState[i] && tx) {
        liState[i] = st2;
        li.className = st2 === 'on' ? 'on' : '';
        if (st2 === 'on') tx.textContent = step.active.replace(/(…|\.\.\.)$/, '') + '…';   /* one ellipsis: the server verbs already carry one */ else if (st2 === 'done') fill(tx, step.done); else tx.textContent = '';
      }
      const qi = opt.allDone || a === 0 ? 1 : eOut(prog(t, a, TIMING.factIn));   // the first line is there from the first frame
      li.style.opacity = st2 === 'hide' ? '0' : String(f1(qi));
      li.style.transform = `translateY(${f1((1 - qi) * 6)}px)`;
      const ic = li.firstElementChild instanceof HTMLElement ? li.firstElementChild : null;
      if (st2 === 'done') {
        const cq = opt.allDone ? 1 : 1 - Math.pow(1 - prog(t, a + d, TIMING.count), 3);
        li.querySelectorAll<HTMLElement>('.num').forEach((n) => (n.textContent = fmt(+(n.dataset.to ?? 0) * cq)));
        const pq = opt.allDone ? 1 : eOut(prog(t, a + d, TIMING.factPop));
        if (ic) ic.style.transform = `scale(${f1(0.4 + 0.6 * pq)})`;
      } else if (ic) ic.style.transform = '';
      if (i >= VIS) off += ROW_H * eOut(prog(t, a, TIMING.factScroll));
    });
    off += 2 * ROW_H * eOut(prog(t, T_READY, TIMING.readyMove));   // whole rows, so no row is left half-clipped
    const mask = t >= T_READY && VIEW === 'app' ? 'none' : '';   // the list moves up to make room for the ready line
    fclip.style.webkitMaskImage = mask; fclip.style.maskImage = mask;
    facts.style.transform = VIEW === 'app' && !opt.allDone ? `translateY(${f1(-off)}px)` : 'none';
    facts.setAttribute('aria-busy', t >= T_READY || opt.allDone ? 'false' : 'true');

    // ready line (the app view: in the checklist box)
    const rq = opt.allDone ? 1 : eOut(prog(t, T_READY + (VIEW === 'app' ? 120 : 0), TIMING.readyIn));
    if (rq > 0 && !ready.textContent) ready.textContent = model.ready;
    if (rq <= 0 && ready.textContent) ready.textContent = '';
    ready.style.opacity = String(f1(rq)); ready.style.transform = `translateY(${f1((1 - rq) * 4)}px)`;
  }

  /* playback (wire.js; index.html:1332-1397). Plays once when the box is 35% in view; ends at once when it leaves mid-play; Skip while playing,
     Replay after (the frame bar link, a plain link to /#sample without the script); seek(ms) for the render checks. R-D3 (one hand-off): at the end
     the cover settles as the top of the full sample in the same frame (the report view, .rv), which keeps its height and scrolls, with
     "Scroll the sample" under it. */
  let t0 = 0, raf = 0, state = 'idle', rvOn = false, H0 = 0;
  const SKIP_D = 'M3 3l6 5-6 5zM12 3v10', REPLAY_D = 'M2.5 8a5.5 5.5 0 1 0 1.6-3.9M2.5 2.5v3h3';
  const say = (s: string): void => { if (status) status.textContent = s; };
  const mode = (run: boolean): void => {
    if (ctl === null) return;
    ctl.hidden = false;
    const word = [...ctl.childNodes].find((n) => n.nodeType === 3);
    if (word) word.textContent = run ? 'Skip' : 'Replay';
    ctl.querySelector('path')?.setAttribute('d', run ? SKIP_D : REPLAY_D);
    ctl.setAttribute('aria-label', run ? 'Skip to the sample report' : 'Replay the sample');
  };
  // the "Scroll the sample" strip under the scroller (index.html:596; a link to the sample, as every landing control)
  const hint = document.createElement('div');
  hint.className = 'lsa-hint'; hint.dataset.part = 'schint'; hint.hidden = true;
  hint.innerHTML = '<a href="#sample" class="lsa-hint-a"><span>Scroll the sample</span><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M3 6l5 5 5-5"/></svg></a>';
  const hintA = hint.firstElementChild as HTMLAnchorElement, hintL = hintA.firstElementChild as HTMLElement;
  if (frame) { frame.append(hint); frame.classList.add('lsa-on'); }
  const atEnd = (): boolean => scroller !== null && scroller.scrollHeight > 0 && scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 24;
  const hintSync = (): void => { const e = rvOn && atEnd(); hintL.textContent = e ? 'Back to the top' : 'Scroll the sample'; hintA.classList.toggle('up', e); };
  const fitHeight = (): void => { if (scroller === null || !hint.isConnected) return; scroller.style.height = ''; H0 = scroller.offsetHeight; if (H0 > 0) scroller.style.height = `${H0 - hint.offsetHeight}px`; };
  const enterRV = (animate: boolean): void => {
    const a = cover.getBoundingClientRect();
    rvOn = true; root.classList.add('rv'); frame?.classList.add('lsa-rv'); cells.forEach((x) => x.removeAttribute('tabindex'));
    hint.hidden = false; fitHeight();
    // the cover's parts at rest (the engine left them mid-transform)
    cover.style.transform = 'none'; cover.style.opacity = '1'; cover.style.setProperty('--sh', '1');
    cvbg.style.transform = 'none'; cvbg.style.opacity = '1'; cvhead.forEach((e) => { e.style.transform = 'none'; e.style.opacity = '1'; });
    cells.forEach((c) => { const th = c.firstElementChild, cap = c.lastElementChild;
      if (th instanceof HTMLElement) { th.style.transform = 'none'; th.style.opacity = '1'; th.style.zIndex = ''; }
      if (cap instanceof HTMLElement) { cap.style.opacity = '1'; cap.style.transform = 'none'; } });
    flipg.setAttribute('transform', ''); sv.style.zIndex = '';
    if (scroller) scroller.scrollTop = 0;
    hintSync();
    if (!animate || !a.width || typeof cover.animate !== 'function') return;
    const b = cover.getBoundingClientRect(), k = a.width / b.width;
    cover.animate([{ transformOrigin: '0 0', transform: `translate(${(a.left - b.left).toFixed(1)}px, ${(a.top - b.top).toFixed(1)}px) scale(${k.toFixed(4)})` }, { transformOrigin: '0 0', transform: 'none' }], { duration: 760, easing: 'cubic-bezier(.16,1,.3,1)' });
    sample?.animate([{ opacity: 0, transform: 'translateY(18px)' }, { opacity: 1, transform: 'none' }], { duration: 640, delay: 260, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' });
  };
  const exitRV = (): void => {
    cells.forEach((x) => (x.tabIndex = -1)); rvOn = false; root.classList.remove('rv'); frame?.classList.remove('lsa-rv');
    hint.hidden = true; if (scroller) { scroller.scrollTop = 0; scroller.style.height = ''; }
  };
  const stop = (): void => { cancelAnimationFrame(raf); };
  const resetState = (): void => { liState.fill(''); lastLab = -1; lastCityOp = -1; lastDynKey = ''; };
  const setProg = (t: number): void => { if (progI) progI.style.transform = `scaleX(${Math.min(1, Math.max(0, t) / T_READY).toFixed(3)})`; };
  const done = (animate: boolean): void => { state = 'done'; mode(false); say('Report ready'); setProg(T_READY); enterRV(animate); model.onReady?.(); };
  const loop = (now: number): void => { const t = now - t0; render(t); setProg(t); if (t < T_DONE) raf = requestAnimationFrame(loop); else done(true); };
  const mq = typeof window.matchMedia === 'function' ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  // the calm view (index.html:1376-1379): reduced motion draws the end with every part settled, no motion, no Skip or Replay
  const calm = (): void => {
    stop(); exitRV(); state = 'calm'; root.classList.add('calm'); resetState(); measure();
    render(T_READY + 1000, { allDone: true }); done(false); state = 'calm'; if (ctl) ctl.hidden = true;
  };
  const play = (): void => {
    stop(); exitRV(); root.classList.remove('calm'); resetState(); measure();
    if (mq?.matches) { calm(); return; }
    state = 'playing'; mode(true); say('Building the sample');
    t0 = performance.now(); raf = requestAnimationFrame(loop);
  };
  const toEnd = (): void => { stop(); exitRV(); root.classList.remove('calm'); measure(); render(T_DONE); done(false); };
  const seek = (ms: number): void => { stop(); exitRV(); state = 'seek'; root.classList.remove('calm'); measure(); resetState(); render(ms); setProg(ms); mode(false); };
  const onCtl = (e: MouseEvent): void => { e.preventDefault(); if (state === 'done' || state === 'seek') play(); else toEnd(); };
  const onHint = (e: MouseEvent): void => {
    e.preventDefault(); if (scroller === null) return;
    const b: ScrollBehavior = mq?.matches ? 'auto' : 'smooth';
    if (atEnd()) scroller.scrollTo({ top: 0, behavior: b }); else scroller.scrollBy({ top: scroller.clientHeight * 0.8, behavior: b });
  };
  // the cover's option links (#oN) scroll inside the frame, not the page
  const onCover = (e: MouseEvent): void => {
    const a = e.target instanceof Element ? e.target.closest<HTMLAnchorElement>('a[href^="#"]') : null;
    if (a === null) return; e.preventDefault(); if (!rvOn || scroller === null) return;
    const to = document.getElementById(a.getAttribute('href')?.slice(1) ?? ''); if (to === null) return;
    scroller.scrollTo({ top: scroller.scrollTop + to.getBoundingClientRect().top - scroller.getBoundingClientRect().top - 12, behavior: mq?.matches ? 'auto' : 'smooth' });
  };
  ctl?.addEventListener('click', onCtl); hintA.addEventListener('click', onHint); cover.addEventListener('click', onCover);
  scroller?.addEventListener('scroll', hintSync, { passive: true });
  const hasIO = typeof IntersectionObserver !== 'undefined';
  const io = hasIO ? new IntersectionObserver((es) => { es.forEach((e) => { if (e.isIntersecting && e.intersectionRatio >= 0.35 && state === 'idle') play(); }); }, { threshold: [0, 0.35] }) : null;
  const ioOut = hasIO ? new IntersectionObserver((es) => { if (es[0] && !es[0].isIntersecting && state === 'playing') toEnd(); }) : null;
  // reduced motion, or no IntersectionObserver: the calm view (index.html:1384-1386); turning reduced motion on goes calm
  if (mq?.matches || !io || !ioOut) calm();
  else { measure(); render(0); setProg(0); mode(true); say('Building the sample'); io.observe(root); ioOut.observe(root); }
  const onResize = (): void => {
    if (rvOn) { fitHeight(); hintSync(); return; }
    measure(); if (state === 'idle') render(0); else if (state === 'seek') render(T_READY);
  };
  window.addEventListener('resize', onResize);
  const onMq = (e: { matches: boolean }): void => { if (e.matches) calm(); };
  mq?.addEventListener?.('change', onMq);
  return {
    TIMING, T_FOLD, T_READY, T_DONE, seek, play, replay: play, toEnd,
    get state() { return state; },
    destroy: () => {
      stop(); io?.disconnect(); ioOut?.disconnect(); window.removeEventListener('resize', onResize); mq?.removeEventListener?.('change', onMq); root.classList.remove('calm');
      ctl?.removeEventListener('click', onCtl); hintA.removeEventListener('click', onHint); cover.removeEventListener('click', onCover); scroller?.removeEventListener('scroll', hintSync);
      exitRV(); hint.remove(); frame?.classList.remove('lsa-on');
    },
  };
}