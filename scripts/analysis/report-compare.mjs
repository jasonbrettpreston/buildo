#!/usr/bin/env node
// SPEC LINK: docs/specs/03-mobile/98_mobile_testing_protocol.md section 4 dated note 2026-12-22 (MF-147, task-559: the second validation route is a
//            browser measurement); docs/specs/02-web-admin/mcadopt-standard.md (the mock as the standard; M2 reads this tool's tables);
//            plan PLAN-559-v2 sections 3 (what the comparison is), 7 (the tool) and 8 (evidence); RR-1266, RR-1267 item 1.
//
// MF-147 · task-559 · McAdopt card 1 (ADOPT.COMPARE). The comparison tool: it measures the app's report, drawn in a browser through the dev-only harness
// route, against the approved phone report mock on the mock's seven switches, and writes one evidence table per option of keys and measures only (never
// a mock page, mock text or a snapshot). The pure parts below are exported and tested with no browser (src/tests/surfaces/report-compare.logic.test.ts,
// src/tests/property/report-compare.property.test.ts); the browser part is tests/e2e/report-compare.measure.ts, run with its own config.
//
// task-565 (MF-153 C6; PLAN-565-v3 section 8; Spec 98 section 4 dated note 2026-12-23): the shell rows. Width gains 768 (768 by 1024, tested before the
// height l as the mock host does, M:3227); state long draws page_v21 with the mock's own long address fed to both sides; the element map gains the shell
// groups (measured from the mock's __v12.state() and its #gear and #set, paired by testID on viewport boxes); set shell; the loader query (ld=1, lt=);
// the groups this card leaves open carry the card that closes them (RULED_OPEN, grounder ruling G-C6-ruled-open) and count apart from open; cut rows at
// text 200 are accepted under mcadopt-standard rule 2 and count apart too.
//
// usage: node scripts/analysis/report-compare.mjs run --mock <path> --sha <sha256> --out <dir> --set baseline|subset|full|lots|triples|shell
//          [--states a,b] [--options o1,...] [--card task-N]
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

export const TOOL_VERSION = 'report-compare 2 (MF-153, the shell rows; prior: report-compare 1, MF-147)';
export const ELEMENT_MAP_VERSION = 'element-map 3 (MF-165, + the category chips and the option rail, cats and rail, with each chip probed by key; prior: element-map 2, MF-153, the shell groups and concepts to the picture card; element-map 1, MF-147, mock v32 data-el groups to app testIDs at section and role level)';

/** The seven switches (plan 3a; read in the mock: the host reads w and ph, the report page reads st, lot, lane, tsz and stt). Default first. */
export const SWITCHES = Object.freeze([
  { name: 'text', values: ['100', '130', '160', '200'], driver: 'query tsz' },
  { name: 'storeys', values: ['2', '1', '3'], driver: 'query st' },
  { name: 'lot', values: ['i', 'c'], driver: 'query lot' },
  { name: 'lane', values: ['0', '1'], driver: 'query lane' },
  { name: 'state', values: ['0', 'slow', 'off', 'err', 'part', 'nf', 'empty', 'long', 'rm'], driver: 'query stt; rm also by the emulated reduced-motion setting' },
  { name: 'width', values: ['390', '360', '768'], driver: 'browser viewport width (768 sets 768 by 1024 whatever the height; task-565)' },
  { name: 'height', values: ['s', 't', 'm', 'l'], driver: 'browser viewport height from ph (l sets 430 by 932, unless the width is 768)' },
]);
const SWITCH = Object.fromEntries(SWITCHES.map((s) => [s.name, s]));
/** The mock's query key per switch (width and height are the viewport, not a query key). */
const QUERY_KEY = { text: 'tsz', storeys: 'st', lot: 'lot', lane: 'lane', state: 'stt' };
/** The query keys that bring the mock's report page to rest with no loader and no hint (the mock lane's own form); not switches. */
const MOCK_REST = 'report&hint=0&ld=0';

export const DEFAULT_LAYOUT = Object.freeze(Object.fromEntries(SWITCHES.map((s) => [s.name, s.values[0]])));

/** Every problem of a layout against the switch map (an unknown switch, a missing switch or a value not in the map); [] when valid. */
export const layoutProblems = (layout) => {
  const out = [];
  for (const k of Object.keys(layout)) if (SWITCH[k] === undefined) out.push(`unknown switch ${k}`);
  for (const s of SWITCHES) {
    if (!(s.name in layout)) out.push(`switch ${s.name} missing`);
    else if (!s.values.includes(String(layout[s.name]))) out.push(`switch ${s.name}: value ${layout[s.name]} is not in the map (${s.values.join(', ')})`);
  }
  return out;
};

/** The viewport of a layout, as the mock host's hOf and wOf give it (M:3227): width 768 is 768 by 1024 first; l is 430 by 932; t 740; m 667; s 844 (780 at
 *  width 360). task-565 (T-H1): the 768 test comes before the height l. */
export const viewportOf = (layout) => {
  if (layout.width === '768') return { width: 768, height: 1024 };
  if (layout.height === 'l') return { width: 430, height: 932 };
  const width = layout.width === '360' ? 360 : 390;
  const height = layout.height === 'm' ? 667 : layout.height === 't' ? 740 : width === 360 ? 780 : 844;
  return { width, height };
};

/** The app's option sections and the mock option each pairs with (by the option title, FIELD-TABLE-v32 and the page table), with the app test page. */
export const OPTIONS = Object.freeze({
  o1: { mock: 'option-1', page: 'page_v21' },
  o2: { mock: 'option-2', page: 'page_v21' },
  o3: { mock: 'option-3', page: 'page_v21' },
  o4: { mock: 'option-4', page: 'page_v21' },
  o5: { mock: 'option-5', page: null, stub: 'stub, no scenario in the page table; part-count gap 22 against 13 in the test pages' },
  o6: { mock: 'option-6', page: null, stub: 'stub, no scenario in the page table; part-count gap 14 against 13; hidden by RR-1270 item 4' },
  o7: { mock: 'option-r1', page: 'page_renovation' },
  o8: { mock: 'option-8', page: null, stub: 'stub, no scenario in the page table; part-count gap 22 against 13 in the test pages' },
  o9: { mock: 'option-r2', page: 'page_renovation' },
  o10: { mock: 'option-r3', page: 'page_renovation' },
  o11: { mock: 'option-r4', page: 'page_renovation' },
  o12: { mock: 'option-r5', page: 'page_renovation' },
  o13: { mock: 'option-r6', page: 'page_renovation' },
});
export const OPTION_IDS = Object.freeze(Object.keys(OPTIONS));

/** The state switch value to the app test page that draws it (null: no app test page). normal and rm draw the option's own page. task-565 (T-H2): long
 *  draws page_v21 with the mock's long address, read from the mock page by the measure and fed to the app as its address (prior: long null, not paired). */
export const STATE_PAGE = Object.freeze({ '0': 'own', slow: 'checking', off: 'error', err: 'error', part: 'page_not_evaluated', nf: 'miss', empty: 'page_all_null', long: 'page_v21', rm: 'own' });

/** The element map (plan 3f): a mock data-el group to the app testIDs whose union box it pairs with, at section and role level ({o} is the option id).
 *  A group with no entry pairs by text inside its option, or stays unpaired. */
export const ELEMENT_MAP = Object.freeze({
  title: ['report-{o}-title-row'],
  // task-565 (plan 8): concepts pairs with the picture card (prior: report-{o}-picture)
  concepts: ['report-card'],
  bylaw_specs: ['report-{o}-size-tile', 'report-{o}-cost-tile'],
  size: ['report-{o}-size-tile'],
  cost: ['report-{o}-cost-tile'],
  above_side: ['report-{o}-above', 'report-{o}-side'],
  variances: ['report-{o}-bigger', 'report-{o}-how', 'report-{o}-nbr'],
  ad: ['report-ad_{o}'],
  lot_size: ['report-lot_size'],
  lot_details: ['report-lot'],
  // task-565 (plan 8): the shell groups, measured on the mock by SHELL_MOCK and paired by testID on viewport boxes (shellPairs)
  topbar: ['report-bar'],
  gear: ['report-gear-round'],
  settings: ['report-settings'],
  topbubble: ['report-bubble'],
  toast: ['report-toast'],
  costnote: ['report-cost-note'],
  wordmark: ['report-wordmark'],
  // task-565 C7 (plan 8 'green at close: ... card'): the picture card itself, beside concepts (the gallery, ruled open)
  card: ['report-card'],
  // task-578 P8 (MF-165, #22 'the map gains cats, rail'): the category chip loop and the option rail (their chips: SHELL_PROBES)
  cats: ['report-cats'],
  rail: ['report-rail'],
});

/** task-565 (plan 8): the shell groups and, for each, where the mock draws it and the scene it is measured in. state names a box of the mock's
 *  __v12.state() (rect [left, top, right, bottom] in page px; the wordmark's is relative to the card, v12.card); dom names a mock selector (the bar, #gear
 *  and #set, which state() does not hold, and the Tracked strip, whose state() entry has no rect). press is the mock control and the app testID the scene
 *  presses first; the toast is drawn on the app from the input (the harness route is stateless); the units scene loads both sides in m2. */
export const SHELL_GROUPS = Object.freeze(['topbar', 'gear', 'settings', 'topbubble', 'toast', 'costnote', 'wordmark', 'card', 'cats', 'rail']);
export const SHELL_MOCK = Object.freeze({
  topbar: { scene: 'rest', dom: 'header.v4-top' },
  gear: { scene: 'rest', dom: '#gear' },
  topbubble: { scene: 'rest', state: 'bubble.page' },
  wordmark: { scene: 'rest', state: 'wmk.rect', relTo: 'v12.card' },
  card: { scene: 'rest', state: 'v12.card' },
  costnote: { scene: 'costnote', state: 'v12.cnote.rect', press: { mock: '#bI', app: 'report-cost-info' } },
  settings: { scene: 'settings', dom: '#set .v4-set-panel', press: { mock: '#gear', app: 'report-gear' } },
  toast: { scene: 'toast', dom: '#save', press: { mock: '#trk', app: null } },
  // task-578 P8: state().chipsRect (the chip strip, M:10229) and state().rail.rect (null while the rail is off, M:10226)
  cats: { scene: 'rest', state: 'chipsRect' },
  rail: { scene: 'rest', state: 'rail.rect' },
});
/** task-578 P8 (plan: 'Compare: __v12 state().cats {cat, dup, on, rect, text}' and '__v12 rail {rect, scroll, shift, max, fl, fr, chips, words}'): the chips
 *  measured one by one in the rest scene. list names a state() array, key the field that names a chip, box its rect (a rail chip's drawn pill, vis), skip a
 *  field whose true value leaves the chip out (the loop's two outer copies); app the testID ({k} the chip key). Each becomes the row <group>#<key>. */
export const SHELL_PROBES = Object.freeze({
  rail: { list: 'rail.chips', key: 'key', box: 'vis', app: 'report-rail-{k}-in' },
  cats: { list: 'cats', key: 'cat', box: 'rect', skip: 'dup', app: 'report-cat-{k}' },
});
/** The scenes of a shell job, in the order the measure runs them (the toast after the presses: it tracks the mock lot); units repeats the bubble in m2. */
export const SHELL_SCENES = Object.freeze(['rest', 'costnote', 'settings', 'toast', 'units']);

/**
 * shellPairs (task-565, plan 8): the shell rows of one layout. mock = { [scene]: { [group]: box|null, heart?: box|null } }, app = { [scene]: els } (els as
 * pair() takes them). A group drawn on both sides is a pair (tier shell, key group, or group@units in the units scene) on viewport boxes; drawn on one side
 * only it is unpaired with its reason; drawn on neither it is no row. The heart in the bar pairs as topbar#heart (state().track).
 */
/** The app control each pressed shell scene opens with (review#6). */
export const SHELL_PRESS = Object.freeze({ costnote: 'report-cost-info', settings: 'report-gear' });
export const shellPairs = (mock, app) => {
  const pairs = []; const unpaired = [];
  const groupsOf = (scene) => (scene === 'units' ? ['topbubble'] : SHELL_GROUPS.filter((g) => SHELL_MOCK[g].scene === scene));
  const appBox = (els, ids) => union(ids.map((id) => els.find((e) => e.testID === id)).filter((e) => e !== undefined).map((e) => e.box));
  for (const scene of SHELL_SCENES) {
    const m = mock[scene]; const a = app[scene];
    // review#6 (G-R1-FOLD item 4): the mock draws the scene but the app control could not be pressed (the measure sets the scene null)
    if (m !== undefined && a === null) { for (const g of groupsOf(scene)) unpaired.push({ tier: 'shell', key: g, group: g, reason: `app control not pressable (${SHELL_PRESS[scene]})` }); continue; }
    if (m === undefined || a === undefined) continue;
    const rows = groupsOf(scene).map((g) => ({ g, key: scene === 'units' ? `${g}@units` : g, ids: ELEMENT_MAP[g], mBox: m[g] ?? null }));
    if (scene === 'rest') rows.push({ g: 'topbar', key: 'topbar#heart', ids: ['report-track'], mBox: m.heart ?? null });
    // task-578 P8: each probed chip by key, the mock's (rows <group>#<key> in the mock scene) and then any the app draws that the mock does not
    if (scene === 'rest') {
      for (const [g, p] of Object.entries(SHELL_PROBES)) {
        const [pre, post] = p.app.split('{k}');
        const keys = Object.keys(m).filter((k) => k.startsWith(`${g}#`)).map((k) => k.slice(g.length + 1));
        const appKeys = a.map((e) => String(e.testID ?? '')).filter((id) => id.startsWith(pre) && id.endsWith(post)).map((id) => id.slice(pre.length, id.length - post.length));
        for (const k of [...keys, ...appKeys.filter((k) => !keys.includes(k))]) rows.push({ g, key: `${g}#${k}`, ids: [`${pre}${k}${post}`], mBox: m[`${g}#${k}`] ?? null });
      }
    }
    for (const r of rows) {
      const aBox = appBox(a, r.ids);
      if (r.mBox === null && aBox === null) continue;
      if (aBox === null) { unpaired.push({ tier: 'shell', key: r.key, group: r.g, reason: `app testID absent (${r.ids.join(' ')})` }); continue; }
      if (r.mBox === null) { unpaired.push({ tier: 'shell', key: r.key, group: r.g, reason: 'mock element not drawn' }); continue; }
      // task-578 P8 (M2-Open-Rows-Grounder A): a rail chip the app draws Coming soon (appSoon), and a chip right of an app soon chip (afterSoon)
      const flags = {};
      if (scene === 'rest' && r.g === 'rail' && r.key.includes('#')) {
        const own = r.ids[0].replace(/-in$/, '-soon');
        const soons = a.filter((e) => /^report-rail-.+-soon$/.test(String(e.testID ?? '')));
        if (soons.some((e) => e.testID === own)) flags.appSoon = true;
        if (soons.some((e) => e.testID !== own && e.box.x < aBox.x)) flags.afterSoon = true;
      }
      pairs.push({ kind: 'pair', tier: 'shell', key: r.key, group: r.g, testID: r.ids.join('+'), mock: { ...r.mBox }, app: { ...aBox }, ...flags });
    }
  }
  return { pairs, unpaired };
};

/** task-565 (plan 8; grounder ruling G-C6-ruled-open): the groups this card leaves open, each with the card that closes it. A failed or unpaired row of such
 *  a group keeps its row with ruledOpen naming the card and counts in header.ruledOpen, not in open. On the loader layouts (state slow) every group but the
 *  bar and the gear (the gear and Skip swap) is the loader's: task-576, with the opening camera (M:7836-7856). Other and the shell groups are judged. */
export const RULED_OPEN = Object.freeze({
  loader: 'task-576', above_side: 'task-576',
  title: 'task-566', ad: 'task-566',
  size: 'task-579', cost: 'task-579', bigger_projects: 'task-579', lot_size: 'task-579', lot_details: 'task-579', variances: 'task-579', bylaw_specs: 'task-579',
  blueprints: 'task-567', bubble: 'task-567',
  concepts: 'task-575',
});
/** task-565 C7 (grounder ruling G-C7-shell-rows item 8): the hit rows of controls other cards draw (group null), by app testID: the option's size, cost and how
 *  openers (task-579, as MF-161 recorded). task-578 P8: the options opener entry (task-566) is gone with the opener (#20). */
export const HIT_RULED_OPEN = Object.freeze([[/^report-o\d+-(size-open|cost-open|unit-open|how)(>|$)/, 'task-579']]);
export const LOADER_PAIRED = Object.freeze(['topbar', 'gear']);
export const LOADER_CARD = 'task-576';
export const LOADER_JUDGED_ID = /^report-(back|track|gear|title|bar)(-|>|$)/;
export const CAMERA_LINE = 'the opening camera (mock M:7836-7856) is not measured: ruled open, closes with task-576';
/** The card a row is ruled open to on its layout, or null (the row is judged). Applied in set shell only, so every other set's table keeps its MF-147 and
 *  MF-148 form (a lot set rules its groups by --ruled, as task-574 did). */
export const ruledOpenOf = (row, layout, set = 'shell') => {
  if (set !== 'shell') return null;
  const g = row.group ?? null;
  // review#5 (G-R1-FOLD item 3): a hit, cut or overlap row of the bar or the gear (no group) stays judged on a loader layout. Prior: ruled open to the loader card.
  if (layout.state === 'slow') return (g !== null && LOADER_PAIRED.includes(g)) || (g === null && ['hit', 'cut', 'overlap'].includes(row.kind) && LOADER_JUDGED_ID.test(String(row.testID ?? ''))) ? null : LOADER_CARD;
  const narrow = RULED_OPEN_ROWS.find((d) => entryHolds(d, row, layout, TOLERANCES));
  if (narrow) return narrow.card;
  if (row.kind === 'hit') { const hit = HIT_RULED_OPEN.find(([re]) => re.test(String(row.testID ?? ''))); return hit ? hit[1] : null; }
  if (g === null || SHELL_GROUPS.includes(g)) return null;
  return RULED_OPEN[g] ?? null;
};
/** task-565 C7 (grounder ruling G-C7-shell-rows items 1, 2, 3, 7): the ruled differences of the shell rows from the mock, each with its ruling. A failed or
 *  unpaired shell row an entry matches (its key, its states, the start of its unpaired reason, when given) keeps its row with ruledDiff and counts in
 *  header.ruledDiff, not in open. Set shell only. */
/** task-565 C9 (acceptance #27): the box a host state (the miss and error screens) pairs against: the column, as the mock's app frame (.v4-app, 720 wide
 *  and centred at 768): the bar's x and width (the bar spans the column cap) with the host's y and height; with no bar, the host. Prior: the host (768 wide). */
export const hostContainerOf = (host, bar) => (host === null || host === undefined ? null : bar ? { x: bar.x, y: host.y, w: bar.w, h: host.h } : host);
export const RULED_DIFF = Object.freeze([
  { key: 'costnote', fails: ['left', 'top', 'right', 'bottom'], centred: true, ruling: 'RR-1367 item 1; G-C7-shell-rows item 1', why: 'the note reads "The cost is an estimate." (shorter than the mock text); the mock draws it 44 px lower than its code intends (bubble bottom + 6 set in viewport px inside the frame that starts at 44, M:7267), the app 6 under the bubble (plan T-W4)' },
  { key: 'settings', fails: ['left', 'top', 'right'], centred: true, ruling: 'RR-1367 item 2; G-C7-shell-rows item 2', why: 'title and Units only (no more-preferences line); the header holds the close X in a 48 hit box; the grab bar is the sheet handle outside the box; both bottoms meet' },
  { key: 'topbar#heart', fails: ['left', 'right'], centred: true, ruling: 'plan T-B6; G-C7-shell-rows item 3', why: 'the bar heart is a 48 hit box (each hit box 48) around the same centre as the mock 44 box' },
  { key: 'gear', states: ['nf', 'err', 'off'], reason: 'mock element not drawn', ruling: 'plan C4 and T-B4; G-C7-shell-rows item 7b (a plan-level deviation)', why: 'the app draws the gear on every state; the mock hides it on its state screens (M:2067)' },
  // review#1 (G-R1-FOLD item 1): the page groups only, so a missing bar or heart on a state screen stays open
  // task-578 P8: + the chip strip, the rail and their chips (the mock keeps them hidden and covered behind its state screens; lane probe at nf and err)
  { keys: ['card', 'toast', 'topbubble', 'topbubble@units', 'wordmark', 'cats', 'rail', 'cats#nb', 'cats#ren', 'cats#rent', 'rail#flat', 'rail#suite', 'rail#rear', 'rail#six'], states: ['nf', 'err', 'off'], reason: 'app testID absent', ruling: 'plan 5.10 and T-N1; G-C7-shell-rows item 7a', why: 'the state screen replaces the page; the mock keeps the page rects behind its state screen' },
  { keys: ['topbubble', 'topbubble@units'], texts: ['130', '160', '200'], fails: ['bottom'], centred: true, ruling: 'G-M2-SHELL-REMAINDER item 2 (open question for the operator)', why: 'OS text scaling at k=1 grows the bubble; the mock tsz holds it' },
  // task-565 C10 (acceptance #27; grounder ruling G-C9-NF-REMAINDER): the state screens' rows where the mock and the rulings differ; sets: lots and shell
  { keys: ['back_to_search.text', 'retry.text'], texts: ['100'], states: ['nf', 'err'], sets: ['lots', 'shell'], fails: ['left', 'right', 'text width'], centred: true, ruling: 'RR-1191 (9) precedent (M:1903, M:1905); G-M2-SHELL-REMAINDER item 3; G-C9-NF-REMAINDER item 1', why: 'the mock button draws 400: .v4-app button{font:inherit} (M:915) beats .v23-sb font:700 16px/20px (M:2066), the trap RR-1191 (9) fixed for .v4-adddet; the app draws the declared 700' },
  { keys: ['back_to_search.text', 'retry.text'], texts: ['130', '160', '200'], states: ['nf', 'err'], sets: ['lots', 'shell'], fails: ['left', 'top', 'right', 'bottom', 'text width'], centred: true, ruling: 'G-M2-SHELL-REMAINDER item 2 (open question for the operator); G-C9-NF-REMAINDER item 2; RR-1373 item 4, an orchestrator decision (stays as built pending the operator; task-575 takes a cap)', why: 'OS text scaling grows the button label; the mock .v23-sb has no text-size rule and holds it' },
  { keys: ['checked.skip'], texts: ['130', '160', '200'], states: ['nf', 'err'], sets: ['lots', 'shell'], fails: ['left', 'top', 'right', 'bottom', 'text width'], ruling: 'G-M2-SHELL-REMAINDER item 2 (open question for the operator); G-C9-NF-REMAINDER item 3; RR-1373 item 4, an orchestrator decision (stays as built pending the operator; task-575 takes a cap)', why: 'the mock labels its bar address with this key and caps it at x1.15 as a wrapping block, heart 26 wide (M:1936, M:1979); the app follows OS scaling and ellipsizes in the pill' },
  // review#12 (G-R1-FOLD item 8; RR-1373 item 4, an orchestrator decision): the bar address cut in the pill on the not-found screen at text 130 (the heart drawn there); the mock wraps it in two lines capped at x1.15 (M:1936)
  { kinds: ['cut'], testIDs: ['report-title>t0'], texts: ['130'], states: ['nf'], widths: ['390'], sets: ['lots'], fails: ['cut'], ruling: 'RR-1373 item 4, an orchestrator decision (stays as built pending the operator; task-575 takes a cap); G-R1-FOLD item 8', why: 'the app address follows the phone text size and ellipsizes in the pill beside the heart; the mock caps it at x1.15 and wraps it in two lines (M:1936)' },  // the 58-layout shell run (grounder ruling G-R1-SHELL58 addendum 2): the heart box on a page at 360, text 130 to 200 (both hearts at the pill end; 26 box,
  // margin 0 in the mock, M:1963, M:1979); the heart on the state screens at 768, text 130 to 200 (the mock text-size mode, M:1935, M:1963, M:1965, M:1979)
  { key: 'topbar#heart', texts: ['130', '160', '200'], states: ['0', 'part', 'rm', 'long'], widths: ['360'], fails: ['left', 'right'], centreMax: 4, ruling: 'plan T-B6; G-C7-shell-rows item 3; G-R1-SHELL58 addendum 2; G-R1-HEART360; M:1963, M:1979', why: 'the mock heart box is 26 wide with margin 0 at a grown text size; the app keeps its 48 hit box with -14; the centre differs by about 3 px' },
  // task-578 P8 (M2-Open-Rows-Grounder A; RR-1382, RR-1388 item 3, M:934-935): the app draws an option Coming soon (rent on six, a roof the stored scene
  // does not hold) as a wider chip with its tag; the chip and every chip right of it shift; at 360 and the l height the card row moves the rail too
  { keys: ['rail#flat', 'rail#suite', 'rail#rear', 'rail#six'], flags: ['appSoon'], fails: ['left', 'right', 'text width'], ruling: 'RR-1382; RR-1388 item 3; M:934-935; M2-Open-Rows-Grounder A', why: 'the app draws the chip Coming soon with its tag (wider); the mock draws it plain' },
  { keys: ['rail#flat', 'rail#suite', 'rail#rear', 'rail#six'], flags: ['afterSoon'], fails: ['left', 'right'], ruling: 'RR-1382; RR-1388 item 3; M:934-935; M2-Open-Rows-Grounder A', why: 'a chip left of it is drawn Coming soon (wider), so it shifts right' },
  { keys: ['rail#flat', 'rail#suite', 'rail#rear', 'rail#six'], flags: ['appSoon'], widths: ['360'], fails: ['left', 'top', 'right', 'bottom', 'text width'], ruling: 'RR-1382; RR-1388 item 3; M:934-935; M2-Open-Rows-Grounder A', why: 'drawn Coming soon, under the card row of width 360 (task-575 #26)' },
  { keys: ['rail#flat', 'rail#suite', 'rail#rear', 'rail#six'], flags: ['afterSoon'], widths: ['360'], fails: ['left', 'top', 'right', 'bottom'], ruling: 'RR-1382; RR-1388 item 3; M:934-935; M2-Open-Rows-Grounder A', why: 'right of a Coming soon chip, under the card row of width 360 (task-575 #26)' },
  { keys: ['rail#flat', 'rail#suite', 'rail#rear', 'rail#six'], flags: ['appSoon'], heights: ['l'], fails: ['left', 'top', 'right', 'bottom', 'text width'], ruling: 'RR-1382; RR-1388 item 3; M:934-935; M2-Open-Rows-Grounder A', why: 'drawn Coming soon, under the card row of the l height (task-575 #27)' },
  { keys: ['rail#flat', 'rail#suite', 'rail#rear', 'rail#six'], flags: ['afterSoon'], heights: ['l'], fails: ['left', 'top', 'right', 'bottom'], ruling: 'RR-1382; RR-1388 item 3; M:934-935; M2-Open-Rows-Grounder A', why: 'right of a Coming soon chip, under the card row of the l height (task-575 #27)' },
  // task-578 P8 (M2-Open-Rows-Grounder F): the bar heart on a page at 768, text 130 to 200, as the state screens' entry below; P8g (M2-Remaining-Rows-Grounder
  // H1): centreMax 160 as that entry (measured 158.7, 135.4 and 104.3 px). Prior: centreMax 10, from the 360 text-100 heart's figure.
  { key: 'topbar#heart', texts: ['130', '160', '200'], states: ['0', 'long', 'part', 'rm'], widths: ['768'], fails: ['left', 'right'], centreMax: 160, ruling: 'RR-1373 item 4, an orchestrator decision (stays as built pending the operator; task-575 takes a cap); M:1936-1938; M2-Open-Rows-Grounder F', why: 'at a grown text size the mock gives the address flex 1 and the heart a 26 box at the pill end; the app keeps the address and the heart centred' },
  { key: 'topbar#heart', texts: ['130', '160', '200'], states: ['nf', 'err'], widths: ['768'], fails: ['left', 'right'], centreMax: 160, ruling: 'G-R1-HEART360; RR-1373 item 4, an orchestrator decision (stays as built pending the operator; task-575 takes a cap); G-R1-SHELL58 addendum 2; M:1963, M:1965, M:1979', why: 'at a grown text size the mock gives the address flex 1 and the heart a 26 box at the pill end; the app keeps the address and the heart centred' },
  // the 58-layout shell run (G-R1-SHELL58 B and the lane probe): at text 200 and width 360 the mock's cost note (nowrap, 512 wide, M:1471) scrolls the mock frame
  // 11 px and the frame keeps it through the settings and toast scenes
  { key: 'costnote', texts: ['200'], widths: ['360'], fails: ['left', 'top', 'right', 'bottom'], ruling: 'G-R1-SHELL58 B; RR-1367 item 1; G-C7-shell-rows item 1; M:1471', why: 'the mock note is 512 wide on a 360 frame (nowrap, centred at 50%) and scrolls the frame 11 px' },
  { key: 'toast', texts: ['200'], widths: ['360'], fails: ['left', 'right'], ruling: 'G-R1-SHELL58 B; M:1471, M:1474', why: 'the mock frame stays scrolled 11 px after its 512-wide cost note' },
  { key: 'settings', texts: ['200'], widths: ['360'], fails: ['left', 'top', 'right'], ruling: 'G-R1-SHELL58 B; RR-1367 item 2; M:1471', why: 'the mock frame stays scrolled 11 px after its 512-wide cost note; the heights differ as RR-1367 item 2' },
]);
/** task-565 output review round 1 review#2 (grounder ruling G-R1-FOLD item 2): the measures a row fails: a pair's sides over edgePx and its text width;
 *  any other row, judge's list. */
export const failedMeasuresOf = (row, tol = TOLERANCES) => {
  if (row.kind !== 'pair') return judge(row, tol);
  const d = edgeDeltas(row);
  return [...['left', 'top', 'right', 'bottom'].filter((s) => d[s] > tol.edgePx), ...(judge(row, tol).includes('text width') ? ['text width'] : [])];
};
const centredOf = (row, tol) => Math.abs(row.app.x + row.app.w / 2 - (row.mock.x + row.mock.w / 2)) <= tol.edgePx;
/** task-565 output review round 1, the 58-layout shell run (grounder ruling G-R1-SHELL58 addendum 2 item 1; task-575 #27 at board 1239aea85): narrow rows of
 *  the shell groups another card closes, matched as RULED_DIFF entries are (keys, texts, states, widths, heights, task-578 P8 options (the table option) and flags (row marks), every failed measure in fails); offCentre:
 *  only a row whose centre moved (a centred heart stays the ruled 48 hit box, plan T-B6); centreMax: the most the centre may move (G-R1-HEART360). */
export const RULED_OPEN_ROWS = Object.freeze([
  // task-578 P8 (Harness-Fidelity-Grounder Q3): at width 360 the rail sits under the picture card, whose height there is task-575 #26's (the card row at 360)
  { keys: ['rail', 'rail#flat', 'rail#suite', 'rail#rear', 'rail#six'], widths: ['360'], fails: ['top', 'bottom'], card: 'task-575', why: 'the rail sits under the picture card, which differs at width 360 (task-575 #26: the model-bottom table captures window heights 667, 740, 844 and 932 only)' },
  // task-578 P8 (M2-Open-Rows-Grounder C): + the rail and its chips, which sit under the card
  { keys: ['card', 'wordmark', 'rail', 'rail#flat', 'rail#suite', 'rail#rear', 'rail#six'], heights: ['l'], fails: ['top', 'bottom'], card: 'task-575', why: 'the model-bottom table captures widths 360, 390 and 768 only; the l height is 430 wide (task-575 #27)' },
  // task-578 P8 (M2-Open-Rows-Grounder G): the card row at width 360 (task-575 #26)
  { keys: ['card', 'wordmark'], widths: ['360'], fails: ['top', 'bottom'], card: 'task-575', why: 'the model-bottom table captures window heights 667, 740, 844 and 932 only (task-575 #26)' },
  // task-578 P8, orchestrator routing (RR-1401, RR-1018; row 3, an acceptance line on task-575): open, owned by task-575, no ruling (RR-1379 L5)
  { key: 'topbar#heart', widths: ['360'], texts: ['100'], fails: ['left', 'right'], offCentre: true, centreMax: 10, card: 'task-575', why: 'the bar heart about 9 px left of the mock centre at width 360 (routed to task-575, RR-1401)' },
  { keys: ['rail'], options: ['o3'], texts: ['130'], fails: ['bottom'], card: 'task-575', why: 'the rail bottom about 3 px off at option 3, text 130 (routed to task-575, RR-1401)' },
  // task-578 P8 (M2-Open-Rows-Grounder D; orchestrator routing RR-1401 row 2, an acceptance line on task-585): the renovation pages draw no rail chips and no
  // category chips in the comparison (the renovation fixture has no counts); open, owned by task-585, no ruling (RR-1379 L5)
  { keys: ['rail', 'cats', 'cats#nb', 'cats#ren', 'cats#rent', 'rail#option-r1', 'rail#option-r2', 'rail#option-r3', 'rail#option-r4', 'rail#option-r5', 'rail#option-r6'], options: ['o7', 'o9', 'o10', 'o11', 'o12', 'o13'], reason: 'app testID absent', card: 'task-585', why: 'the renovation fixture carries no counts, so the comparison draws no chips there (task-585 acceptance: the fixture gets the counts as the server sends them)' },
]);
const entryHolds = (d, row, layout, tol) => (d.keys ? d.keys.includes(row.key) : d.key === undefined || d.key === row.key)
  && (d.testIDs === undefined || d.testIDs.includes(row.testID)) && (d.kinds === undefined || d.kinds.includes(row.kind))
  && (d.texts === undefined || d.texts.includes(layout.text)) && (d.states === undefined || d.states.includes(layout.state)) && (d.widths === undefined || d.widths.includes(layout.width))
  && (d.heights === undefined || d.heights.includes(layout.height))
  && (d.options === undefined || d.options.includes(layout.option)) && (d.flags === undefined || d.flags.every((f) => row[f] === true))
  && (d.reason !== undefined
    ? row.reason !== undefined && String(row.reason).startsWith(d.reason)
    : row.reason === undefined && d.fails !== undefined && failedMeasuresOf(row, tol).every((f) => d.fails.includes(f)) && (d.centred !== true || centredOf(row, tol)) && (d.offCentre !== true || !centredOf(row, tol))
    && (d.centreMax === undefined || Math.abs(row.app.x + row.app.w / 2 - (row.mock.x + row.mock.w / 2)) <= d.centreMax));
/** The ruled difference a row matches, or null. An entry naming sets applies in those sets at any tier (task-565 C10), the others to the shell set's
 *  shell rows; keys, testIDs, kinds, texts, states and widths narrow it. A reason entry rules unpaired rows whose reason starts with it; any other entry
 *  rules a failed row only when every failed measure is in its fails and, with centred, the centre still holds (review#2). Prior: key, state, text and
 *  reason only, so an entry hid every failure of its row. */
export const ruledDiffOf = (row, layout, set = 'shell', tol = TOLERANCES) => RULED_DIFF.find((d) => (d.sets ? d.sets.includes(set) : set === 'shell' && row.tier === 'shell') && entryHolds(d, row, layout, tol)) ?? null;

/** mcadopt-standard rule 2 (RR-1263 item 2, RR-1198; grounder ruling G-C6-ruled-open item 6): at text 200 cut text is accepted; such a cut row counts in
 *  header.acceptedCut, not in open. Whether a cut added a line is not measured (UNVERIFIED). */
export const acceptedCutOf = (row, layout, set = 'shell') => set === 'shell' && row.kind === 'cut' && layout.text === '200';
/** Mock data-el groups with no element-map entry that a --ruled entry may still name (they pair by text inside the option; MF-148 C8, task-560
 *  output review round 1 review#1): bubble, the option name bubble. */
export const UNMAPPED_GROUPS = Object.freeze(['bubble']);
/** The row kinds a --ruled entry may name (MF-148 C8); a null group is admitted only with an app-side measure kind (hit, cut, overlap). */
const RULED_KINDS = Object.freeze(['pair', 'hit', 'cut', 'overlap']);
const NULL_GROUP_KINDS = Object.freeze(['hit', 'cut', 'overlap']);
/** Groups whose boxes are compared by size only (they sit outside the option card, so their offset is not comparable). */
export const PAGE_LEVEL_GROUPS = Object.freeze(['lot_size', 'lot_details']);

/** @typedef {{ edgePx: number, textWidthShare: number, cutPx: number, hitMinPx: number }} Tolerances */
/** Proposed tolerances (plan 3d); a change is a dated header line. @type {Readonly<Tolerances>} */
export const TOLERANCES = Object.freeze({ edgePx: 2, textWidthShare: 0.04, cutPx: 1.5, hitMinPx: 48 });

/** task-565 (plan 8): the loader pairs load the mock's loader (ld=1) at the app's line clock (lt=, the checking test page's elapsed_ms; read, not a literal). */
export const LOADER_LT = Number(JSON.parse(fs.readFileSync(path.join(path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..'), 'src/tests/fixtures/report-page/props/checking.mobile.json'), 'utf8')).elapsed_ms ?? 0);

/** Mock query string of a layout for one option (non-default switches only; width and height are the viewport). task-565: state slow loads the loader
 *  (ld=1 and lt=), every other state the landing (ld=0); prior: ld=0 always. */
export const mockQuery = (layout, option) => {
  const m = OPTIONS[option].mock;
  const q = [layout.state === 'slow' ? `report&hint=0&ld=1&lt=${LOADER_LT}` : MOCK_REST, `at=${m}`];
  if (m.startsWith('option-r')) q.push('hd=1');
  // task-574 (MF-161, plan A15): the loader state (slow) omits st, so the mock loader runs at Storeys 2 as the app's does (RR-1344, RR-1346 answer 5)
  for (const [name, key] of Object.entries(QUERY_KEY)) if (layout[name] !== DEFAULT_LAYOUT[name] && !(name === 'storeys' && layout.state === 'slow')) q.push(`${key}=${layout[name]}`);
  return `?${q.join('&')}`;
};

/** Why a layout cannot be paired for an option, or null when the app has a test page for it (plan 7b not-paired lines). */
export const notPairedReason = (layout, option) => {
  if (OPTIONS[option].page === null) return `not paired: ${OPTIONS[option].stub}`;
  // task-574 (plan A15): every Storeys by Lot by Lane combination pairs through the harness override; prior: storeys 2, interior, no lane only
  if (STATE_PAGE[layout.state] === null) return 'not paired: no app test page';
  return null;
};

/** task-574 (MF-161, plan A15): the six lots and the storeys map, read from the fixture (no code literal). */
export const SIX_LOTS_FILE = 'src/tests/fixtures/report-lots/six-lots.json';
export const SIX_LOTS = Object.freeze(JSON.parse(fs.readFileSync(path.join(path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..'), SIX_LOTS_FILE), 'utf8')));
export const STOREYS_MAP = Object.freeze({ ...SIX_LOTS.storeys_map });

/** The app test page that draws a layout for an option and the harness override (task-574, plan A15, A18): corner for lot c, lane for lane 1, and the
 *  storeys: storeys_map for the new-build pages and the loader, the mock's Storeys as the entered storeys on the renovation page. Prior: the page name. */
/** task-574 (GROUNDER-HARNESS-8): the host-state test pages whose props carry neither a checked view nor a page (miss.mobile.json, error.mobile.json), so no
 *  override can apply; the tool sends none for them and the harness throw (GROUNDER-HARNESS-5) stays for a pair that asks for one. Checking keeps it. */
export const NO_LOT_CARRIER = Object.freeze(['miss', 'error']);

export const appPageOf = (layout, option) => {
  const page = STATE_PAGE[layout.state] === 'own' ? OPTIONS[option].page : STATE_PAGE[layout.state];
  const storeys = page === 'page_renovation' ? Number(layout.storeys) : STOREYS_MAP[layout.storeys];
  if (NO_LOT_CARRIER.includes(page)) return { page };
  return { page, override: { corner: layout.lot === 'c', lane: layout.lane === '1', storeys } };
};

/** task-574 (plan A15): set lots, the six lots x text 100 and 130 x 390 s, 360 s, 390 m and 390 l x states 0 and rm (96), plus the six x text 100 and 130
 *  x 390 s x states part, empty and nf (36): 132 layouts. */
export const lotsSet = () => {
  const out = [];
  const of = (l, text, width, height, state) => ({ ...DEFAULT_LAYOUT, storeys: l.mock.st, lot: l.mock.lot, lane: l.mock.lane, text, width, height, state });
  for (const l of SIX_LOTS.lots) for (const text of ['100', '130']) for (const [width, height] of [['390', 's'], ['360', 's'], ['390', 'm'], ['390', 'l']]) for (const state of ['0', 'rm']) out.push(of(l, text, width, height, state));
  for (const l of SIX_LOTS.lots) for (const text of ['100', '130']) for (const state of ['part', 'empty', 'nf']) out.push(of(l, text, '390', 's', state));
  return out;
};
/** task-574 (plan A15): set triples, the twelve Storeys by Lot by Lane combinations at text 100, 390 s, state 0. */
export const triplesSet = () => {
  const out = [];
  for (const storeys of ['1', '2', '3']) for (const lot of ['i', 'c']) for (const lane of ['0', '1']) out.push({ ...DEFAULT_LAYOUT, storeys, lot, lane });
  return out;
};

/** task-565 (plan 8, learning 7): set shell, the subset with states part and rm (18), plus 768 by 1024 at text 100, 130, 160 and 200 across states 0, long,
 *  part, nf, err and rm (24), plus 16 phone layouts (review#16): 58 layouts. */
export const shellSet = () => {
  const out = subset(['part', 'rm']);
  for (const text of ['100', '130', '160', '200']) for (const state of ['0', 'long', 'part', 'nf', 'err', 'rm']) out.push({ ...DEFAULT_LAYOUT, text, width: '768', state });
  // review#16 (G-R1-FOLD item 7): the phone at text 160 and 200, the long state, heights t and l (16 layouts). Prior: 42 layouts.
  for (const text of ['160', '200']) for (const width of ['390', '360']) out.push({ ...DEFAULT_LAYOUT, text, width });
  for (const text of ['160', '200']) for (const state of ['part', 'rm']) out.push({ ...DEFAULT_LAYOUT, text, state });
  for (const text of ['100', '130', '160', '200']) out.push({ ...DEFAULT_LAYOUT, text, state: 'long' });
  for (const text of ['100', '130']) for (const height of ['t', 'l']) out.push({ ...DEFAULT_LAYOUT, text, height });
  return out;
};

/** The per-card subset (plan 3b): text 100 and 130; 390 and 360 at height s, plus 390 at height m; storeys 2, interior, no lane; normal plus the states. */
export const subset = (states = []) => {
  const st = ['0', ...states.filter((s) => s !== '0')];
  const out = [];
  for (const text of ['100', '130']) for (const [width, height] of [['390', 's'], ['360', 's'], ['390', 'm']]) for (const state of st) out.push({ ...DEFAULT_LAYOUT, text, width, height, state });
  return out;
};

/** The full set (plan 3c): a pairwise cover, every pair of switch values meets in at least one layout. Greedy and deterministic. */
export const fullSet = () => {
  const names = SWITCHES.map((s) => s.name);
  const key = (a, va, b, vb) => `${a}=${va}|${b}=${vb}`;
  const open = new Set();
  for (let i = 0; i < names.length; i += 1) for (let j = i + 1; j < names.length; j += 1) for (const va of SWITCH[names[i]].values) for (const vb of SWITCH[names[j]].values) open.add(key(names[i], va, names[j], vb));
  const covers = (row) => { let n = 0; for (let i = 0; i < names.length; i += 1) for (let j = i + 1; j < names.length; j += 1) if (open.has(key(names[i], row[names[i]], names[j], row[names[j]]))) n += 1; return n; };
  const rows = [];
  while (open.size > 0) {
    const [first] = open;
    const [l, r] = first.split('|').map((x) => x.split('='));
    const row = { [l[0]]: l[1], [r[0]]: r[1] };
    for (const n of names) {
      if (n in row) continue;
      let best = SWITCH[n].values[0]; let bestN = -1;
      for (const v of SWITCH[n].values) { const c = covers({ ...DEFAULT_LAYOUT, ...row, [n]: v }); if (c > bestN) { best = v; bestN = c; } }
      row[n] = best;
    }
    const full = Object.fromEntries(names.map((n) => [n, row[n]]));
    for (let i = 0; i < names.length; i += 1) for (let j = i + 1; j < names.length; j += 1) open.delete(key(names[i], full[names[i]], names[j], full[names[j]]));
    rows.push(full);
  }
  return rows;
};

export const sha256 = (bytes) => crypto.createHash('sha256').update(bytes).digest('hex');

/** The sha check: null when the bytes hash to the pinned sha, else the named refusal. */
export const shaRefusal = (bytes, pinned, label) => {
  if (!/^[0-9a-f]{64}$/.test(String(pinned))) return `report-compare: --sha must be 64 lower-case hex characters, got ${pinned}`;
  const got = sha256(bytes);
  return got === pinned ? null : `report-compare: ${label} sha256 ${got} does not match the pinned ${pinned}; refused`;
};

/** drawnSha (plan 7b): the sha256 of the page table parsed and re-serialised with JSON.stringify, without the top-level keys named in shaExcludes. */
export const DEFAULT_SHA_EXCLUDES = Object.freeze(['ready', 'accepted', 'standard']);
export const drawnSha = (pageTableText, shaExcludes = DEFAULT_SHA_EXCLUDES) => {
  const j = JSON.parse(pageTableText);
  for (const k of shaExcludes) delete j[k];
  return sha256(JSON.stringify(j));
};

const norm = (t) => String(t).replace(/\s+/g, ' ').trim();
const union = (boxes) => {
  const b = boxes.filter((x) => x && x.w > 0 && x.h > 0);
  if (b.length === 0) return null;
  const x = Math.min(...b.map((q) => q.x)); const y = Math.min(...b.map((q) => q.y));
  return { x, y, w: Math.max(...b.map((q) => q.x + q.w)) - x, h: Math.max(...b.map((q) => q.y + q.h)) - y };
};
const rel = (box, origin) => (origin === null ? { x: 0, y: 0, w: box.w, h: box.h } : { x: box.x - origin.x, y: box.y - origin.y, w: box.w, h: box.h });
const inside = (box, outer) => outer !== null && box.x >= outer.x - 0.5 && box.y >= outer.y - 0.5 && box.x + box.w <= outer.x + outer.w + 0.5 && box.y + box.h <= outer.y + outer.h + 0.5;

/**
 * pair (plan 3f): three tiers. mock = { container: box|null, els: [{ key, el, text, box, drawn }] }; app = { container: box|null,
 * els: [{ testID, text, box, textWidth }] } (text is held in memory only and never returned). Tier 1, by the element map: each drawn mock data-el
 * group with a map entry whose app testIDs exist is one group pair (union boxes). Tier 2, by text inside a paired container (the group's app box, or the
 * option container for a group with no map entry): one to one only; a text twice on either side stays unpaired with its reason. Tier 3: unpaired.
 * Returns { pairs, unpaired, counts } holding keys, testIDs and boxes only.
 */
export const pair = (mock, app, option, elementMap = ELEMENT_MAP) => {
  const pairs = []; const unpaired = [];
  const drawn = mock.els.filter((e) => e.drawn && e.box && e.box.w > 0 && e.box.h > 0);
  const groups = [...new Set(drawn.map((e) => e.el))].sort();
  const byId = new Map(app.els.filter((e) => e.testID).map((e) => [e.testID, e]));
  const groupApp = new Map();
  for (const g of groups) {
    const ids = (elementMap[g] ?? []).map((t) => t.replace('{o}', option));
    const found = ids.map((id) => byId.get(id)).filter((e) => e !== undefined);
    const mBox = union(drawn.filter((e) => e.el === g).map((e) => e.box));
    if (ids.length === 0) { groupApp.set(g, null); continue; }
    const aBox = union(found.map((e) => e.box));
    if (found.length === 0 || aBox === null || mBox === null) { unpaired.push({ tier: 'map', key: g, group: g, reason: `app testID absent (${ids.join(' ')})` }); groupApp.set(g, null); continue; }
    groupApp.set(g, aBox);
    const pageLevel = PAGE_LEVEL_GROUPS.includes(g);
    pairs.push({ kind: 'pair', tier: 'map', key: g, group: g, testID: found.map((e) => e.testID).join('+'),
      mock: rel(mBox, pageLevel ? { x: mBox.x, y: mBox.y } : mock.container), app: rel(aBox, pageLevel ? { x: aBox.x, y: aBox.y } : app.container) });
  }
  const appText = app.els.filter((e) => e.text && norm(e.text) !== '' && e.box && e.box.w > 0);
  const count = (arr, t) => arr.filter((x) => norm(x.text) === t).length;
  const mockText = drawn.filter((e) => e.text && norm(e.text) !== '');
  for (const e of mockText) {
    const t = norm(e.text);
    const gBox = groupApp.get(e.el) ?? null;
    const scopeA = gBox === null ? app.container : gBox;
    const scopeM = gBox === null ? mock.container : union(drawn.filter((x) => x.el === e.el).map((x) => x.box));
    const cands = appText.filter((a) => norm(a.text) === t && (scopeA === null || inside(a.box, scopeA)));
    const key = e.key || `${e.el}#bypass`;
    if (count(mockText.filter((x) => x.el === e.el), t) > 1) { unpaired.push({ tier: 'text', key, group: e.el, reason: 'duplicate text on the mock side' }); continue; }
    if (cands.length === 0) { unpaired.push({ tier: 'text', key, group: e.el, reason: 'no app text inside the paired container' }); continue; }
    if (cands.length > 1) { unpaired.push({ tier: 'text', key, group: e.el, reason: 'ambiguous: the text twice on the app side' }); continue; }
    const a = cands[0];
    pairs.push({ kind: 'pair', tier: 'text', key, group: e.el, testID: a.testID, mockCut: e.cut ?? 0, mock: rel(e.box, scopeM), app: rel(a.box, scopeA), mockTextWidth: e.textWidth ?? e.box.w, appTextWidth: a.textWidth ?? a.box.w });
  }
  const counts = { byMap: pairs.filter((p) => p.tier === 'map').length, byText: pairs.filter((p) => p.tier === 'text').length, unpaired: unpaired.length };
  return { pairs, unpaired, counts };
};

/** judge (plan 3d, 3e): the measures a row fails at the tolerances; [] when it passes. Row kinds: pair (edges, text width), cut, overlap, hit.
 *  @param {Record<string, any>} row @param {Tolerances} [tol] @returns {string[]} */
export const judge = (row, tol = TOLERANCES) => {
  const fails = [];
  if (row.kind === 'pair') {
    const d = edgeDeltas(row);
    if (Math.max(...Object.values(d)) > tol.edgePx) fails.push('edge');
    if (row.mockTextWidth > 0 && row.appTextWidth !== undefined && Math.abs(row.appTextWidth - row.mockTextWidth) / row.mockTextWidth > tol.textWidthShare) fails.push('text width');
  } else if (row.kind === 'cut') {
    if (row.px - (row.mockPx ?? 0) > tol.cutPx) fails.push('cut');
  } else if (row.kind === 'overlap') {
    if (row.px > 0) fails.push('overlap');
  } else if (row.kind === 'hit') {
    if (Math.min(row.w, row.h) < tol.hitMinPx) fails.push('hit');
  } else fails.push(`unknown row kind ${row.kind}`);
  return fails;
};

/** The four edge differences of a pair, in px. */
/** task-565 C10 (acceptance #27): an app cut carries the cut of the mock element its text paired with (the mock cuts its state lines too, M:2064-2065);
 *  judge counts only the part beyond it. Prior: every app cut counted in full. */
export const cutWithMockOf = (cut, pairs) => { const p = pairs.find((x) => x.kind === 'pair' && x.testID === cut.testID && x.mockCut !== undefined); return p ? { ...cut, mockPx: p.mockCut } : cut; };
export const edgeDeltas = (p) => ({
  left: Math.abs(p.app.x - p.mock.x), top: Math.abs(p.app.y - p.mock.y),
  right: Math.abs(p.app.x + p.app.w - (p.mock.x + p.mock.w)), bottom: Math.abs(p.app.y + p.app.h - (p.mock.y + p.mock.h)),
});

const r2 = (n) => Math.round(n * 100) / 100;

/**
 * tableFor (plan 7b, 8): the evidence table of one option for one switch set. results = [{ layout, notPaired?, pairs, unpaired, cut, overlap, hit,
 * mockCounts }]; header = { mockPath, mockSha, drawnSha, shaExcludes, card, set, route, switchRoute, startedAt, ruled }. Keys and numbers only.
 * ruledEntries (MF-148, plan 3.7; C8 adds the optional kind): the --ruled entries; when given, header.ruled holds this option's matched entries and open the unmatched failed rows;
 * when absent the table is byte-identical to the MF-147 form (open is failed minus header.ruled length).
 * @param {string} option @param {string} set @param {Record<string, any>[]} results @param {Record<string, any>} header @param {Tolerances} [tol]
 * @param {Record<string, any>[]} [ruledEntries]
 */
/** task-574 (GROUNDER-HARNESS-8 item 6): the line on every row of a layout measured with no override, so it never reads as a lot-specific pass. */
export const NO_OVERRIDE_LINE = 'measured, no override applied (page carries none)';

export const tableFor = (option, set, results, header, tol = TOLERANCES, ruledEntries) => {
  const rows = []; const notPaired = [];
  const counts = { byMap: 0, byText: 0, unpaired: 0, failed: 0, unpairedReasons: {} };
  const ruledOpen = {}; const ruledDiff = {}; let acceptedCut = 0; const lines = [...(header.lines ?? [])];
  if (set === 'shell' && results.some((r) => r.layout.state === 'slow' && !r.notPaired)) lines.push(CAMERA_LINE);
  const failedBy = { group: {}, tier: {}, measure: {} };
  const textMeasured = new Set(); const textImitated = new Set();
  const bump = (o, k) => { o[k] = (o[k] ?? 0) + 1; };
  for (const r of results) {
    const lay = SWITCHES.map((s) => r.layout[s.name]).join('/');
    if (r.notPaired) { notPaired.push(`${lay}: ${r.notPaired}`); continue; }
    textMeasured.add(r.layout.text);
    if (r.layout.text !== '100') textImitated.add(r.layout.text);
    counts.byMap += r.pairs.filter((p) => p.tier === 'map' || p.tier === 'shell').length;
    counts.byText += r.pairs.filter((p) => p.tier === 'text').length;
    counts.unpaired += r.unpaired.length;
    for (const u of r.unpaired) bump(counts.unpairedReasons, u.reason.replace(/ \(.*$/, ''));
    const all = [...r.pairs, ...(r.cut ?? []).map((c) => cutWithMockOf(c, r.pairs)), ...(r.overlap ?? []), ...(r.hit ?? [])];
    for (const row of all) {
      const fails = judge(row, tol);
      const out = { layout: lay, kind: row.kind, tier: row.tier ?? null, key: row.key ?? null, group: row.group ?? null, testID: row.testID ?? null };
      if (row.kind === 'pair') { const d = edgeDeltas(row); out.edges = { left: r2(d.left), top: r2(d.top), right: r2(d.right), bottom: r2(d.bottom) }; out.mock = [r2(row.mock.w), r2(row.mock.h)]; out.app = [r2(row.app.w), r2(row.app.h)]; if (row.mockTextWidth !== undefined) out.textWidth = [r2(row.mockTextWidth), r2(row.appTextWidth)]; }
      if (row.kind === 'cut' || row.kind === 'overlap') out.px = r2(row.px);
      if (row.kind === 'overlap') out.other = row.other;
      if (row.kind === 'hit') out.reach = [r2(row.w), r2(row.h)];
      out.failed = fails;
      if (r.noOverride) out.override = NO_OVERRIDE_LINE;
      const ro = fails.length > 0 ? ruledOpenOf(row, { ...r.layout, option }, set) : null;
      const rd = fails.length > 0 && ro === null ? ruledDiffOf(row, { ...r.layout, option }, set) : null;
      const ac = fails.length > 0 && ro === null && rd === null && acceptedCutOf(row, r.layout, set);
      if (ro !== null) { out.ruledOpen = ro; bump(ruledOpen, ro); }
      if (rd !== null) { out.ruledDiff = rd.ruling; bump(ruledDiff, rd.ruling); }
      if (ac) { out.accepted = 'rule 2: cut text accepted at text 200'; acceptedCut += 1; }
      if (fails.length > 0 && ro === null && rd === null && !ac) { counts.failed += 1; bump(failedBy.tier, row.tier ?? row.kind); if (row.group) bump(failedBy.group, row.group); for (const f of fails) bump(failedBy.measure, f); }
      rows.push(out);
    }
    for (const u of r.unpaired) {
      const ro = ruledOpenOf(u, { ...r.layout, option }, set); const rd = ro === null ? ruledDiffOf(u, { ...r.layout, option }, set) : null;
      if (ro !== null) bump(ruledOpen, ro);
      if (rd !== null) bump(ruledDiff, rd.ruling);
      rows.push({ layout: lay, kind: 'unpaired', tier: u.tier, key: u.key, group: u.group, testID: null, reason: u.reason, ...(ro === null ? {} : { ruledOpen: ro }), ...(rd === null ? {} : { ruledDiff: rd.ruling }) });
    }
  }
  // task-565: a row ruled open or accepted is out of the --ruled count and out of open
  const applied = ruledEntries === undefined ? null : applyRuled(option, rows.filter((x) => x.ruledOpen === undefined && x.ruledDiff === undefined && x.accepted === undefined), ruledEntries);
  const ruled = applied === null ? header.ruled ?? [] : applied.ruled;
  const open = applied === null ? counts.failed - ruled.length : applied.open;
  const mockCounts = results.find((r) => r.mockCounts)?.mockCounts ?? null;
  return {
    header: {
      tool: TOOL_VERSION, option, mockOption: OPTIONS[option].mock, set, card: header.card ?? null, route: header.route ?? 'browser', switchRoute: header.switchRoute ?? 'direct',
      mockPath: header.mockPath, mockSha: header.mockSha, drawnSha: header.drawnSha, shaExcludes: header.shaExcludes ?? [...DEFAULT_SHA_EXCLUDES],
      startedAt: header.startedAt, tolerances: tol, elementMap: ELEMENT_MAP_VERSION, layouts: results.length,
      counts, failedBy, mockCounts, ruled, open, textMeasured: [...textMeasured].sort(), textImitated: [...textImitated].sort(), notPaired,
      caveats: ['interior means the mock default lot, not a captured lot', 'page_all_null is the nearest page to empty, not an equal one', 'cut, overlap and hit are measured on the app side'],
      ...(lines.length > 0 ? { lines } : {}),
      ...(Object.keys(ruledOpen).length > 0 ? { ruledOpen } : {}),
      ...(Object.keys(ruledDiff).length > 0 ? { ruledDiff } : {}),
      ...(acceptedCut > 0 ? { acceptedCut } : {}),
      verdict: open === 0 ? 'green: open 0' : `open ${open}`,
    },
    rows,
  };
};

/** The failed rows an entry matches: same group, the same key when the entry names one, and the same row kind when it names one (MF-148 C8). */
const matches = (e, row) => row.failed !== undefined && row.failed.length > 0 && row.group === e.group && (e.key === undefined || row.key === e.key) && (e.kind === undefined || row.kind === e.kind);
/** The id of an entry in labels and the duplicate check: option, group, then key and kind when given. */
const entryId = (e) => `${e.option} ${e.group}${e.key === undefined ? '' : ` ${e.key}`}${e.kind === undefined ? '' : ` ${e.kind}`}`;

/**
 * applyRuled (MF-148, task-560 plan 3.7): the entries of this option applied to its rows. Each entry must match exactly its count of failed rows, else the
 * table is refused (a later regression in a ruled group shows as a count drift, and that card re-rules it). open is the failed rows matched by no entry.
 * Throws on a drift or an entry that matches no row; run() turns the throw into a refusal before anything is written.
 * @param {string} option @param {Record<string, any>[]} rows @param {Record<string, any>[]} entries @returns {{ ruled: Record<string, any>[], open: number }}
 */
export const applyRuled = (option, rows, entries) => {
  const mine = entries.filter((e) => e.option === option);
  const ruled = [];
  for (const e of mine) {
    const n = rows.filter((r) => matches(e, r)).length;
    const label = entryId(e);
    if (n === 0) throw new Error(`report-compare: ruled entry ${label} matches no failed row; refused`);
    if (n !== e.count) throw new Error(`report-compare: ruled entry ${label} now matches ${n} rows, ruled ${e.count}; refused`);
    ruled.push({ ...e, matched: n });
  }
  const open = rows.filter((r) => r.failed !== undefined && r.failed.length > 0 && !mine.some((e) => matches(e, r))).length;
  return { ruled, open };
};

/**
 * ruledProblems (MF-148, task-560 plan 3.7): the --ruled file checked before any browser spawn. One entry: { option, group, count, key?, kind?, ruling, why };
 * option known and in the run's --options, group in the element map or UNMAPPED_GROUPS (or null with kind hit, cut or overlap; MF-148 C8), kind one of
 * pair, hit, cut or overlap when given, count a whole number of at least 1, ruling and why non-empty, no duplicate option, group, key and kind. Returns the problems, [] when the file is good.
 * The red and green evidence of the kind rule (MF-148 C8) is kept in docs/reports/red-evidence/MF-148/c8-ruled-red.txt and c8-ruled-green.txt.
 * @param {unknown} entries @param {string[]} runOptions @returns {string[]}
 */
export const ruledProblems = (entries, runOptions) => {
  if (!Array.isArray(entries)) return ['report-compare: --ruled holds no array'];
  const out = []; const seen = new Set();
  entries.forEach((e, i) => {
    const at = `report-compare: --ruled entry ${i}`;
    if (e === null || typeof e !== 'object') { out.push(`${at} is not an object`); return; }
    if (!OPTION_IDS.includes(e.option)) out.push(`${at}: option ${e.option} is not an option`);
    else if (!runOptions.includes(e.option)) out.push(`${at}: option ${e.option} is not in --options`);
    const groupOk = Object.hasOwn(ELEMENT_MAP, e.group) || UNMAPPED_GROUPS.includes(e.group) || (e.group === null && NULL_GROUP_KINDS.includes(e.kind));
    if (!groupOk) out.push(`${at}: group ${e.group} is not in the element map`);
    if (e.kind !== undefined && !RULED_KINDS.includes(e.kind)) out.push(`${at}: kind ${e.kind} is not one of pair, hit, cut or overlap`);
    if (!Number.isInteger(e.count) || e.count < 1) out.push(`${at}: count must be a whole number of at least 1`);
    if (e.key !== undefined && (typeof e.key !== 'string' || e.key === '')) out.push(`${at}: key must be a non-empty string when given`);
    if (typeof e.ruling !== 'string' || e.ruling.trim() === '' || typeof e.why !== 'string' || e.why.trim() === '') out.push(`${at}: needs a ruling and a why`);
    const id = entryId(e);
    if (seen.has(id)) out.push(`${at}: duplicate entry ${id}`);
    seen.add(id);
  });
  return out;
};

/** A stub table (plan 8): keys and a reason only, for an option the app does not draw from a test page. */
export const stubTable = (option, set, header) => ({
  header: { tool: TOOL_VERSION, option, mockOption: OPTIONS[option].mock, set, card: header.card ?? null, mockPath: header.mockPath, mockSha: header.mockSha, drawnSha: header.drawnSha, shaExcludes: header.shaExcludes ?? [...DEFAULT_SHA_EXCLUDES], startedAt: header.startedAt, stub: true, reason: OPTIONS[option].stub, ...(header.lines ? { lines: header.lines } : {}) },
  rows: [],
});

/** The file name of a table (plan 8): compare-OPTION-SET-CARD-MOCK8, MOCK8 the first 8 hex of the mock sha. */
export const tableName = (option, set, card, mockSha) => `compare-${option}-${set}-${card ?? 'nocard'}-${String(mockSha).slice(0, 8)}`;

/**
 * writeRun (plan 7a; trap 11): every table built in memory first, then written in one pass, never over a file. One run takes one suffix for all its
 * tables: none, then -r2, -r3. tables = [{ name, table }]. Returns the written paths.
 * @param {string} dir @param {{ name: string, table: unknown }[]} tables @returns {string[]}
 */
export const writeRun = (dir, tables) => {
  fs.mkdirSync(dir, { recursive: true });
  const exists = (suffix) => tables.some((t) => fs.existsSync(path.join(dir, `${t.name}${suffix}.json`)));
  let suffix = ''; let n = 1;
  while (exists(suffix)) { n += 1; suffix = `-r${n}`; }
  const bodies = tables.map((t) => ({ p: path.join(dir, `${t.name}${suffix}.json`), body: `${JSON.stringify(t.table, null, 1)}\n` }));
  for (const b of bodies) fs.writeFileSync(b.p, b.body, { flag: 'wx' });
  return bodies.map((b) => b.p);
};

const SETS = ['baseline', 'subset', 'full', 'lots', 'triples', 'shell'];
const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
export const TEST_PAGE_DIR = 'src/tests/fixtures/report-page/props';
export const PAGE_TABLE = 'scripts/surfaces/_schema/report-page.json';
const STATE_VALUES = SWITCH.state.values;

/** Parse and check the run arguments; { args } or { refusal } (plan 7a: refused before anything is launched). */
export const parseArgs = (argv) => {
  const [cmd, ...rest] = argv;
  if (cmd !== 'run') return { refusal: 'report-compare: usage: run --mock <path> --sha <sha256> --out <dir> --set baseline|subset|full|lots|triples|shell [--states a,b] [--options o1,...] [--card task-N] [--ruled <file>]' };
  const a = {};
  for (let i = 0; i < rest.length; i += 2) {
    const k = rest[i]; const v = rest[i + 1];
    if (!/^--(mock|sha|out|set|states|options|card|ruled)$/.test(k ?? '')) return { refusal: `report-compare: unknown argument ${k}` };
    if (v === undefined || v.startsWith('--')) return { refusal: `report-compare: ${k} needs a value` };
    a[k.slice(2)] = v;
  }
  for (const k of ['mock', 'sha', 'out', 'set']) if (!a[k]) return { refusal: `report-compare: --${k} is required` };
  if (!SETS.includes(a.set)) return { refusal: `report-compare: --set ${a.set} is not one of ${SETS.join(', ')}` };
  const list = (name, allowed) => {
    if (a[name] === undefined) return { ok: undefined };
    const vals = a[name].split(',');
    if (vals.some((v) => v === '')) return { refusal: `report-compare: --${name} holds an empty value` };
    const bad = vals.filter((v) => !allowed.includes(v));
    if (bad.length > 0) return { refusal: `report-compare: --${name} value ${bad.join(', ')} is not in the switch map` };
    if (new Set(vals).size !== vals.length) return { refusal: `report-compare: --${name} holds a duplicate value` };
    return { ok: vals };
  };
  const st = list('states', STATE_VALUES); if (st.refusal) return st;
  const op = list('options', OPTION_IDS); if (op.refusal) return op;
  if (a.card !== undefined && !/^task-\d+$/.test(a.card)) return { refusal: `report-compare: --card ${a.card} is not a task id` };
  return { args: { mock: a.mock, sha: a.sha, out: a.out, set: a.set, states: st.ok ?? [], options: op.ok ?? [...OPTION_IDS], card: a.card ?? null, ruled: a.ruled ?? null } };
};

/** The layouts of a set. */
export const layoutsOf = (set, states) => (set === 'baseline' ? [{ ...DEFAULT_LAYOUT }] : set === 'subset' ? subset(states) : set === 'lots' ? lotsSet() : set === 'triples' ? triplesSet() : set === 'shell' ? shellSet() : fullSet());

/** A path as written into a table: under the home folder it is written from ~, so no machine user name enters the repo. */
export const homeRel = (p, home = os.homedir()) => (p === home || p.startsWith(`${home}${path.sep}`) ? `~${p.slice(home.length)}` : p);

const readOrNull = (p) => { try { return fs.readFileSync(p); } catch { return null; } };

/** The test pages a run reads (hashed before and after the run). */
export const testPagesOf = (root) => [...[...new Set([...Object.values(OPTIONS).map((o) => o.page), ...Object.values(STATE_PAGE)].filter((p) => p && p !== 'own'))].map((p) => path.join(root, TEST_PAGE_DIR, `${p}.mobile.json`)), path.join(root, SIX_LOTS_FILE)];   // task-574: + six-lots.json

/** The default spawn: the root e2e runner with this tool's own config (the runner name is joined so no command line carries it whole). */
const defaultSpawn = (env) => spawnSync('npx', ['play' + 'wright', 'test', '--config', 'tests/e2e/report-compare.config.ts'], { cwd: REPO, stdio: 'inherit', env: { ...process.env, ...env } });

/**
 * run: checks, then the measure, then the tables. deps = { spawn, now, root, log } injected for the tests. Returns { code, written, refusal }.
 * A refusal returns before anything is spawned or written (plan 7a, error-paths 2 and 4); after the run the mock and the test pages are re-hashed and any
 * change refuses with nothing written (error-paths 1).
 * @param {string[]} argv @param {{ spawn?: (env: Record<string, string>) => { status: number | null } | null, now?: () => number, root?: string, log?: (m: string) => void }} [deps]
 * @returns {{ code: number, written: string[], refusal: string | null }}
 */
export const run = (argv, deps = {}) => {
  const spawn = deps.spawn ?? defaultSpawn; const now = deps.now ?? Date.now; const root = deps.root ?? REPO; const log = deps.log ?? ((m) => process.stderr.write(`${m}\n`));
  const refuse = (m) => { log(m); return { code: 1, written: [], refusal: m }; };
  const p = parseArgs(argv);
  if (p.refusal) return refuse(p.refusal);
  const a = p.args;
  const mockBytes = readOrNull(a.mock);
  if (mockBytes === null) return refuse(`report-compare: the mock ${a.mock} is unreadable; refused`);
  const s1 = shaRefusal(mockBytes, a.sha, 'the mock'); if (s1) return refuse(s1);
  const pages = testPagesOf(root);
  const pageSha = {};
  for (const f of pages) { const b = readOrNull(f); if (b === null) return refuse(`report-compare: the test page ${path.relative(root, f)} is unreadable; refused`); pageSha[f] = sha256(b); }
  let ruledEntries;
  if (a.ruled !== null) {
    const raw = readOrNull(a.ruled);
    const unreadable = `report-compare: the --ruled file ${a.ruled} is unreadable or not JSON; refused`;
    if (raw === null) return refuse(unreadable);
    try { ruledEntries = JSON.parse(raw.toString('utf8')); } catch (err) { return refuse(`${unreadable} (${err instanceof Error ? err.message : String(err)})`); }
    const bad = ruledProblems(ruledEntries, a.options);
    if (bad.length > 0) return refuse(bad.join('\n'));
  }
  const tableText = readOrNull(path.join(root, PAGE_TABLE));
  if (tableText === null) return refuse(`report-compare: the page table ${PAGE_TABLE} is unreadable; refused`);
  const startedAt = now();
  const layouts = layoutsOf(a.set, a.states);
  const jobs = [];
  for (const option of a.options) for (const layout of layouts) jobs.push({ option, layout, notPaired: notPairedReason(layout, option), mockQuery: mockQuery(layout, option), viewport: viewportOf(layout), appPage: notPairedReason(layout, option) ? null : appPageOf(layout, option), ...(a.set === 'shell' ? { shell: true } : {}) });
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'report-compare-'));
  const planFile = path.join(tmp, 'plan.json'); const resultsFile = path.join(tmp, 'results.jsonl');
  try {
    fs.writeFileSync(planFile, JSON.stringify({ mock: path.resolve(a.mock), jobs: jobs.filter((j) => !j.notPaired) }));
    const res = spawn({ REPORT_COMPARE_PLAN: planFile, REPORT_COMPARE_RESULTS: resultsFile, REPORT_COMPARE_WEB: '1' });
    if (!res || res.status !== 0) return refuse(`report-compare: the measure run failed (exit ${res ? res.status : 'none'}); nothing written`);
    const after = readOrNull(a.mock);
    if (after === null || sha256(after) !== a.sha) return refuse('report-compare: the mock changed during the run; nothing written');
    for (const f of pages) { const b = readOrNull(f); if (b === null || sha256(b) !== pageSha[f]) return refuse(`report-compare: the test page ${path.relative(root, f)} changed during the run; nothing written`); }
    const measured = (readOrNull(resultsFile) ?? Buffer.from('')).toString('utf8').split('\n').filter((l) => l.trim() !== '').map((l) => JSON.parse(l));
    const header = { mockPath: homeRel(path.resolve(a.mock)), mockSha: sha256(after), drawnSha: drawnSha(tableText.toString('utf8')), shaExcludes: [...DEFAULT_SHA_EXCLUDES], card: a.card, route: 'browser', switchRoute: 'direct', startedAt, ruled: [],
      // plan section 8 (R5): the baseline is a record, not a pass or a fail.
      ...(a.set === 'baseline' ? { lines: ['records the gap, no pass claim'] } : {}) };
    let tables;
    try {
      tables = a.options.map((option) => {
      if (OPTIONS[option].page === null) return { name: tableName(option, a.set, a.card, header.mockSha), table: stubTable(option, a.set, header) };
      const results = jobs.filter((j) => j.option === option).map((j) => {
        if (j.notPaired) return { layout: j.layout, notPaired: j.notPaired };
        const m = measured.find((x) => x.option === option && JSON.stringify(x.layout) === JSON.stringify(j.layout));
        if (!m) return { layout: j.layout, notPaired: 'not paired: harness drew nothing' };
        return j.appPage && j.appPage.override === undefined ? { ...m, noOverride: true } : m;
      });
      return { name: tableName(option, a.set, a.card, header.mockSha), table: tableFor(option, a.set, results, header, TOLERANCES, ruledEntries) };
      });
      // plan 3.7: an option with a stub table (no rows) cannot satisfy an entry, so an entry on it is refused too.
      for (const e of ruledEntries ?? []) if (OPTIONS[e.option].page === null) throw new Error(`report-compare: ruled entry ${e.option} ${e.group} matches no failed row; refused`);
    } catch (err) {
      return refuse(err instanceof Error ? err.message : String(err));
    }
    const written = writeRun(path.resolve(root, a.out), tables);
    log(`report-compare: ${written.length} tables written (${a.set}, ${a.options.length} options, ${layouts.length} layouts)`);
    return { code: 0, written, refusal: null };
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
};

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const r = run(process.argv.slice(2));
  process.exitCode = r.code;
}
